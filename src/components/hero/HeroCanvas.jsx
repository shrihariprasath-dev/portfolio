import { Canvas, useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

// A slowly floating circuit board: a QFP microcontroller in the middle,
// copper traces fanning out to vias, a few SMD parts, a crystal, a pin
// header, and signal pulses running along the traces.

const BOARD_W = 5;
const BOARD_D = 3.6;
const BOARD_T = 0.08;
const TOP = BOARD_T / 2;

const CHIP_HALF = 0.6;
const PINS_PER_SIDE = 7;
const PIN_PITCH = 0.14;

const COLORS = {
  board: "#10295a",
  boardEdge: "#1d3a72",
  trace: "#8fb6ff",
  pad: "#d8e3f5",
  chip: "#081226",
  metal: "#c9d4e6",
  pulse: "#ffffff",
  glow: "#4f8cff",
};

// Deterministic pseudo-random so the layout is the same on every render.
function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// Builds trace polylines (in board x/z coordinates) leaving each side of the chip.
function buildTraces() {
  const rand = seeded(42);
  const traces = [];
  const sides = [
    { axis: "x", sign: 1, reach: [1.7, 2.3] },
    { axis: "x", sign: -1, reach: [1.5, 1.9] },
    { axis: "z", sign: 1, reach: [1.2, 1.6] },
    { axis: "z", sign: -1, reach: [1.2, 1.6] },
  ];

  for (const side of sides) {
    for (let i = 0; i < PINS_PER_SIDE; i++) {
      const p = (i - (PINS_PER_SIDE - 1) / 2) * PIN_PITCH;
      const fan = p * 1.3;
      const out1 = CHIP_HALF + 0.12;
      const out2 = CHIP_HALF + 0.25 + rand() * 0.1;
      const out3 = out2 + Math.abs(fan);
      const end = side.reach[0] + rand() * (side.reach[1] - side.reach[0]);
      const local = [
        [out1, p],
        [out2, p],
        [out3, p + fan],
        [end, p + fan],
      ];
      const pts = local.map(([a, b]) =>
        side.axis === "x"
          ? new THREE.Vector3(a * side.sign, TOP + 0.002, b)
          : new THREE.Vector3(b, TOP + 0.002, a * side.sign),
      );
      traces.push(pts);
    }
  }
  return traces;
}

const TRACES = buildTraces();
const BOARD_BOX = new THREE.BoxGeometry(BOARD_W, BOARD_T, BOARD_D);

function pointAlong(points, lengths, total, t) {
  let d = t * total;
  for (let i = 0; i < lengths.length; i++) {
    if (d <= lengths[i] || i === lengths.length - 1) {
      const k = lengths[i] === 0 ? 0 : Math.min(d / lengths[i], 1);
      return points[i].clone().lerp(points[i + 1], k);
    }
    d -= lengths[i];
  }
  return points[points.length - 1].clone();
}

function Pulses({ traces }) {
  const refs = useRef([]);
  const data = useMemo(
    () =>
      traces.map((pts, i) => {
        const lengths = pts.slice(1).map((p, j) => p.distanceTo(pts[j]));
        return {
          pts,
          lengths,
          total: lengths.reduce((a, b) => a + b, 0),
          speed: 0.25 + ((i * 37) % 10) / 40,
          offset: ((i * 53) % 100) / 100,
          outward: i % 3 !== 0,
        };
      }),
    [traces],
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    data.forEach((d, i) => {
      const mesh = refs.current[i];
      if (!mesh) return;
      let u = (t * d.speed + d.offset) % 1;
      if (!d.outward) u = 1 - u;
      mesh.position.copy(pointAlong(d.pts, d.lengths, d.total, u));
      mesh.position.y += 0.015;
    });
  });

  return data.map((_, i) => (
    <mesh key={i} ref={(el) => (refs.current[i] = el)}>
      <sphereGeometry args={[0.028, 8, 8]} />
      <meshBasicMaterial color={COLORS.pulse} toneMapped={false} />
    </mesh>
  ));
}

function Via({ position }) {
  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[0.025, 0.05, 16]} />
      <meshStandardMaterial color={COLORS.pad} metalness={0.6} roughness={0.3} />
    </mesh>
  );
}

function Microcontroller() {
  const pins = [];
  for (let s = 0; s < 4; s++) {
    for (let i = 0; i < PINS_PER_SIDE; i++) {
      const p = (i - (PINS_PER_SIDE - 1) / 2) * PIN_PITCH;
      const r = CHIP_HALF + 0.06;
      const pos =
        s === 0 ? [r, p] : s === 1 ? [-r, p] : s === 2 ? [p, r] : [p, -r];
      const horizontal = s < 2;
      pins.push(
        <mesh key={`${s}-${i}`} position={[pos[0], TOP + 0.02, pos[1]]}>
          <boxGeometry args={horizontal ? [0.14, 0.03, 0.05] : [0.05, 0.03, 0.14]} />
          <meshStandardMaterial color={COLORS.metal} metalness={0.8} roughness={0.25} />
        </mesh>,
      );
    }
  }

  return (
    <group>
      <mesh position={[0, TOP + 0.08, 0]}>
        <boxGeometry args={[CHIP_HALF * 2, 0.14, CHIP_HALF * 2]} />
        <meshStandardMaterial color={COLORS.chip} roughness={0.55} metalness={0.2} />
      </mesh>
      {/* pin-1 marker and die outline */}
      <mesh position={[-0.42, TOP + 0.152, -0.42]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.05, 20]} />
        <meshBasicMaterial color={COLORS.trace} />
      </mesh>
      <mesh position={[0, TOP + 0.152, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.24, 0.26, 4, 1, Math.PI / 4]} />
        <meshBasicMaterial color={COLORS.glow} toneMapped={false} />
      </mesh>
      {pins}
    </group>
  );
}

function SmdPart({ position, rotation = 0, size = [0.22, 0.08, 0.11], body = "#d9c7a3" }) {
  const [w, h, d] = size;
  const cap = w * 0.22;
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh position={[0, TOP + h / 2, 0]}>
        <boxGeometry args={[w - cap * 2, h, d]} />
        <meshStandardMaterial color={body} roughness={0.6} />
      </mesh>
      {[-1, 1].map((k) => (
        <mesh key={k} position={[k * (w / 2 - cap / 2), TOP + h / 2, 0]}>
          <boxGeometry args={[cap, h * 1.02, d * 1.02]} />
          <meshStandardMaterial color={COLORS.metal} metalness={0.85} roughness={0.2} />
        </mesh>
      ))}
    </group>
  );
}

function Crystal({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, TOP + 0.07, 0]}>
        <capsuleGeometry args={[0.09, 0.28, 6, 16]} />
        <meshStandardMaterial color={COLORS.metal} metalness={0.9} roughness={0.15} />
      </mesh>
    </group>
  );
}

function PinHeader({ x, count = 8 }) {
  const pitch = 0.2;
  return (
    <group>
      <mesh position={[x, TOP + 0.05, 0]}>
        <boxGeometry args={[0.18, 0.1, pitch * count]} />
        <meshStandardMaterial color="#0a0f1c" roughness={0.7} />
      </mesh>
      {Array.from({ length: count }, (_, i) => (
        <mesh key={i} position={[x, TOP + 0.2, (i - (count - 1) / 2) * pitch]}>
          <boxGeometry args={[0.04, 0.3, 0.04]} />
          <meshStandardMaterial color="#e3c27a" metalness={0.9} roughness={0.2} />
        </mesh>
      ))}
    </group>
  );
}

function MountingHole({ position }) {
  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[0.08, 0.14, 24]} />
      <meshStandardMaterial color={COLORS.pad} metalness={0.7} roughness={0.3} />
    </mesh>
  );
}

function CircuitBoard({ scale }) {
  const group = useRef();
  const traces = TRACES;
  const hx = BOARD_W / 2 - 0.22;
  const hz = BOARD_D / 2 - 0.22;

  // Cursor (or touch) position across the whole window, -1..1 on each axis.
  const pointer = useRef({ x: 0, y: 0 });
  const tilt = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onLeave = () => {
      pointer.current.x = 0;
      pointer.current.y = 0;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    if (!group.current) return;
    // Ease toward the cursor so the board follows smoothly.
    const k = 1 - Math.exp(-delta * 4);
    tilt.current.x += (pointer.current.y * 0.35 - tilt.current.x) * k;
    tilt.current.y += (pointer.current.x * 0.6 - tilt.current.y) * k;
    group.current.rotation.x = 0.85 + tilt.current.x + Math.sin(t * 0.5) * 0.04;
    group.current.rotation.y = tilt.current.y + Math.sin(t * 0.25) * 0.12;
    group.current.rotation.z = Math.sin(t * 0.3) * 0.03;
    group.current.position.y = Math.sin(t * 0.8) * 0.08;
  });

  return (
    <group ref={group} scale={scale}>
      {/* board and its glowing outline */}
      <mesh>
        <boxGeometry args={[BOARD_W, BOARD_T, BOARD_D]} />
        <meshStandardMaterial color={COLORS.board} roughness={0.7} metalness={0.1} />
      </mesh>
      <lineSegments>
        <edgesGeometry args={[BOARD_BOX]} />
        <lineBasicMaterial color={COLORS.glow} />
      </lineSegments>

      {traces.map((pts, i) => (
        <Line key={i} points={pts} color={COLORS.trace} lineWidth={1.4} transparent opacity={0.85} />
      ))}
      {traces.map((pts, i) => (
        <Via key={i} position={pts[pts.length - 1].clone().setY(TOP + 0.003)} />
      ))}
      <Pulses traces={traces} />

      <Microcontroller />

      {/* decoupling caps and resistors */}
      <SmdPart position={[1.05, 0, 1.05]} rotation={Math.PI / 4} />
      <SmdPart position={[-1.05, 0, 1.05]} rotation={-Math.PI / 4} />
      <SmdPart position={[1.05, 0, -1.05]} rotation={-Math.PI / 4} body="#1b1b1f" />
      <SmdPart position={[-1.05, 0, -1.05]} rotation={Math.PI / 4} body="#1b1b1f" />
      <SmdPart position={[2.0, 0, 1.45]} body="#1b1b1f" />
      <SmdPart position={[2.0, 0, -1.45]} />

      <Crystal position={[-1.55, 0, 1.35]} />
      <PinHeader x={-hx + 0.05} />
      {[
        [hx, hz],
        [hx, -hz],
        [-hx, hz],
        [-hx, -hz],
      ].map(([x, z]) => (
        <MountingHole key={`${x}-${z}`} position={[x, TOP + 0.003, z]} />
      ))}
    </group>
  );
}

// Generated once at module load so renders stay pure.
const PARTICLE_POSITIONS = (() => {
  const rand = seeded(7);
  const points = new Float32Array(450);
  for (let i = 0; i < points.length; i++) {
    points[i] = (rand() - 0.5) * 15;
  }
  return points;
})();

function Particles() {
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={PARTICLE_POSITIONS.length / 3}
          array={PARTICLE_POSITIONS}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#8fb6ff" />
    </points>
  );
}

export default function HeroCanvas({ compact = false }) {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0.4, 6], fov: 45 }} dpr={compact ? [1, 1.5] : [1, 2]}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 6, 5]} intensity={1.6} />
        <pointLight position={[-4, 2, 3]} intensity={12} color="#4f8cff" />
        <CircuitBoard scale={compact ? 0.95 : 0.72} />
        <Particles />
      </Canvas>
    </div>
  );
}
