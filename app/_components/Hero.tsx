"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MoleculeScene from "./MoleculeScene";

gsap.registerPlugin(ScrollTrigger);

/**
 * Pinned for three screens. Scrolling morphs the anthracene molecule
 * (chemistry) into a neural network (machine learning).
 */
export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const progress = useRef(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-line", {
        yPercent: 110,
        duration: 1.4,
        ease: "expo.out",
        stagger: 0.08,
        delay: 0.15,
      });
      gsap.from(".hero-fade", { opacity: 0, duration: 1.2, delay: 0.7, ease: "power2.out" });

      ScrollTrigger.create({
        trigger: section.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (s) => {
          progress.current = Math.min(1, Math.max(0, (s.progress - 0.18) / 0.55));
        },
      });

      gsap
        .timeline({
          scrollTrigger: { trigger: section.current, start: "top top", end: "bottom bottom", scrub: 0.8 },
          defaults: { ease: "none" },
        })
        .to(".hero-intro", { opacity: 0, y: -60, filter: "blur(10px)", duration: 0.2 }, 0.04)
        .to(".fig-mol", { opacity: 0, duration: 0.08 }, 0.3)
        .fromTo(".fig-net", { opacity: 0 }, { opacity: 1, duration: 0.08 }, 0.66)
        .fromTo(
          ".hero-outro",
          { opacity: 0, y: 60, filter: "blur(10px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.2 },
          0.68,
        )
        .to(".hero-scrollcue", { opacity: 0, duration: 0.05 }, 0);
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={section} id="top" className="relative h-[320vh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* soft light behind the model */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_70%_45%,rgba(124,132,255,0.10),transparent_70%)]"
        />
        <MoleculeScene progress={progress} className="absolute inset-0" />

        <div className="shell relative flex h-full flex-col justify-end pb-24 md:justify-center md:pb-0">
          <div className="hero-intro max-w-[760px]">
            <p className="fig hero-fade">M.D. candidate · Siriraj Hospital, Mahidol University</p>
            <h1 className="mt-6 text-[clamp(2.5rem,5vw,4.25rem)] font-medium leading-[1.04] tracking-[-0.035em]">
              <span className="block overflow-hidden pb-1">
                <span className="hero-line block">Purin Denkawin</span>
              </span>
              <span className="block overflow-hidden pb-2 text-fg-2">
                <span className="hero-line block">Machine learning,</span>
              </span>
              <span className="block overflow-hidden pb-2 text-fg-2">
                <span className="hero-line block">full-stack, medicine.</span>
              </span>
            </h1>
          </div>
        </div>

        <div className="hero-outro pointer-events-none absolute inset-x-0 bottom-[12vh] text-center opacity-0">
          <p className="text-lead font-medium">
            From molecules <span className="text-fg-2">to models.</span>
          </p>
        </div>

        <div className="shell pointer-events-none absolute inset-x-0 bottom-6 flex items-end justify-between">
          <div className="relative">
            <p className="fig fig-mol hero-fade">FIG 0.1 — C₁₄H₁₀ anthracene · TChO national silver medal</p>
            <p className="fig fig-net absolute bottom-0 left-0 whitespace-nowrap opacity-0">
              FIG 0.2 — Multilayer perceptron · 24 neurons
            </p>
          </div>
          <p className="fig hero-scrollcue hero-fade hidden md:block">Scroll ↓</p>
        </div>
      </div>
    </section>
  );
}
