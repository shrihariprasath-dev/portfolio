import { useState } from "react";
import { BITRATE, CAN_ID, buildFrame, encodePayload } from "./canFrame";
import { Button, DemoLayout, Readouts, Slider } from "./ui";

const BIT_W = 8;
const LEVELS = { high: [48, 22], low: [70, 96] }; // [recessive, dominant] y positions

const hex = (value, width) => `0x${value.toString(16).toUpperCase().padStart(width, "0")}`;

const tracePath = (cells, [recessive, dominant]) =>
  cells
    .map(({ bit }, i) => {
      const y = bit ? recessive : dominant;
      return `${i === 0 ? "M0" : "V"}${i === 0 ? ` ${y}` : y}H${(i + 1) * BIT_W}`;
    })
    .join("");

function groupFields(cells) {
  const groups = [];
  cells.forEach(({ field }, i) => {
    const last = groups.at(-1);
    if (last?.field === field) last.length += 1;
    else groups.push({ field, start: i, length: 1 });
  });
  return groups;
}

function Waveform({ cells }) {
  const width = cells.length * BIT_W;
  return (
    // Focusable so the trace can be scrolled with the keyboard.
    <div className="overflow-x-auto rounded-xl border border-white/10 bg-navy-950 p-4" tabIndex={0} role="group" aria-label="CAN bus trace, scrollable">
      <svg viewBox={`0 0 ${width} 142`} width={width} height="142" className="block" role="img" aria-label={`CAN frame of ${cells.length} bits`}>
        {groupFields(cells).map(({ field, start, length }, i) => {
          const x = start * BIT_W;
          const w = length * BIT_W;
          const isError = field === "Error";
          return (
            <g key={field}>
              <rect
                x={x}
                y="8"
                width={w}
                height="102"
                className={isError ? "fill-amber-400" : field === "Data" ? "fill-accent" : "fill-white"}
                opacity={isError ? 0.25 : field === "Data" ? 0.22 : i % 2 ? 0.03 : 0.08}
              />
              {/* SOF is a single bit, so its label starts at the edge instead of centring */}
              <text
                x={field === "SOF" ? 0 : x + w / 2}
                y="130"
                textAnchor={field === "SOF" ? "start" : "middle"}
                className={`text-[12px] font-medium ${isError ? "fill-amber-300" : "fill-navy-100"}`}
              >
                {field}
              </text>
            </g>
          );
        })}
        {cells.map(
          (cell, i) =>
            cell.stuffed && <rect key={i} x={i * BIT_W + 2} y="106" width={BIT_W - 4} height="4" className="fill-amber-300" />
        )}
        <path d={tracePath(cells, LEVELS.high)} fill="none" className="stroke-white" strokeWidth="2" />
        <path d={tracePath(cells, LEVELS.low)} fill="none" className="stroke-accent-light" strokeWidth="2" />
      </svg>
    </div>
  );
}

export default function CanDemo() {
  const [angle, setAngle] = useState(45);
  const [speed, setSpeed] = useState(60);
  const [flipped, setFlipped] = useState([]);

  const payload = encodePayload(angle, speed);
  const frame = buildFrame(payload, flipped);
  const toggle = (i) => setFlipped(flipped.includes(i) ? flipped.filter((f) => f !== i) : [...flipped, i]);

  return (
    <DemoLayout
      visual={
        <div className="space-y-6">
          <div>
            <Waveform cells={frame.cells} />
            <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-navy-200">
              <span><span className="mr-2 inline-block h-0.5 w-4 bg-white align-middle" />CAN High</span>
              <span><span className="mr-2 inline-block h-0.5 w-4 bg-accent-light align-middle" />CAN Low</span>
              <span><span className="mr-2 inline-block h-1 w-2.5 bg-amber-300 align-middle" />Stuff bit</span>
            </p>
          </div>

          <div>
            <p className="text-sm font-medium text-navy-100">Data bits. Select one to corrupt it on the way.</p>
            <div className="mt-3 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {[0, 1, 2, 3].map((byte) => (
                <div key={byte} className="grid grid-cols-8 gap-1">
                  {payload.slice(byte * 8, byte * 8 + 8).map((bit, offset) => {
                    const i = byte * 8 + offset;
                    const bad = flipped.includes(i);
                    return (
                      <button
                        key={i}
                        type="button"
                        aria-pressed={bad}
                        aria-label={`Corrupt byte ${byte} bit ${7 - offset}`}
                        onClick={() => toggle(i)}
                        className={`h-9 rounded border font-mono text-sm transition-colors ${
                          bad
                            ? "border-amber-300 bg-amber-300 font-bold text-navy-950"
                            : "border-white/15 bg-navy-900 text-navy-100 hover:border-white/50"
                        }`}
                      >
                        {bad ? 1 - bit : bit}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          <Readouts
            items={[
              { label: "Identifier", value: hex(CAN_ID, 3) },
              { label: "Frame length", value: `${frame.cells.length} bits` },
              { label: "Stuff bits", value: frame.stuffCount },
              { label: `Time at ${BITRATE / 1000} kbit/s`, value: `${frame.durationUs.toFixed(0)} µs` },
            ]}
          />
        </div>
      }
    >
      <Slider
        label="Steering angle"
        display={`${angle}°`}
        min={-360}
        max={360}
        value={angle}
        onChange={(e) => setAngle(Number(e.target.value))}
      />
      <Slider
        label="Vehicle speed"
        display={`${speed} km/h`}
        min={0}
        max={150}
        value={speed}
        onChange={(e) => setSpeed(Number(e.target.value))}
      />
      <div role="status" className="min-h-40">
        <p className={`font-display text-xl font-bold ${frame.ok ? "text-emerald-300" : "text-amber-300"}`}>
          {frame.ok ? "Frame accepted" : "Frame rejected"}
        </p>
        <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm text-navy-100">
          <dt>CRC sent</dt>
          <dd className="font-mono">{hex(frame.sentCrc, 4)}</dd>
          <dt>CRC calculated by receiver</dt>
          <dd className={`font-mono ${frame.ok ? "" : "text-amber-300"}`}>{hex(frame.receivedCrc, 4)}</dd>
        </dl>
        <p className="mt-3 text-sm leading-6 text-navy-100">
          {frame.ok
            ? "Both checksums match, so the receiver acknowledges the frame and uses the values."
            : "The checksums differ, so the receiver withholds its acknowledgement, sends an error flag and drops the values."}
        </p>
      </div>
      <Button onClick={() => setFlipped([])} disabled={flipped.length === 0}>
        Clear corrupted bits
      </Button>
    </DemoLayout>
  );
}
