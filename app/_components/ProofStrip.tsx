const stats = [
  { value: "4,500+", label: "Exam takers", source: "SIMSAT 2026" },
  { value: "~3,000", label: "Ticketing users", source: "HailNight 2026" },
  { value: "30,000+", label: "Votes counted", source: "SIPIstar 2026" },
  { value: "~50", label: "Staff led", source: "SIMPIC 2026" },
  { value: "9", label: "Systems shipped", source: "To date" },
];

export default function ProofStrip() {
  return (
    <section aria-label="At a glance" className="shell pb-20 sm:pb-28">
      <dl className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`brackets flex flex-col justify-between gap-6 p-5 ${
              i === stats.length - 1 ? "col-span-2 md:col-span-1" : ""
            }`}
          >
            <dt className="label text-ink-3">{s.source}</dt>
            <dd>
              <span className="block font-serif text-[2.75rem] leading-none tracking-tight sm:text-5xl">
                {s.value}
              </span>
              <span className="label mt-2 block text-ink-2">{s.label}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
