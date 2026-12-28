import Section from "../common/Section";
import Lab from "../lab/Lab";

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
        I develop ECU software for electric power steering on Classic AUTOSAR.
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
          I am a <strong className="font-semibold text-navy-900">Software Engineer Expert at ZF</strong> in Seoul, where I have
          been onsite with ZF Overseas since September 2025. I currently develop automotive ECU software for an Electric Power Steering
          (EPS) product, using Classic AUTOSAR architecture. I am also the primary software interface between the OEM customer and
          ZF&apos;s global software teams across Asia Pacific. My core expertise is EPS (Column Drive, Belt Drive
          and Steer-by-Wire), and my work also covers brake, vehicle motion control and software-defined vehicle
          systems.
        </p>
        <p>
          I specialise in deterministic, standards-compliant real-time ECUs, with strong command of AUTOSAR Basic Software, MCAL,
          complex drivers and Secure Boot, delivered under ISO 26262, ISO/SAE 21434 and ASPICE. Out of my own interest, I have also
          carried out EV systems design through a postgraduate course at CART, IIT Delhi. My automotive career began in the EPS platform
          team at UST Global, after hybrid solar and grid power and industrial power systems at SS Systems.
        </p>
      </div>

      <p className="mt-12 border-t border-navy-100 pt-6 leading-8 text-slate-600">
        <span className="font-semibold text-navy-900">Areas of interest: </span>
        {interests.join(", ")}.
      </p>

      <Lab />
    </Section>
  );
}
