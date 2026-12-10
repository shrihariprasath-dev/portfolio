import { motion } from "framer-motion";
import SectionHeading from "../common/SectionHeading";

const experiences = [
  {
    role: "Software Engineer Expert",
    company: "ZF Overseas Inc.",
    location: "Seoul, South Korea (onsite)",
    year: "OCT 2026 – Present",
    highlights: [
      "Primary software interface between the OEM customer and ZF global software teams across Asia Pacific; own ECU software integration, quality and release readiness.",
      "Own ECU build, integration and baseline management across vehicle variants; integrate Secure Boot and Secure Application features to OEM cybersecurity requirements.",
      "Drive root-cause analysis of ECU and vehicle-level issues in support of design/product validation (DV/PV) and start-of-production (SOP) readiness; act as technical lead and SME for application engineers and cross-regional teams.",
    ],
    tags: ["ECU Integration", "Release Readiness", "Secure Boot", "DV/PV", "SOP"],
  },
  {
    role: "Software Technical Lead",
    company: "ZF Overseas Inc.",
    location: "Seoul, South Korea (onsite)",
    year: "SEP 2025 – SEP 2026",
    highlights: [
      "Led application software development and delivery for steering ECUs on AUTOSAR-based chassis platforms; coordinated feature integration and reusable design across product variants.",
      "Acted as technical interface across application, BSW, integration, validation, safety and cybersecurity teams; supported customer design reviews, debugging and release planning.",
    ],
    tags: ["AUTOSAR", "Steering ECU", "Chassis Platforms", "Technical Leadership"],
  },
  {
    role: "Technical Specialist → Technical Lead",
    company: "ZF Technology Centre India",
    location: "Hyderabad, India",
    year: "JAN 2022 – SEP 2025",
    progression: [
      { title: "Technical Lead – Automotive Embedded Software", period: "Jan 2024 – Sep 2025" },
      { title: "Technical Specialist", period: "Jan 2022 – Dec 2023" },
    ],
    highlights: [
      "Integrated application software, AUTOSAR BSW and low-level drivers across 4 Electric Power Steering (EPS) ECU platforms: Column Drive, Belt Drive, Dual Pinion and Steer-by-Wire.",
      "Configured AUTOSAR ECU models and generated RTE, OS and NVM artifacts; updated build configurations and linker scripts; integrated secure bootloader and cybersecurity features.",
      "Resolved OEM-reported software issues across Asia Pacific programs.",
    ],
    tags: ["EPS", "Steer-by-Wire", "AUTOSAR BSW", "RTE / OS / NVM", "Secure Bootloader"],
  },
  {
    role: "Embedded Software Lead",
    company: "UST Global Technologies",
    location: "Coimbatore, India",
    year: "MAR 2019 – JAN 2022",
    highlights: [
      "Developed and integrated embedded components for automotive platform software; managed component releases and baselines.",
      "Contributed to DevOps and CI/CD to improve build reliability; planned integration and testing with project management and engineering teams.",
    ],
    tags: ["Platform Software", "Release & Baseline", "DevOps", "CI/CD"],
  },
  {
    role: "Senior Engineer – Embedded System Design (R&D)",
    company: "SS Systems",
    location: "Coimbatore, India",
    year: "JAN 2016 – MAR 2019",
    highlights: [
      "Designed, programmed, tested and debugged embedded software for industrial power electronics and IoT products (MQTT), from requirements analysis through hardware/software architecture and delivery.",
      "Built test setups and jigs, ran bench and unit testing, and produced verification reports.",
      "Research Scholar at Anna University, Chennai (hybrid, alongside SS Systems), Jan 2016 – Feb 2019.",
    ],
    tags: ["Power Electronics", "IoT", "MQTT", "HW/SW Architecture"],
  },
  {
    role: "Engineer Design (R&D)",
    company: "SS Systems",
    location: "Coimbatore, India",
    year: "JUN 2013 – DEC 2015",
    highlights: [
      "Designed and developed software and hardware modules (analog circuit design, Autodesk EAGLE) for industrial and IoT products.",
    ],
    tags: ["Embedded Software", "Analog Design", "Autodesk EAGLE"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative bg-white text-navy-900 py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <SectionHeading
          eyebrow="Experience"
          title="14+ years, from R&D to OEM delivery"
          intro="Production ECU software for global OEMs, from industrial IoT products to steering ECUs at ZF."
        />

        <ol className="relative border-l-2 border-navy-100 ml-2 md:ml-3">
          {experiences.map((exp, i) => (
            <motion.li
              key={exp.year}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
              className="relative pl-8 md:pl-12 pb-12 last:pb-0"
            >
              <span
                className={`absolute -left-[9px] top-2 h-4 w-4 rounded-full border-4 border-white ${
                  i === 0 ? "bg-accent ring-4 ring-accent/20" : "bg-navy-900"
                }`}
              />

              <div className="rounded-2xl border border-navy-100 bg-white p-6 md:p-8 shadow-sm hover:shadow-xl hover:shadow-navy-900/5 hover:border-navy-200 transition-all">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
                  <div>
                    <h3 className="font-display text-xl md:text-2xl font-bold text-navy-900">{exp.role}</h3>
                    <p className="mt-1 font-medium text-navy-700">
                      {exp.company}
                      <span className="text-slate-500 font-normal"> · {exp.location}</span>
                    </p>
                  </div>
                  <span
                    className={`shrink-0 self-start rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${
                      i === 0 ? "bg-navy-900 text-white" : "bg-navy-50 text-navy-700"
                    }`}
                  >
                    {exp.year}
                  </span>
                </div>


                {exp.progression && (
                  <ul className="mt-4 space-y-1.5 border-l-2 border-navy-100 pl-4">
                    {exp.progression.map((step) => (
                      <li key={step.title} className="text-sm text-slate-600">
                        <span className="font-semibold text-navy-800">{step.title}</span>
                        <span className="text-slate-500"> · {step.period}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <ul className="mt-5 space-y-2.5 text-slate-700 leading-7">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-navy-700" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-navy-50 border border-navy-100 px-2.5 py-1 text-xs font-medium text-navy-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
