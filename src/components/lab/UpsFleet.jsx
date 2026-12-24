import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { BatteryCharging, BatteryLow, PlugZap, WifiOff } from "lucide-react";
import { Button, DemoLayout, Readouts } from "./ui";

const TICK_MS = 1200;
const LOG_LENGTH = 6;

const initialUnits = [42, 58, 35, 71, 49, 63].map((load, i) => ({
  id: `ups-0${i + 1}`,
  mode: "online", // online | battery | offline
  baseLoad: load,
  load,
  battery: 100,
}));

const modes = {
  online: { label: "Online", icon: PlugZap, tone: "text-emerald-300", card: "border-white/15 bg-navy-900" },
  battery: { label: "On battery", icon: BatteryLow, tone: "text-amber-300", card: "border-amber-400/70 bg-amber-400/10" },
  offline: { label: "No signal", icon: WifiOff, tone: "text-navy-200", card: "border-dashed border-white/30 bg-navy-950" },
};

const statusMessage = ({ id, mode, load, battery }) => ({
  topic: `fleet/${id}/status`,
  body: JSON.stringify({ mode, load, battery }),
});

// One tick: every unit moves on, and the next connected unit reports.
function tick({ units, log, count }) {
  const next = units.map((u, i) => ({
    ...u,
    load: Math.round(u.baseLoad + 4 * Math.sin(count * 0.6 + i * 1.7)),
    battery: Math.max(5, Math.min(100, u.battery + (u.mode === "online" ? 2 : u.mode === "battery" ? -2 : 0))),
  }));
  const reporter = next[count % next.length];
  return {
    units: next,
    count: count + 1,
    log: reporter.mode === "offline" ? log : [{ key: count, ...statusMessage(reporter) }, ...log].slice(0, LOG_LENGTH),
  };
}

export default function UpsFleet({ viewChoice }) {
  const [fleet, setFleet] = useState({ units: initialUnits, log: [], count: 0 });
  const [selectedId, setSelectedId] = useState("ups-01");
  const ref = useRef(null);
  const inView = useInView(ref);

  useEffect(() => {
    if (!inView) return undefined;
    const timer = setInterval(() => setFleet(tick), TICK_MS);
    return () => clearInterval(timer);
  }, [inView]);

  const selected = fleet.units.find((u) => u.id === selectedId);
  const setMode = (mode, message) =>
    setFleet(({ units, log, count }) => ({
      units: units.map((u) => (u.id === selectedId ? { ...u, mode } : u)),
      count: count + 1,
      log: [{ key: count, ...message }, ...log].slice(0, LOG_LENGTH),
    }));
  const event = (kind) => ({ topic: `fleet/${selectedId}/event`, body: JSON.stringify({ event: kind }) });
  const command = (action) => ({ topic: `fleet/${selectedId}/command`, body: JSON.stringify({ action }) });
  const countMode = (mode) => fleet.units.filter((u) => u.mode === mode).length;

  return (
    <div ref={ref}>
      <DemoLayout
        visual={
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {fleet.units.map((unit) => {
                const { label, icon: Icon, tone, card } = modes[unit.mode];
                const offline = unit.mode === "offline";
                return (
                  <button
                    key={unit.id}
                    type="button"
                    aria-pressed={unit.id === selectedId}
                    onClick={() => setSelectedId(unit.id)}
                    className={`rounded-xl border p-3 text-left transition-colors sm:p-4 ${card} ${
                      unit.id === selectedId ? "ring-2 ring-white" : "hover:border-white/50"
                    }`}
                  >
                    <span className="block font-semibold text-white">{unit.id.toUpperCase()}</span>
                    <span className={`mt-1 flex items-center gap-1.5 text-sm font-medium ${tone}`}>
                      <Icon size={15} className="shrink-0" /> {label}
                    </span>
                    <span className="mt-3 block text-sm tabular-nums text-navy-100">Load {offline ? "–" : `${unit.load}%`}</span>
                    <span className="block text-sm tabular-nums text-navy-100">Battery {offline ? "–" : `${unit.battery}%`}</span>
                  </button>
                );
              })}
            </div>
            <div>
              <p className="text-sm font-medium text-navy-100">MQTT messages, newest first</p>
              <ul className="mt-2 h-52 space-y-1 overflow-hidden rounded-xl border border-white/10 bg-navy-950 p-4 font-mono text-xs leading-6 text-navy-100">
                {fleet.log.map(({ key, topic, body }) => (
                  <li key={key} className="truncate">
                    <span className="text-accent-light">{topic}</span> {body}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        }
      >
        {viewChoice}
        <div>
          <p className="font-display text-xl font-bold text-white">{selected.id.toUpperCase()}</p>
          <p className="mt-1 min-h-12 text-sm leading-6 text-navy-100" role="status">
            {
              {
                online: "Running from the mains. Fail its supply, or send a battery test.",
                battery: "Running from its battery and reporting an alarm to the control room.",
                offline: "The network link is down. The UPS keeps running locally, but no data arrives.",
              }[selected.mode]
            }
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button disabled={selected.mode !== "online"} onClick={() => setMode("battery", event("mains_failed"))}>
            Fail the mains
          </Button>
          <Button disabled={selected.mode !== "online"} onClick={() => setMode("battery", command("battery_test"))}>
            <BatteryCharging size={16} /> Test battery
          </Button>
          <Button disabled={selected.mode === "offline"} onClick={() => setMode("offline", event("connection_lost"))}>
            Drop the connection
          </Button>
          <Button primary disabled={selected.mode === "online"} onClick={() => setMode("online", command("return_to_mains"))}>
            Return to normal
          </Button>
        </div>
        <Readouts
          columns={3}
          items={[
            { label: "Online", value: countMode("online") },
            { label: "On battery", value: countMode("battery") },
            { label: "No signal", value: countMode("offline") },
          ]}
        />
      </DemoLayout>
    </div>
  );
}
