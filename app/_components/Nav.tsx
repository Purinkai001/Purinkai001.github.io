const links = [
  { href: "#ml", label: "Machine learning" },
  { href: "#fullstack", label: "Full-stack" },
  { href: "#medicine", label: "Medicine" },
  { href: "#contact", label: "Contact" },
];

export default function Nav({ hasResume }: { hasResume: boolean }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-hair bg-bg/70 backdrop-blur-xl">
      <nav className="shell flex h-16 items-center justify-between" aria-label="Primary">
        <a href="#top" className="flex items-center gap-2.5 text-[15px] font-medium tracking-tight">
          <span aria-hidden="true" className="grid h-5 w-5 place-items-center rounded-[5px] bg-fg text-[11px] font-semibold text-bg">
            P
          </span>
          Purin Denkawin
        </a>
        <div className="flex items-center gap-7">
          <ul className="hidden items-center gap-7 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-[13px] text-fg-2 transition-colors hover:text-fg">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          {hasResume ? (
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-fg px-3.5 py-1.5 text-[13px] font-medium text-bg transition-opacity hover:opacity-85"
            >
              Résumé
            </a>
          ) : (
            <a
              href="#contact"
              className="rounded-full bg-fg px-3.5 py-1.5 text-[13px] font-medium text-bg transition-opacity hover:opacity-85 md:hidden"
            >
              Contact
            </a>
          )}
        </div>
      </nav>
    </header>
  );
}
