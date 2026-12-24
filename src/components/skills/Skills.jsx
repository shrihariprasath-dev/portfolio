import Section from "../common/Section";
import SectionHeading from "../common/SectionHeading";

// Skill groups follow the "Technical Skills" section of the CV, plus power electronics from SS Systems.
// RTOS sits with AUTOSAR & Platform (beside OS): it is an operating system, not a language.
const skillGroups = [
  {
    title: "Languages",
    items: ["C", "C++", "Embedded C", "Python"],
  },
  {
    title: "Automotive Domains",
    items: [
      "Electric Power Steering (EPS)",
      "Electric Power Brake (EPB)",
      "Vehicle Motion Control (VMC)",
      "Chassis Systems",
      "Software-Defined Vehicles (SDV)",
    ],
  },
  {
    title: "AUTOSAR & Platform",
    items: [
      "AUTOSAR Classic",
      "AUTOSAR Adaptive",
      "BSW / MCAL",
      "RTE",
      "OS",
      "RTOS",
      "NVM",
      "SDV Middleware",
    ],
  },
  {
    title: "Security & Boot",
    items: ["Bootloader", "Secure Boot", "OTA (incl. A/B swap)", "ISO/SAE 21434"],
  },
  {
    title: "Protocols",
    items: ["CAN", "CAN FD", "FlexRay", "I2C", "SPI", "UART", "MQTT"],
  },
  {
    title: "Microcontrollers",
    items: ["Renesas RH850", "Infineon AURIX TC2xx / TC3xx", "STM32", "PIC"],
  },
  {
    title: "Power Electronics & IoT",
    items: [
      "Hybrid Solar and Grid Systems (On-Grid / Off-Grid)",
      "Smart Solar UPS",
      "MPPT Charger",
      "Online UPS",
      "Static Stabilizer",
      "Solar Water Pumps",
      "Mobile Tower Power Systems",
      "Analog Circuit Design",
      "IoT Fleet Monitoring",
    ],
  },
  {
    title: "EV Design (PG Diploma)",
    items: ["Batteries", "Motor Design", "Inverter Design", "Charging Infrastructure", "V2X Communication", "Energy Storage"],
  },
  {
    title: "Tools",
    items: [
      "Vector DaVinci Configurator",
      "CANoe",
      "CANalyzer",
      "CANape",
      "Lauterbach Trace32",
      "UDE",
      "IBM Rhapsody",
      "Enterprise Architect",
      "dSPACE SystemDesk",
      "GHS",
      "TASKING",
      "Autodesk EAGLE",
    ],
  },
  {
    title: "Lifecycle & Process",
    items: [
      "Git",
      "Bitbucket",
      "Jenkins",
      "Azure DevOps",
      "Jira",
      "IBM DOORS",
      "ClearCase",
      "ClearQuest",
      "PTC Integrity",
      "Agile / SAFe",
      "V-Model",
      "ASPICE",
      "ISO 26262",
    ],
  },
];

// The groups are drawn as the pins of a chip: the first five on its left, the rest on its right.
const LEFT_PINS = 5;

function Pin({ group, side }) {
  const left = side === "left";
  return (
    <li className={`relative py-4 lg:flex-1 lg:py-5 ${left ? "lg:pr-20 lg:text-right" : "lg:pl-20"}`}>
      <h3 className="font-display text-xl font-bold text-white">{group.title}</h3>
      <p className="mt-1.5 leading-7 text-navy-100">{group.items.join(", ")}</p>
      {/* Trace from the label to the chip */}
      <svg
        className={`absolute top-8 hidden h-3 w-16 overflow-visible lg:block ${left ? "right-0" : "left-0"}`}
        viewBox="0 0 64 12"
        aria-hidden="true"
      >
        <path d="M0 6H64" className="stroke-navy-400" strokeWidth="3" />
        <path d={left ? "M0 6H64" : "M64 6H0"} className="lab-flow stroke-white" strokeWidth="3" strokeDasharray="4 12" />
        <circle cx={left ? 0 : 64} cy="6" r="5" className="fill-navy-950 stroke-accent-light" strokeWidth="3" />
      </svg>
    </li>
  );
}

function Chip() {
  return (
    <div className="relative hidden w-64 rounded-2xl bg-gradient-to-br from-navy-700 to-navy-900 ring-2 ring-accent-light/70 lg:block xl:w-72">
      <span className="absolute left-5 top-5 h-4 w-4 rounded-full bg-accent-light" />
      <div className="flex h-full flex-col items-center justify-center text-center">
        <p className="font-display text-7xl font-extrabold text-white">SB</p>
        <p className="mt-3 text-lg font-medium text-navy-100">Embedded systems</p>
        <p className="text-lg font-medium text-navy-100">since 2013</p>
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <Section id="skills" tone="navy">
      <SectionHeading dark title="Technical expertise" intro="The languages, platforms, tools and processes I use to deliver production ECUs." />
      <div className="lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <ul className="divide-y divide-white/10 lg:flex lg:flex-col lg:divide-y-0">
          {skillGroups.slice(0, LEFT_PINS).map((group) => (
            <Pin key={group.title} group={group} side="left" />
          ))}
        </ul>
        <Chip />
        <ul className="divide-y divide-white/10 border-t border-white/10 lg:flex lg:flex-col lg:divide-y-0 lg:border-t-0">
          {skillGroups.slice(LEFT_PINS).map((group) => (
            <Pin key={group.title} group={group} side="right" />
          ))}
        </ul>
      </div>
    </Section>
  );
}
