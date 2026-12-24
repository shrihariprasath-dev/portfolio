import { motion } from "framer-motion";
import SectionHeading from "../common/SectionHeading";
import {
  Code2,
  Cpu,
  Network,
  Layers,
  Wrench,
  GitBranch,
  Zap,
  ShieldCheck,
  Car,
} from "lucide-react";

// Skill groups follow the "Technical Skills" section of the CV, plus power electronics from SS Systems.
// RTOS sits with AUTOSAR & Platform (beside OS): it is an operating system, not a language.
const skillGroups = [
  {
    title: "Languages",
    icon: Code2,
    items: ["C", "C++", "Embedded C", "Python"],
  },
  {
    title: "Automotive Domains",
    icon: Car,
    items: [
      "Electric Power Steering (EPS)",
      "Electric Power Brake (EPB)",
      "Vehicle Motion Control (VMC)",
      "Chassis Systems",
    ],
  },
  {
    title: "AUTOSAR & Platform",
    icon: Layers,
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
    icon: ShieldCheck,
    items: ["Bootloader", "Secure Boot", "OTA (incl. A/B swap)", "ISO/SAE 21434"],
  },
  {
    title: "Protocols",
    icon: Network,
    items: ["CAN", "CAN FD", "FlexRay", "I2C", "SPI", "UART", "MQTT"],
  },
  {
    title: "Microcontrollers",
    icon: Cpu,
    items: ["Renesas RH850", "Infineon AURIX TC2xx / TC3xx", "STM32", "PIC"],
  },
  {
    title: "Power Electronics & IoT",
    icon: Zap,
    items: ["Smart Solar UPS", "MPPT Charger", "Online UPS", "Analog Circuit Design", "IoT Fleet Monitoring"],
  },
  {
    title: "Tools",
    icon: Wrench,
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
    icon: GitBranch,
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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

function SkillCard({ group }) {
  const Icon = group.icon;
  return (
    <motion.div
      variants={cardVariants}
      className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 hover:bg-white/[0.07] hover:border-white/25 transition-colors"
    >
      <div className="flex items-center gap-3 mb-5">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-white text-navy-900">
          <Icon size={18} />
        </div>
        <h3 className="font-display text-lg font-bold text-white">{group.title}</h3>
      </div>
      <ul className="flex flex-wrap gap-2">
        {group.items.map((item) => (
          <li
            key={item}
            className="rounded-md bg-navy-800/80 border border-navy-700 px-2.5 py-1 text-xs font-medium text-navy-100"
          >
            {item}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative bg-navy-950 py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <SectionHeading
          dark
          eyebrow="Skills"
          title="Technical expertise"
          intro="From MCAL configuration to secure boot and OTA, across the tools and processes used to ship production ECUs."
        />
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {skillGroups.map((group) => (
            <SkillCard key={group.title} group={group} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
