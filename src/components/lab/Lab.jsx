import { useEffect, useRef, useState } from "react";
import SectionHeading from "../common/SectionHeading";
import SteeringDemo from "./SteeringDemo";
import AutosarDemo from "./AutosarDemo";
import BootDemo from "./BootDemo";
import CanDemo from "./CanDemo";

// Each demo opens from a link such as #lab-steering. `experience` must stay backed by the CV.
const demos = [
  {
    id: "lab-steering",
    label: "Electric steering",
    title: "Four ways to assist the driver",
    experience: "At ZF I integrated application software, AUTOSAR BSW and low-level drivers across all four of these EPS platforms.",
    Demo: SteeringDemo,
  },
  {
    id: "lab-autosar",
    label: "AUTOSAR",
    title: "One signal, from pin to application and back",
    experience: "I configure BSW and MCAL, work with complex drivers, and have generated RTE, OS and NVM artifacts for steering ECUs.",
    Demo: AutosarDemo,
  },
  {
    id: "lab-boot",
    label: "Secure Boot",
    title: "Software has to earn the right to run",
    experience: "I integrate Secure Boot and Secure Application features into ECU software to OEM cybersecurity requirements.",
    Demo: BootDemo,
  },
  {
    id: "lab-can",
    label: "CAN bus",
    title: "What a steering message looks like on the wire",
    experience: "I work with CAN, CAN FD and FlexRay, using CANoe, CANalyzer and CANape.",
    Demo: CanDemo,
  },
];

const demoFromHash = () => demos.find((d) => `#${d.id}` === window.location.hash);

export default function Lab() {
  const [activeId, setActiveId] = useState(() => (demoFromHash() ?? demos[0]).id);
  const tabRefs = useRef({});

  useEffect(() => {
    const onHashChange = () => {
      const demo = demoFromHash();
      if (demo) setActiveId(demo.id);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const select = (id) => {
    setActiveId(id);
    // Keeps the address shareable, and lets a later link to another demo fire hashchange.
    window.history.replaceState(null, "", `#${id}`);
  };

  const onKeyDown = (e) => {
    const index = demos.findIndex((d) => d.id === activeId);
    const next = {
      ArrowRight: (index + 1) % demos.length,
      ArrowLeft: (index - 1 + demos.length) % demos.length,
      Home: 0,
      End: demos.length - 1,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(demos[next].id);
    tabRefs.current[demos[next].id]?.focus();
  };

  const { title, experience, Demo } = demos.find((d) => d.id === activeId);

  return (
    <section id="lab" className="relative overflow-hidden bg-gradient-to-b from-navy-900 to-navy-950 py-24 md:py-32">
      <div className="absolute inset-0 bg-grid opacity-50" />
      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading
          dark
          eyebrow="Interactive lab"
          title="Try the systems I work on"
          intro="Turn the wheel, trace a signal, tamper with an ECU or corrupt a CAN frame."
        />

        <div role="tablist" aria-label="Demos" onKeyDown={onKeyDown} className="grid grid-cols-2 gap-2 md:grid-cols-4">
          {demos.map(({ id, label }) => {
            const active = id === activeId;
            return (
              <button
                key={id}
                id={id}
                ref={(node) => {
                  tabRefs.current[id] = node;
                }}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls="lab-panel"
                tabIndex={active ? 0 : -1}
                onClick={() => select(id)}
                className={`scroll-mt-28 rounded-xl border px-4 py-3.5 text-left font-display font-bold transition-colors ${
                  active
                    ? "border-white bg-white text-navy-900"
                    : "border-white/15 bg-white/[0.04] text-white hover:border-white/40"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div
          id="lab-panel"
          role="tabpanel"
          aria-labelledby={activeId}
          className="mt-4 rounded-2xl border border-white/15 bg-navy-900/80 p-5 md:p-8"
        >
          <h3 className="font-display text-xl font-bold text-white md:text-2xl">{title}</h3>
          <p className="mb-8 mt-2 max-w-3xl text-sm leading-6 text-navy-200 md:text-base">{experience}</p>
          <Demo />
        </div>

        <p className="mt-4 text-sm text-navy-200">
          These are simplified teaching models with made-up values. They contain no ZF or customer designs or data.
        </p>
      </div>
    </section>
  );
}
