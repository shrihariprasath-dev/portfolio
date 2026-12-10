import { Canvas, useFrame } from "@react-three/fiber";
import { Html, Line } from "@react-three/drei";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { AWARDS, CAREER, EDUCATION, MCU_FAMILIES, PERIPHERALS } from "./pcbData";

// A detailed, floating circuit board that tells the career story:
// U1 -> U5 are the roles in order, wired by buses with signals flowing toward
// the main controller (current role). Peripherals are skill areas, the bottom
// row holds education and award LEDs. Hover (or tap) a part for details;
// otherwise the board walks through the career chips on its own.

const BOARD_W = 6.8;
const BOARD_D = 4.6;
const BOARD_T = 0.08;
const TOP = BOARD_T / 2;
const PIN_PITCH = 0.1;

const C = {
  board: "#0f2756",
  silk: "#e8eef8",
  trace: "#7fa6ee",
  power: "#5f87d6",
  pad: "#d8e3f5",
  chip: "#0a1222",
  mainChip: "#070d1a",
  marking: "#8d9bb3",
  metal: "#c9d4e6",
  gold: "#e3c27a",
  glow: "#4f8cff",
  pulse: "#ffffff",
};

// ---------------------------------------------------------------- helpers

const xz = (x, z, y = TOP + 0.002) => new THREE.Vector3(x, y, z);

// Octilinear route: a short straight stub, then straight + 45° into the target.
// `vertical` decides whether the route leaves along z (true) or along x.
function route(a, b, vertical = true, stub = 0.12) {
  const [ax, az] = vertical ? a : [a[1], a[0]];
  const [bx, bz] = vertical ? b : [b[1], b[0]];
  const sz = Math.sign(bz - az) || 1;
  const sx = Math.sign(bx - ax) || 1;
  const p1 = [ax, az + sz * stub];
  const dz = bz - p1[1];
  const dx = bx - ax;
  const p2 = Math.abs(dz) >= Math.abs(dx) ? [ax, bz - sz * Math.abs(dx)] : [bx - sx * Math.abs(dz), p1[1]];
  const pts = [[ax, az], p1, p2, [bx, bz]];
  return pts.map(([u, v]) => (vertical ? xz(u, v) : xz(v, u)));
}

// Career bus between two chips: leaves A's right side, jogs 45°, enters B's left side.
function bus(A, B, offset) {
  const ax = A.pos[0] + A.size / 2 + 0.08;
  const bx = B.pos[0] - B.size / 2 - 0.08;
  const az = A.pos[1] + offset;
  const bz = B.pos[1] + offset;
  const m = (ax + bx) / 2;
  const dz = Math.abs(bz - az) / 2;
  return [xz(ax, az), xz(m - dz, az), xz(m + dz, bz), xz(bx, bz)];
}

function labelTexture(lines, wPx, hPx, align, color, weight) {
  const canvas = document.createElement("canvas");
  canvas.width = wPx;
  canvas.height = hPx;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = color;
  ctx.textBaseline = "middle";
  ctx.textAlign = align;
  const lineH = hPx / lines.length;
  lines.forEach((text, i) => {
    let fs = lineH * 0.78;
    ctx.font = `${weight} ${fs}px Arial, Helvetica, sans-serif`;
    const w = ctx.measureText(text).width;
    if (w > wPx * 0.96) {
      fs *= (wPx * 0.96) / w;
      ctx.font = `${weight} ${fs}px Arial, Helvetica, sans-serif`;
    }
    const x = align === "left" ? 2 : align === "right" ? wPx - 2 : wPx / 2;
    ctx.fillText(text, x, lineH * (i + 0.5));
  });
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Flat text printed on the board (silkscreen) or on a chip (laser marking).
function Label({ lines, position, width, height, align = "center", color = C.silk, weight = 700, y = TOP + 0.003 }) {
  const key = lines.join("|");
  const tex = useMemo(() => {
    const ppu = 360;
    return labelTexture(
      key.split("|"),
      Math.min(2048, Math.round(width * ppu)),
      Math.round(height * ppu),
      align,
      color,
      weight,
    );
  }, [key, width, height, align, color, weight]);
  useEffect(() => () => tex.dispose(), [tex]);
  const ox = align === "left" ? width / 2 : align === "right" ? -width / 2 : 0;
  return (
    <mesh position={[position[0] + ox, y, position[1]]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

// One instanced mesh for many boxes that share a material.
function Boxes({ boxes, color, metalness = 0.2, roughness = 0.6 }) {
  const ref = useRef();
  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    boxes.forEach((b, i) => {
      e.set(0, b.r ?? 0, 0);
      q.setFromEuler(e);
      m.compose(new THREE.Vector3(...b.p), q, new THREE.Vector3(...b.s));
      ref.current.setMatrixAt(i, m);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  }, [boxes]);
  return (
    <instancedMesh ref={ref} args={[null, null, boxes.length]}>
      <boxGeometry />
      <meshStandardMaterial color={color} metalness={metalness} roughness={roughness} />
    </instancedMesh>
  );
}

function rect(x, z, w, d) {
  return [
    xz(x - w / 2, z - d / 2),
    xz(x + w / 2, z - d / 2),
    xz(x + w / 2, z + d / 2),
    xz(x - w / 2, z + d / 2),
    xz(x - w / 2, z - d / 2),
  ];
}

// ---------------------------------------------------------------- layout (static)

function buildLayout() {
  const traces = []; // { pts, width, color, pulse: 1 | -1 | 0 }
  const pins = [];
  const goldPins = [];
  const capsTan = [];
  const capsDark = [];
  const capEnds = [];

  const byId = Object.fromEntries(CAREER.map((c) => [c.id, c]));

  // Pins for QFP (4 sides) and SOIC (2 sides) packages.
  const qfpPins = (x, z, w, d) => {
    const nx = Math.max(3, Math.floor(w / PIN_PITCH) - 1);
    const nz = Math.max(3, Math.floor(d / PIN_PITCH) - 1);
    for (let i = 0; i < nx; i++) {
      const px = x + (i - (nx - 1) / 2) * PIN_PITCH;
      pins.push({ p: [px, TOP + 0.015, z - d / 2 - 0.04], s: [0.04, 0.025, 0.1] });
      pins.push({ p: [px, TOP + 0.015, z + d / 2 + 0.04], s: [0.04, 0.025, 0.1] });
    }
    for (let i = 0; i < nz; i++) {
      const pz = z + (i - (nz - 1) / 2) * PIN_PITCH;
      pins.push({ p: [x - w / 2 - 0.04, TOP + 0.015, pz], s: [0.1, 0.025, 0.04] });
      pins.push({ p: [x + w / 2 + 0.04, TOP + 0.015, pz], s: [0.1, 0.025, 0.04] });
    }
  };
  const soicPins = (x, z, w, d) => {
    const n = Math.max(2, Math.floor(w / 0.12));
    for (let i = 0; i < n; i++) {
      const px = x + (i - (n - 1) / 2) * 0.12;
      pins.push({ p: [px, TOP + 0.02, z - d / 2 - 0.04], s: [0.045, 0.035, 0.1] });
      pins.push({ p: [px, TOP + 0.02, z + d / 2 + 0.04], s: [0.045, 0.035, 0.1] });
    }
  };
  const passive = (x, z, r = 0, dark = false, len = 0.16) => {
    const w = 0.08;
    (dark ? capsDark : capsTan).push({ p: [x, TOP + 0.035, z], s: [len * 0.6, 0.06, w], r });
    const dx = Math.cos(r) * len * 0.38;
    const dz = -Math.sin(r) * len * 0.38;
    capEnds.push({ p: [x + dx, TOP + 0.035, z + dz], s: [len * 0.2, 0.062, w * 1.02], r });
    capEnds.push({ p: [x - dx, TOP + 0.035, z - dz], s: [len * 0.2, 0.062, w * 1.02], r });
  };

  CAREER.forEach((c) => {
    qfpPins(c.pos[0], c.pos[1], c.size, c.size);
    passive(c.pos[0] + c.size / 2 + 0.16, c.pos[1] - c.size / 2 - 0.14, Math.PI / 4, false);
  });
  PERIPHERALS.forEach((p) => {
    soicPins(p.pos[0], p.pos[1], p.size[0], p.size[1]);
    if (p.id !== "U10") passive(p.pos[0] + p.size[0] / 2 + 0.14, p.pos[1], Math.PI / 2, p.id === "U7");
  });
  EDUCATION.forEach((e) => soicPins(e.pos[0], e.pos[1], 0.46, 0.26));

  // Career buses: three lines each, signals flow toward the newest role.
  for (let i = 0; i < CAREER.length - 1; i++) {
    [-0.1, 0, 0.1].forEach((o) => traces.push({ pts: bus(CAREER[i], CAREER[i + 1], o), pulse: 1 }));
  }

  // Skill peripherals.
  const U3 = byId.U3;
  const U4 = byId.U4;
  const U5 = byId.U5;
  const top = (c, dx) => [c.pos[0] + dx, c.pos[1] - c.size / 2 - 0.09];
  const bottomOf = (p, dx) => [p.pos[0] + dx, p.pos[1] + p.size[1] / 2 + 0.09];
  const [U6, U7, U8, U9, U10] = PERIPHERALS;
  [-0.25, -0.15, -0.05].forEach((d, i) =>
    traces.push({ pts: route(top(U3, d), bottomOf(U6, 0.12 * (i - 1)), true), pulse: -1 }),
  );
  [-0.2, -0.1].forEach((d, i) =>
    traces.push({ pts: route(top(U4, d), bottomOf(U7, 0.12 * (i + 0.5)), true), pulse: -1 }),
  );
  [-0.45, -0.35, -0.25].forEach((d, i) =>
    traces.push({ pts: route(top(U5, d), bottomOf(U8, 0.12 * (i - 1)), true), pulse: -1 }),
  );
  [0.05, 0.15].forEach((d, i) =>
    traces.push({ pts: route(top(U5, d), bottomOf(U9, 0.12 * (i - 0.5)), true), pulse: -1 }),
  );

  // U5 -> down the right edge -> CAN transceiver -> vehicle connector J1.
  [0.25, 0.35].forEach((dz, i) => {
    const sx = U5.pos[0] + U5.size / 2 + 0.09;
    const ex = 3.05 + i * 0.1;
    const z0 = U5.pos[1] + dz;
    const tz = U10.pos[1] - U10.size[1] / 2 - 0.09;
    const tx = U10.pos[0] + (i ? 0.06 : -0.06);
    const rz = 1.22 + i * 0.05;
    traces.push({ pts: [xz(sx, z0), xz(ex, z0), xz(ex, rz), xz(tx, rz), xz(tx, tz)], pulse: 1 });
  });
  [-0.06, 0.06].forEach((dx, i) => {
    const x = U10.pos[0] + dx;
    const z = 1.94 + i * 0.07;
    traces.push({ pts: [xz(x, U10.pos[1] + U10.size[1] / 2 + 0.09), xz(x, z), xz(2.42, z)], pulse: 1 });
  });

  // Debug header J2 -> U1 left side.
  const U1 = byId.U1;
  [-0.1, 0, 0.1].forEach((dz, i) => {
    const hz = -0.1 + i * 0.2;
    traces.push({ pts: route([-3.08, hz], [U1.pos[0] - U1.size / 2 - 0.09, U1.pos[1] + dz], false, 0.1), pulse: 1 });
  });

  // Power rails from the regulator to the chain.
  traces.push({
    pts: [xz(-2.2, -1.25), xz(-1.95, -1.25), xz(-1.95, -0.75), xz(-1.6, -0.75), xz(-1.6, -0.45)],
    width: 4,
    color: C.power,
    pulse: 0,
  });
  traces.push({ pts: [xz(-2.6, -1.04), xz(-2.6, 0.08)], width: 4, color: C.power, pulse: 0 });

  // Crystal next to the main controller.
  traces.push({ pts: route([U5.pos[0] + 0.45, U5.pos[1] - U5.size / 2 - 0.09], [2.98, -0.66], true, 0.08), pulse: 0 });

  // Education chips and award LEDs share a bus.
  traces.push({ pts: [xz(-2.95, 1.34), xz(1.25, 1.34)], width: 1.2, pulse: 1 });
  EDUCATION.forEach((e) => traces.push({ pts: [xz(e.pos[0], 1.34), xz(e.pos[0], 1.4)], width: 1.2, pulse: 0 }));
  AWARDS.forEach((a) => traces.push({ pts: [xz(a.pos[0], 1.34), xz(a.pos[0], 1.52)], width: 1.2, pulse: 0 }));

  // Header and connector pins.
  for (let i = 0; i < 7; i++) goldPins.push({ p: [-3.15, TOP + 0.22, -0.7 + i * 0.2], s: [0.045, 0.34, 0.045] });
  for (let i = 0; i < 6; i++) goldPins.push({ p: [2.5 + i * 0.15, TOP + 0.16, 1.98], s: [0.05, 0.1, 0.05] });

  // A few more passives near power, crystal and connector.
  passive(-2.95, -0.8, Math.PI / 2, true);
  passive(-2.25, -0.8, Math.PI / 2, false);
  passive(2.7, -0.95, 0, true, 0.12);
  passive(1.33, 1.55, Math.PI / 2, false);
  passive(1.48, 1.55, Math.PI / 2, true);

  // Ground stitching vias around the edge, plus a via at each peripheral jog.
  const vias = [];
  for (let x = -2.9; x <= 2.91; x += 0.22) {
    vias.push([x, -BOARD_D / 2 + 0.1]);
    if (x < 1.7) vias.push([x, BOARD_D / 2 - 0.1]);
  }
  for (let z = -1.9; z <= 1.9; z += 0.22) {
    if (z < -0.95 || z > 0.75) vias.push([-BOARD_W / 2 + 0.1, z]);
    if (z < 0.2) vias.push([BOARD_W / 2 - 0.1, z]);
  }
  traces.forEach((t) => {
    if (t.pulse === -1) vias.push([t.pts[2].x, t.pts[2].z]);
  });

  return { traces, pins, goldPins, capsTan, capsDark, capEnds, vias };
}

const LAYOUT = buildLayout();
const BOARD_BOX = new THREE.BoxGeometry(BOARD_W, BOARD_T, BOARD_D);

const PARTS = (() => {
  const m = {};
  CAREER.forEach((c) => (m[c.id] = { info: c.info, pos: c.pos, d: c.size }));
  PERIPHERALS.forEach((p) => (m[p.id] = { info: p.info, pos: p.pos, d: p.size[1] }));
  EDUCATION.forEach((e) => (m[e.id] = { info: e.info, pos: e.pos, d: 0.26 }));
  AWARDS.forEach((a) => (m[a.id] = { info: a.info, pos: a.pos, d: 0.1 }));
  return m;
})();

// ---------------------------------------------------------------- parts

function Vias({ points }) {
  const ref = useRef();
  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0));
    const one = new THREE.Vector3(1, 1, 1);
    points.forEach(([x, z], i) => {
      m.compose(new THREE.Vector3(x, TOP + 0.003, z), q, one);
      ref.current.setMatrixAt(i, m);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  }, [points]);
  return (
    <instancedMesh ref={ref} args={[null, null, points.length]}>
      <ringGeometry args={[0.018, 0.038, 12]} />
      <meshStandardMaterial color={C.pad} metalness={0.6} roughness={0.35} />
    </instancedMesh>
  );
}

function pointAlong(pts, lengths, total, t, out) {
  let d = t * total;
  for (let i = 0; i < lengths.length; i++) {
    if (d <= lengths[i] || i === lengths.length - 1) {
      const k = lengths[i] === 0 ? 0 : Math.min(d / lengths[i], 1);
      return out.copy(pts[i]).lerp(pts[i + 1], k);
    }
    d -= lengths[i];
  }
  return out.copy(pts[pts.length - 1]);
}

const PULSES = LAYOUT.traces
  .filter((t) => t.pulse !== 0)
  .map((t, i) => {
    const lengths = t.pts.slice(1).map((p, j) => p.distanceTo(t.pts[j]));
    const total = lengths.reduce((a, b) => a + b, 0);
    return {
      pts: t.pts,
      lengths,
      total,
      speed: (0.35 + ((i * 37) % 10) / 30) / Math.max(total, 0.5),
      offset: ((i * 53) % 100) / 100,
      dir: t.pulse,
    };
  });

function Pulses() {
  const ref = useRef();
  const tmp = useMemo(() => new THREE.Vector3(), []);
  const m = useMemo(() => new THREE.Matrix4(), []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    PULSES.forEach((d, i) => {
      let u = (t * d.speed + d.offset) % 1;
      if (d.dir < 0) u = 1 - u;
      pointAlong(d.pts, d.lengths, d.total, u, tmp);
      m.makeTranslation(tmp.x, tmp.y + 0.012, tmp.z);
      ref.current.setMatrixAt(i, m);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[null, null, PULSES.length]}>
      <sphereGeometry args={[0.024, 8, 8]} />
      <meshBasicMaterial color={C.pulse} toneMapped={false} />
    </instancedMesh>
  );
}

function Tooltip({ info, position, compact }) {
  return (
    <Html position={position} zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
      <div
        className={`rounded-lg border border-accent/40 bg-navy-950/90 text-left shadow-xl shadow-navy-950/50 backdrop-blur ${
          compact ? "w-48 px-3 py-2" : "w-64 px-4 py-3"
        }`}
        style={{ transform: compact ? "translate(-50%, 6px)" : "translate(-50%, calc(-100% - 10px))" }}
      >
        {info.period && (
          <p className="text-[10px] font-semibold uppercase tracking-wider text-accent-light">{info.period}</p>
        )}
        <p className={`font-semibold leading-snug text-white ${compact ? "text-xs" : "text-sm"}`}>{info.title}</p>
        {info.org && <p className="mt-0.5 text-[11px] text-navy-200">{info.org}</p>}
        {info.detail && !compact && <p className="mt-1.5 text-[11px] leading-snug text-navy-100">{info.detail}</p>}
      </div>
    </Html>
  );
}

function Outline({ x, z, w, d, active }) {
  return (
    <Line
      points={rect(x, z, w, d)}
      color={active ? C.glow : C.silk}
      lineWidth={active ? 2.2 : 1}
      transparent
      opacity={active ? 1 : 0.5}
    />
  );
}

function hoverHandlers(id, onHover) {
  return {
    onPointerOver: (e) => {
      e.stopPropagation();
      onHover(id);
    },
    onPointerOut: () => onHover(null),
    onClick: (e) => {
      e.stopPropagation();
      onHover(id);
    },
  };
}

// A hoverable package: body, laser marking, silkscreen outline, designator and label.
function Part({ id, x, z, w, d, h = 0.1, marking, designator, label, labelWidth, active, onHover, main }) {
  return (
    <group {...hoverHandlers(id, onHover)}>
      <mesh position={[x, TOP + h / 2 + 0.005, z]}>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial
          color={main ? C.mainChip : C.chip}
          roughness={0.55}
          metalness={0.2}
          emissive={C.glow}
          emissiveIntensity={active ? 0.22 : 0}
        />
      </mesh>
      {marking && (
        <Label
          lines={marking}
          position={[x, z + 0.02]}
          width={w * 0.84}
          height={Math.min(d * 0.64, marking.length * 0.13)}
          color={active ? "#cfe0ff" : C.marking}
          y={TOP + h + 0.007}
        />
      )}
      <mesh position={[x - w / 2 + 0.06, TOP + h + 0.007, z - d / 2 + 0.06]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.022, 12]} />
        <meshBasicMaterial color={C.marking} />
      </mesh>
      <Outline x={x} z={z} w={w + 0.26} d={d + 0.26} active={active} />
      {designator && (
        <Label lines={[designator]} position={[x - w / 2 - 0.13, z - d / 2 - 0.21]} width={0.3} height={0.1} align="left" />
      )}
      {label && (
        <Label
          lines={[label]}
          position={[x, z + d / 2 + 0.22]}
          width={labelWidth ?? Math.max(w + 0.3, 0.9)}
          height={0.11}
          color={active ? "#8fb6ff" : C.silk}
        />
      )}
    </group>
  );
}

const LED_PHASE = { D1: 0, D2: 1.1, D3: 2.2 };

function Led({ id, x, z, label, active, onHover }) {
  const mat = useRef();
  useFrame(({ clock }) => {
    if (!mat.current) return;
    const t = clock.getElapsedTime();
    mat.current.emissiveIntensity = active ? 3 : 0.5 + Math.max(0, Math.sin(t * 2 + LED_PHASE[id])) * 2;
  });
  return (
    <group {...hoverHandlers(id, onHover)}>
      <mesh position={[x, TOP + 0.04, z]}>
        <boxGeometry args={[0.16, 0.07, 0.1]} />
        <meshStandardMaterial ref={mat} color="#cfe0ff" emissive={C.glow} toneMapped={false} />
      </mesh>
      <Outline x={x} z={z} w={0.28} d={0.2} active={active} />
      <Label lines={[id]} position={[x - 0.14, z - 0.2]} width={0.2} height={0.08} align="left" />
      <Label lines={[label]} position={[x, z + 0.2]} width={0.55} height={0.09} color={active ? "#8fb6ff" : C.silk} />
    </group>
  );
}

function Board({ active, onHover, compact }) {
  const { traces, pins, goldPins, capsTan, capsDark, capEnds, vias } = LAYOUT;
  const activePart = active ? PARTS[active] : null;

  return (
    <group>
      {/* board and edge glow */}
      <mesh>
        <boxGeometry args={[BOARD_W, BOARD_T, BOARD_D]} />
        <meshStandardMaterial color={C.board} roughness={0.75} metalness={0.1} />
      </mesh>
      <lineSegments>
        <edgesGeometry args={[BOARD_BOX]} />
        <lineBasicMaterial color={C.glow} />
      </lineSegments>

      {/* copper */}
      {traces.map((t, i) => (
        <Line key={i} points={t.pts} color={t.color ?? C.trace} lineWidth={t.width ?? 1.4} transparent opacity={0.85} />
      ))}
      <Vias points={vias} />
      <Pulses />

      {/* instanced pins and passives */}
      <Boxes boxes={pins} color={C.metal} metalness={0.85} roughness={0.25} />
      <Boxes boxes={goldPins} color={C.gold} metalness={0.9} roughness={0.2} />
      <Boxes boxes={capsTan} color="#d9c7a3" />
      <Boxes boxes={capsDark} color="#1b1b1f" />
      <Boxes boxes={capEnds} color={C.metal} metalness={0.85} roughness={0.2} />

      {/* career chain */}
      {CAREER.map((c) => (
        <Part
          key={c.id}
          id={c.id}
          x={c.pos[0]}
          z={c.pos[1]}
          w={c.size}
          d={c.size}
          h={c.main ? 0.14 : 0.1}
          marking={c.marking}
          designator={c.id}
          label={c.label}
          labelWidth={c.main ? 1.5 : 1.05}
          main={c.main}
          active={active === c.id}
          onHover={onHover}
        />
      ))}
      <Label lines={[MCU_FAMILIES]} position={[2.3, 1.12]} width={1.5} height={0.08} color={C.marking} />

      {PERIPHERALS.map((p) => (
        <Part
          key={p.id}
          id={p.id}
          x={p.pos[0]}
          z={p.pos[1]}
          w={p.size[0]}
          d={p.size[1]}
          h={0.08}
          marking={p.marking}
          designator={p.id}
          label={p.label}
          active={active === p.id}
          onHover={onHover}
        />
      ))}

      {/* education and awards */}
      <Label lines={["EDUCATION"]} position={[-2.95, 1.22]} width={0.8} height={0.09} align="left" />
      <Label lines={["AWARDS"]} position={[-0.3, 1.22]} width={0.6} height={0.09} align="left" />
      {EDUCATION.map((e) => (
        <Part
          key={e.id}
          id={e.id}
          x={e.pos[0]}
          z={e.pos[1]}
          w={0.46}
          d={0.26}
          h={0.07}
          marking={e.marking}
          label={e.label}
          labelWidth={0.75}
          active={active === e.id}
          onHover={onHover}
        />
      ))}
      {AWARDS.map((a) => (
        <Led key={a.id} id={a.id} x={a.pos[0]} z={a.pos[1]} label={a.label} active={active === a.id} onHover={onHover} />
      ))}

      {/* power stage: inductor between two electrolytic caps */}
      <mesh position={[-2.6, TOP + 0.09, -1.25]}>
        <boxGeometry args={[0.36, 0.18, 0.36]} />
        <meshStandardMaterial color="#20242c" roughness={0.8} />
      </mesh>
      {[-2.98, -2.22].map((x) => (
        <group key={x} position={[x, TOP, -1.25]}>
          <mesh position={[0, 0.14, 0]}>
            <cylinderGeometry args={[0.13, 0.13, 0.28, 24]} />
            <meshStandardMaterial color={C.metal} metalness={0.85} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0.285, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.05, 0.12, 24]} />
            <meshBasicMaterial color="#1d3a72" />
          </mesh>
        </group>
      ))}
      <Label lines={["PWR 12V → 3V3"]} position={[-2.6, -1.53]} width={0.9} height={0.08} />

      {/* crystal */}
      <mesh position={[3.0, TOP + 0.06, -0.78]} rotation={[0, Math.PI / 2, 0]}>
        <capsuleGeometry args={[0.07, 0.22, 6, 16]} />
        <meshStandardMaterial color={C.metal} metalness={0.9} roughness={0.15} />
      </mesh>
      <Label lines={["Y1"]} position={[2.9, -1.1]} width={0.2} height={0.08} align="left" />

      {/* debug header J2 */}
      <mesh position={[-3.15, TOP + 0.05, -0.1]}>
        <boxGeometry args={[0.16, 0.1, 1.45]} />
        <meshStandardMaterial color="#0a0f1c" roughness={0.7} />
      </mesh>
      <Label lines={["J2"]} position={[-3.3, 0.76]} width={0.2} height={0.08} align="left" />

      {/* vehicle connector J1 */}
      <mesh position={[2.88, TOP + 0.09, 1.98]}>
        <boxGeometry args={[0.95, 0.18, 0.3]} />
        <meshStandardMaterial color="#141a26" roughness={0.6} />
      </mesh>
      <Label lines={["J1 · CAN · CAN FD · FLEXRAY"]} position={[2.42, 1.74]} width={0.92} height={0.08} align="left" />

      {/* silkscreen titles */}
      <Label lines={["SB-ECU-01  CAREER CONTROLLER"]} position={[-1.95, -1.98]} width={3.0} height={0.15} align="left" />
      <Label
        lines={["REV 2026 · 14+ YRS · EMBEDDED SYSTEMS · PCB DESIGN · AUTOSAR"]}
        position={[-1.95, -1.79]}
        width={3.1}
        height={0.085}
        align="left"
        color={C.marking}
      />
      <Label lines={["SHRIHARIPRASATH B. · SEOUL"]} position={[1.25, -1.98]} width={1.6} height={0.09} align="left" color={C.marking} />
      {[
        ["TP1", -0.1, -0.68],
        ["TP2", 1.5, 0.74],
      ].map(([t, x, z]) => (
        <group key={t}>
          <mesh position={[x, TOP + 0.004, z]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.05, 16]} />
            <meshStandardMaterial color={C.gold} metalness={0.9} roughness={0.2} />
          </mesh>
          <Label lines={[t]} position={[x + 0.08, z]} width={0.22} height={0.07} align="left" />
        </group>
      ))}

      {/* mounting holes */}
      {[
        [1, 1],
        [1, -1],
        [-1, 1],
        [-1, -1],
      ].map(([sx, sz]) => (
        <mesh
          key={`${sx}${sz}`}
          position={[sx * (BOARD_W / 2 - 0.22), TOP + 0.003, sz * (BOARD_D / 2 - 0.22)]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[0.07, 0.13, 24]} />
          <meshStandardMaterial color={C.pad} metalness={0.7} roughness={0.3} />
        </mesh>
      ))}

      {activePart && (
        <Tooltip
          info={activePart.info}
          // On phones the card sits centred under the board so it never runs off-screen.
          position={
            compact
              ? [0, TOP, BOARD_D / 2 + 0.1]
              : [activePart.pos[0], TOP + 0.2, activePart.pos[1] - activePart.d / 2]
          }
          compact={compact}
        />
      )}
    </group>
  );
}

function FloatingBoard({ scale, compact }) {
  const baseY = compact ? 0.6 : 0.1;
  const group = useRef();
  const [hovered, setHovered] = useState(null);
  const [step, setStep] = useState(CAREER.length - 1);

  // Walk through the career chips when nobody is hovering.
  useEffect(() => {
    if (hovered) return undefined;
    const id = setInterval(() => setStep((s) => (s + 1) % CAREER.length), 3800);
    return () => clearInterval(id);
  }, [hovered]);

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
    const k = 1 - Math.exp(-delta * 3.5);
    tilt.current.x += (pointer.current.y * 0.2 - tilt.current.x) * k;
    tilt.current.y += (pointer.current.x * 0.4 - tilt.current.y) * k;
    group.current.rotation.x = 1.12 + tilt.current.x + Math.sin(t * 0.5) * 0.03;
    group.current.rotation.y = tilt.current.y + Math.sin(t * 0.25) * 0.08;
    group.current.rotation.z = Math.sin(t * 0.3) * 0.02;
    group.current.position.y = baseY + Math.sin(t * 0.8) * 0.06;
  });

  const active = hovered ?? CAREER[step].id;

  return (
    <group ref={group} scale={scale}>
      <Board active={active} onHover={setHovered} compact={compact} />
    </group>
  );
}

// Generated once at module load so renders stay pure.
const PARTICLE_POSITIONS = (() => {
  let s = 7;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  const points = new Float32Array(450);
  for (let i = 0; i < points.length; i++) points[i] = (rand() - 0.5) * 15;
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
      <Canvas style={{ overflow: "visible" }} camera={{ position: [0, 0.3, 6], fov: 45 }} dpr={compact ? [1, 1.5] : [1, 2]}>
        <ambientLight intensity={0.75} />
        <directionalLight position={[4, 6, 5]} intensity={1.6} />
        <pointLight position={[-4, 2, 3]} intensity={12} color="#4f8cff" />
        <FloatingBoard scale={compact ? 0.61 : 0.64} compact={compact} />
        <Particles />
      </Canvas>
    </div>
  );
}
