import EcgTrace from "./EcgTrace";
import { profile } from "../_data/projects";

export default function Hero() {
  return (
    <section id="top" className="shell pt-28 pb-16 sm:pt-36 sm:pb-20">
      <div className="label rise flex justify-between text-ink-3">
        <span>Selected work — 2026</span>
        <span className="hidden sm:inline">Siriraj Hospital · Bangkok</span>
      </div>

      <h1 className="mt-10 max-w-[21ch] font-serif text-hero sm:mt-14">
        <span className="rise block" style={{ animationDelay: "80ms" }}>
          Training to be a physician.
        </span>
        <span className="rise block text-ink-2" style={{ animationDelay: "200ms" }}>
          Already shipping software used by <em className="text-ink">8,000+ people.</em>
        </span>
      </h1>

      <EcgTrace className="mt-10 sm:mt-14" />

      <div
        className="rise mt-8 grid gap-8 md:grid-cols-12 md:items-end"
        style={{ animationDelay: "500ms" }}
      >
        <p className="max-w-[52ch] text-lg leading-relaxed text-ink-2 md:col-span-7">
          I&rsquo;m {profile.name}, an M.D. candidate at the Faculty of Medicine Siriraj Hospital,
          Mahidol University. I build real-time web platforms and ML infrastructure for
          medicine, from exam systems for thousands of students to model serving for
          computational pathology.
        </p>

        <div className="flex flex-wrap items-center gap-3 md:col-span-5 md:justify-end">
          <a
            href="#work"
            className="label rounded-[4px] bg-ink px-4 py-3 text-paper transition-colors hover:bg-accent"
          >
            View work ↓
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="label rounded-[4px] border border-line px-4 py-3 text-ink transition-colors hover:border-ink"
          >
            Email
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="label rounded-[4px] border border-line px-4 py-3 text-ink transition-colors hover:border-ink"
          >
            GitHub ↗
          </a>
        </div>
      </div>
    </section>
  );
}
