import { useEffect, useRef, useState } from "react";
import { Check, Cpu, Lock, Power, ShieldAlert } from "lucide-react";
import { Button, Choices, DemoLayout } from "./ui";

const stages = [
  { id: "bootloader", label: "Bootloader", checkedBy: "Hardware root of trust", image: "bootloader v1.0 | demo image" },
  { id: "application", label: "Application", checkedBy: "Bootloader", image: "application v1.0 | demo image" },
  { id: "calibration", label: "Calibration data", checkedBy: "Bootloader", image: "calibration v1.0 | demo image" },
];

const tamperOptions = [{ id: "none", label: "Nothing" }, ...stages.map(({ id, label }) => ({ id, label }))];

const failureText = {
  bootloader: "The hardware refuses to start a changed bootloader, so none of the software runs.",
  application: "The bootloader keeps control and never jumps to the changed application. The ECU waits for a valid update.",
  calibration: "The changed data is rejected. The bootloader keeps control and waits for a valid update.",
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function sha256(text) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

export default function BootDemo() {
  const [tampered, setTampered] = useState("none");
  const [results, setResults] = useState({}); // stage id -> { status, expected, measured }
  const [phase, setPhase] = useState("off"); // off | booting | running | halted
  const runId = useRef(0);

  useEffect(
    () => () => {
      runId.current += 1; // stop a boot in progress when the demo closes
    },
    []
  );

  const reset = (nextTampered) => {
    runId.current += 1;
    setTampered(nextTampered);
    setResults({});
    setPhase("off");
  };

  const powerOn = async () => {
    const run = ++runId.current;
    setResults({});
    setPhase("booting");
    for (const { id, image } of stages) {
      setResults((r) => ({ ...r, [id]: { status: "checking" } }));
      const [expected, measured] = await Promise.all([
        sha256(image),
        // One changed character stands in for a modified image.
        sha256(id === tampered ? image.replace("v1.0", "v1.1") : image),
        sleep(900),
      ]);
      if (run !== runId.current) return;
      const passed = expected === measured;
      setResults((r) => ({ ...r, [id]: { status: passed ? "passed" : "failed", expected, measured } }));
      if (!passed) {
        setPhase("halted");
        return;
      }
      await sleep(350);
      if (run !== runId.current) return;
    }
    setPhase("running");
  };

  return (
    <DemoLayout
      visual={
        <ol className="space-y-3">
          <li className="flex items-center gap-4 rounded-xl border border-white/20 bg-navy-800 p-4">
            <Lock size={20} className="shrink-0 text-accent-light" />
            <div>
              <p className="font-semibold text-white">Hardware root of trust</p>
              <p className="text-sm text-navy-200">Fixed in the chip, so every later check can rely on it.</p>
            </div>
          </li>
          {stages.map(({ id, label, checkedBy }) => {
            const { status = "waiting", expected, measured } = results[id] ?? {};
            return (
              <li
                key={id}
                className={`rounded-xl border p-4 transition-colors duration-300 ${
                  {
                    waiting: "border-white/10 bg-navy-900",
                    checking: "border-accent bg-accent/15",
                    passed: "border-emerald-400/60 bg-emerald-400/10",
                    failed: "border-amber-400 bg-amber-400/10",
                  }[status]
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-white">{label}</p>
                    <p className="text-sm text-navy-200">Checked by: {checkedBy.toLowerCase()}</p>
                  </div>
                  <p
                    className={`flex shrink-0 items-center gap-1.5 text-sm font-semibold ${
                      { waiting: "text-navy-200", checking: "text-accent-light", passed: "text-emerald-300", failed: "text-amber-300" }[status]
                    }`}
                  >
                    {status === "passed" && <Check size={16} />}
                    {status === "failed" && <ShieldAlert size={16} />}
                    {{ waiting: "Not started", checking: "Checking", passed: "Verified", failed: "Rejected" }[status]}
                  </p>
                </div>
                <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-xs text-navy-200 sm:text-sm">
                  <dt>Expected</dt>
                  <dd className="truncate font-mono">{expected?.slice(0, 24) ?? "–"}</dd>
                  <dt>Measured</dt>
                  <dd className={`truncate font-mono ${status === "failed" ? "text-amber-300" : ""}`}>
                    {measured?.slice(0, 24) ?? "–"}
                  </dd>
                </dl>
              </li>
            );
          })}
        </ol>
      }
    >
      <Choices label="Tamper with" options={tamperOptions} value={tampered} onChange={reset} />
      <Button primary onClick={powerOn} disabled={phase === "booting"}>
        <Power size={16} />
        {phase === "off" ? "Power on the ECU" : phase === "booting" ? "Starting" : "Power on again"}
      </Button>
      <div className="min-h-32" role="status">
        {phase === "off" && (
          <p className="text-sm leading-6 text-navy-100">
            Each part must prove it is unchanged before it may run. Tamper with one, then power on to see where the start-up stops.
          </p>
        )}
        {phase === "booting" && <p className="text-sm leading-6 text-navy-100">Checking each part in order.</p>}
        {phase === "running" && (
          <>
            <p className="font-display flex items-center gap-2 text-xl font-bold text-emerald-300">
              <Cpu size={20} /> ECU running
            </p>
            <p className="mt-2 text-sm leading-6 text-navy-100">Every part matched, so the application has started.</p>
          </>
        )}
        {phase === "halted" && (
          <>
            <p className="font-display flex items-center gap-2 text-xl font-bold text-amber-300">
              <ShieldAlert size={20} /> Start-up stopped
            </p>
            <p className="mt-2 text-sm leading-6 text-navy-100">{failureText[tampered]}</p>
          </>
        )}
      </div>
      <p className="text-sm leading-6 text-navy-200">
        The SHA-256 values are calculated live in your browser. A production ECU also checks a cryptographic signature or MAC with
        protected keys.
      </p>
    </DemoLayout>
  );
}
