"use client";

import { useState } from "react";
import type { Video } from "@/app/_data/projects";
import Window from "./Window";

export function VideoFacade({
  video,
  className = "",
  framed = true,
}: {
  video: Video;
  className?: string;
  /** false when rendered inside a <Window>, which supplies the frame */
  framed?: boolean;
}) {
  const [playing, setPlaying] = useState(false);
  const [thumb, setThumb] = useState(video.thumb);

  return (
    <div
      className={`overflow-hidden bg-stage ${
        framed ? "relative aspect-video rounded-[8px] border border-stage-line" : "absolute inset-0"
      } ${className}`}
    >
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={thumb}
            alt=""
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
            onError={() => {
              const fallback = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;
              if (thumb !== fallback) setThumb(fallback);
            }}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent"
          />
          <span className="label absolute bottom-3 left-4 right-4 truncate text-paper/80">
            {video.title}
          </span>
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play video: ${video.title}`}
            className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-paper text-ink transition-transform duration-300 hover:scale-105"
          >
            <svg width="20" height="22" viewBox="0 0 20 22" fill="currentColor" aria-hidden="true" className="ml-1">
              <path d="M2 1.5v19a1 1 0 0 0 1.5.86l16-9.5a1 1 0 0 0 0-1.72l-16-9.5A1 1 0 0 0 2 1.5Z" />
            </svg>
          </button>
        </>
      )}
    </div>
  );
}

export function VideoTabs({ videos, className = "" }: { videos: Video[]; className?: string }) {
  const [active, setActive] = useState(0);
  const current = videos[active] ?? videos[0];

  return (
    <Window
      className={className}
      bar={
        <div role="tablist" aria-label="Videos" className="flex items-center gap-1 rounded-[4px] bg-[#232321] p-0.5">
          {videos.map((v, i) => {
            const selected = i === active;
            return (
              <button
                key={v.id}
                type="button"
                role="tab"
                id={`vtab-${v.id}`}
                aria-selected={selected}
                aria-controls={`vpanel-${v.id}`}
                onClick={() => setActive(i)}
                className={`inline-flex items-center gap-1.5 rounded-[3px] px-2.5 py-1 font-mono text-[11px] leading-none transition-colors ${
                  selected ? "bg-stage-line text-paper" : "text-ink-3 hover:text-paper"
                }`}
              >
                {selected && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />}
                {v.label ?? v.title}
              </button>
            );
          })}
        </div>
      }
    >
      <div role="tabpanel" id={`vpanel-${current.id}`} aria-labelledby={`vtab-${current.id}`}>
        <VideoFacade key={current.id} video={current} framed={false} />
      </div>
    </Window>
  );
}

export default VideoFacade;
