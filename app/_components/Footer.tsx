import { profile } from "@/app/_data/projects";

export default function Footer({ hasResume }: { hasResume: boolean }) {
  const links = [
    { label: "GitHub", href: profile.github },
    { label: "YouTube", href: profile.youtube },
    ...(hasResume ? [{ label: "Résumé", href: "/resume.pdf" }] : []),
  ];
  return (
    <footer id="contact" className="bg-stage pb-10 pt-24 text-paper">
      <div className="shell">
        <p className="label text-ink-3">§ 06 — Contact</p>
        <h2 className="mt-8 font-serif text-hero">
          Let&rsquo;s build what
          <br />
          medicine needs <em className="text-accent">next.</em>
        </h2>
        <p className="mt-12">
          <a
            href={`mailto:${profile.email}`}
            className="link break-all font-serif text-3xl sm:text-4xl"
          >
            {profile.email}
          </a>
        </p>
        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 font-mono text-sm">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noreferrer" className="link">
                {l.label} ↗
              </a>
            </li>
          ))}
        </ul>
        <div className="label mt-20 flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-stage-line pt-6 text-ink-3">
          <span>© 2026 {profile.name}</span>
          <span>{profile.location}</span>
        </div>
      </div>
    </footer>
  );
}
