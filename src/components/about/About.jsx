import { motion } from "framer-motion";
import { Cpu, ShieldCheck, Car, GraduationCap } from "lucide-react";
import SectionHeading from "../common/SectionHeading";

const highlights = [
  {
    icon: Car,
    title: "Active safety systems",
    text: "EPS, Electric Power Brake and Vehicle Motion Control ECUs across 4 EPS platforms.",
  },
  {
    icon: Cpu,
    title: "AUTOSAR platform software",
    text: "BSW and MCAL configuration, complex drivers, service layers, RTE, OS and NVM.",
  },
  {
    icon: ShieldCheck,
    title: "Safety & cybersecurity",
    text: "Secure Boot and Secure Application to ISO/SAE 21434, delivered under ISO 26262 and ASPICE.",
  },
  {
    icon: GraduationCap,
    title: "EV & machine learning",
    text: "PG Diploma in Electric Vehicles from CART, IIT Delhi, with project work in machine learning.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative bg-white text-navy-900 py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <SectionHeading eyebrow="About" title="Platform software for safety-critical vehicles" />

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 space-y-5 text-base md:text-lg leading-8 text-slate-600"
          >
            <p>
              I am a <strong className="text-navy-900">Software Engineer Expert at ZF</strong> in
              Seoul, South Korea, where I have been onsite with ZF Overseas since September 2025.
              I am the primary software interface between the OEM customer
              and ZF&apos;s global software teams across Asia Pacific,
              owning ECU software integration, quality and release readiness.
            </p>
            <p>
              Over 14+ years I have worked across the full software life cycle, from concept to
              validation, in safety-critical automotive environments. For 7+ years I have worked
              hands-on on active safety systems: Electric Power Steering (EPS), Electric Power
              Brake (EPB) and Vehicle Motion Control (VMC).
            </p>
            <p>
              I specialise in platform-level software for deterministic, standards-compliant
              real-time ECUs, with strong command of AUTOSAR Basic Software configuration,
              including MCAL, complex drivers and service layers.
            </p>
            <p>
              My career began in power electronics and embedded systems at SS Systems, where I
              worked on smart solar UPS, MPPT charger and online UPS products and developed an IoT
              system to monitor and control UPS fleets.
            </p>
            <p>
              I am keenly interested in where IoT, software-defined vehicles and smart-grid
              platforms meet embedded software.
            </p>
          </motion.div>

          <div className="lg:col-span-2 grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {highlights.map(({ icon: Icon, title, text }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="flex gap-4 rounded-2xl border border-navy-100 bg-navy-50/60 p-5"
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy-900 text-white">
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-navy-900">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
