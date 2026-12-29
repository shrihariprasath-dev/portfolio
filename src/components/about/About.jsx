import Section from "../common/Section";
import Lab from "../lab/Lab";
import { STOPS } from "../hero/stops";

const stats = [
  { value: "13+", label: "years in embedded systems" },
  { value: "7+", label: "years on active safety ECUs" },
  { value: "4", label: "EPS ECU platforms" },
  { value: "6", label: "awards from ZF and UST Global" },
];

const interests = [
  "Software-defined vehicles",
  "Electric vehicle technology",
  "ADAS",
  "Internet of Things",
  "Smart-grid platforms",
  "Adaptive AUTOSAR",
  "Artificial intelligence",
  "Cybersecurity",
];

export default function About() {
  return (
    <Section id="about" tone="white">
      <h2 className="font-display max-w-5xl text-3xl font-extrabold leading-[1.12] text-balance md:text-6xl md:leading-[1.05]">
        ECU software for Electric Power Steering, built on AUTOSAR architecture.
      </h2>

      <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 md:mt-20 md:grid-cols-4">
        {stats.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse justify-end">
            <dt className="mt-2 max-w-40 leading-snug text-slate-600">{label}</dt>
            <dd className="font-display text-6xl font-extrabold leading-none text-accent md:text-7xl lg:text-8xl">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-14 grid gap-6 text-lg leading-8 text-slate-600 md:mt-20 md:grid-cols-2 md:gap-16">
        <p>
          <strong className="font-semibold text-navy-900">Software Engineer Expert at ZF</strong> in Seoul, onsite with ZF Overseas
          since September 2025. The current role covers automotive ECU software development for an Electric Power Steering (EPS)
          product, and serves as the primary software interface between the OEM customer and ZF&apos;s global software teams across
          Asia Pacific. Core expertise lies in EPS (Column Drive, Belt Drive and Steer-by-Wire), and extends to brake, vehicle
          motion control and software-defined vehicle systems.
        </p>
        <p>
          Specialised in deterministic, standards-compliant real-time ECUs, with expertise in AUTOSAR architecture (Classic and
          Adaptive), Basic Software, MCAL, complex drivers and Secure Boot, delivered under ISO 26262, ISO/SAE 21434 and ASPICE.
          Earlier roles include EPS platform software with CI/CD automation at UST Global, and industrial electronics at SS Systems.
          Electric vehicle design was pursued out of personal interest through a postgraduate course at CART, IIT Delhi.
        </p>
      </div>

      <p className="mt-12 border-t border-navy-100 pt-6 leading-8 text-slate-600">
        <span className="font-semibold text-navy-900">Areas of expertise: </span>
        {STOPS.map((s) => s.label).join(", ")}.
      </p>
      <p className="mt-3 leading-8 text-slate-600">
        <span className="font-semibold text-navy-900">Areas of interest: </span>
        {interests.join(", ")}.
      </p>

      <Lab />
    </Section>
  );
}
