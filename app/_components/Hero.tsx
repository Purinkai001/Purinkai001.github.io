"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-line", { yPercent: 110, duration: 1.4, ease: "expo.out", stagger: 0.08, delay: 0.15 });
      gsap.from(".hero-fade", { opacity: 0, duration: 1.2, delay: 0.8, ease: "power2.out" });
      gsap.to(".hero-copy", {
        opacity: 0,
        y: -60,
        filter: "blur(10px)",
        ease: "none",
        scrollTrigger: { trigger: section.current, start: "top top", end: "bottom 30%", scrub: true },
      });
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={section} id="top" className="relative h-svh">
      <div className="shell flex h-full flex-col justify-end pb-[14vh] md:justify-center md:pb-0">
        <div className="hero-copy max-w-[760px]">
          <p className="fig hero-fade">M.D. candidate · Siriraj Hospital, Mahidol University</p>
          <h1 className="mt-6 text-[clamp(2.5rem,5vw,4.25rem)] font-medium leading-[1.04] tracking-[-0.035em]">
            <span className="block overflow-hidden pb-1">
              <span className="hero-line block">Purin Denkawin</span>
            </span>
            <span className="block overflow-hidden pb-2 text-fg-2">
              <span className="hero-line block">Chemistry, medicine,</span>
            </span>
            <span className="block overflow-hidden pb-2 text-fg-2">
              <span className="hero-line block">machine learning, software.</span>
            </span>
          </h1>
          <p className="fig hero-fade mt-8">In that order.</p>
        </div>
      </div>
      <p className="fig hero-fade shell absolute inset-x-0 bottom-6 text-right max-md:hidden">Scroll ↓</p>
    </section>
  );
}
