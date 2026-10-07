import { projects } from "../_data/projects";

export default function WorkIndex() {
  return (
    <section id="work" className="shell pb-20 sm:pb-28">
      <div className="border-t border-line pt-10">
      <div className="flex items-baseline justify-between">
        <p className="label text-ink-3">§ 01 — Index</p>
        <p className="label text-ink-3">
          {projects.length} projects · tap to jump
        </p>
      </div>

      <h2 className="mt-6 font-serif text-display">
        Work <span className="text-ink-3">({projects.length})</span>
      </h2>

      <div className="mt-10 border-t border-ink">
        <div
          className="label hidden grid-cols-[3rem_1.2fr_1.6fr_1fr_1.3fr_1.5rem] gap-6 border-b border-line py-3 text-ink-3 lg:grid"
          aria-hidden="true"
        >
          <span>#</span>
          <span>Project</span>
          <span>What it is</span>
          <span>Scale</span>
          <span>Stack</span>
          <span />
        </div>

        <ol>
          {projects.map((p) => (
            <li key={p.id}>
              <a
                href={`#${p.id}`}
                className="group grid grid-cols-[2.25rem_1fr_auto] items-baseline gap-x-4 gap-y-1 border-b border-line py-4 transition-colors hover:bg-paper-2 sm:py-5 lg:grid-cols-[3rem_1.2fr_1.6fr_1fr_1.3fr_1.5rem] lg:gap-6"
              >
                <span className="label text-ink-3 transition-colors group-hover:text-accent">
                  {p.index}
                </span>
                <span className="font-serif text-2xl leading-tight sm:text-[1.75rem]">
                  {p.title}
                </span>
                <span className="col-start-2 row-start-2 text-sm text-ink-2 lg:col-start-auto lg:row-start-auto lg:text-base">
                  {p.kicker}
                </span>
                <span className="label col-start-3 row-start-1 text-right text-ink lg:col-start-auto lg:row-start-auto lg:text-left">
                  {p.scale}
                </span>
                <span className="label hidden text-ink-3 lg:block">
                  {p.stack.slice(0, 3).join(" · ")}
                </span>
                <span
                  aria-hidden="true"
                  className="hidden text-ink-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-accent lg:block"
                >
                  ↘
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
      </div>
    </section>
  );
}
