import { useState } from "react";
import { Plus } from "lucide-react";
import Section from "../common/Section";
import SectionHeading from "../common/SectionHeading";

const experiences = [
  {
    role: "Software Engineer Expert",
    company: "ZF Overseas Inc.",
    location: "Seoul, South Korea (onsite)",
    start: "2026",
    period: "Oct 2026 – present",
    summary: "Automotive ECU software development for an EPS product on Classic AUTOSAR.",
    highlights: [
      "Develop automotive ECU software for an Electric Power Steering (EPS) product, using Classic AUTOSAR architecture.",
      "Primary software interface between the OEM customer and ZF global software teams across Asia Pacific; own ECU software integration, quality and release readiness.",
      "Own ECU build, integration and baseline management across vehicle variants; integrate Secure Boot and Secure Application features to OEM cybersecurity requirements.",
      "Drive root-cause analysis of ECU and vehicle-level issues in support of design/product validation (DV/PV) and start-of-production (SOP) readiness; act as technical lead and SME for application engineers and cross-regional teams.",
      "Work within the application system engineering team in Korea, which also covers chassis systems: brake, steering and Vehicle Motion Control (VMC), including software-defined vehicle (SDV) systems.",
      "Bring core expertise in Electric Power Steering (EPS): Column Drive, Belt Drive and Steer-by-Wire.",
    ],
  },
  {
    role: "Software Technical Lead",
    company: "ZF Overseas Inc.",
    location: "Seoul, South Korea (onsite)",
    start: "2025",
    period: "Sep 2025 – Sep 2026",
    summary: "Application software delivery for steering ECUs.",
    highlights: [
      "Led application software development and delivery for steering ECUs on AUTOSAR-based chassis platforms; coordinated feature integration and reusable design across product variants.",
      "Acted as technical interface across application, BSW, integration, validation, safety and cybersecurity teams; supported customer design reviews, debugging and release planning.",
      "Ensured compliance with Automotive SPICE, ISO 26262 and ISO/SAE 21434 throughout the development life cycle.",
    ],
  },
  {
    role: "Technical Specialist → Technical Lead",
    company: "ZF Technology Centre India",
    location: "Hyderabad, India",
    start: "2022",
    period: "Jan 2022 – Sep 2025",
    summary: "Column Drive, Belt Drive and Steer-by-Wire EPS software.",
    progression: [
      { title: "Technical Lead – Automotive Embedded Software", period: "Jan 2024 – Sep 2025" },
      { title: "Technical Specialist", period: "Jan 2022 – Dec 2023" },
    ],
    highlights: [
      "Integrated application software, AUTOSAR BSW and low-level drivers across 4 Electric Power Steering (EPS) ECU platforms: Column Drive, Belt Drive, Dual Pinion and Steer-by-Wire.",
      "Configured AUTOSAR ECU models and generated RTE, OS and NVM artifacts; updated build configurations and linker scripts; integrated secure bootloader and cybersecurity features.",
      "Supported EPS programs for leading global OEMs and resolved OEM-reported software issues.",
      "Coordinated the team's project activities and provided technical support for debugging.",
    ],
  },
  {
    role: "Embedded Software Lead",
    company: "UST Global Technologies",
    location: "Coimbatore, India",
    start: "2019",
    period: "Mar 2019 – Jan 2022",
    summary: "Platform team for Electric Power Steering.",
    highlights: [
      "Developed and integrated platform software components (SWCs) for Electric Power Steering as a member of the EPS platform team; managed component releases and baselines.",
      "Planned software integration and testing with project management and engineering teams.",
      "Supported CI/CD adoption within the platform team (2020 – 2021): build configuration, nightly builds and an automated pipeline with Bitbucket and Jenkins.",
    ],
  },
  {
    role: "Engineer Design → Senior Engineer (R&D)",
    company: "SS Systems",
    location: "Coimbatore, India",
    start: "2013",
    period: "Jun 2013 – Mar 2019",
    summary: "Hybrid solar and grid power, and industrial power systems.",
    progression: [
      { title: "Senior Engineer – Embedded System Design (R&D)", period: "Jan 2016 – Mar 2019" },
      { title: "Engineer Design (R&D)", period: "Jun 2013 – Dec 2015" },
    ],
    highlights: [
      "Worked mainly on hybrid power systems that combine solar and grid supply, both on-grid and off-grid, including smart solar UPS and MPPT chargers.",
      "Developed industrial power systems: static stabilizers, online UPS, solar water pumps, and solar power systems for mobile towers at hill stations.",
      "Covered the full cycle, from requirements analysis and hardware/software architecture through to delivery.",
      "Developed an IoT-based fleet monitoring and control system for online UPS installations.",
      "Designed analog circuits and hardware modules (Autodesk EAGLE), built test setups and jigs, ran bench and unit testing, and produced verification reports.",
      "Research Scholar at Anna University, Chennai (hybrid, alongside SS Systems), Jan 2016 – Feb 2019.",
    ],
  },
];

export default function Experience() {
  const [openStart, setOpenStart] = useState(experiences[0].start);

  return (
    <Section id="experience" tone="white">
      <SectionHeading
        title="From R&D bench to OEM delivery"
        intro="Five positions since 2013, each closer to the vehicle. Select one to read the detail."
      />

      <ol className="relative">
        {/* The trace that joins the positions */}
        <span className="absolute bottom-10 left-[9px] top-10 w-[3px] rounded bg-navy-100 md:left-[11px]" aria-hidden="true" />
        {experiences.map((exp) => {
          const open = exp.start === openStart;
          return (
            <li key={exp.start} className="relative pl-10 md:pl-16">
              <span
                className={`absolute left-0 top-9 h-[21px] w-[21px] rounded-full border-4 transition-colors md:top-12 md:h-[25px] md:w-[25px] ${
                  open ? "border-accent bg-white shadow-[0_0_0_6px_rgba(79,140,255,0.18)]" : "border-navy-200 bg-white"
                }`}
                aria-hidden="true"
              />
              <h3>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`role-${exp.start}`}
                  onClick={() => setOpenStart(open ? null : exp.start)}
                  className="group grid w-full grid-cols-[1fr_auto] items-start gap-x-6 border-b border-navy-100 py-7 text-left md:grid-cols-[10rem_1fr_auto] md:py-9"
                >
                  <span
                    className={`font-display col-span-2 text-4xl font-extrabold leading-none transition-colors md:col-span-1 md:text-5xl ${
                      open ? "text-accent" : "text-navy-200 group-hover:text-navy-400"
                    }`}
                  >
                    {exp.start}
                  </span>
                  <span className="mt-3 md:mt-0">
                    <span className="font-display block text-xl font-bold leading-tight text-navy-900 md:text-3xl">{exp.role}</span>
                    <span className="mt-1.5 block font-medium text-navy-700">
                      {exp.company}, {exp.location}
                    </span>
                    <span className="mt-1 block text-slate-600">{exp.summary}</span>
                  </span>
                  <Plus
                    size={26}
                    className={`mt-3 text-navy-700 transition-transform duration-300 md:mt-1 ${open ? "rotate-45" : ""}`}
                    aria-hidden="true"
                  />
                </button>
              </h3>
              <div id={`role-${exp.start}`} hidden={!open} className="pb-10 pt-6 md:pl-[11.5rem] md:pr-12">
                {exp.progression ? (
                  <ul className="mb-5 space-y-1 text-navy-900">
                    {exp.progression.map((step) => (
                      <li key={step.title}>
                        <span className="font-semibold">{step.title}</span>
                        <span className="block text-slate-600 md:inline"> {step.period}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mb-5 font-semibold text-navy-900">{exp.period}</p>
                )}
                <ul className="max-w-3xl list-disc space-y-3 pl-5 leading-7 text-slate-700 marker:text-accent">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
