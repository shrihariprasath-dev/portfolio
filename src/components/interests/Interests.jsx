import { motion } from "framer-motion";
import { BrainCircuit, Car, Radar, ShieldCheck, Globe, BatteryCharging, PlugZap, Layers } from "lucide-react";

// Focus areas named in the CVs.
const interestsData = [
  { name: "Software-Defined Vehicles", icon: Car },
  { name: "Electric Vehicle Technology", icon: BatteryCharging },
  { name: "ADAS", icon: Radar },
  { name: "Internet of Things", icon: Globe },
  { name: "Smart-Grid Platforms", icon: PlugZap },
  { name: "Adaptive AUTOSAR", icon: Layers },
  { name: "Artificial Intelligence", icon: BrainCircuit },
  { name: "Cybersecurity", icon: ShieldCheck },
];

export default function Interests() {
  return (
    <section id="interests" className="bg-navy-900 py-16 md:py-20 border-y border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-14">
        <div className="lg:w-64 shrink-0">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-light">Looking ahead</p>
          <h2 className="font-display mt-2 text-2xl md:text-3xl font-extrabold text-white">Areas of interest</h2>
        </div>
        <div className="grid flex-1 grid-cols-2 md:grid-cols-4 gap-3">
          {interestsData.map(({ name, icon: Icon }, idx) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5"
            >
              <Icon size={18} className="shrink-0 text-accent-light" />
              <span className="text-sm font-medium text-white">{name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
