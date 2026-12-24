// Side view of a generic electric car. The parts that belong to the chosen
// subject light up. It shows where a subject sits in a car, not a real design.

const CELLS = Array.from({ length: 10 }, (_, i) => 316 + i * 29);
const WHEELS = [262, 654];

export default function EvCar({ subject }) {
  // Fill and stroke for a part, lit when its subject is chosen.
  const lit = (...ids) => ids.includes(subject);
  const part = (...ids) =>
    `transition-colors duration-300 ${lit(...ids) ? "fill-white stroke-white" : "fill-navy-800 stroke-accent-light/70"}`;
  const wire = (...ids) => `transition-colors duration-300 ${lit(...ids) ? "stroke-white" : "stroke-accent-light/50"}`;
  const mark = (...ids) => (lit(...ids) ? "stroke-navy-800" : "stroke-accent-light");
  const whole = lit("vehicle");

  return (
    <svg
      viewBox="0 0 860 400"
      className="h-auto w-full"
      fill="none"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label="Side view of an electric car with the parts of the chosen subject lit up"
    >
      <path d="M20 352H840" className="stroke-white/50" />

      {/* charging station, cable and V2X link */}
      <rect x="36" y="176" width="66" height="176" rx="12" className={part("charging")} />
      <rect x="50" y="192" width="38" height="28" rx="5" className={mark("charging")} />
      <path d="M72 240L60 264H78L66 290" className={mark("charging")} />
      <path d="M102 270C150 330 128 214 184 226" className={wire("charging")} strokeWidth="6" />
      {lit("charging") && (
        <>
          <path d="M102 270C150 330 128 214 184 226" className="lab-flow stroke-navy-900" strokeWidth="6" strokeDasharray="4 12" />
          <path d="M50 150a27 27 0 0 1 38 0M36 134a47 47 0 0 1 66 0M22 118a67 67 0 0 1 94 0" className="stroke-white" />
          <path d="M422 74a27 27 0 0 1 38 0M408 58a47 47 0 0 1 66 0M394 42a67 67 0 0 1 94 0" className="stroke-white" />
        </>
      )}

      {/* body */}
      <path
        d="M190 304C178 302 174 290 174 268C174 228 192 212 236 204L312 146C340 126 372 118 414 118H510C552 118 584 128 616 150L676 194C742 202 778 216 784 258C787 288 782 304 764 304Z"
        className={`transition-colors duration-300 ${whole ? "fill-white/30 stroke-white" : "fill-navy-900 stroke-accent-light"}`}
        strokeWidth={whole ? 7 : 4}
      />
      <path
        d="M330 196L362 162C374 150 388 146 408 146H452V196ZM474 146H508C540 146 560 154 580 168L616 196H474Z"
        className={`transition-colors duration-300 ${whole ? "fill-white stroke-white" : "fill-navy-700 stroke-accent-light/70"}`}
      />
      <circle cx="184" cy="226" r="8" className={part("charging")} />

      {/* high-voltage wiring */}
      <path d="M316 280H296V238H284" className={wire("inverter")} />
      <path d="M606 280H628V238H640" className={wire("storage")} />

      {/* battery pack in the floor */}
      <rect x="306" y="258" width="308" height="42" rx="8" className={part("battery", "storage")} />
      {CELLS.map((x) => (
        <path key={x} d={`M${x + 8} 268V290`} className={mark("battery", "storage")} strokeWidth="7" />
      ))}

      {/* power capacitor and fuel cell, in the front bay */}
      <rect x="642" y="216" width="34" height="38" rx="6" className={part("storage")} />
      <path d="M650 235H655M663 235H668M655 225V245M663 225V245" className={mark("storage")} strokeWidth="3" />
      <rect x="686" y="216" width="52" height="38" rx="6" className={part("storage")} />
      <path d="M698 225V245M707 225V245M717 225V245M726 225V245" className={mark("storage")} strokeWidth="3" />

      {/* inverter above the rear axle */}
      <rect x="226" y="218" width="58" height="36" rx="6" className={part("inverter")} />
      <path d="M236 236C242 222 249 222 255 236S268 250 274 236" className={mark("inverter")} strokeWidth="3" />

      {/* wheels, with the motor on the rear axle */}
      {WHEELS.map((x) => (
        <g key={x}>
          <circle cx={x} cy="304" r="46" className={`transition-colors duration-300 fill-navy-950 ${whole ? "stroke-white" : "stroke-accent-light"}`} strokeWidth="6" />
          <circle cx={x} cy="304" r="9" className="fill-accent-light" />
        </g>
      ))}
      <circle cx="262" cy="304" r="28" className={part("motor", "monitoring")} />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <path key={a} d="M262 283V292" transform={`rotate(${a} 262 304)`} className={mark("motor", "monitoring")} strokeWidth="6" />
      ))}
      <circle cx="262" cy="304" r="7" className={lit("motor", "monitoring") ? "fill-navy-800" : "fill-accent-light"} />

      {/* sound around the motor */}
      {lit("monitoring") && (
        <path d="M206 262a70 70 0 0 0 0 84M318 262a70 70 0 0 1 0 84M336 246a96 96 0 0 1 14 96" className="stroke-white" strokeWidth="5" />
      )}
    </svg>
  );
}
