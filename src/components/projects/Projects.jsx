import { ArrowUp } from "lucide-react";
import Section from "../common/Section";
import SectionHeading from "../common/SectionHeading";
import { ChassisArt, EvArt, LayersArt, LockArt, PipelineArt, SolarArt, SteeringArt } from "./artwork";

// `demo` links a card to the matching demo in the lab section.
const projects = [
  {
    title: "Steering ECU software",
    org: "ZF",
    description:
      "Application software, ECU integration and release readiness on AUTOSAR-based chassis platforms, through DV/PV validation to SOP.",
    demo: { href: "#lab-autosar", label: "View the signal flow" },
    Art: LayersArt,
  },
  {
    title: "Four EPS platforms",
    org: "ZF",
    description:
      "Application software, AUTOSAR BSW and low-level drivers integrated for Column Drive, Belt Drive, Dual Pinion and Steer-by-Wire.",
    demo: { href: "#lab-steering", label: "Compare the steering types" },
    Art: SteeringArt,
  },
  {
    title: "Secure Boot and Secure Application",
    org: "ZF",
    description: "Secure bootloader and application protection integrated to OEM cybersecurity requirements and ISO/SAE 21434.",
    demo: { href: "#lab-boot", label: "View the chain of trust" },
    Art: LockArt,
  },
  {
    title: "Active chassis systems",
    org: "Automotive ECU",
    description:
      "7+ years of platform-level software for real-time ECUs in Electric Power Steering, Electric Power Brake and Vehicle Motion Control.",
    Art: ChassisArt,
  },
  {
    title: "EPS platform software and CI/CD",
    org: "UST Global",
    description: "Platform software components, with a fully automated pipeline covering build configuration and nightly builds.",
    demo: { href: "#lab-pipeline", label: "Run the pipeline" },
    Art: PipelineArt,
  },
  {
    title: "Solar UPS and fleet monitoring",
    org: "SS Systems",
    description: "Smart solar UPS, MPPT charger and online UPS products, with IoT monitoring and control for online UPS fleets.",
    demo: { href: "#lab-power", label: "Operate the solar UPS" },
    Art: SolarArt,
  },
];

export default function Projects() {
  return (
    <Section id="projects" tone="deep">
      <SectionHeading dark title="Selected work" intro="Research, vehicle programs and products from each stage of my career." />

      {/* Confidential: name the topic only. Do not add method, data or results here. */}
      <article className="grid overflow-hidden rounded-3xl bg-navy-900 md:grid-cols-[1.35fr_1fr]">
        <div className="h-60 bg-gradient-to-br from-[#2a5fd0] to-navy-800 md:h-[26rem]">
          <EvArt />
        </div>
        <div className="flex flex-col justify-center p-6 md:p-10">
          <p className="text-navy-200">PG Diploma, IIT Delhi</p>
          <h3 className="font-display mt-2 text-3xl font-bold text-white md:text-4xl">Machine learning for electric vehicles</h3>
          <p className="mt-4 text-lg leading-8 text-navy-100">
            I am working in machine learning with IIT Delhi for my PG diploma project, and have developed a project on range
            estimation for EV systems. Further details are confidential.
          </p>
        </div>
      </article>

      {/* A sideways carousel on phones, a grid from md up */}
      <div className="-mx-6 mt-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:px-0 lg:grid-cols-3">
        {projects.map(({ title, org, description, demo, Art }) => (
          <article key={title} className="flex w-[82%] shrink-0 snap-start flex-col overflow-hidden rounded-3xl bg-navy-900 md:w-auto">
            <div className="h-52 bg-gradient-to-br from-navy-700 to-navy-900 md:h-60">
              <Art />
            </div>
            <div className="flex flex-1 flex-col p-6 md:p-7">
              <p className="text-navy-200">{org}</p>
              <h3 className="font-display mt-1 text-2xl font-bold leading-tight text-white">{title}</h3>
              <p className="mb-5 mt-3 leading-7 text-navy-100">{description}</p>
              {demo && (
                <a
                  href={demo.href}
                  className="mt-auto inline-flex items-center gap-1.5 self-start font-semibold text-white underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-light"
                >
                  {demo.label} <ArrowUp size={16} />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
