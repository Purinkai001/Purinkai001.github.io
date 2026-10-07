import type { Project } from "@/app/_data/projects";
import MediaBlock from "./MediaBlock";
import Reveal from "./Reveal";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article id={project.id} className="min-w-0 scroll-mt-20">
      <Reveal className="flex flex-col">
        {project.media.map((m, i) => (
          <MediaBlock key={i} media={m} />
        ))}
        <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <p className="label text-ink-3">
            <span className="text-accent">{project.index}</span> — {project.kicker}
          </p>
          <p className="label text-ink-3">{project.scale}</p>
        </div>
        <h3 className="mt-3 break-words font-serif text-[2rem] leading-none">{project.title}</h3>
        <p className="mt-3 max-w-[48ch] text-ink-2">{project.summary}</p>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {project.stack.map((s) => (
            <span
              key={s}
              className="rounded-[3px] border border-line px-2 py-0.5 font-mono text-[11px] text-ink-2"
            >
              {s}
            </span>
          ))}
          {project.links.length > 0 && (
            <span className="flex flex-wrap gap-x-4 gap-y-1 text-sm sm:ml-auto">
              {project.links.map((l) => (
                <span key={l.href}>
                  <a href={l.href} target="_blank" rel="noreferrer" className="link text-ink">
                    {l.label} ↗
                  </a>
                  {l.note && <span className="ml-2 text-ink-3">{l.note}</span>}
                </span>
              ))}
            </span>
          )}
        </div>
      </Reveal>
    </article>
  );
}
