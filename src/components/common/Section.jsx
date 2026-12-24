const tones = {
  navy: "bg-navy-900 text-white",
  deep: "bg-navy-950 text-white",
  blue: "bg-[#2a5fd0] text-white",
  white: "bg-white text-navy-900",
  mist: "bg-navy-50 text-navy-900",
};

// Each band slides over the one above it with rounded shoulders, so the bottom
// padding leaves room for the next band's overlap.
export default function Section({ id, tone, className = "", children }) {
  return (
    <section
      id={id}
      className={`relative -mt-8 rounded-t-[2rem] pb-24 pt-16 md:-mt-14 md:rounded-t-[3.5rem] md:pb-40 md:pt-28 ${tones[tone]} ${className}`}
    >
      <div className="relative mx-auto max-w-7xl px-6 md:px-10">{children}</div>
    </section>
  );
}
