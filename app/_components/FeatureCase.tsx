import type { Project } from "@/app/_data/projects";
import MediaBlock from "./MediaBlock";
import Reveal from "./Reveal";

export default function FeatureCase({ project, flip = false }: { project: Project; flip?: boolean }) {
  const meta = [project.year, project.scale].filter(Boolean).join(" · ");
  const textCol = flip ? "lg:col-start-8" : "lg:col-start-1";
  const mediaCol = flip ? "lg:col-start-1" : "lg:col-start-6";

  return (
    <section id={project.id} className="mt-16 border-t border-line pt-10 pb-12 lg:mt-20 lg:pb-16">
      <div>
        <Reveal className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <p className="label text-ink-3">
            <span className="text-accent">{project.index}</span> — {project.kicker}
          </p>
          <p className="label text-ink-3">{meta}</p>
        </Reveal>

        {/* Mobile order: intro → media → details. Desktop: text column beside sticky media. */}
        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-0">
          <div className={`min-w-0 lg:col-span-5 lg:row-start-1 ${textCol}`}>
            <Reveal>
              <h2 className="font-serif text-display break-words">{project.title}</h2>
              <p className="mt-5 max-w-[38ch] text-xl leading-relaxed text-ink-2">{project.summary}</p>
            </Reveal>
          </div>

          <div
            className={`min-w-0 lg:sticky lg:top-24 lg:col-span-7 lg:row-span-2 lg:row-start-1 lg:self-start ${mediaCol}`}
          >
            <Reveal delay={120}>
              <div className="flex flex-col gap-4">
                {project.media.map((m, i) => (
                  <MediaBlock key={i} media={m} />
                ))}
              </div>
              {project.footnote && (
                <p className="label mt-4 text-xs normal-case tracking-normal text-ink-3">
                  {project.footnote}
                </p>
              )}
            </Reveal>
          </div>

          <div className={`min-w-0 lg:col-span-5 lg:row-start-2 lg:pt-10 ${textCol}`}>
            <Reveal>
              <dl className="grid grid-cols-[5rem_1fr] gap-x-4 gap-y-4 text-[0.9375rem]">
                <dt className="label pt-0.5 text-ink-3">Role</dt>
                <dd className="text-ink">{project.role}</dd>
                <dt className="label pt-1 text-ink-3">Stack</dt>
                <dd className="flex flex-wrap gap-1.5">
                  {project.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-[3px] border border-line px-2 py-0.5 font-mono text-[11px] text-ink-2"
                    >
                      {s}
                    </span>
                  ))}
                </dd>
                {project.links.length > 0 && (
                  <>
                    <dt className="label pt-0.5 text-ink-3">Links</dt>
                    <dd className="flex flex-col gap-1">
                      {project.links.map((l) => (
                        <span key={l.href}>
                          <a
                            href={l.href}
                            target="_blank"
                            rel="noreferrer"
                            className="link text-ink"
                          >
                            {l.label} ↗
                          </a>
                          {l.note && <span className="ml-2 text-sm text-ink-3">{l.note}</span>}
                        </span>
                      ))}
                    </dd>
                  </>
                )}
              </dl>
            </Reveal>

            <div className="mt-10 space-y-10">
              {project.challenge && (
                <Reveal>
                  <h3 className="label text-ink-3">Challenge</h3>
                  <p className="mt-3 text-ink-2">{project.challenge}</p>
                </Reveal>
              )}
              {project.built && (
                <Reveal>
                  <h3 className="label text-ink-3">What I built</h3>
                  <ol className="mt-3 space-y-3">
                    {project.built.map((b, i) => (
                      <li key={b} className="grid grid-cols-[2rem_1fr] text-ink-2">
                        <span className="pt-1 font-mono text-[11px] text-ink-3">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ol>
                </Reveal>
              )}
              {project.outcome && (
                <Reveal>
                  <h3 className="label text-ink-3">Outcome</h3>
                  <p className="mt-3 font-serif text-2xl italic leading-snug text-ink">
                    {project.outcome}
                  </p>
                </Reveal>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
