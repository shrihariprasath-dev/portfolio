import { useEffect, useRef, useState } from "react";
import { Check, CircleDashed, Loader, Play, SkipForward, X } from "lucide-react";
import { Button, Choices, DemoLayout, Readouts } from "./ui";

const triggers = [
  { id: "commit", label: "New commit" },
  { id: "nightly", label: "Nightly build" },
];
const faults = [
  { id: "none", label: "None" },
  { id: "build", label: "Compile error" },
  { id: "test", label: "Failing unit test" },
];

// `log` receives the variants to build: one for a commit, all of them overnight.
const stages = [
  { id: "source", label: "Fetch source", tool: "Bitbucket", log: () => ["Checked out the integration branch"] },
  { id: "config", label: "Build configuration", tool: "Jenkins", log: (v) => [`Selected ${v.length === 1 ? "variant A" : `variants ${v.join(", ")}`}`] },
  { id: "build", label: "Compile and link", tool: "Jenkins", log: (v) => v.map((name) => `Variant ${name}: built`), fail: "Variant A: undefined symbol, link stopped" },
  { id: "test", label: "Unit tests", tool: "Jenkins", log: (v) => v.map((name) => `Variant ${name}: all tests passed`), fail: "Variant A: 1 test failed" },
  { id: "release", label: "Release baseline", tool: "Bitbucket", log: () => ["Tagged the baseline and stored the build output"] },
];

const STAGE_MS = 1000;
const statusStyles = {
  waiting: { label: "Waiting", icon: CircleDashed, tone: "text-navy-200", card: "border-white/10 bg-navy-900" },
  running: { label: "Running", icon: Loader, tone: "text-accent-light", card: "border-accent bg-accent/15" },
  passed: { label: "Passed", icon: Check, tone: "text-emerald-300", card: "border-emerald-400/60 bg-emerald-400/10" },
  failed: { label: "Failed", icon: X, tone: "text-amber-300", card: "border-amber-400 bg-amber-400/10" },
  skipped: { label: "Skipped", icon: SkipForward, tone: "text-navy-200", card: "border-dashed border-white/20 bg-navy-950" },
};

export default function PipelineDemo() {
  const [trigger, setTrigger] = useState("commit");
  const [fault, setFault] = useState("none");
  const [position, setPosition] = useState(-1); // -1 idle, otherwise the stage in progress
  const timer = useRef(null);
  useEffect(() => () => clearInterval(timer.current), []);

  const variants = trigger === "nightly" ? ["A", "B", "C"] : ["A"];
  const failedAt = stages.findIndex((s) => s.id === fault);
  // Stage at which the run ends: just past the failed stage, or past the last one.
  const end = failedAt === -1 ? stages.length : failedAt + 1;
  const finished = position >= end;
  const running = position >= 0 && !finished;

  const statusOf = (i) => {
    if (position < 0) return "waiting";
    if (i < position) return i === failedAt ? "failed" : "passed";
    if (finished) return "skipped";
    return i === position ? "running" : "waiting";
  };

  const run = () => {
    clearInterval(timer.current);
    setPosition(0);
    let next = 0;
    timer.current = setInterval(() => {
      next += 1;
      setPosition(next);
      if (next >= end) clearInterval(timer.current);
    }, STAGE_MS);
  };
  const change = (setter) => (value) => {
    clearInterval(timer.current);
    setPosition(-1);
    setter(value);
  };

  return (
    <DemoLayout
      visual={
        <ol className="space-y-3">
          {stages.map((stage, i) => {
            const status = statusOf(i);
            const { label, icon: Icon, tone, card } = statusStyles[status];
            const lines = status === "failed" ? [stage.fail] : status === "passed" ? stage.log(variants) : [];
            return (
              <li key={stage.id} className={`rounded-xl border p-4 transition-colors duration-300 ${card}`}>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-white">{stage.label}</p>
                    <p className="text-sm text-navy-200">{stage.tool}</p>
                  </div>
                  <p className={`flex shrink-0 items-center gap-1.5 text-sm font-semibold ${tone}`}>
                    <Icon size={16} className={status === "running" ? "motion-safe:animate-spin" : ""} /> {label}
                  </p>
                </div>
                {lines.length > 0 && (
                  <ul className="mt-2 font-mono text-xs leading-6 text-navy-100">
                    {lines.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ol>
      }
    >
      <Choices label="Started by" options={triggers} value={trigger} onChange={change(setTrigger)} />
      <Choices label="Fault to introduce" options={faults} value={fault} onChange={change(setFault)} />
      <Button primary onClick={run} disabled={running}>
        <Play size={16} /> {running ? "Pipeline running" : finished ? "Run again" : "Run the pipeline"}
      </Button>
      <div className="min-h-32" role="status">
        {finished && (
          <p className={`font-display text-xl font-bold ${failedAt === -1 ? "text-emerald-300" : "text-amber-300"}`}>
            {failedAt === -1 ? "Baseline released" : "Release blocked"}
          </p>
        )}
        <p className="mt-2 text-sm leading-6 text-navy-100">
          {finished
            ? failedAt === -1
              ? "Every stage passed, so the baseline is ready for integration without a manual build."
              : "The pipeline stopped at the first failure, so the faulty software never reaches a baseline."
            : trigger === "nightly"
              ? "A nightly build compiles and tests every variant, so integration problems are found by morning."
              : "Each commit builds and tests one variant, which gives the developer a quick answer."}
        </p>
      </div>
      <Readouts
        columns={2}
        items={[
          { label: "Variants built", value: variants.length },
          { label: "Stages passed", value: `${stages.filter((_, i) => statusOf(i) === "passed").length} of ${stages.length}` },
        ]}
      />
    </DemoLayout>
  );
}
