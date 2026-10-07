"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "./Reveal";
import VideoFrame from "./VideoFrame";

gsap.registerPlugin(ScrollTrigger);

type Link = { label: string; href: string };
type Panel = {
  title: string;
  line: string;
  metric: string;
  link?: Link;
  media: ReactNode;
};

/* eslint-disable @next/next/no-img-element */
function Shot({ src, alt }: { src: string; alt: string }) {
  return (
    <img
      src={src}
      alt={alt}
      width={1600}
      height={1000}
      loading="lazy"
      decoding="async"
      className="shot absolute inset-0 h-full w-full object-cover object-top"
    />
  );
}

/** Screenshot with optional walkthrough videos that replace it in place. */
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
        <VideoFrame key={v.id} id={v.id} title={`BuddyBudder — ${v.label}`} poster={v.poster} className="absolute inset-0 h-full" />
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
            {x.label}
          </button>
        ))}
      </div>
    </>
  );
}

const panels: Panel[] = [
  {
    title: "SIMSAT 2026",
    line: "Online exam platform with auto-grading and anti-cheat monitoring.",
    metric: "4,500+ users",
    link: { label: "Facebook", href: "https://www.facebook.com/simsatbysirirajstudent" },
    media: (
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:40px_40px]">
        <p className="text-[clamp(4rem,9vw,8rem)] font-medium leading-none tracking-[-0.05em]">4,500+</p>
        <p className="fig mt-4">Exam takers</p>
        <ul className="mt-10 flex flex-wrap justify-center gap-2 px-6">
          {["MCQ auto-grading", "Partial short-answer grading", "Tab-switch detection", "Submission timeline"].map((t) => (
            <li key={t} className="rounded-full border border-hair-2 px-3 py-1 text-[12px] text-fg-2">
              {t}
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    title: "SIMPIC 2026",
    line: "Real-time contest platform for live rounds. Led ~50 staff.",
    metric: "Team lead",
    media: (
      <VideoFrame
        id="wrkl7gTc8LY"
        title="SIMPIC 2026 — Infinity round (semi-final)"
        poster="/media/yt-simpic.webp"
        className="absolute inset-0 h-full"
      />
    ),
  },
  {
    title: "HailNight 2026",
    line: "Event site and ticketing.",
    metric: "~3,000 users",
    link: { label: "hailnight.com", href: "https://hailnight.com/" },
    media: <Shot src="/media/hailnight.webp" alt="HailNight 2026 website" />,
  },
  {
    title: "BuddyBudder",
    line: "On-site game for facility visitors, with player and admin apps.",
    metric: "400+ users",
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
    line: "The class's academic resource hub.",
    metric: "400+ users",
    link: { label: "siriraj136.com", href: "https://siriraj136.com/" },
    media: <Shot src="/media/siriraj136-2.webp" alt="siriraj136.com dashboard" />,
  },
  {
    title: "Siriraj136 Merchandise",
    line: "Pre-order storefront with cart and order tracking.",
    metric: "E-commerce",
    link: { label: "merchandise.siriraj136.com", href: "https://merchandise.siriraj136.com/" },
    media: <Shot src="/media/merchandise.webp" alt="Siriraj136 merchandise storefront" />,
  },
  {
    title: "SIPIstar 2026",
    line: "Authenticated live voting; 10% of online revenue donated to the Siriraj Foundation.",
    metric: "Live voting",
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
    line: "Typing practice on real code from any GitHub repo. Personal project.",
    metric: "Side project",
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
      const distance = () => t.scrollWidth - window.innerWidth;
      const setHeight = () => (o.style.height = `${distance() + window.innerHeight}px`);
      setHeight();
      ScrollTrigger.addEventListener("refreshInit", setHeight);

      const tween = gsap.to(t, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: o,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (s) => {
            if (bar.current) bar.current.style.transform = `scaleX(${s.progress})`;
            setCurrent(Math.min(panels.length, Math.round(s.progress * (panels.length - 1)) + 1));
          },
        },
      });

      // Each screenshot drifts slightly against the track for depth.
      gsap.utils.toArray<HTMLElement>(".panel").forEach((p) => {
        const shot = p.querySelector(".shot");
        if (!shot) return;
        gsap.fromTo(
          shot,
          { xPercent: 4, scale: 1.08 },
          {
            xPercent: -4,
            scale: 1.08,
            ease: "none",
            scrollTrigger: {
              trigger: p,
              containerAnimation: tween,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          },
        );
      });

      return () => {
        ScrollTrigger.removeEventListener("refreshInit", setHeight);
        o.style.height = "";
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="fullstack" className="pb-[14vh]">
      <Reveal className="shell grid gap-6 md:grid-cols-2 md:gap-12">
        <div data-reveal>
          <p className="fig">2.0 — Full-stack</p>
          <h2 className="mt-5 text-title font-medium">
            Platforms in production.
            <span className="block text-fg-2">Used by thousands.</span>
          </h2>
        </div>
        <p data-reveal className="self-end text-lg leading-relaxed text-fg-2 md:max-w-[42ch]">
          Built and run as <span className="text-fg">IT developer for Siriraj136</span>, on
          Next.js and Firebase.
        </p>
      </Reveal>

      <div ref={outer} className="relative mt-16 md:mt-10">
        <div className="md:sticky md:top-0 md:flex md:h-svh md:flex-col md:justify-center md:overflow-hidden md:pt-16">
          <div
            ref={track}
            className="flex flex-col gap-16 px-5 md:w-max md:flex-row md:gap-[4vw] md:pl-[max(2rem,calc((100vw-1200px)/2+2rem))] md:pr-[8vw]"
          >
            {panels.map((p, i) => (
              <article key={p.title} className="panel md:w-[min(70vw,calc((100svh-15rem)*1.6))]">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-hair-2 bg-bg-2">
                  {p.media}
                </div>
                <div className="mt-5 flex flex-wrap items-start justify-between gap-x-8 gap-y-2">
                  <div className="min-w-0">
                    <p className="fig">2.{i + 1}</p>
                    <h3 className="mt-2 text-[22px] font-medium tracking-[-0.02em]">{p.title}</h3>
                    <p className="mt-1 max-w-[52ch] text-[15px] leading-relaxed text-fg-2">{p.line}</p>
                  </div>
                  <div className="flex items-center gap-5 pt-6 text-[14px]">
                    <span className="text-fg">{p.metric}</span>
                    {p.link && (
                      <a
                        href={p.link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-fg-2 transition-colors hover:text-fg"
                      >
                        {p.link.label} ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="shell mt-10 hidden items-center gap-6 md:flex">
            <span className="fig tabular-nums">
              {String(current).padStart(2, "0")} / {String(panels.length).padStart(2, "0")}
            </span>
            <div className="h-px flex-1 bg-hair">
              <div ref={bar} className="h-px origin-left scale-x-0 bg-fg" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
