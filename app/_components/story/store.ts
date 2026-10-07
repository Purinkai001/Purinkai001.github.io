import { useSyncExternalStore } from "react";

/** Shapes in story order; `stage` interpolates between consecutive entries. */
export const SHAPES = ["molecule", "helix", "network", "hub", "sphere"] as const;

export const CHAPTERS = [
  { id: "chemistry", n: "01", label: "Chemistry" },
  { id: "medicine", n: "02", label: "Medicine" },
  { id: "ml", n: "03", label: "Machine learning" },
  { id: "software", n: "04", label: "Software" },
  { id: "contact", n: "05", label: "Contact" },
] as const;

/**
 * Per-frame values are plain mutable fields (read by the WebGL loop);
 * only `chapter` is observable, for the rail.
 */
export const story = {
  /** 0..SHAPES.length-1, fractional while morphing */
  stage: 0,
  /** 0 = shape is the subject, 1 = shape recedes behind proof media */
  focus: 0,
  /** index into CHAPTERS, -1 while on the hero */
  chapter: -1,
};

const listeners = new Set<() => void>();

export function setChapter(i: number) {
  if (story.chapter === i) return;
  story.chapter = i;
  listeners.forEach((l) => l());
}

export function useChapter() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => story.chapter,
    () => -1,
  );
}
