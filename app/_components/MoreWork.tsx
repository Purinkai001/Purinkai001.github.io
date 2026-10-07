import type { Project } from "@/app/_data/projects";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

export default function MoreWork({ projects }: { projects: Project[] }) {
  return (
    <section id="more-work" className="shell pt-16 pb-20 lg:pt-20 lg:pb-28">
      <div className="border-t border-line pt-10">
        <Reveal>
          <p className="label text-ink-3">§ 03 — More shipped work</p>
          <h2 className="mt-6 font-serif text-display">Six more, all in production.</h2>
          <p className="mt-5 max-w-[48ch] text-lg text-ink-2">
            Built as Siriraj136&rsquo;s IT developer, plus one tool for myself.
          </p>
        </Reveal>
        <div className="mt-14 grid gap-x-8 gap-y-20 md:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
