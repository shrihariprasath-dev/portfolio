import { motion } from "framer-motion";
import { ArrowUp, BatteryCharging } from "lucide-react";
import SectionHeading from "../common/SectionHeading";

// `demo` links a card to the matching demo in the lab section.
const projects = [
  {
    // Confidential: name the topic only. Do not add method, data or results here.
    title: "Machine Learning for Electric Vehicles",
    org: "PG Diploma · IIT Delhi",
    featured: true,
    description:
      "I am working in machine learning with IIT Delhi for my PG diploma project, and have developed a project on range estimation for EV systems. Further details are confidential.",
    tags: ["Machine Learning", "Electric Vehicles", "Range Estimation"],
    renderGraphic: () => (
      <div className="w-full h-full bg-navy-950 p-6 flex items-center justify-center gap-6 select-none">
        <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl border border-white/30 bg-navy-900 text-accent-light">
          <BatteryCharging size={38} strokeWidth={1.5} />
        </div>
        <p className="font-display text-xl md:text-2xl font-bold leading-snug text-white">
          EV range
          <span className="block text-navy-200">estimation</span>
        </p>
      </div>
    ),
  },
  {
    title: "Steering ECU Software",
    org: "ZF",
    description:
      "Application software development, ECU integration, baselines and release readiness for steering ECUs on AUTOSAR-based chassis platforms, through DV/PV validation to SOP.",
    demo: { href: "#lab-autosar", label: "View the signal flow" },
    tags: ["AUTOSAR", "Steering ECU", "DV/PV", "SOP Readiness"],
    renderGraphic: () => (
      <div className="w-full h-full bg-navy-950 p-6 flex flex-col justify-center space-y-2 font-mono text-[10px] tracking-wider select-none">
        <div className="w-full py-2 bg-white/10 border border-white/40 text-white text-center rounded font-bold">APPLICATION LAYER</div>
        <div className="w-full py-1 bg-accent/15 border border-accent/40 text-accent-light text-center rounded italic">RTE (Run-Time Environment)</div>
        <div className="grid grid-cols-3 gap-1.5 text-center text-navy-200">
          <div className="py-2.5 bg-navy-900 border border-navy-700 rounded">Services</div>
          <div className="py-2.5 bg-navy-900 border border-navy-700 rounded">ECU Abstr.</div>
          <div className="py-2.5 bg-navy-900 border border-navy-700 rounded">MCAL</div>
        </div>
        <div className="w-full py-1.5 bg-navy-800/60 border border-navy-600 text-navy-300 text-center rounded text-[9px]">MICROCONTROLLER HARDWARE</div>
      </div>
    ),
  },
  {
    title: "EPS Integration Across Product Types",
    org: "ZF",
    description:
      "Integrated application software, AUTOSAR BSW and low-level drivers across 4 EPS ECU platforms (Column Drive, Belt Drive, Dual Pinion, Steer-by-Wire) and resolved OEM-reported software issues.",
    demo: { href: "#lab-steering", label: "Compare the four steering types" },
    tags: ["EPS", "Steer-by-Wire", "RTE / OS / NVM", "Linker Scripts"],
    renderGraphic: () => (
      <div className="w-full h-full bg-navy-950 p-6 flex flex-col justify-center gap-3 font-mono text-[10px] select-none">
        <div className="w-full py-2 bg-white/10 border border-white/40 text-white text-center rounded font-bold tracking-wider">
          EPS SOFTWARE PLATFORM
        </div>
        <div className="grid grid-cols-2 gap-2 text-center">
          {["Column Drive", "Belt Drive", "Dual Pinion", "Steer-by-Wire"].map((v) => (
            <div key={v} className="py-2.5 bg-navy-900 border border-navy-700 text-navy-100 rounded">
              {v}
            </div>
          ))}
        </div>
        <div className="w-full py-1.5 bg-navy-800/60 border border-navy-600 text-navy-300 text-center rounded text-[9px]">
          SWC · BSW · LOW-LEVEL DRIVERS
        </div>
      </div>
    ),
  },
  {
    title: "Secure Boot & Secure Application",
    org: "ZF",
    description:
      "Integrated the secure bootloader, Secure Boot and Secure Application features into ECU software to OEM cybersecurity requirements, in line with ISO/SAE 21434.",
    demo: { href: "#lab-boot", label: "View the chain of trust" },
    tags: ["Secure Boot", "ISO/SAE 21434", "Bootloader", "ECU Security"],
    renderGraphic: () => (
      <div className="w-full h-full bg-navy-950 flex flex-col items-center justify-center space-y-3 p-4 font-mono text-[10px] select-none">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-navy-900 border border-navy-700 text-navy-200 rounded">Bootloader</div>
          <div className="text-white font-bold animate-pulse">➔ verify ➔</div>
          <div className="p-2 bg-white/10 border border-white/30 text-white rounded flex items-center gap-1">🔒 Application</div>
        </div>
        <div className="w-4/5 bg-navy-900 border border-navy-700 rounded p-1.5 text-center text-[9px] text-navy-200 flex items-center justify-center gap-2">
          <span className="text-accent-light">ISO/SAE 21434</span> <span className="text-white font-bold">Cybersecurity</span>
        </div>
      </div>
    ),
  },
  {
    title: "Active Chassis Systems",
    org: "Automotive ECU",
    description:
      "7+ years of hands-on platform-level software for deterministic, standards-compliant real-time ECUs in Electric Power Steering, Electric Power Brake and Vehicle Motion Control.",
    tags: ["EPS", "Electric Power Brake", "Vehicle Motion Control"],
    renderGraphic: () => (
      <div className="w-full h-full bg-navy-950 p-6 flex items-center justify-center font-mono text-[10px] select-none">
        <div className="grid grid-cols-3 gap-2 w-full text-center">
          {[
            ["STEER", "EPS"],
            ["BRAKE", "EPB"],
            ["MOTION", "VMC"],
          ].map(([label, short]) => (
            <div key={label} className="py-5 bg-navy-900 border border-white/30 rounded">
              <p className="text-white font-bold text-sm">{short}</p>
              <p className="text-navy-300 text-[9px] mt-1 tracking-wider">{label}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    title: "EPS Platform Software & CI/CD",
    org: "UST Global",
    description:
      "Developed and integrated platform software components for Electric Power Steering, and built a fully automated pipeline with build configuration and nightly builds.",
    demo: { href: "#lab-pipeline", label: "Run the pipeline" },
    tags: ["SWC", "Release & Baseline", "Bitbucket", "Jenkins"],
    renderGraphic: () => (
      <div className="w-full h-full bg-navy-950 p-6 flex items-center justify-center font-mono text-[10px] select-none">
        <div className="flex items-center justify-between w-full">
          {["Build", "Test", "Integrate", "Release"].map((stage, i, arr) => (
            <div key={stage} className="flex items-center">
              <div className="px-2 py-2 bg-navy-900 border border-white/30 text-white rounded">{stage}</div>
              {i < arr.length - 1 && <span className="text-navy-400 px-1">➔</span>}
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    title: "Solar UPS, MPPT & Fleet Monitoring",
    org: "SS Systems",
    description:
      "Worked on smart solar UPS, MPPT charger and online UPS products, and developed an IoT-based monitoring and control system for online UPS fleets.",
    demo: { href: "#lab-power", label: "Operate the solar UPS" },
    tags: ["Power Electronics", "MPPT", "MQTT", "Autodesk EAGLE"],
    renderGraphic: () => (
      <div className="w-full h-full bg-navy-950 relative flex items-center justify-center p-4 font-mono text-[10px] select-none">
        <div className="absolute w-3/5 h-[2px] bg-navy-800 top-1/2" />
        <div className="z-10 flex justify-between items-center w-full px-6">
          <div className="p-2 bg-navy-900 border border-white/40 rounded text-white text-center">
            <p className="font-bold">MCU</p>
            <span className="text-[8px] text-navy-300">Control</span>
          </div>
          <div className="p-2 bg-navy-900 border border-navy-600 rounded text-navy-100 text-center">
            <p className="font-bold">Power</p>
            <span className="text-[8px] text-navy-300">Stage</span>
          </div>
          <div className="p-2 bg-navy-900 border border-accent/50 rounded text-accent-light text-center">
            <p className="font-bold">Cloud</p>
            <span className="text-[8px] text-navy-300">IoT</span>
          </div>
        </div>
      </div>
    ),
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative bg-gradient-to-b from-navy-900 to-navy-950 py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-50" />
      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <SectionHeading
          dark
          eyebrow="Key programs"
          title="Selected work"
          intro="The programs, platforms and research behind the roles."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
              viewport={{ once: true }}
              className={`group flex flex-col overflow-hidden rounded-2xl border bg-white/[0.04] hover:border-white/30 hover:-translate-y-1 transition-all duration-300 ${
                project.featured ? "border-accent/60 md:col-span-2 lg:col-span-3 md:grid md:grid-cols-2" : "border-white/10"
              }`}
            >
              <div className={`h-48 border-b border-white/10 overflow-hidden ${project.featured ? "md:h-full md:min-h-56 md:border-b-0 md:border-r" : ""}`}>{project.renderGraphic()}</div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-light">
                    {project.org}
                  </p>
                  <h3 className="font-display mt-2 text-xl font-bold text-white">{project.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-navy-200">{project.description}</p>
                  {project.demo && (
                    <a
                      href={project.demo.href}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-light"
                    >
                      {project.demo.label} <ArrowUp size={14} />
                    </a>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-navy-800/80 border border-navy-700 px-2 py-0.5 text-[11px] font-medium text-navy-100"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
