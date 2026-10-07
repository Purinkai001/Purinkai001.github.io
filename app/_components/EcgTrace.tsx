/**
 * A single heartbeat on an otherwise flat line. Draws itself in on load
 * (see .ecg-path in globals.css) and ends in a softly pulsing dot.
 */
export default function EcgTrace({ className = "" }: { className?: string }) {
  // Flat baseline, then a P wave, QRS complex and T wave, then flat again.
  const d =
    "M0 40 H560 q10 -10 20 0 H604 l6 6 l10 -38 l10 54 l8 -22 H690 q16 -18 32 0 H1200";

  return (
    <svg
      viewBox="0 0 1200 80"
      preserveAspectRatio="none"
      className={`block h-12 w-full sm:h-16 ${className}`}
      aria-hidden="true"
    >
      <path d="M0 40 H1200" stroke="var(--color-line)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      <path
        className="ecg-path"
        d={d}
        pathLength={1}
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
