export function Slider({ label, value, display, ...props }) {
  return (
    <label className="block">
      <span className="flex justify-between text-sm">
        <span className="font-medium text-navy-100">{label}</span>
        <span className="font-semibold tabular-nums text-white">{display}</span>
      </span>
      <input
        type="range"
        value={value}
        aria-valuetext={display}
        className="mt-2 h-6 w-full cursor-pointer accent-accent"
        {...props}
      />
    </label>
  );
}

export function Choices({ label, options, value, onChange }) {
  return (
    <fieldset>
      <legend className="text-sm font-medium text-navy-100">{label}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={option.id === value}
            onClick={() => onChange(option.id)}
            className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
              option.id === value
                ? "border-white bg-white text-navy-900"
                : "border-white/15 text-navy-100 hover:border-white/40 hover:text-white"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function Button({ children, primary = false, ...props }) {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
        primary ? "bg-white text-navy-900 hover:bg-navy-100" : "border border-white/25 text-white hover:bg-white/10"
      }`}
      {...props}
    >
      {children}
    </button>
  );
}

const readoutColumns = { 2: "grid-cols-2", 3: "grid-cols-3", 4: "grid-cols-2 sm:grid-cols-4" };

export function Readouts({ items, columns = 4 }) {
  return (
    <dl className={`grid gap-x-6 gap-y-4 ${readoutColumns[columns]}`}>
      {items.map(({ label, value }) => (
        <div key={label} className="border-l-2 border-accent/60 pl-3">
          <dt className="text-xs text-navy-200">{label}</dt>
          <dd className="font-display mt-0.5 text-lg font-bold tabular-nums text-white">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

// Visual on the left, controls on the right; stacked on small screens.
export function DemoLayout({ visual, children }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[1.7fr_1fr] lg:gap-10">
      <div className="min-w-0">{visual}</div>
      <div className="min-w-0 space-y-6">{children}</div>
    </div>
  );
}
