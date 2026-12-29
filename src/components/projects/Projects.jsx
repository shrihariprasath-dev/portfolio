import { ArrowUp } from "lucide-react";
import Section from "../common/Section";
import SectionHeading from "../common/SectionHeading";
import {
  ChassisArt,
  EvArt,
  FleetArt,
  LayersArt,
  LockArt,
  PipelineArt,
  SdvArt,
  SolarArt,
  StabilizerArt,
  SteeringArt,
  TowerArt,
} from "./artwork";

// Cards follow the order of the areas of expertise in hero/stops.js.
// `demo` links a card to the matching demo inside the About section.
const automotive = [
  {
    title: "AUTOSAR architecture for EPS ECUs",
    org: "ZF",
    description:
      "Current work: automotive ECU software for an EPS product on Classic AUTOSAR, with ECU integration and release readiness through DV/PV validation to SOP.",
    demo: { href: "#lab-autosar", label: "View the signal flow" },
    Art: LayersArt,
  },
  {
    title: "CI/CD Automation for EPS platform software",
    org: "UST Global",
    description: "Software components developed and integrated in the EPS platform team, with CI/CD adoption as part of the role.",
    demo: { href: "#lab-pipeline", label: "Run the pipeline" },
    Art: PipelineArt,
  },
  {
    title: "Electric Power Steering (CD/BD/SBW)",
    org: "ZF",
    description:
      "Core expertise: application software, AUTOSAR BSW and low-level drivers for Column Drive, Belt Drive and Steer-by-Wire EPS.",
    demo: { href: "#lab-steering", label: "Compare the steering types" },
    Art: SteeringArt,
  },
  {
    title: "Software-defined vehicles (SDVs)",
    org: "ZF, Korea",
    description: "Work on software-defined vehicle systems within the application system engineering team in Korea.",
    demo: { href: "#lab-sdv", label: "Run an over-the-air update" },
    Art: SdvArt,
  },
  {
    title: "Secure Boot and Secure Application",
    org: "ZF",
    description: "Secure bootloader and application protection integrated to OEM cybersecurity requirements and ISO/SAE 21434.",
    demo: { href: "#lab-boot", label: "View the chain of trust" },
    Art: LockArt,
  },
  {
    title: "Chassis systems",
    org: "ZF, Korea",
    description:
      "Software for brake, steering and vehicle motion control, within the application system engineering team in Korea.",
    Art: ChassisArt,
  },
];

const power = [
  {
    title: "Hybrid solar and grid power",
    org: "Industrial Electronics, SS Systems",
    description: "Power systems that combine solar and grid supply, on-grid and off-grid, including smart solar UPS and MPPT chargers.",
    demo: { href: "#lab-power", label: "Operate the hybrid system" },
    Art: SolarArt,
  },
  {
    title: "Solar power for remote sites",
    org: "Industrial Electronics, SS Systems",
    description: "Solar water pumps, and solar power systems for mobile towers at hill stations.",
    Art: TowerArt,
  },
  {
    title: "Industrial power systems",
    org: "Industrial Electronics, SS Systems",
    description: "Static stabilizers and online UPS systems that give industrial equipment a steady supply.",
    Art: StabilizerArt,
  },
  {
    title: "IoT fleet monitoring",
    org: "Industrial Electronics, SS Systems",
    description: "Remote monitoring and control for fleets of online UPS systems.",
    demo: { href: "#lab-power", label: "View the power model" },
    Art: FleetArt,
  },
];

// A sideways carousel on phones, a grid from md up
function Cards({ projects, columns }) {
  return (
    <div
      className={`-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:px-0 md:pb-0 ${columns}`}
    >
      {projects.map(({ title, org, description, demo, Art }) => (
        <article key={title} className="flex w-[82%] shrink-0 snap-start flex-col overflow-hidden rounded-3xl bg-navy-900 md:w-auto">
          <div className="aspect-[5/3] bg-gradient-to-br from-navy-700 to-navy-900">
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
  );
}

export default function Projects() {
  return (
    <Section id="projects" tone="deep">
      <SectionHeading dark title="Selected work" intro="Vehicle programs, research and products from each stage of a 13+ year career." />

      <Cards projects={automotive} columns="lg:grid-cols-3" />

      {/* Confidential: name the topic only. Do not add method, data or results here. */}
      <article className="my-6 grid overflow-hidden rounded-3xl bg-navy-900 md:grid-cols-[1.35fr_1fr]">
        <div className="h-60 bg-gradient-to-br from-[#2a5fd0] to-navy-800 md:h-[26rem]">
          <EvArt />
        </div>
        <div className="flex flex-col justify-center p-6 md:p-10">
          <p className="text-navy-200">PG Diploma, IIT Delhi</p>
          <h3 className="font-display mt-2 text-3xl font-bold text-white md:text-4xl">Machine learning for electric vehicles</h3>
          <p className="mt-4 text-lg leading-8 text-navy-100">
            PG diploma project in machine learning with IIT Delhi, including a project on range estimation for EV systems. Further details are confidential.
          </p>
        </div>
      </article>

      <Cards projects={power} columns="lg:grid-cols-4" />
    </Section>
  );
}
