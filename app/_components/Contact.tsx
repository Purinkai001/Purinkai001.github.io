const email = "purinkai001@gmail.com";

export default function ContactActions({ hasResume }: { hasResume: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={`mailto:${email}`}
        className="rounded-full bg-fg px-5 py-2.5 text-[14px] font-medium text-bg transition-opacity hover:opacity-85"
      >
        {email}
      </a>
      <a
        href="https://github.com/Purinkai001"
        target="_blank"
        rel="noreferrer"
        className="rounded-full border border-hair-2 bg-bg/40 px-5 py-2.5 text-[14px] text-fg backdrop-blur-sm transition-colors hover:border-fg-3"
      >
        GitHub ↗
      </a>
      {hasResume && (
        <a
          href="/Purin-denkawin-CV.pdf"
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-hair-2 bg-bg/40 px-5 py-2.5 text-[14px] text-fg backdrop-blur-sm transition-colors hover:border-fg-3"
        >
          CV ↗
        </a>
      )}
    </div>
  );
}
