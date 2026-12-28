"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";

const VIDEO_ID = "1165794526426000";
const VIDEO_URL = "https://www.facebook.com/reel/" + VIDEO_ID + "/";
const PLAYER_URL = "https://www.facebook.com/plugins/video.php?href=" + encodeURIComponent(VIDEO_URL) + "&show_text=0&width=267";
const POSTER = "/images/master-office-luopan.jpg";

export function CommercialVideoTeaser() {
  const { lang, t } = useLanguage();
  return (
    <div className="bg-[#F5F2EC] px-6 pb-8 md:pb-12">
      <a href={`/${lang === "zh" ? "zh" : "en"}/commercial-feng-shui#commercial-video`} className="mx-auto flex min-h-16 max-w-4xl items-center gap-4 border border-[#C9C3B8] bg-[#F9F6F0] p-4 text-[#571C24] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#571C24] sm:p-5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#571C24] text-[#FFF4E5]"><Play size={19} fill="currentColor" aria-hidden="true" /></span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold">{t("企业风水讲解 · 约64秒", "Commercial Feng Shui · 64-second video")}</span>
          <span className="mt-1 block text-base leading-snug text-[#211D1B]">{t("为什么订单卡住，团队使不上劲？", "When business feels stuck, what should you look at in your workspace?")}</span>
        </span>
        <ArrowRight size={20} aria-hidden="true" className="shrink-0" />
      </a>
    </div>
  );
}

export default function CommercialVideo({ enquiryHref }: { enquiryHref: string }) {
  const { t } = useLanguage();
  const [opened, setOpened] = useState(false);
  const title = t("为什么订单卡住，团队使不上劲？", "When business feels stuck, what should you look at in your workspace?");
  function openPlayer() {
    setOpened(true);
    // A player-open event is interest, not a verified play or paid conversion.
    window.gtag?.("event", "video_embed_open", {
      send_to: "G-D2Y8103TK2",
      video_id: VIDEO_ID,
      video_provider: "facebook",
      page_path: window.location.pathname,
    });
  }
  return (
    <section id="commercial-video" aria-labelledby="commercial-video-heading" className="scroll-mt-28 border-y border-[#B9A37A]/45 bg-[#F5F2EC] px-4 py-10 text-[#211D1B] md:py-16">
      <div className="mx-auto max-w-5xl">
        <h2 id="commercial-video-heading" className="mb-5 font-serif text-2xl font-semibold leading-tight text-[#571C24] sm:text-3xl">{t("黄启明老师 · 企业风水实务", "Master Huang Qiming · Commercial Feng Shui")}</h2>
        <article className="grid items-center gap-5 border border-[#C9C3B8] bg-[#F9F6F0] p-3 sm:p-6 md:grid-cols-[267px_minmax(0,1fr)] md:gap-8">
          <div className="mx-auto w-full max-w-[380px] md:max-w-[267px]">
            {opened ? (
              <div className="mx-auto aspect-[267/476] w-full max-w-[267px] overflow-hidden bg-[#211D1B]">
                <iframe src={PLAYER_URL} title={title} className="h-full w-full border-0"
                  referrerPolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
              </div>
            ) : (
              <button type="button" onClick={openPlayer} aria-label={t("加载 Facebook 视频：", "Load Facebook video: ") + title}
                className="group relative flex aspect-[3/4] w-full items-center justify-center overflow-hidden md:aspect-[267/476] bg-[#211D1B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#571C24]">
                <img src={POSTER} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover object-[74%_42%] opacity-90" />
                <span data-commercial-play-icon="" className="absolute left-3 top-3 flex h-11 w-11 items-center justify-center rounded-full border border-[#C5A36A] bg-[#571C24] text-[#F4EFE5] shadow-md group-hover:bg-[#211D1B] md:left-4 md:top-4 md:h-12 md:w-12"><Play size={19} fill="currentColor" aria-hidden="true" /></span>
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#211D1B] via-[#211D1B]/80 to-transparent px-3 pb-3 pt-8 text-center text-xs font-semibold text-white">{t("点击加载视频 · Facebook", "Load video · Facebook")}</span>
              </button>
            )}
          </div>
          <div className="min-w-0 px-1 pb-3 md:px-0 md:pb-0">
            <p className="text-xs font-semibold text-[#6B5A40]">{t("原创讲解 · 约64秒 · 中文", "Original commentary · 64 seconds · Mandarin")}</p>
            <h3 className="mt-3 break-words text-xl font-semibold leading-snug text-[#211D1B] sm:text-3xl">{title}</h3>
            <p className="mt-4 text-sm leading-7 text-[#45483F] sm:text-base">{t(
              "在决定是否重新装修之前，不妨先了解企业空间的入口与动线、管理者座位，以及财位与业务工作区的规划思路，结合实际经营需要判断调整重点。",
              "Before investing in renovations, consider the entrance and circulation, leadership seating, traditional wealth-area principles and work zones alongside the actual needs of your business."
            )}</p>
            <p className="mt-3 text-sm leading-6 text-[#6B5A40]">{t("适合新加坡办公室、商铺与工厂的经营者；可先准备平面图或现场照片，沟通评估范围。", "For Singapore office, shop and factory operators. Share a floor plan or photos to discuss the scope of an assessment.")}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a href={enquiryHref} target="_blank" rel="noopener noreferrer" data-commercial-video-enquiry="" data-conversion="commercial_feng_shui_enquiry" className="inline-flex min-h-11 items-center gap-2 border border-[#571C24] px-4 py-2.5 text-sm font-semibold text-[#571C24] hover:bg-[#571C24] hover:text-[#FFF4E5]">
                {t("预约企业风水初评", "Request an initial Feng Shui assessment")}<ArrowRight size={16} aria-hidden="true" />
              </a>
              <a href={VIDEO_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-[#571C24] underline underline-offset-4">
                {t("在 Facebook 观看", "Watch on Facebook")}<ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
            {!opened && <p className="mt-2 text-xs leading-5 text-[#6B5A40]">{t("播放器仅在点击后连接 Facebook。", "The player connects to Facebook only when loaded.")}</p>}
          </div>
        </article>
      </div>
    </section>
  );
}
