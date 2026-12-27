"use client";

import { useState } from "react";
import { Play, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";

const videoId = "CQ6MlCq1Fdo";
const source = "https://www.youtube.com/shorts/" + videoId;

export default function FeaturedVideo() {
  const { t } = useLanguage();
  const [opened, setOpened] = useState(false);
  const [hasThumbnail, setHasThumbnail] = useState(true);
  const title = t("不是他们不行，是不适合你", "It’s not that they’re incapable — they’re just not right for you");
  function openPlayer() {
    setOpened(true);
    // An intentional player-open event, not a verified play, lead or Ads conversion.
    window.gtag?.("event", "video_embed_open", {
      send_to: "G-D2Y8103TK2",
      video_id: videoId,
      video_provider: "youtube",
      page_path: window.location.pathname,
    });
  }
  return (
    <section id="featured-video" aria-labelledby="featured-video-heading" className="border-y border-[#B9A37A]/45 bg-[#F5F2EC] px-6 py-8 md:py-12">
      <div className="mx-auto max-w-4xl">
        <h2 id="featured-video-heading" className="mb-5 font-serif text-[28px] leading-tight text-[#211D1B] sm:text-3xl">{t("启明讲堂 · 精选短片", "Qimen Strategy Insights")}</h2>
        <article className={"grid items-center gap-4 border border-[#C9C3B8] bg-[#F9F6F0] p-3 sm:gap-8 sm:p-6 " + (opened ? "grid-cols-1 sm:grid-cols-[minmax(200px,240px)_minmax(0,1fr)]" : "grid-cols-[minmax(100px,0.65fr)_minmax(0,1fr)] sm:grid-cols-[180px_minmax(0,1fr)]")}>
          {opened ? (
            <div className="mx-auto aspect-[9/16] w-full max-w-[260px] overflow-hidden bg-[#211D1B]">
              <iframe data-featured-player="" src={"https://www.youtube-nocookie.com/embed/" + videoId + "?autoplay=1&playsinline=1&rel=0"}
                title={title} className="h-full w-full border-0" referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen />
            </div>
          ) : (
            <button type="button" data-featured-video-open="" onClick={openPlayer}
              aria-label={t("播放短片：", "Play short video: ") + title}
              className="group relative flex aspect-[9/16] w-full items-center justify-center overflow-hidden bg-[#211D1B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#571C24]">
              {hasThumbnail && <img src={"https://i.ytimg.com/vi/" + videoId + "/hqdefault.jpg"} alt="" loading="lazy" decoding="async" onError={()=>setHasThumbnail(false)} className="absolute inset-0 h-full w-full object-cover object-center" />}
              <span className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[#C5A36A] bg-[#571C24] text-[#F4EFE5] shadow-md group-hover:bg-[#211D1B]"><Play size={20} aria-hidden="true" fill="currentColor" /></span>
            </button>
          )}
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#6B5A40]">YouTube Shorts · 0:20</p>
            <h3 className="mt-2 break-words text-lg leading-snug text-[#211D1B] sm:text-2xl">{title}</h3>
            <a href={source} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[#571C24] underline-offset-4 hover:underline">
              {t("在 YouTube 观看", "Watch on YouTube")}<ArrowUpRight size={15} aria-hidden="true" className="shrink-0"/>
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
