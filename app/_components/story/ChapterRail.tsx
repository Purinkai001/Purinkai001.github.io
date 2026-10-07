"use client";

import { CHAPTERS, useChapter } from "./store";

/** Story progress: a fixed rail on wide screens, a slim bar under the nav elsewhere. */
export default function ChapterRail() {
  const active = useChapter();
  const fill = active < 0 ? 0 : (active + 1) / CHAPTERS.length;

  return (
    <>
      <nav
        aria-label="Chapters"
        className={`fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 transition-opacity duration-700 2xl:block ${
          active < 0 ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="relative pl-4">
          <span className="absolute left-0 top-1 h-[calc(100%-8px)] w-px bg-hair" />
          <span
            className="absolute left-0 top-1 w-px bg-fg transition-[height] duration-700 ease-[var(--ease-out-expo)]"
            style={{ height: `calc((100% - 8px) * ${fill})` }}
          />
          <ol className="space-y-3">
            {CHAPTERS.map((c, i) => (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  className={`flex items-baseline gap-2.5 text-[12px] transition-colors duration-500 ${
                    i === active ? "text-fg" : "text-fg-3 hover:text-fg-2"
                  }`}
                >
                  <span className="font-mono text-[10px]">{c.n}</span>
                  {c.label}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </nav>

      {/* compact: progress line under the nav */}
      <div
        className={`fixed inset-x-0 top-16 z-40 transition-opacity duration-500 2xl:hidden ${
          active < 0 ? "opacity-0" : "opacity-100"
        }`}
        aria-hidden="true"
      >
        <div className="h-px bg-hair">
          <div
            className="h-px origin-left bg-fg transition-transform duration-700 ease-[var(--ease-out-expo)]"
            style={{ transform: `scaleX(${fill})` }}
          />
        </div>
      </div>
    </>
  );
}
