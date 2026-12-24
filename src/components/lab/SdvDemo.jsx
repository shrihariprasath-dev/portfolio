import { useEffect, useRef, useState } from "react";
import { Check, CloudDownload, RotateCcw, ShieldAlert } from "lucide-react";
import { Button, Choices, DemoLayout } from "./ui";

// An over-the-air update with two software slots: the car runs from one while
// the new version is written to the other, so there is always a way back.

const faults = [
  { id: "none", label: "Nothing" },
  { id: "corrupt", label: "Damaged download" },
  { id: "unhealthy", label: "Fault after restart" },
];

const steps = [
  { id: "download", label: "Download", text: "The new version is written to the spare slot. The car keeps running on the current one." },
  { id: "verify", label: "Verify", text: "The car checks that the download is complete and unchanged." },
  { id: "switch", label: "Switch", text: "The car restarts from the other slot." },
  { id: "health", label: "Health check", text: "The new version must prove that it works before it is kept." },
];

const ZONES = [
  { x: 176, y: 62 },
  { x: 176, y: 178 },
  { x: 464, y: 62 },
  { x: 464, y: 178 },
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Car from above, front to the right: one central computer and four zone controllers.
function VehicleMap({ step, version, warning }) {
  const starting = step === "switch";
  const wire = starting ? "stroke-navy-500" : warning ? "stroke-amber-300" : "stroke-accent-light";
  return (
    <svg
      viewBox="0 0 640 240"
      className="h-auto w-full"
      fill="none"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label="Car seen from above, with a central computer linked to four zone controllers"
    >
      {[150, 440].map((x) =>
        [8, 216].map((y) => <rect key={`${x}${y}`} x={x} y={y} width="64" height="16" rx="6" className="fill-navy-600" />)
      )}
      <path
        d="M96 20H470C552 20 604 56 604 120S552 220 470 220H96C62 220 46 200 46 120S62 20 96 20Z"
        className="fill-navy-800 stroke-navy-300"
      />
      <path d="M452 58C478 92 478 148 452 182M108 66C98 100 98 140 108 174" className="stroke-navy-500" />
      {ZONES.map(({ x, y }) => (
        <g key={`${x}${y}`}>
          <path d={`M${x} ${y}H${x < 320 ? 262 : 378}V120H320`} className={`transition-colors duration-300 ${wire}`} />
          {!starting && (
            <path
              d={`M320 120H${x < 320 ? 262 : 378}V${y}H${x}`}
              className="lab-flow stroke-white"
              strokeDasharray="4 12"
            />
          )}
          <rect x={x - 24} y={y - 17} width="48" height="34" rx="7" className={`fill-navy-950 transition-colors duration-300 ${wire}`} />
        </g>
      ))}
      <rect
        x="268"
        y="76"
        width="104"
        height="88"
        rx="12"
        className={`transition-colors duration-300 ${
          starting ? "fill-navy-700 stroke-navy-300" : warning ? "fill-amber-300 stroke-amber-200" : "fill-white stroke-accent-light"
        }`}
      />
      <text
        x="320"
        y="131"
        textAnchor="middle"
        className={`font-display text-3xl font-extrabold ${starting ? "fill-navy-200" : "fill-navy-900"}`}
      >
        {starting ? "…" : `v${version}`}
      </text>
    </svg>
  );
}

function Slot({ name, version, active, status, progress }) {
  return (
    <div
      className={`rounded-xl border p-4 transition-colors duration-300 ${
        active ? "border-white bg-accent/25" : status === "Rejected" || status === "Faulty" ? "border-amber-400 bg-amber-400/10" : "border-white/15 bg-navy-900"
      }`}
    >
      <p className="text-sm text-navy-200">Slot {name}</p>
      <p className="font-display mt-1 text-2xl font-bold text-white">{version ? `v${version}` : "Empty"}</p>
      <p className="mt-1 text-sm font-semibold text-navy-100">{active ? "Running" : status}</p>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
        <div className="h-full bg-accent-light" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}

const other = (slot) => (slot === "A" ? "B" : "A");

export default function SdvDemo() {
  const [fault, setFault] = useState("none");
  const [active, setActive] = useState("A");
  const [versions, setVersions] = useState({ A: 1, B: null });
  const [spareStatus, setSpareStatus] = useState("Spare");
  const [progress, setProgress] = useState(0);
  const [step, setStep] = useState(null); // id of the step in progress
  const [result, setResult] = useState(null); // updated | rejected | restored
  const runId = useRef(0);

  useEffect(
    () => () => {
      runId.current += 1; // stop an update in progress when the demo closes
    },
    []
  );

  const update = async () => {
    const run = ++runId.current;
    const stale = () => run !== runId.current;
    const from = active;
    const to = other(from);
    const next = versions[from] + 1;

    const finish = (outcome, status) => {
      setSpareStatus(status);
      setProgress(0);
      setStep(null);
      setResult(outcome);
    };

    setResult(null);
    setStep("download");
    setSpareStatus("Receiving");
    setVersions((v) => ({ ...v, [to]: next }));
    for (let p = 0; p <= 100; p += 5) {
      setProgress(p);
      await sleep(80);
      if (stale()) return;
    }

    setStep("verify");
    setSpareStatus("Checking");
    await sleep(1300);
    if (stale()) return;
    if (fault === "corrupt") {
      finish("rejected", "Rejected");
      return;
    }

    setStep("switch");
    setSpareStatus("Ready");
    await sleep(1300);
    if (stale()) return;

    setStep("health");
    setActive(to);
    setSpareStatus("Kept as the way back");
    await sleep(1700);
    if (stale()) return;
    if (fault === "unhealthy") {
      setActive(from);
      finish("restored", "Faulty");
      return;
    }
    finish("updated", "Kept as the way back");
  };

  const current = steps.findIndex((s) => s.id === step);
  const messages = {
    updated: { title: `Now running v${versions[active]}`, text: "The new version passed its health check. The previous one stays in the other slot." },
    rejected: { title: "Update rejected", text: "The damaged download never ran. The car stayed on its current version throughout." },
    restored: { title: `Back on v${versions[active]}`, text: "The new version failed its health check, so the car returned to the version that worked." },
  };

  return (
    <DemoLayout
      visual={
        <div className="space-y-5">
          <VehicleMap step={step} version={versions[active]} warning={step === "health" && fault === "unhealthy"} />
          <div className="grid grid-cols-2 gap-3">
            {["A", "B"].map((name) => (
              <Slot
                key={name}
                name={name}
                version={versions[name]}
                active={name === active && step !== "switch"}
                status={name === active ? "Restarting" : spareStatus}
                progress={name === active || step === "health" ? 0 : progress}
              />
            ))}
          </div>
          <ol className="grid grid-cols-4 gap-2">
            {steps.map(({ id, label }, i) => (
              <li key={id} className={`text-sm font-semibold ${i === current ? "text-white" : "text-navy-200"}`}>
                <span
                  className={`mb-2 block h-1 rounded transition-colors ${
                    i === current ? "bg-white" : i < current || result === "updated" ? "bg-accent" : "bg-white/15"
                  }`}
                />
                {label}
              </li>
            ))}
          </ol>
        </div>
      }
    >
      <Choices label="What goes wrong" options={faults} value={fault} onChange={(id) => !step && setFault(id)} />
      <Button primary onClick={update} disabled={step !== null}>
        <CloudDownload size={16} />
        {step ? "Updating" : `Send version ${versions[active] + 1} to the car`}
      </Button>
      <div className="min-h-32" role="status">
        {!step && !result && (
          <p className="text-sm leading-6 text-navy-100">
            In a software-defined vehicle, new functions arrive as software. Send an update over the air and watch how the car
            protects itself.
          </p>
        )}
        {step && <p className="text-sm leading-6 text-navy-100">{steps[current].text}</p>}
        {result && (
          <>
            <p className={`font-display flex items-center gap-2 text-xl font-bold ${result === "updated" ? "text-emerald-300" : "text-amber-300"}`}>
              {result === "updated" && <Check size={20} />}
              {result === "rejected" && <ShieldAlert size={20} />}
              {result === "restored" && <RotateCcw size={20} />}
              {messages[result].title}
            </p>
            <p className="mt-2 text-sm leading-6 text-navy-100">{messages[result].text}</p>
          </>
        )}
      </div>
      <p className="text-sm leading-6 text-navy-200">
        The car is drawn with one central computer and four zone controllers, a common layout for software-defined vehicles.
      </p>
    </DemoLayout>
  );
}
