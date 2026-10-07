"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "./Reveal";
import VideoFrame from "./VideoFrame";

gsap.registerPlugin(ScrollTrigger);

const specs = [
  { k: "Serving", v: "FastAPI behind NGINX, job state in SQLite." },
  { k: "Caching", v: "Redis, local SSD and tensor embeddings — no repeated forward passes." },
  { k: "Throughput", v: "NFS I/O profiled; batch sizes tuned for continuous inference." },
];

export default function ChapterML() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // The product shot tilts back in space and straightens as it scrolls into place.
      gsap.fromTo(
        ".ml-frame",
        { rotateX: 28, scale: 0.86, y: 80, opacity: 0.35 },
        {
          rotateX: 0,
          scale: 1,
          y: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: { trigger: stage.current, start: "top 95%", end: "top 20%", scrub: true },
        },
      );
    }, stage);
    return () => ctx.revert();
  }, []);

  return (
    <section id="ml" className="pb-[18vh]">
      <Reveal className="shell grid gap-6 md:grid-cols-2 md:gap-12">
        <div data-reveal>
          <p className="fig">1.0 — Machine learning</p>
          <h2 className="mt-5 text-title font-medium">
            CRIFFIN
            <span className="block text-fg-2">Pathology AI, served.</span>
          </h2>
        </div>
        <p data-reveal className="self-end text-lg leading-relaxed text-fg-2 md:max-w-[42ch]">
          An inference engine for <span className="text-fg">CONCH</span>, a pathology
          vision–language model, running over gigapixel whole-slide images.
        </p>
      </Reveal>

      <div ref={stage} className="shell mt-16 [perspective:1400px] md:mt-20">
        <div className="ml-frame relative origin-bottom will-change-transform">
          <div
            aria-hidden="true"
            className="absolute -inset-x-10 -bottom-10 top-1/3 -z-10 rounded-full bg-accent/20 blur-[90px]"
          />
          <div className="overflow-hidden rounded-xl border border-hair-2 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)]">
            <VideoFrame id="0Mdg_ds0Aeg" title="CRIFFIN product demo" poster="/media/yt-criffin.webp" />
          </div>
          <p className="fig mt-4 normal-case tracking-normal">Internal deployment · slides shown are de-identified</p>
        </div>
      </div>

      <Reveal className="shell mt-16 grid border-t border-hair md:grid-cols-3">
        {specs.map((s, i) => (
          <div
            key={s.k}
            data-reveal
            className={`py-8 md:px-8 ${i === 0 ? "md:pl-0" : "border-t border-hair md:border-t-0 md:border-l"}`}
          >
            <p className="text-[15px] font-medium">{s.k}</p>
            <p className="mt-1.5 text-[15px] leading-relaxed text-fg-2">{s.v}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
