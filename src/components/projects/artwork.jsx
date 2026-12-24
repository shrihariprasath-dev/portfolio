// Line illustrations for the project cards. They show the subject only, never a real design.

const frame = {
  viewBox: "0 0 400 240",
  preserveAspectRatio: "xMidYMid slice",
  className: "h-full w-full",
  "aria-hidden": true,
  fill: "none",
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function EvArt() {
  return (
    <svg {...frame} viewBox="0 0 640 300">
      <defs>
        <linearGradient id="ev-beam" x1="0" x2="1">
          <stop offset="0" stopColor="#cfe0ff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#cfe0ff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ev-body" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#8fb6ff" />
          <stop offset="1" stopColor="#2a5fd0" />
        </linearGradient>
      </defs>
      {/* hills */}
      <path d="M0 210C90 150 150 170 230 190S400 120 480 150 600 190 640 170V300H0Z" fill="#132a57" />
      <path d="M0 222H640V300H0Z" fill="#06112a" />
      <path d="M0 262H640" stroke="#8fb6ff" strokeWidth="4" strokeDasharray="26 22" className="road-flow" />
      <path d="M470 192L640 160V240L470 206Z" fill="url(#ev-beam)" />
      {/* car, facing right */}
      <path
        d="M146 214C138 214 134 208 134 198C134 178 146 170 172 166L214 134C226 125 242 121 264 121H326C348 121 364 127 380 139L412 164C448 168 474 176 478 196C480 208 476 214 466 214Z"
        fill="url(#ev-body)"
      />
      <path d="M232 163L250 142C255 137 262 135 270 135H296V163ZM310 135H326C342 135 352 139 362 147L381 163H310Z" fill="#06112a" />
      <path d="M452 184H474" stroke="#fff" strokeWidth="6" />
      <path d="M136 188H150" stroke="#fff" strokeWidth="5" opacity="0.7" />
      <path d="M306 174L292 192H304L298 208L316 188H304Z" fill="#fff" />
      {[204, 408].map((x) => (
        <g key={x}>
          <circle cx={x} cy="214" r="29" fill="#06112a" stroke="#cfe0ff" strokeWidth="5" />
          <circle cx={x} cy="214" r="9" fill="#8fb6ff" />
        </g>
      ))}
    </svg>
  );
}

export function LayersArt() {
  const slab = (y, top, side) => (
    <g key={y}>
      <path d={`M70 ${y}V${y + 16}L200 ${y + 66}L330 ${y + 16}V${y}L200 ${y + 50}Z`} fill={side} />
      <path d={`M200 ${y - 50}L330 ${y}L200 ${y + 50}L70 ${y}Z`} fill={top} />
    </g>
  );
  return (
    <svg {...frame}>
      {slab(158, "#1d3a72", "#0b1c3d")}
      {slab(128, "#2a4c8d", "#132a57")}
      {slab(98, "#4f8cff", "#2a5fd0")}
      {slab(68, "#eef3fb", "#b3c7ea")}
      <path d="M160 68L200 53L240 68L200 83Z" fill="#4f8cff" />
      <path d="M200 68V6" stroke="#fff" strokeWidth="3" strokeDasharray="5 11" className="lab-flow" />
    </svg>
  );
}

export function SteeringArt() {
  return (
    <svg {...frame}>
      <path d="M200 100V190" stroke="#b3c7ea" strokeWidth="12" />
      <path d="M62 200H338" stroke="#84a3d9" strokeWidth="10" />
      <path d="M130 200H270" stroke="#eef3fb" strokeWidth="18" strokeLinecap="butt" strokeDasharray="6 5" />
      {[48, 352].map((x) => (
        <rect key={x} x={x - 14} y="158" width="28" height="84" rx="8" fill="#06112a" stroke="#b3c7ea" strokeWidth="4" transform={`rotate(16 ${x} 200)`} />
      ))}
      <g transform="rotate(-24 200 92)" stroke="#fff">
        <circle cx="200" cy="92" r="70" strokeWidth="15" />
        <path d="M133 92H267M200 92V160" strokeWidth="13" />
        <circle cx="200" cy="92" r="20" fill="#4f8cff" strokeWidth="6" />
      </g>
    </svg>
  );
}

export function LockArt() {
  const pins = [70, 95, 120, 145, 170];
  return (
    <svg {...frame}>
      {pins.map((p) => (
        <path key={p} d={`M20 ${p}H112M288 ${p}H380`} stroke="#5a80c4" strokeWidth="5" />
      ))}
      {[150, 175, 200, 225, 250].map((x) => (
        <path key={x} d={`M${x} 0V32M${x} 208V240`} stroke="#5a80c4" strokeWidth="5" />
      ))}
      <path d="M20 120H112" stroke="#fff" strokeWidth="5" strokeDasharray="5 11" className="lab-flow" />
      <rect x="112" y="32" width="176" height="176" rx="16" fill="#0b1c3d" stroke="#8fb6ff" strokeWidth="4" />
      <path d="M172 112V92A28 28 0 0 1 228 92V112" stroke="#fff" strokeWidth="11" />
      <rect x="154" y="110" width="92" height="66" rx="12" fill="#4f8cff" />
      <path d="M200 134V152" stroke="#fff" strokeWidth="10" />
    </svg>
  );
}

export function ChassisArt() {
  return (
    <svg {...frame}>
      <path d="M22 206C120 206 236 196 300 150S372 70 390 20" stroke="#2a4c8d" strokeWidth="3" strokeDasharray="8 10" />
      <g transform="rotate(-10 200 120)">
        <rect x="74" y="66" width="252" height="108" rx="44" fill="#132a57" stroke="#8fb6ff" strokeWidth="4" />
        <path d="M128 60V180M272 60V180M128 120H272" stroke="#b3c7ea" strokeWidth="6" />
        {[
          [128, 0],
          [272, -20],
        ].map(([x, r]) =>
          [54, 186].map((y) => (
            <g key={`${x}${y}`} transform={`rotate(${r} ${x} ${y})`}>
              <rect x={x - 29} y={y - 12} width="58" height="24" rx="8" fill="#06112a" stroke="#fff" strokeWidth="4" />
            </g>
          ))
        )}
        <circle cx="200" cy="120" r="24" fill="#4f8cff" />
        <path d="M200 108V132M188 120H212" stroke="#fff" strokeWidth="4" />
      </g>
    </svg>
  );
}

export function PipelineArt() {
  return (
    <svg {...frame}>
      <path d="M0 150H400" stroke="#3a62ab" strokeWidth="6" />
      <path d="M70 150C110 150 100 70 150 70H220C270 70 260 150 300 150" stroke="#8fb6ff" strokeWidth="6" />
      <path d="M0 150H70C110 150 100 70 150 70H220C270 70 260 150 300 150H400" stroke="#fff" strokeWidth="6" strokeDasharray="5 11" className="lab-flow" />
      {[
        [70, 150],
        [160, 70],
        [212, 70],
        [185, 150],
      ].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="14" fill="#06112a" stroke="#b3c7ea" strokeWidth="6" />
      ))}
      <circle cx="308" cy="150" r="32" fill="#4f8cff" />
      <path d="M293 151L304 162L324 140" stroke="#fff" strokeWidth="7" />
    </svg>
  );
}

export function SolarArt() {
  return (
    <svg {...frame}>
      <circle cx="318" cy="66" r="34" fill="#eef3fb" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <path key={a} d="M318 18V6" stroke="#eef3fb" strokeWidth="6" transform={`rotate(${a} 318 66)`} />
      ))}
      <path d="M150 176V214M110 214H190" stroke="#84a3d9" strokeWidth="8" />
      <path d="M88 54H244L212 176H36Z" fill="#2a5fd0" stroke="#eef3fb" strokeWidth="5" />
      <path d="M140 54L95 176M192 54L153 176M74 95H233M58 136H222" stroke="#b3c7ea" strokeWidth="3" />
      <path d="M216 196C234 160 252 160 270 196S306 232 324 196S360 160 378 196" stroke="#fff" strokeWidth="6" />
    </svg>
  );
}

export function TowerArt() {
  return (
    <svg {...frame}>
      <path d="M0 214L96 128L168 186L268 92L400 206V240H0Z" fill="#132a57" />
      <path d="M0 226H400V240H0Z" fill="#06112a" />
      {/* mobile tower on the hill */}
      <path d="M246 116L268 22L290 116M251 94H285M256 72H280M261 50H275M251 94L280 72M285 94L256 72" stroke="#eef3fb" strokeWidth="5" />
      <path d="M244 12a26 26 0 0 0 0 30M292 12a26 26 0 0 1 0 30M228 2a44 44 0 0 0 0 50M308 2a44 44 0 0 1 0 50" stroke="#8fb6ff" strokeWidth="4" />
      {/* solar panel */}
      <path d="M104 178V226" stroke="#84a3d9" strokeWidth="7" />
      <path d="M66 126H162L142 182H46Z" fill="#2a5fd0" stroke="#eef3fb" strokeWidth="5" />
      <path d="M98 126L78 182M130 126L110 182M56 154H152" stroke="#b3c7ea" strokeWidth="3" />
      <path d="M104 206H268V120" stroke="#5a80c4" strokeWidth="5" />
      <path d="M104 206H268V120" stroke="#fff" strokeWidth="5" strokeDasharray="5 11" className="lab-flow" />
    </svg>
  );
}

export function StabilizerArt() {
  return (
    <svg {...frame}>
      {/* an uneven supply goes in, a steady one comes out */}
      <path d="M8 120C18 40 28 40 38 120S58 156 68 120S88 14 98 120S116 176 126 120" stroke="#8fb6ff" strokeWidth="6" />
      <path d="M274 120C284 72 294 72 304 120S324 168 334 120S354 72 364 120S384 168 394 120" stroke="#fff" strokeWidth="6" />
      <rect x="126" y="34" width="148" height="172" rx="16" fill="#0b1c3d" stroke="#b3c7ea" strokeWidth="5" />
      <path d="M152 106A48 48 0 0 1 248 106Z" fill="#132a57" stroke="#8fb6ff" strokeWidth="4" />
      <path d="M200 104V72" stroke="#fff" strokeWidth="6" />
      {[160, 200, 240].map((x) => (
        <circle key={x} cx={x} cy="140" r="9" fill="#4f8cff" />
      ))}
      <path d="M156 172H244M156 186H244" stroke="#5a80c4" strokeWidth="5" />
    </svg>
  );
}

export function FleetArt() {
  return (
    <svg {...frame}>
      {[86, 200, 314].map((x) => (
        <g key={x}>
          <path d={`M${x} 160V128H200V92`} stroke="#5a80c4" strokeWidth="5" />
          <path d={`M${x} 160V128H200V92`} stroke="#fff" strokeWidth="5" strokeDasharray="5 11" className="lab-flow" />
          <rect x={x - 34} y="152" width="68" height="76" rx="10" fill="#0b1c3d" stroke="#b3c7ea" strokeWidth="4" />
          <rect x={x - 20} y="166" width="40" height="18" rx="4" fill="#4f8cff" />
          <path d={`M${x - 18} 202H${x + 18}M${x - 18} 213H${x + 18}`} stroke="#5a80c4" strokeWidth="4" />
        </g>
      ))}
      <path d="M150 96A30 30 0 0 1 152 38A46 46 0 0 1 238 34A32 32 0 0 1 250 96Z" fill="#eef3fb" />
      <path d="M170 70H186L194 54L206 84L214 70H230" stroke="#2a5fd0" strokeWidth="6" />
    </svg>
  );
}

export function SdvArt() {
  return (
    <svg {...frame}>
      <path d="M104 64H262C316 64 344 92 344 138S316 212 262 212H104C76 212 62 190 62 138S76 64 104 64Z" fill="#132a57" stroke="#8fb6ff" strokeWidth="4" />
      {[
        [118, 94],
        [118, 182],
        [280, 94],
        [280, 182],
      ].map(([x, y]) => (
        <g key={`${x}${y}`}>
          <path d={`M200 138V${y}H${x}`} stroke="#5a80c4" strokeWidth="5" />
          <path d={`M200 138V${y}H${x}`} stroke="#fff" strokeWidth="5" strokeDasharray="5 11" className="lab-flow" />
          <rect x={x - 17} y={y - 13} width="34" height="26" rx="6" fill="#06112a" stroke="#b3c7ea" strokeWidth="4" />
        </g>
      ))}
      <rect x="168" y="112" width="64" height="52" rx="10" fill="#4f8cff" stroke="#fff" strokeWidth="4" />
      {/* the update arriving over the air */}
      <path d="M200 100V54" stroke="#fff" strokeWidth="4" strokeDasharray="2 9" />
      <path d="M174 48A20 20 0 0 1 176 12A30 30 0 0 1 230 14A18 18 0 0 1 230 48Z" fill="#eef3fb" />
    </svg>
  );
}
