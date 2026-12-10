export default function SectionHeading({ eyebrow, title, intro, dark = false }) {
  return (
    <div className="mb-14 max-w-3xl">
      <p
        className={`text-xs font-semibold uppercase tracking-[0.25em] ${
          dark ? "text-accent-light" : "text-accent"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`font-display mt-3 text-3xl md:text-5xl font-extrabold tracking-tight ${
          dark ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      <div className={`mt-5 h-1 w-16 rounded-full ${dark ? "bg-accent-light" : "bg-accent"}`} />
      {intro && (
        <p className={`mt-6 text-base md:text-lg leading-relaxed ${dark ? "text-navy-200" : "text-slate-600"}`}>
          {intro}
        </p>
      )}
    </div>
  );
}
