"use client";

import { useState } from "react";
import { Play, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";

const videos = {
  founder: { id: "CQ6MlCq1Fdo", zh: "不是他们不行，是不适合你", en: "It’s not that they’re incapable — they’re just not right for you", duration: "0:20", poster: null, posterPosition: "center" },
  advisory: { id: "HYmALbt_9Z8", zh: "不怕没机会，只怕不知道卡在哪里", en: "The challenge is not a lack of opportunities, but knowing what is holding you back", duration: "1:44", poster: "/images/master-office-luopan.jpg", posterPosition: "74% 36%" },
} as const;

export default function FeaturedVideo({ variant = "founder" }: { variant?: keyof typeof videos }) {
  const video = videos[variant];
  const videoId = video.id;
  const source = "https://www.youtube.com/shorts/" + videoId;
  const poster = video.poster ?? "https://i.ytimg.com/vi/" + videoId + "/hqdefault.jpg";
  const sectionId = variant === "founder" ? "featured-video" : "advisory-video";
  const headingId = sectionId + "-heading";
  const { t } = useLanguage();
  const [opened, setOpened] = useState(false);
  const [hasThumbnail, setHasThumbnail] = useState(true);
  const title = t(video.zh, video.en);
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
    <section id={sectionId} aria-labelledby={headingId} className={"scroll-mt-28 border-y border-[#B9A37A]/45 bg-[#F5F2EC] py-8 md:py-12 " + (variant === "advisory" ? "mt-12" : "px-6")}>
      <div className="mx-auto max-w-4xl">
        <h2 id={headingId} className="mb-5 font-serif text-[28px] leading-tight text-[#211D1B] sm:text-3xl">{t("启明讲堂 · 精选短片", "Qimen Strategy Insights")}</h2>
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
              {hasThumbnail && <img src={poster} style={{ objectPosition: video.posterPosition }} alt="" loading="lazy" decoding="async" onError={()=>setHasThumbnail(false)} className={"absolute inset-0 h-full w-full object-cover object-center " + (variant === "advisory" ? "brightness-[0.88]" : "")} />}
              {variant === "advisory" && <span aria-hidden="true" className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#211D1B] via-[#211D1B]/75 to-transparent px-2 pb-3 pt-10 text-center text-[10px] font-semibold tracking-wide text-[#FFF4E5] sm:text-xs">{t("黄启明 · 奇门决策", "Huang Qiming · Qimen Advisory")}</span>}
              <span className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[#C5A36A] bg-[#571C24] text-[#F4EFE5] shadow-md group-hover:bg-[#211D1B]"><Play size={20} aria-hidden="true" fill="currentColor" /></span>
            </button>
          )}
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#6B5A40]">YouTube Shorts · {video.duration}</p>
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
