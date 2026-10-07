"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { story } from "./store";

gsap.registerPlugin(ScrollTrigger);

/** While this block is on screen, the 3D shape recedes so the media leads. */
export default function Focus({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: ref.current,
      start: "top 85%",
      end: "bottom 15%",
      onUpdate: (s) => (story.focus = Math.min(1, s.progress * 8, (1 - s.progress) * 8)),
      onLeave: () => (story.focus = 0),
      onLeaveBack: () => (story.focus = 0),
    });
    return () => st.kill();
  }, []);

  return (
    <div ref={ref} className="relative z-10">
      {children}
    </div>
  );
}
