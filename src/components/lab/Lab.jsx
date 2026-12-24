import { useEffect, useRef, useState } from "react";
import SectionHeading from "../common/SectionHeading";
import SteeringDemo from "./SteeringDemo";
import AutosarDemo from "./AutosarDemo";
import BootDemo from "./BootDemo";
import CanDemo from "./CanDemo";
import PowerDemo from "./PowerDemo";
import PipelineDemo from "./PipelineDemo";

// In career order. Each demo opens from a link such as #lab-steering. `experience` must stay backed by the CV
// or by what the site owner has confirmed.
const demos = [
  {
    id: "lab-power",
    label: "Solar UPS",
    era: "SS Systems, 2013 – 2019",
    title: "Solar UPS, MPPT charging and fleet monitoring",
    experience: "At SS Systems I worked on smart solar UPS, MPPT charger and online UPS products, and developed an IoT system to monitor and control online UPS fleets.",
    Demo: PowerDemo,
  },
  {
    id: "lab-pipeline",
    label: "CI/CD",
    era: "UST Global, 2019 – 2022",
    title: "Automated build and release pipeline",
    experience: "At UST Global I set up build configurations and nightly builds with Bitbucket and Jenkins, and developed a fully automated pipeline.",
    Demo: PipelineDemo,
  },
  {
    id: "lab-steering",
    label: "Electric steering",
    era: "ZF, 2022 – present",
    title: "Electric power steering architectures",
    experience: "At ZF I integrated application software, AUTOSAR BSW and low-level drivers across all four of these EPS platforms.",
    Demo: SteeringDemo,
  },
  {
    id: "lab-autosar",
    label: "AUTOSAR",
    era: "ZF, 2022 – present",
    title: "Signal flow through the AUTOSAR layers",
    experience: "I configure BSW and MCAL, work with complex drivers, and have generated RTE, OS and NVM artifacts for steering ECUs.",
    Demo: AutosarDemo,
  },
  {
    id: "lab-boot",
    label: "Secure Boot",
    era: "ZF, 2022 – present",
    title: "Secure Boot chain of trust",
    experience: "I integrate Secure Boot and Secure Application features into ECU software to OEM cybersecurity requirements.",
    Demo: BootDemo,
  },
  {
    id: "lab-can",
    label: "CAN bus",
    era: "ZF, 2022 – present",
    title: "CAN frame encoding and error detection",
    experience: "I work with CAN, CAN FD and FlexRay, using CANoe, CANalyzer and CANape.",
    Demo: CanDemo,
  },
];

const demoFromHash = () => demos.find((d) => `#${d.id}` === window.location.hash);

export default function Lab() {
  const [activeId, setActiveId] = useState(() => (demoFromHash() ?? demos[0]).id);
  const tabRefs = useRef({});

  useEffect(() => {
    // The tabs do not exist yet when the browser first looks for a shared link's target.
    const demo = demoFromHash();
    if (demo) tabRefs.current[demo.id]?.scrollIntoView();
  }, []);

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
          eyebrow="Interactive demonstrations"
          title="Systems I have worked on"
          intro="Six working models that follow my career, from power electronics to build automation and vehicle steering."
        />

        <div role="tablist" aria-label="Demos" onKeyDown={onKeyDown} className="grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-6">
          {demos.map(({ id, label, era }) => {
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
                <span className="block">{label}</span>
                <span className={`mt-1 block font-sans text-xs font-medium ${active ? "text-navy-700" : "text-navy-200"}`}>{era}</span>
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
          These are simplified teaching models with made-up values. They contain no employer or customer designs or data.
        </p>
      </div>
    </section>
  );
}
