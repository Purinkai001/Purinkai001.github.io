import type { ReactNode } from "react";

/**
 * Shared dark window chrome for all project-card media: traffic lights on the
 * left, a centered slot in the title bar, and a 16:9 body. Keeping every card
 * medium in the same frame keeps the two-column grid aligned.
 */
export default function Window({
  bar,
  children,
  className = "",
}: {
  bar?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-[8px] border border-stage-line bg-stage ${className}`}>
      <div className="relative flex h-9 items-center border-b border-stage-line bg-stage-2 px-3">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-[9px] w-[9px] rounded-full bg-[#3a3a37]" />
          <span className="h-[9px] w-[9px] rounded-full bg-[#3a3a37]" />
          <span className="h-[9px] w-[9px] rounded-full bg-[#3a3a37]" />
        </div>
        {bar && (
          <div className="absolute inset-x-0 flex justify-center px-14">{bar}</div>
        )}
      </div>
      <div className="relative aspect-video">{children}</div>
    </div>
  );
}

export function BarPill({ children }: { children: ReactNode }) {
  return (
    <div className="pointer-events-none flex max-w-full items-center gap-1.5 rounded-[4px] bg-[#232321] px-3 py-1 font-mono text-[11px] leading-none text-ink-3">
      {children}
    </div>
  );
}
