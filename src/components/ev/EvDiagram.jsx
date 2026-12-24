import { ACTIVE, BLOCKS } from "./evSystem";

function Block({ id, view, on, picked, onPick }) {
  const [x, y, w, h] = view.blocks[id];
  const lines = view.names[id] ?? [BLOCKS[id].name];
  const round = w === h; // the motor sits inside the wheel
  const lineHeight = view.font * 1.15;
  const middle = y + h / 2 - ((lines.length - 1) * lineHeight) / 2;
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={BLOCKS[id].name}
      aria-pressed={picked}
      onClick={() => onPick(id)}
      onKeyDown={(e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        onPick(id);
      }}
      className="group cursor-pointer outline-none"
    >
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={round ? w / 2 : 10}
        strokeWidth={picked ? 6 : 2.5}
        className={`transition-colors duration-300 group-focus-visible:stroke-amber-300 ${
          on ? "fill-white stroke-white" : "fill-navy-800 stroke-accent-light/70 group-hover:fill-navy-700"
        } ${picked ? "stroke-accent-light" : ""}`}
      />
      <text
        textAnchor="middle"
        fontSize={view.font}
        className={`select-none font-semibold transition-colors duration-300 ${on ? "fill-navy-900" : "fill-white"}`}
      >
        {lines.map((line, i) => (
          <tspan key={line} x={x + w / 2} y={middle + i * lineHeight} dominantBaseline="central">
            {line}
          </tspan>
        ))}
      </text>
    </g>
  );
}

function Label({ at: [x, y, anchor], size, children }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} className="fill-white font-semibold">
      {children}
    </text>
  );
}

// The complete system drawn on the car. Solid links carry power, dotted ones carry signals.
export default function EvDiagram({ view, mode, picked, onPick, className }) {
  const active = ACTIVE[mode.id];
  const isOn = (id) => id === "vcu" || active.includes(id);
  const talking = mode.id === "charge" || mode.id === "v2g";

  return (
    <svg
      viewBox={view.viewBox}
      className={`h-auto w-full ${className}`}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="group"
      aria-label="Block diagram of an electric vehicle, drawn on the car"
    >
      <path d={view.body} className="fill-navy-900 stroke-accent-light" strokeWidth="4" />
      {view.details.map((d) => (
        <path key={d} d={d} className="stroke-accent-light/35" strokeWidth="3" />
      ))}
      {view.wheels.map((wheel) =>
        wheel.r ? (
          <circle key={wheel.cx} {...wheel} className="fill-navy-950 stroke-accent-light" strokeWidth="6" />
        ) : (
          <rect key={`${wheel.x}${wheel.y}`} x={wheel.x} y={wheel.y} width={wheel.w} height={wheel.h} rx="6" className="fill-navy-950 stroke-accent-light" strokeWidth="2.5" />
        )
      )}

      {view.signals.map((d) => (
        <path key={d} d={d} className="stroke-navy-200" strokeWidth="2.5" strokeDasharray="1 7" />
      ))}
      <path
        d={view.v2x}
        className={`transition-colors duration-300 ${talking ? "lab-flow stroke-white" : "stroke-white/50"}`}
        strokeWidth="3.5"
        strokeDasharray="2 14"
      />
      <Label at={view.v2xLabel} size={view.font}>V2X</Label>

      {Object.entries(view.links).map(([id, d]) => {
        const direction = mode.flow[id];
        return (
          <g key={id}>
            <path d={d} className={direction ? "stroke-accent" : "stroke-accent-light/45"} strokeWidth="6" />
            {direction && (
              <path
                d={d}
                className="lab-flow stroke-white"
                strokeWidth="6"
                strokeDasharray="4 12"
                style={direction < 0 ? { animationDirection: "reverse" } : undefined}
              />
            )}
          </g>
        );
      })}
      <path d={view.bus} className="stroke-accent-light" strokeWidth="9" />
      <Label at={view.busLabel} size={view.font * 0.9}>DC bus</Label>

      {Object.keys(view.blocks).map((id) => (
        <Block key={id} id={id} view={view} on={isOn(id)} picked={picked === id} onPick={onPick} />
      ))}
    </svg>
  );
}
