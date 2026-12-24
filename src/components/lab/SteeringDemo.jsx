import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { MAX_ANGLE, MAX_SPEED, steeringState } from "./steeringModel";
import { Button, Choices, DemoLayout, Readouts, Slider } from "./ui";

const types = [
  {
    id: "column",
    label: "Column Drive",
    text: "The motor sits on the steering column and adds torque before the pinion. It is compact and stays inside the cabin.",
    sensorWire: "M392 246 H640 V212",
    motorWire: "M590 180 H478",
    motor: { x: 452, y: 180 },
  },
  {
    id: "belt",
    label: "Belt Drive",
    text: "The motor lies parallel to the rack and drives a ball nut through a toothed belt, which suits higher rack loads.",
    sensorWire: "M392 246 H620 V212",
    motorWire: "M660 212 V392 H526",
    motor: { x: 500, y: 392 },
  },
  {
    id: "dual",
    label: "Dual Pinion",
    text: "The driver turns one pinion and the motor turns a second one further along the rack, so the two loads are kept apart.",
    sensorWire: "M392 164 H590",
    motorWire: "M645 212 V240 H526",
    motor: { x: 500, y: 240 },
  },
  {
    id: "sbw",
    label: "Steer-by-Wire",
    text: "No shaft joins the wheel to the rack. Software sends the driver's angle to a rack actuator and creates the road feel, so the ratio can change with speed.",
    sensorWire: "M392 150 H590",
    motorWire: "M650 212 V392 H526",
    feedbackWire: "M590 192 H410",
    motor: { x: 500, y: 392 },
  },
];

const WHEEL = { x: 380, y: 78 };
const RACK_Y = 320;

function Wire({ d, animated }) {
  return (
    <>
      <path d={d} fill="none" className="stroke-navy-600" strokeWidth="2" />
      <path
        d={d}
        fill="none"
        className={`stroke-accent-light ${animated ? "lab-flow" : ""}`}
        strokeWidth="2.5"
        strokeDasharray="5 11"
      />
    </>
  );
}

// Drawing units shrink on phones, so labels are larger there.
function Label({ children, ...props }) {
  return (
    <text className="fill-navy-100 text-[22px] sm:text-[14px]" {...props}>
      {children}
    </text>
  );
}

function Motor({ x, y, spin, load }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="30" className="fill-accent" opacity={(load / 100) * 0.45} />
      <circle r="22" className="fill-navy-800 stroke-white" strokeWidth="2" />
      <g transform={`rotate(${spin})`} className="stroke-accent-light" strokeWidth="3" strokeLinecap="round">
        <path d="M0 -13V13M-11.3 -6.5L11.3 6.5M-11.3 6.5L11.3 -6.5" />
      </g>
    </g>
  );
}

function Gear({ x, y, r, angle }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <circle r={r} className="fill-navy-700 stroke-navy-100" strokeWidth="5" strokeDasharray="4 3.4" />
      <circle r={r - 5} className="fill-navy-700" />
      <path d={`M0 0V${-(r - 6)}`} className="stroke-white" strokeWidth="2.5" />
    </g>
  );
}

function RoadWheel({ x, side, roadAngle }) {
  return (
    <g transform={`translate(${x} ${RACK_Y}) rotate(${roadAngle})`}>
      <path d={`M0 0H${side * 24}`} className="stroke-navy-200" strokeWidth="7" />
      <rect x="-19" y="-56" width="38" height="112" rx="10" className="fill-navy-950 stroke-navy-100" strokeWidth="2.5" />
      <path d="M-19 -34H19M-19 -12H19M-19 12H19M-19 34H19" className="stroke-navy-600" strokeWidth="2" />
    </g>
  );
}

function SteeringDrawing({ type, angle, state, animated, onWheelDrag }) {
  const isSbw = type.id === "sbw";
  const onRack = type.id === "belt" || isSbw;
  const shift = state.rackTravel * 0.7;
  const spin = angle * 3;
  const lastPointer = useRef(null);

  const pointerAngle = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    return (
      (Math.atan2(e.clientY - (box.top + box.height / 2), e.clientX - (box.left + box.width / 2)) * 180) /
      Math.PI
    );
  };
  const onPointerMove = (e) => {
    if (lastPointer.current === null) return;
    const next = pointerAngle(e);
    const delta = ((next - lastPointer.current + 540) % 360) - 180;
    lastPointer.current = next;
    onWheelDrag(delta);
  };
  const endDrag = () => {
    lastPointer.current = null;
  };

  return (
    <svg viewBox="30 12 700 436" className="w-full" role="img" aria-label={`Simplified ${type.label} steering system. ${type.text}`}>
      <Wire d={type.sensorWire} animated={animated} />
      <Wire d={type.motorWire} animated={animated} />
      {type.feedbackWire && <Wire d={type.feedbackWire} animated={animated} />}

      {/* Steering column */}
      <path
        d={`M${WHEEL.x} ${WHEEL.y}V${isSbw ? 205 : RACK_Y}`}
        className="stroke-navy-200"
        strokeWidth="10"
        strokeLinecap="round"
      />

      {/* Rack, tie rods and road wheels */}
      <path d={`M${190 + shift} ${RACK_Y}L104 ${RACK_Y}M${570 + shift} ${RACK_Y}L656 ${RACK_Y}`} className="stroke-navy-300" strokeWidth="6" />
      <g transform={`translate(${shift} 0)`}>
        <rect x="190" y={RACK_Y - 8} width="380" height="16" rx="4" className="fill-navy-200" />
        <path d={`M200 ${RACK_Y - 5}H560`} className="stroke-navy-800" strokeWidth="6" strokeDasharray="3 5" />
      </g>
      <rect x="230" y={RACK_Y - 15} width="50" height="30" rx="6" className="fill-navy-700 stroke-navy-300" strokeWidth="2" />
      <RoadWheel x={80} side={1} roadAngle={state.roadAngle} />
      <RoadWheel x={680} side={-1} roadAngle={state.roadAngle} />

      {!isSbw && <Gear x={WHEEL.x} y={RACK_Y - 24} r={19} angle={angle} />}

      {/* Drive variants */}
      {type.id === "column" && (
        <>
          <path d="M380 180H440" className="stroke-navy-300" strokeWidth="8" />
          <Gear x={380} y={180} r={19} angle={angle} />
        </>
      )}
      {type.id === "dual" && (
        <>
          <path d="M500 240V300" className="stroke-navy-300" strokeWidth="8" />
          <Gear x={500} y={RACK_Y - 24} r={19} angle={angle} />
        </>
      )}
      {onRack && (
        <>
          <rect x="476" y={RACK_Y - 22} width="48" height="44" rx="8" className="fill-navy-600 stroke-white" strokeWidth="2" />
          <path
            d={`M484 ${RACK_Y + 8}V392M516 ${RACK_Y + 8}V392`}
            className="stroke-navy-100"
            strokeWidth="4"
            strokeDasharray="6 4"
            strokeDashoffset={-angle * 0.4}
          />
        </>
      )}
      <Motor {...type.motor} spin={spin} load={state.motorLoad} />

      {/* Sensor on the column */}
      <rect
        x="366"
        y={isSbw ? 138 : type.id === "dual" ? 152 : 234}
        width="28"
        height="24"
        rx="4"
        className="fill-accent stroke-white"
        strokeWidth="2"
      />
      <Label x="356" y={isSbw ? 155 : type.id === "dual" ? 169 : 251} textAnchor="end">
        {isSbw ? "Angle sensor" : "Torque sensor"}
      </Label>
      {isSbw && (
        <>
          <Motor x={380} y={192} spin={angle} load={state.motorLoad * 0.6} />
          <Label x="348" y="197" textAnchor="end">Road-feel motor</Label>
          <path d="M380 226V296" className="stroke-navy-500" strokeWidth="2" strokeDasharray="3 7" />
          <Label x="366" y="264" textAnchor="end">No shaft</Label>
        </>
      )}

      {/* ECU */}
      <rect x="590" y="132" width="110" height="80" rx="10" className="fill-navy-800 stroke-accent-light" strokeWidth="2" />
      <text x="645" y="168" textAnchor="middle" className="fill-white text-[22px] font-bold sm:text-[17px]">EPS ECU</text>
      <text x="645" y="190" textAnchor="middle" className="hidden fill-navy-200 text-[13px] sm:block">
        {isSbw ? "angle control" : "assist torque"}
      </text>

      <Label x={type.id === "column" ? 470 : 500} y={type.id === "column" ? 146 : type.id === "dual" ? 206 : 438} textAnchor="middle">
        {isSbw ? "Rack actuator" : "Assist motor"}
      </Label>
      <Label x="255" y={RACK_Y + 42} textAnchor="middle">Rack</Label>

      {/* Steering wheel */}
      <g
        className="cursor-grab touch-none active:cursor-grabbing"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          lastPointer.current = pointerAngle(e);
        }}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {/* Fixed-size target: keeps the drag centre steady while the wheel turns */}
        <circle cx={WHEEL.x} cy={WHEEL.y} r="64" fill="transparent" />
        <g transform={`translate(${WHEEL.x} ${WHEEL.y}) rotate(${angle})`} className="stroke-white" fill="none">
          <circle r="52" strokeWidth="11" />
          <path d="M-47 0H47M0 0V47" strokeWidth="9" />
          <circle r="14" className="fill-navy-800" strokeWidth="4" />
          <path d="M0 -58V-46" className="stroke-accent" strokeWidth="7" />
        </g>
      </g>
    </svg>
  );
}

export default function SteeringDemo() {
  const reducedMotion = useReducedMotion();
  const [typeId, setTypeId] = useState("column");
  const [angle, setAngle] = useState(120);
  const [speed, setSpeed] = useState(30);
  const [sweeping, setSweeping] = useState(!reducedMotion);
  const ref = useRef(null);
  const inView = useInView(ref);
  const phase = useRef(Math.asin(120 / 240));

  const running = sweeping && inView;
  useEffect(() => {
    if (!running) return undefined;
    let frame;
    let last = performance.now();
    const tick = (now) => {
      phase.current += Math.min(now - last, 100) * 0.0011;
      last = now;
      setAngle(240 * Math.sin(phase.current));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running]);

  const steerTo = (next) => {
    setSweeping(false);
    setAngle(next);
  };
  const toggleSweep = () => {
    // Carry on from the current angle, so the wheel does not jump.
    phase.current = Math.asin(Math.max(-1, Math.min(1, angle / 240)));
    setSweeping(!sweeping);
  };

  const type = types.find((t) => t.id === typeId);
  const state = steeringState(typeId, angle, speed);
  const signed = (value, digits) => {
    const text = value.toFixed(digits);
    return Number(text) === 0 ? (0).toFixed(digits) : text;
  };

  return (
    <div ref={ref}>
      <DemoLayout
        visual={
          <>
            <SteeringDrawing
              type={type}
              angle={angle}
              state={state}
              animated={!reducedMotion}
              onWheelDrag={(delta) => {
                setSweeping(false);
                setAngle((a) => Math.max(-MAX_ANGLE, Math.min(MAX_ANGLE, a + delta)));
              }}
            />
            <div className="mt-6">
              <Readouts
                items={[
                  { label: "Road wheel angle", value: `${signed(state.roadAngle, 1)}°` },
                  { label: "Rack travel", value: `${signed(state.rackTravel, 0)} mm` },
                  { label: "Steering ratio", value: `${state.ratio.toFixed(1)} : 1` },
                  { label: typeId === "sbw" ? "Actuator load" : "Motor assist", value: `${state.motorLoad.toFixed(0)}%` },
                ]}
              />
            </div>
          </>
        }
      >
        <Choices label="Steering type" options={types} value={typeId} onChange={setTypeId} />
        <p className="min-h-24 text-sm leading-6 text-navy-100">{type.text}</p>
        <Slider
          label="Steering wheel"
          display={`${signed(angle, 0)}°`}
          min={-MAX_ANGLE}
          max={MAX_ANGLE}
          value={Math.round(angle)}
          onChange={(e) => steerTo(Number(e.target.value))}
        />
        <Slider
          label="Vehicle speed"
          display={`${speed} km/h`}
          min={0}
          max={MAX_SPEED}
          step={5}
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
        />
        <div className="flex flex-wrap gap-3">
          <Button onClick={toggleSweep}>
            {sweeping ? <Pause size={16} /> : <Play size={16} />}
            {sweeping ? "Pause steering" : "Steer automatically"}
          </Button>
          <Button onClick={() => steerTo(0)}>Straight ahead</Button>
        </div>
      </DemoLayout>
    </div>
  );
}
