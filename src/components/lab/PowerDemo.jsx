import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { MAX_LOAD_KW, PANEL_VOLTS, PEAK_V, initialUps, panelPower, stepUps } from "./upsModel";
import UpsFleet from "./UpsFleet";
import { Button, Choices, DemoLayout, Readouts, Slider } from "./ui";

const views = [
  { id: "ups", label: "Solar online UPS" },
  { id: "fleet", label: "IoT fleet monitoring" },
];

const TICK_MS = 100;
const kw = (value) => `${Math.abs(value).toFixed(1)} kW`;

function Flow({ d, power, reverse = false }) {
  const on = Math.abs(power) > 0.03;
  return (
    <>
      <path d={d} fill="none" className="stroke-navy-600" strokeWidth="3" />
      {on && (
        <path
          d={d}
          fill="none"
          className="lab-flow stroke-accent-light"
          style={reverse ? { animationDirection: "reverse" } : undefined}
          strokeWidth="4"
          strokeDasharray="5 11"
        />
      )}
    </>
  );
}

function Box({ x, y, w = 112, name, detail, off = false }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height="62"
        rx="9"
        className={off ? "fill-navy-950 stroke-navy-500" : "fill-navy-800 stroke-navy-100"}
        strokeWidth="2"
      />
      <text x={x + w / 2} y={y + 27} textAnchor="middle" className="fill-white text-[20px] font-semibold sm:text-[16px]">
        {name}
      </text>
      <text x={x + w / 2} y={y + 49} textAnchor="middle" className="fill-navy-100 text-[19px] sm:text-[14px]">
        {detail}
      </text>
    </g>
  );
}

function UpsDrawing({ ups, mains }) {
  const { solar, grid, battery, load } = ups.flow;
  return (
    <svg
      viewBox="0 0 660 330"
      className="w-full"
      role="img"
      aria-label="Power flow: solar through an MPPT charger and mains through a rectifier feed a DC bus, which supplies the battery and, through an inverter, the load."
    >
      <Flow d="M116 51H336" power={solar} />
      <Flow d="M116 181H336" power={grid} />
      <Flow d="M342 116H550" power={load} />
      <Flow d="M339 170V262" power={battery} reverse={battery < 0} />

      <Box x={4} y={20} name="Solar" detail={kw(solar)} off={solar < 0.03} />
      <Box x={164} y={20} w={124} name="MPPT" detail={`${ups.volts.toFixed(0)} V`} off={solar < 0.03} />
      <Box x={4} y={150} name="Mains" detail={mains ? kw(grid) : "Failed"} off={!mains} />
      <Box x={164} y={150} w={124} name="Rectifier" detail={mains ? "AC to DC" : "Off"} off={!mains} />

      <rect x="332" y="26" width="14" height="190" rx="4" className="fill-white" />
      <text x="356" y="42" className="fill-navy-100 text-[19px] sm:text-[14px]">DC bus</text>

      <Box x={392} y={85} name="Inverter" detail={ups.tripped ? "Off" : "DC to AC"} off={ups.tripped} />
      <Box x={544} y={85} name="Load" detail={ups.tripped ? "No power" : kw(load)} off={ups.tripped} />

      <Box x={264} y={258} w={150} name={`Battery ${ups.soc.toFixed(0)}%`} detail={
        battery > 0.03 ? `+${kw(battery)}` : battery < -0.03 ? `-${kw(battery)}` : "Resting"
      } />
    </svg>
  );
}

// Panel power against voltage, with the tracker's operating point on the curve.
function MpptCurve({ volts, sun }) {
  const x = (v) => 34 + v * 3.7;
  const y = (p) => 122 - p * 42;
  const curve = PANEL_VOLTS.map((v, i) => `${i ? "L" : "M"}${x(v).toFixed(1)} ${y(panelPower(v, sun)).toFixed(1)}`).join("");
  const peak = panelPower(PEAK_V, sun);
  return (
    <svg
      viewBox="0 0 430 156"
      className="w-full"
      role="img"
      aria-label={`Panel power curve. Operating at ${volts.toFixed(0)} volts and ${panelPower(volts, sun).toFixed(1)} kilowatts; the maximum is ${peak.toFixed(1)} kilowatts at ${PEAK_V} volts.`}
    >
      <path d="M34 8V122H412" fill="none" className="stroke-navy-500" />
      {sun > 0 && (
        <>
          <path d={`M${x(PEAK_V)} ${y(peak)}V122`} className="stroke-navy-300" strokeDasharray="3 4" />
          <text x={x(PEAK_V)} y="142" textAnchor="middle" className="fill-navy-100 text-[14px]">Maximum power point</text>
        </>
      )}
      <path d={curve} fill="none" className="stroke-accent-light" strokeWidth="2.5" />
      <circle cx={x(volts)} cy={y(panelPower(volts, sun))} r="7" className="fill-white stroke-navy-900" strokeWidth="2" />
      <text x="34" y="142" className="fill-navy-100 text-[14px]">Panel voltage</text>
      <text x="16" y="66" textAnchor="middle" transform="rotate(-90 16 66)" className="fill-navy-100 text-[14px]">Power</text>
    </svg>
  );
}

function upsStatus(ups, mains, sun) {
  if (ups.tripped) return "The battery reached its lower limit, so the UPS disconnected the load to protect it. Restore the mains to recover.";
  if (!mains) {
    return ups.flow.battery < -0.03
      ? "The mains has failed. The battery supplies the load through the inverter, with no switch-over gap."
      : "The mains has failed, and solar power is carrying the load on its own.";
  }
  if (ups.limiting) return "The load and battery cannot use all the solar power, so the charger moves off the maximum power point.";
  if (sun === 0) return "The rectifier supplies the load and charges the battery from the mains.";
  return "Solar power is used first, and the mains covers the rest.";
}

function UpsView({ viewChoice }) {
  const [sun, setSun] = useState(70);
  const [loadKw, setLoadKw] = useState(1.5);
  const [mains, setMains] = useState(true);
  const [ups, setUps] = useState(() => stepUps(initialUps, { sun: 70, loadKw: 1.5, mains: true }));
  const ref = useRef(null);
  const inView = useInView(ref);

  useEffect(() => {
    if (!inView) return undefined;
    const timer = setInterval(() => setUps((state) => stepUps(state, { sun, loadKw, mains })), TICK_MS);
    return () => clearInterval(timer);
  }, [inView, sun, loadKw, mains]);

  return (
    <div ref={ref}>
      <DemoLayout
        visual={
          <div className="space-y-6">
            <UpsDrawing ups={ups} mains={mains} />
            <div className="grid items-center gap-6 sm:grid-cols-[1.2fr_1fr]">
              <MpptCurve volts={ups.volts} sun={sun} />
              <p className="text-sm leading-6 text-navy-100">
                The charger changes the panel voltage in small steps and keeps the direction that raises the power. This is how
                maximum power point tracking follows the sun.
              </p>
            </div>
          </div>
        }
      >
        {viewChoice}
        <Slider label="Sunlight" display={`${sun}%`} min={0} max={100} step={5} value={sun} onChange={(e) => setSun(Number(e.target.value))} />
        <Slider
          label="Load"
          display={`${loadKw.toFixed(1)} kW`}
          min={0.2}
          max={MAX_LOAD_KW}
          step={0.1}
          value={loadKw}
          onChange={(e) => setLoadKw(Number(e.target.value))}
        />
        <Button primary={!mains} onClick={() => setMains(!mains)}>
          {mains ? "Fail the mains" : "Restore the mains"}
        </Button>
        <p className="min-h-24 text-sm leading-6 text-navy-100" role="status">
          {upsStatus(ups, mains, sun)}
        </p>
        <Readouts
          columns={2}
          items={[
            { label: "Supplied by solar", value: ups.flow.load ? `${Math.min(100, (ups.flow.solar / ups.flow.load) * 100).toFixed(0)}%` : "–" },
            { label: "Battery", value: `${ups.soc.toFixed(0)}%` },
          ]}
        />
      </DemoLayout>
    </div>
  );
}

export default function PowerDemo() {
  const [view, setView] = useState("ups");
  const viewChoice = <Choices label="System" options={views} value={view} onChange={setView} />;
  return view === "ups" ? <UpsView viewChoice={viewChoice} /> : <UpsFleet viewChoice={viewChoice} />;
}
