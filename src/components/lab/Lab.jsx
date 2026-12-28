import { useEffect, useRef, useState } from "react";
import SteeringDemo from "./SteeringDemo";
import AutosarDemo from "./AutosarDemo";
import BootDemo from "./BootDemo";
import CanDemo from "./CanDemo";
import PowerDemo from "./PowerDemo";
import PipelineDemo from "./PipelineDemo";
import SdvDemo from "./SdvDemo";

// EPS and AUTOSAR first, then SDV, with power systems last. Each demo opens from a link such as #lab-steering. `experience` must stay backed by the CV
// or by what the site owner has confirmed.
const demos = [
  {
    id: "lab-autosar",
    label: "AUTOSAR",
    org: "ZF",
    era: "2022 – present",
    title: "Signal flow through the AUTOSAR layers",
    experience: "I currently develop ECU software for an EPS product on Classic AUTOSAR. I configure BSW and MCAL, work with complex drivers, and have generated RTE, OS and NVM artifacts for steering ECUs.",
    Demo: AutosarDemo,
  },
  {
    id: "lab-steering",
    label: "Steering",
    org: "ZF",
    era: "2022 – present",
    title: "Electric power steering architectures",
    experience: "EPS is my core expertise. At ZF in Hyderabad I worked on Column Drive, Belt Drive and Steer-by-Wire, integrating application software, AUTOSAR BSW and low-level drivers, and I continue with steering in Korea.",
    Demo: SteeringDemo,
  },
  {
    id: "lab-boot",
    label: "Secure Boot",
    org: "ZF",
    era: "2022 – present",
    title: "Secure Boot chain of trust",
    experience: "I integrate Secure Boot and Secure Application features into ECU software to OEM cybersecurity requirements.",
    Demo: BootDemo,
  },
  {
    id: "lab-can",
    label: "CAN bus",
    org: "ZF",
    era: "2022 – present",
    title: "CAN frame encoding and error detection",
    experience: "I work with CAN, CAN FD and FlexRay, using CANoe, CANalyzer and CANape.",
    Demo: CanDemo,
  },
  {
    id: "lab-pipeline",
    label: "EPS platform",
    org: "UST Global",
    era: "2019 – 2022",
    title: "Releasing EPS platform software",
    experience: "At UST Global I worked in the platform team for Electric Power Steering, developing and integrating software components. As part of that role I supported CI/CD adoption with Bitbucket and Jenkins, which this model shows.",
    Demo: PipelineDemo,
  },
  {
    id: "lab-sdv",
    label: "SDV",
    org: "ZF",
    era: "2025 – present",
    title: "Over-the-air update of a software-defined vehicle",
    experience: "In Korea I work within the application system engineering team on software-defined vehicle systems. My platform skills include AUTOSAR Adaptive, SDV middleware and over-the-air updates with A/B swap.",
    Demo: SdvDemo,
  },
  {
    id: "lab-power",
    label: "Hybrid power",
    org: "SS Systems",
    era: "2013 – 2019",
    title: "Hybrid solar and grid power",
    experience: "At SS Systems I worked mainly on hybrid power systems that combine solar and grid supply, on-grid and off-grid, and on industrial power systems. I also developed an IoT system to monitor and control online UPS fleets.",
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
        Operate the systems behind my career
      </h3>
      <p className="mb-10 mt-4 max-w-2xl text-lg leading-relaxed text-slate-600 md:mb-14">
        Seven working models on one signal path, from EPS and AUTOSAR to software-defined vehicles and power systems. Choose a station and take the controls.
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
              <span className={`mt-4 block font-display text-lg font-bold transition-colors ${active ? "text-navy-900" : "text-navy-500 group-hover:text-navy-900"}`}>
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
