"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CHAPTERS, setChapter, story } from "./store";

gsap.registerPlugin(ScrollTrigger);

/**
 * One chapter: a pinned title card whose scroll morphs the shared 3D shape
 * from `stage - 1` into `stage`, followed by optional proof content.
 */
export default function Chapter({
  index,
  stage,
  title,
  line,
  chips = [],
  children,
  footer,
  short = false,
}: {
  /** index into CHAPTERS */
  index: number;
  /** target shape index (see SHAPES) */
  stage: number;
  title: string;
  line: ReactNode;
  chips?: string[];
  /** proof content after the card */
  children?: ReactNode;
  /** extra content inside the card, under the chips */
  footer?: ReactNode;
  /** final card: less pinned scroll */
  short?: boolean;
}) {
  const scope = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLElement>(null);
  const meta = CHAPTERS[index];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Which chapter is current (for the rail)
      ScrollTrigger.create({
        trigger: scope.current,
        start: "top 55%",
        end: "bottom 55%",
        onToggle: (s) => s.isActive && setChapter(index),
        onLeaveBack: () => index === 0 && setChapter(-1),
      });

      // Morph during the first part of the pinned card
      ScrollTrigger.create({
        trigger: card.current,
        start: "top 80%",
        end: "top -45%",
        scrub: true,
        onUpdate: (s) => (story.stage = stage - 1 + s.progress),
        onLeave: () => (story.stage = stage),
        onLeaveBack: () => (story.stage = stage - 1),
      });

      // Copy rises in as the shape settles
      gsap
        .timeline({
          scrollTrigger: { trigger: card.current, start: "top 35%", end: "top -40%", scrub: 0.6 },
        })
        .from(".ch-num", { opacity: 0, y: 30, filter: "blur(8px)", duration: 0.4 }, 0)
        .from(".ch-title", { opacity: 0, y: 50, filter: "blur(10px)", duration: 0.5 }, 0.1)
        .from(".ch-line", { opacity: 0, y: 40, filter: "blur(10px)", duration: 0.5 }, 0.25)
        .from(".ch-chip", { opacity: 0, y: 20, stagger: 0.08, duration: 0.4 }, 0.45)
        .from(".ch-footer", { opacity: 0, y: 20, duration: 0.4 }, 0.55);
    }, scope);
    return () => ctx.revert();
  }, [index, stage]);

  return (
    <div ref={scope} id={meta.id}>
      <section ref={card} className={`relative ${short ? "h-[160vh]" : "h-[230vh]"}`} aria-labelledby={`${meta.id}-title`}>
        <div className="sticky top-0 flex h-svh items-end pb-[12vh] md:items-center md:pb-0">
          <div className="shell">
            <div className="max-w-[600px]">
              <p className="ch-num fig">
                <span className="text-fg">{meta.n}</span> — {meta.label}
              </p>
              <h2 id={`${meta.id}-title`} className="mt-6 font-medium">
                <span className="ch-title block text-title font-[560]">{title}</span>
                <span className="ch-line mt-4 block max-w-[30ch] text-[clamp(1.25rem,2.1vw,1.75rem)] leading-[1.3] tracking-[-0.015em] text-fg-2">
                  {line}
                </span>
              </h2>
              {chips.length > 0 && (
                <ul className="mt-8 flex flex-wrap gap-2">
                  {chips.map((c) => (
                    <li
                      key={c}
                      className="ch-chip rounded-full border border-hair-2 bg-bg/40 px-3.5 py-1.5 text-[13px] text-fg-2 backdrop-blur-sm"
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              )}
              {footer && <div className="ch-footer mt-10">{footer}</div>}
            </div>
          </div>
        </div>
      </section>
      {children}
    </div>
  );
}
