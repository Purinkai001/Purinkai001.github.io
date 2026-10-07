import type { Media } from "@/app/_data/projects";
import BrowserFrame from "./BrowserFrame";
import PhoneFrame from "./PhoneFrame";
import Window, { BarPill } from "./Window";
import { VideoFacade, VideoTabs } from "./VideoFacade";
import CriffinArchitecture from "./diagrams/CriffinArchitecture";
import SimsatTimeline from "./diagrams/SimsatTimeline";

export default function MediaBlock({ media, className = "" }: { media: Media; className?: string }) {
  switch (media.kind) {
    case "video":
      return <VideoFacade video={media.video} className={className} />;
    case "videos":
      return <VideoTabs videos={media.videos} className={className} />;
    case "browser":
      return <BrowserFrame src={media.src} alt={media.alt} url={media.url} className={className} />;
    case "phones":
      // Phones rise from the bottom edge of the window and are cropped by it.
      return (
        <Window className={className} bar={<BarPill>Mobile web</BarPill>}>
          <div className="absolute inset-0 flex justify-center gap-4 overflow-hidden px-6 pt-6 sm:gap-6 sm:pt-8">
            {media.shots.map((s, i) => (
              <PhoneFrame
                key={s.src}
                src={s.src}
                alt={s.alt}
                className={`h-fit w-[34%] max-w-[200px] ${i === 1 ? "translate-y-8" : ""}`}
              />
            ))}
          </div>
        </Window>
      );
    case "diagram":
      return media.name === "criffin" ? (
        <CriffinArchitecture className={className} />
      ) : (
        <SimsatTimeline className={className} />
      );
  }
}
