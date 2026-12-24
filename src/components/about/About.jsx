import Section from "../common/Section";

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
        I develop the platform software behind steering, braking and vehicle motion control.
      </h2>

      <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 md:mt-20 md:grid-cols-4">
        {stats.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse justify-end">
            <dt className="mt-2 max-w-40 leading-snug text-slate-600">{label}</dt>
            <dd className="font-display text-6xl font-extrabold leading-none text-accent md:text-8xl">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-14 grid gap-6 text-lg leading-8 text-slate-600 md:mt-20 md:grid-cols-2 md:gap-16">
        <p>
          I am a <strong className="font-semibold text-navy-900">Software Engineer Expert at ZF</strong> in Seoul, where I have
          been onsite with ZF Overseas since September 2025. I am the primary software interface between the OEM customer and
          ZF&apos;s global software teams across Asia Pacific. I work on chassis systems, covering brake, steering and vehicle motion
          control, and my core expertise is Electric Power Steering: Column Drive, Belt Drive and Steer-by-Wire.
        </p>
        <p>
          My career began at SS Systems, with hybrid solar and grid power and industrial power systems, and moved into automotive with
          the EPS platform team at UST Global. I now specialise in deterministic,
          standards-compliant real-time ECUs, with strong command of AUTOSAR Basic Software, MCAL, complex drivers and Secure Boot,
          delivered under ISO 26262, ISO/SAE 21434 and ASPICE. I have also carried out EV systems design as a postgraduate student under CART, IIT Delhi.
        </p>
      </div>

      <p className="mt-12 border-t border-navy-100 pt-6 leading-8 text-slate-600">
        <span className="font-semibold text-navy-900">Areas of interest: </span>
        {interests.join(", ")}.
      </p>
    </Section>
  );
}
