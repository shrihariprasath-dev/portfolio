export default function SectionHeading({ title, intro, dark = false }) {
  return (
    <div className="mb-10 max-w-4xl md:mb-16">
      <h2
        className={`font-display text-4xl font-extrabold leading-[1.05] text-balance md:text-6xl ${
          dark ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-5 max-w-2xl text-lg leading-relaxed md:text-xl ${dark ? "text-navy-100" : "text-slate-600"}`}>
          {intro}
        </p>
      )}
    </div>
  );
}
