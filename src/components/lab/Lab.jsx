import { useEffect, useRef, useState } from "react";
import SteeringDemo from "./SteeringDemo";
import AutosarDemo from "./AutosarDemo";
import BootDemo from "./BootDemo";
import CanDemo from "./CanDemo";
import PowerDemo from "./PowerDemo";
import PipelineDemo from "./PipelineDemo";
import SdvDemo from "./SdvDemo";

// Order follows the areas of expertise in hero/stops.js. Each demo opens from a link such as
// #lab-steering. `experience` must stay backed by the CV or by what the site owner has confirmed.
const demos = [
  {
    id: "lab-autosar",
    label: "AUTOSAR architecture",
    org: "ZF",
    era: "2022 – present",
    title: "Signal flow through the AUTOSAR layers",
    experience: "Expertise in AUTOSAR architecture, Classic and Adaptive. Current work covers ECU software for an EPS product on Classic AUTOSAR, including BSW and MCAL configuration, complex drivers, and RTE, OS and NVM artifacts for steering ECUs. This model shows the Classic layers.",
    Demo: AutosarDemo,
  },
  {
    id: "lab-pipeline",
    label: "CI/CD Automation",
    org: "UST Global",
    era: "2019 – 2022",
    title: "Releasing EPS platform software",
    experience: "Development and integration of software components in the Electric Power Steering platform team at UST Global. The role included support for CI/CD adoption with Bitbucket and Jenkins, which this model shows.",
    Demo: PipelineDemo,
  },
  {
    id: "lab-steering",
    label: "Electric Power Steering",
    org: "ZF",
    era: "2022 – present",
    title: "Electric power steering architectures",
    experience: "Core expertise in EPS. Integration of application software, AUTOSAR BSW and low-level drivers for Column Drive, Belt Drive and Steer-by-Wire at ZF in Hyderabad, with steering work continuing in Korea.",
    Demo: SteeringDemo,
  },
  {
    id: "lab-sdv",
    label: "SDVs",
    org: "ZF",
    era: "2025 – present",
    title: "Over-the-air update of a software-defined vehicle",
    experience: "Work on software-defined vehicle systems within the application system engineering team in Korea. Platform skills include Adaptive AUTOSAR, SDV middleware and over-the-air updates with A/B swap.",
    Demo: SdvDemo,
  },
  {
    id: "lab-boot",
    label: "Secure Boot",
    org: "ZF",
    era: "2022 – present",
    title: "Secure Boot chain of trust",
    experience: "Integration of Secure Boot and Secure Application features into ECU software to OEM cybersecurity requirements.",
    Demo: BootDemo,
  },
  {
    id: "lab-can",
    label: "CAN bus",
    org: "ZF",
    era: "2022 – present",
    title: "CAN frame encoding and error detection",
    experience: "Practical experience with CAN, CAN FD and FlexRay, using CANoe, CANalyzer and CANape.",
    Demo: CanDemo,
  },
  {
    id: "lab-power",
    label: "Industrial Electronics",
    org: "SS Systems",
    era: "2013 – 2019",
    title: "Hybrid solar and grid power",
    experience: "Development of hybrid power systems that combine solar and grid supply, on-grid and off-grid, and of industrial power systems at SS Systems. The work also included an IoT system to monitor and control online UPS fleets.",
    Demo: PowerDemo,
  },
];

const demoFromHash = () => demos.find((d) => `#${d.id}` === window.location.hash);

// The interactive demos, shown inside the About section.
export default function Lab() {
  const [activeId, setActiveId] = useState(() => (demoFromHash() ?? demos[0]).id);
  const tabRefs = useRef({});
  const listRef = useRef(null);

  useEffect(() => {
    // The tabs do not exist yet when the browser first looks for a shared link's target.
    const demo = demoFromHash();
    if (!demo) return;
    const show = () => tabRefs.current[demo.id]?.scrollIntoView();
    show();
    // The About text above changes height once the web fonts arrive.
    document.fonts?.ready.then(show);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const demo = demoFromHash();
      if (demo) setActiveId(demo.id);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // On phones the stations scroll sideways; keep the open one in view.
  useEffect(() => {
    const tab = tabRefs.current[activeId];
    listRef.current?.scrollTo({ left: tab.offsetLeft - 24, behavior: "smooth" });
  }, [activeId]);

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
    <div id="lab" className="mt-20 scroll-mt-24 md:mt-28">
      <h3 className="font-display text-3xl font-extrabold leading-tight text-balance text-navy-900 md:text-5xl">
        Interactive system demonstrations
      </h3>
      <p className="mb-10 mt-4 max-w-2xl text-lg leading-relaxed text-slate-600 md:mb-14">
        Seven working models on one signal path, from AUTOSAR architecture to industrial electronics. Select a system to operate its model.
      </p>

      <div
        ref={listRef}
        role="tablist"
        aria-label="Demonstrations"
        onKeyDown={onKeyDown}
        className="relative -mx-6 flex overflow-x-auto px-6 [scrollbar-width:none] md:mx-0 md:px-0 lg:grid lg:grid-cols-7"
      >
        {demos.map(({ id, label, org, era }, i) => {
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
              className="group relative flex w-44 flex-col items-start shrink-0 scroll-mt-28 pb-6 pr-4 pt-1 text-left lg:w-auto"
            >
              {/* The copper trace and this station's pad */}
              {i < demos.length - 1 && (
                <svg className="absolute left-0 top-4 h-1 w-full overflow-visible" aria-hidden="true">
                  <line x1="0" x2="100%" y1="2" y2="2" className="stroke-navy-200" strokeWidth="3" />
                  <line x1="0" x2="100%" y1="2" y2="2" className="lab-flow stroke-accent" strokeWidth="3" strokeDasharray="4 12" />
                </svg>
              )}
              <span
                className={`relative grid h-7 w-7 place-items-center rounded-full border-[3px] transition-colors ${
                  active
                    ? "border-navy-900 bg-accent shadow-[0_0_0_6px_rgba(79,140,255,0.2)]"
                    : "border-navy-300 bg-white group-hover:border-navy-700"
                }`}
              />
              <span className={`mt-4 block min-h-14 pr-2 lg:min-h-21 xl:min-h-14 font-display text-lg font-bold transition-colors ${active ? "text-navy-900" : "text-navy-500 group-hover:text-navy-900"}`}>
                {label}
              </span>
              <span className="mt-1 block text-sm leading-5 text-slate-600">
                {org}
                <span className="block whitespace-nowrap">{era}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        id="lab-panel"
        role="tabpanel"
        aria-labelledby={activeId}
        className="-mx-3 rounded-3xl bg-navy-950 p-5 md:mx-0 md:p-10"
      >
        <h4 className="font-display text-2xl font-bold text-white md:text-3xl">{title}</h4>
        <p className="mb-8 mt-3 max-w-3xl leading-7 text-navy-100">{experience}</p>
        <Demo />
      </div>

      <p className="mt-5 text-sm text-slate-600">
        These are simplified teaching models with made-up values. They contain no employer or customer designs or data.
      </p>
    </div>
  );
}
