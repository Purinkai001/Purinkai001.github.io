"use client";

import { useState } from "react";

/** Click-to-play YouTube: a local poster until the visitor asks for the player. */
export default function VideoFrame({
  id,
  title,
  poster,
  className = "",
  fill = false,
}: {
  id: string;
  title: string;
  poster: string;
  className?: string;
  /** fill a positioned parent instead of sizing itself to 16:9 */
  fill?: boolean;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={`${fill ? "absolute inset-0" : "relative aspect-video"} overflow-hidden bg-bg-2 ${className}`}>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${title}`}
          className="group absolute inset-0 cursor-pointer"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={poster}
            alt=""
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover opacity-85 transition-opacity duration-500 group-hover:opacity-100"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent" />
          <span className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2.5 rounded-full border border-hair-2 bg-bg/60 py-2.5 pl-3 pr-4 text-[13px] font-medium backdrop-blur-md transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-105">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
              <path d="M3 1.8v10.4a.8.8 0 0 0 1.2.7l8.6-5.2a.8.8 0 0 0 0-1.4L4.2 1.1A.8.8 0 0 0 3 1.8Z" />
            </svg>
            Play
          </span>
        </button>
      )}
    </div>
  );
}
