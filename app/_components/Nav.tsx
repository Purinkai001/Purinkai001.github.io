import { profile, projects } from "../_data/projects";

export default function Nav({ hasResume }: { hasResume: boolean }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-paper/80 backdrop-blur-md">
      <nav className="shell flex h-14 items-center justify-between gap-6" aria-label="Primary">
        <a href="#top" className="flex items-baseline gap-3">
          <span className="font-serif text-[1.375rem] leading-none tracking-tight">
            {profile.name}
          </span>
          <span className="label hidden text-ink-3 md:inline">M.D. candidate · Engineer</span>
        </a>

        <div className="flex items-center gap-5 sm:gap-7">
          <a href="#work" className="label link text-ink-2 hover:text-ink">
            Work<sup className="ml-0.5 text-accent">{projects.length}</sup>
          </a>
          <a href="#about" className="label link hidden text-ink-2 hover:text-ink sm:inline">
            About
          </a>
          <a href="#contact" className="label link text-ink-2 hover:text-ink">
            Contact
          </a>
          {hasResume && (
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="label rounded-[4px] bg-ink px-3 py-2 text-paper transition-colors hover:bg-accent"
            >
              Résumé ↗
            </a>
          )}
        </div>
      </nav>
    </header>
  );
}
