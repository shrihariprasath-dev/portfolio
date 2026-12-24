import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { ChevronRight, Pause, Play } from "lucide-react";
import { Button, Choices, DemoLayout } from "./ui";

// Rows run from the application down to the hardware. `col` places a block in a
// four-column grid: I/O, memory, communication, complex driver.
const layers = [
  { name: "Application", blocks: [{ id: "swc", label: "Steering SWC", col: "1 / -1" }] },
  { name: "RTE", blocks: [{ id: "rte", label: "Runtime Environment", col: "1 / -1" }] },
  {
    name: "Services",
    blocks: [
      { id: "os", label: "OS", col: "1" },
      { id: "nvm", label: "NvM", col: "2" },
      { id: "com", label: "COM", col: "3" },
      { id: "cdd", label: "Motor CDD", col: "4", rowSpan: 2 },
    ],
  },
  {
    name: "ECU abstraction",
    blocks: [
      { id: "iohwab", label: "IoHwAb", col: "1" },
      { id: "fee", label: "MemIf / Fee", col: "2" },
      { id: "canif", label: "CanIf", col: "3" },
    ],
  },
  {
    name: "MCAL",
    blocks: [
      { id: "adc", label: "Adc", col: "1" },
      { id: "fls", label: "Fls", col: "2" },
      { id: "can", label: "Can", col: "3" },
      { id: "pwm", label: "Pwm", col: "4" },
    ],
  },
  {
    name: "Hardware",
    blocks: [
      { id: "hwadc", label: "Sensor input", col: "1" },
      { id: "hwflash", label: "Data flash", col: "2" },
      { id: "hwcan", label: "CAN controller", col: "3" },
      { id: "hwpwm", label: "Motor output", col: "4" },
    ],
  },
];
const blockLabels = Object.fromEntries(layers.flatMap((l) => l.blocks.map((b) => [b.id, b.label])));

const flows = [
  {
    id: "torque",
    label: "Torque in, motor out",
    steps: [
      ["hwadc", "The driver turns the wheel and the torque sensor voltage reaches the microcontroller."],
      ["adc", "The Adc driver samples the voltage and hands over raw counts."],
      ["iohwab", "I/O Hardware Abstraction turns the counts into a torque signal, hiding the pin and the scaling."],
      ["rte", "The RTE passes the torque to the application port."],
      ["swc", "The steering software component works out how much assist the driver needs."],
      ["rte", "The torque request goes back out through the RTE."],
      ["cdd", "A complex driver runs the fast motor control, which has tighter timing than the standard layers allow."],
      ["pwm", "The Pwm driver sets the duty cycles for the motor phases."],
      ["hwpwm", "The power stage drives the motor and the driver feels the assist."],
    ],
  },
  {
    id: "speed",
    label: "Speed from CAN",
    steps: [
      ["hwcan", "A frame with vehicle speed arrives, and the controller checks its CRC."],
      ["can", "The Can driver reads the frame out of the hardware mailbox."],
      ["canif", "The CAN Interface matches the identifier to a known message and passes it up."],
      ["com", "COM unpacks the speed signal from the message bytes and watches for timeouts."],
      ["rte", "The RTE makes the speed available to the application."],
      ["swc", "The steering component lowers the assist as speed rises."],
    ],
  },
  {
    id: "nvm",
    label: "Save to memory",
    steps: [
      ["swc", "The application has a learned value to keep, such as the straight-ahead position."],
      ["rte", "The RTE forwards the write request to the memory service."],
      ["nvm", "The NVRAM Manager queues the block and adds a CRC so corruption can be found later."],
      ["fee", "Flash EEPROM Emulation picks a fresh location, which spreads the wear."],
      ["fls", "The Fls driver programs the flash cells."],
      ["hwflash", "The value is stored and will be restored at the next start-up."],
    ],
  },
];

const STEP_MS = 1900;

export default function AutosarDemo() {
  const reducedMotion = useReducedMotion();
  const [flowId, setFlowId] = useState("torque");
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(!reducedMotion);
  const ref = useRef(null);
  const inView = useInView(ref);

  const { steps } = flows.find((f) => f.id === flowId);
  const running = playing && inView;
  useEffect(() => {
    if (!running) return undefined;
    const timer = setInterval(() => setStep((s) => (s + 1) % steps.length), STEP_MS);
    return () => clearInterval(timer);
  }, [running, steps]);

  const [activeId, text] = steps[step];
  const onPath = new Set(steps.map(([id]) => id));

  return (
    <div ref={ref}>
      <DemoLayout
        visual={
          <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
            {layers.map((layer, row) =>
              layer.blocks.map((block) => {
                const active = block.id === activeId;
                return (
                  <div
                    key={block.id}
                    style={{ gridColumn: block.col, gridRow: `${row + 1} / span ${block.rowSpan ?? 1}` }}
                    className={`grid min-h-14 place-items-center rounded-lg border px-1 py-2 text-center transition-all duration-300 sm:min-h-16 ${
                      active
                        ? "border-white bg-accent text-navy-950 shadow-[0_0_28px_rgba(79,140,255,0.6)]"
                        : onPath.has(block.id)
                          ? "border-accent-light/70 bg-navy-700 text-white"
                          : "border-white/10 bg-navy-900 text-navy-200"
                    }`}
                  >
                    <div>
                      <p className="text-xs font-semibold leading-tight sm:text-sm">{block.label}</p>
                      <p className={`mt-0.5 text-[10px] leading-tight sm:text-xs ${active ? "text-navy-950" : "text-navy-200"}`}>
                        {block.id === "cdd" ? "Complex driver" : layer.name}
                      </p>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        }
      >
        <Choices
          label="Follow a signal"
          options={flows}
          value={flowId}
          onChange={(id) => {
            setFlowId(id);
            setStep(0);
          }}
        />
        <div className="min-h-36" aria-live={playing ? "off" : "polite"}>
          <p className="text-sm font-medium text-accent-light">
            Step {step + 1} of {steps.length}
          </p>
          <p className="font-display mt-1 text-xl font-bold text-white">{blockLabels[activeId]}</p>
          <p className="mt-2 text-sm leading-6 text-navy-100">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => setPlaying(!playing)}>
            {playing ? <Pause size={16} /> : <Play size={16} />}
            {playing ? "Pause" : "Play"}
          </Button>
          <Button
            onClick={() => {
              setPlaying(false);
              setStep((step + 1) % steps.length);
            }}
          >
            Next step <ChevronRight size={16} />
          </Button>
        </div>
      </DemoLayout>
    </div>
  );
}
