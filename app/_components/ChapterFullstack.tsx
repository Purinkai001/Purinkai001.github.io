"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import VideoFrame from "./VideoFrame";

gsap.registerPlugin(ScrollTrigger);

type Panel = {
  title: string;
  line: string;
  /** a number worth reading at a glance */
  metric?: { value: string; unit: string };
  /** shown instead of a metric when there is no number */
  tag?: string;
  link?: { label: string; href: string };
  media: ReactNode;
};

/* eslint-disable @next/next/no-img-element */
function Shot({ src, alt, position = "object-top" }: { src: string; alt: string; position?: string }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`shot absolute inset-0 h-full w-full object-cover ${position}`}
    />
  );
}

/** Screenshot with walkthrough videos that replace it in place. */
function ShotWithVideos({
  src,
  alt,
  videos,
}: {
  src: string;
  alt: string;
  videos: { id: string; label: string; poster: string }[];
}) {
  const [active, setActive] = useState<number | null>(null);
  const v = active === null ? null : videos[active];
  return (
    <>
      {v ? (
        <VideoFrame key={v.id} id={v.id} title={`BuddyBudder — ${v.label} walkthrough`} poster={v.poster} fill />
      ) : (
        <Shot src={src} alt={alt} />
      )}
      <div className="absolute bottom-3 left-3 z-10 flex gap-2">
        {videos.map((x, i) => (
          <button
            key={x.id}
            type="button"
            onClick={() => setActive(i)}
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-medium backdrop-blur-md transition-colors ${
              active === i ? "border-fg bg-fg text-bg" : "border-hair-2 bg-bg/70 text-fg hover:bg-bg/90"
            }`}
          >
            <svg width="9" height="10" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
              <path d="M3 1.8v10.4a.8.8 0 0 0 1.2.7l8.6-5.2a.8.8 0 0 0 0-1.4L4.2 1.1A.8.8 0 0 0 3 1.8Z" />
            </svg>
            {x.label} walkthrough
          </button>
        ))}
      </div>
    </>
  );
}

const panels: Panel[] = [
  {
    title: "SIMSAT 2026",
    line: "Online exam for the Siriraj Mathematics and Science Aptitude Test: auto-grading, tab-switch detection, submission monitoring.",
    metric: { value: "4,500+", unit: "users" },
    link: { label: "Facebook", href: "https://www.facebook.com/simsatbysirirajstudent" },
    media: <Shot src="/media/simsat.jpg" alt="SIMSAT — 5th Siriraj Mathematics and Science Aptitude Test" position="object-center" />,
  },
  {
    title: "SIMPIC 2026",
    line: "Real-time contest platform with synchronized live scoring. I led about 50 staff.",
    metric: { value: "~50", unit: "staff led" },
    media: <VideoFrame id="wrkl7gTc8LY" title="SIMPIC 2026 — Infinity round (semi-final)" poster="/media/yt-simpic.webp" fill />,
  },
  {
    title: "HailNight 2026",
    line: "Event site and ticketing platform.",
    metric: { value: "~3,000", unit: "users" },
    link: { label: "hailnight.com", href: "https://hailnight.com/" },
    media: <Shot src="/media/hailnight.webp" alt="HailNight 2026 website" />,
  },
  {
    title: "BuddyBudder",
    line: "On-site interactive game, with separate player and admin apps.",
    metric: { value: "400+", unit: "users" },
    link: { label: "Site (gated)", href: "https://buddy-budder137.vercel.app/" },
    media: (
      <ShotWithVideos
        src="/media/buddybudder.webp"
        alt="BuddyBudder landing page"
        videos={[
          { id: "EW70xqSozKY", label: "Player", poster: "/media/yt-buddybudder-student.webp" },
          { id: "mBmylMY7exM", label: "Admin", poster: "/media/yt-buddybudder-admin.webp" },
        ]}
      />
    ),
  },
  {
    title: "siriraj136.com",
    line: "Academic resource hub for the class.",
    metric: { value: "400+", unit: "users" },
    link: { label: "siriraj136.com", href: "https://siriraj136.com/" },
    media: <Shot src="/media/siriraj136-2.webp" alt="siriraj136.com dashboard" />,
  },
  {
    title: "Siriraj136 Merchandise",
    line: "Pre-order storefront with cart and order tracking.",
    tag: "E-commerce",
    link: { label: "Visit", href: "https://merchandise.siriraj136.com/" },
    media: <Shot src="/media/merchandise.webp" alt="Siriraj136 merchandise storefront" />,
  },
  {
    title: "SIPIstar 2026",
    line: "Authenticated live voting. 10% of online revenue went to the Siriraj Foundation.",
    tag: "Live voting",
    link: { label: "Facebook", href: "https://www.facebook.com/sipistar2023" },
    media: (
      <div className="absolute inset-0 flex items-start justify-center gap-[4%] overflow-hidden bg-[radial-gradient(70%_80%_at_50%_100%,rgba(124,132,255,0.22),transparent_70%)] pt-[6%]">
        {[
          { src: "/media/sipistar-header.webp", alt: "SIPIstar landing screen" },
          { src: "/media/sipistar-list.webp", alt: "SIPIstar voting list" },
        ].map((s, i) => (
          <div
            key={s.src}
            className={`shot w-[26%] overflow-hidden rounded-[22px] border-[5px] border-[#1d1e20] shadow-2xl ${i === 1 ? "mt-[5%]" : ""}`}
          >
            <img src={s.src} alt={s.alt} width={500} height={807} loading="lazy" decoding="async" className="block w-full" />
          </div>
        ))}
      </div>
    ),
  },
  {
    title: "CodeType",
    line: "Typing practice on real code from any GitHub repo.",
    tag: "Personal project",
    link: { label: "Try it", href: "https://codetyper-ochre.vercel.app/" },
    media: <Shot src="/media/codetype.webp" alt="CodeType typing practice app" />,
  },
];

export default function ChapterFullstack() {
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(1);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const o = outer.current!;
      const t = track.current!;
      const items = gsap.utils.toArray<HTMLElement>(".panel", t);
      const last = items.length - 1;
      const distance = () => t.scrollWidth - window.innerWidth;
      const setHeight = () => (o.style.height = `${distance() * 1.6 + window.innerHeight}px`);
      setHeight();
      ScrollTrigger.addEventListener("refreshInit", setHeight);

      // Each project holds centred for half of its scroll span, then glides to the next.
      const dwell = (p: number) => {
        const x = p * last;
        const i = Math.min(Math.floor(x), last - 1);
        const f = Math.min(1, Math.max(0, (x - i - 0.25) / 0.5));
        return (i + f * f * (3 - 2 * f)) / last;
      };

      // The project nearest the centre is lit; neighbours dim and step back.
      const focusPanels = (progress: number) => {
        const at = progress * last;
        items.forEach((el, i) => {
          const d = Math.min(1, Math.abs(i - at));
          el.style.opacity = String(1 - d * 0.7);
          el.style.transform = `scale(${1 - d * 0.06})`;
        });
        setCurrent(Math.round(at) + 1);
        if (bar.current) bar.current.style.transform = `scaleX(${progress})`;
      };
      focusPanels(0);

      const tween = gsap.to(t, {
        x: () => -distance(),
        ease: dwell,
        scrollTrigger: {
          trigger: o,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (s) => focusPanels(dwell(s.progress)),
        },
      });

      // Each image drifts slightly against the track for depth.
      items.forEach((p) => {
        const shot = p.querySelector(".shot");
        if (!shot) return;
        gsap.fromTo(
          shot,
          { xPercent: 3, scale: 1.07 },
          {
            xPercent: -3,
            scale: 1.07,
            ease: "none",
            scrollTrigger: { trigger: p, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
          },
        );
      });

      return () => {
        ScrollTrigger.removeEventListener("refreshInit", setHeight);
        o.style.height = "";
        items.forEach((el) => {
          el.style.opacity = "";
          el.style.transform = "";
        });
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <section aria-label="Software projects" className="pb-[10vh]">
      <div ref={outer} className="relative [--pw:min(56vw,calc((100svh-20rem)*1.6))]">
        <div className="md:sticky md:top-0 md:flex md:h-svh md:flex-col md:justify-center md:overflow-hidden md:pt-16">
          <div
            ref={track}
            className="flex flex-col gap-20 px-5 md:w-max md:flex-row md:gap-[3vw] md:px-[calc((100vw-var(--pw))/2)]"
          >
            {panels.map((p, i) => (
              <article key={p.title} className="panel origin-center md:w-[var(--pw)]">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-hair-2 bg-bg-2 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
                  {p.media}
                </div>

                <div className="mt-6 flex items-end justify-between gap-6">
                  <div className="min-w-0">
                    <p className="fig">04.{i + 1}</p>
                    <h3 className="mt-2 text-[26px] font-[560] leading-tight tracking-[-0.025em]">{p.title}</h3>
                  </div>
                  {p.metric ? (
                    <p className="shrink-0 text-right">
                      <span className="block text-[30px] font-[560] leading-none tracking-[-0.03em] tabular-nums">
                        {p.metric.value}
                      </span>
                      <span className="fig mt-1.5 block">{p.metric.unit}</span>
                    </p>
                  ) : (
                    <span className="fig shrink-0 rounded-full border border-hair-2 px-3 py-1.5">{p.tag}</span>
                  )}
                </div>

                <div className="mt-3 flex items-start justify-between gap-6 border-t border-hair pt-3">
                  <p className="max-w-[56ch] text-[15px] leading-relaxed text-fg-2">{p.line}</p>
                  {p.link && (
                    <a
                      href={p.link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="shrink-0 text-[14px] text-fg transition-opacity hover:opacity-70"
                    >
                      {p.link.label} ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="shell mt-10 hidden items-center gap-6 md:flex">
            <span className="fig tabular-nums">
              <span className="text-fg">{String(current).padStart(2, "0")}</span> / {String(panels.length).padStart(2, "0")}
            </span>
            <div className="h-px flex-1 bg-hair">
              <div ref={bar} className="h-px origin-left scale-x-0 bg-fg" />
            </div>
            <span className="fig">Scroll to browse</span>
          </div>
        </div>
      </div>
    </section>
  );
}
