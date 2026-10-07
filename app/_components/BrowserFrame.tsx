import Window, { BarPill } from "./Window";

type Props = { src: string; alt: string; url: string; className?: string };

export default function BrowserFrame({ src, alt, url, className = "" }: Props) {
  return (
    <Window
      className={className}
      bar={
        <BarPill>
          <svg width="9" height="10" viewBox="0 0 9 10" fill="none" aria-hidden="true" className="shrink-0">
            <rect x="0.75" y="4.25" width="7.5" height="5" rx="1" stroke="currentColor" strokeWidth="1" />
            <path d="M2.5 4V2.75a2 2 0 0 1 4 0V4" stroke="currentColor" strokeWidth="1" />
          </svg>
          <span className="truncate">{url}</span>
        </BarPill>
      }
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        width={1600}
        height={1000}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-top"
      />
    </Window>
  );
}
