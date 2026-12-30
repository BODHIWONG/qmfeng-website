"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";

const VIDEO_ID = "yYqZ3CXVTI4";
const VIDEO_URL = "https://www.youtube.com/watch?v=" + VIDEO_ID;
const PLAYER_URL = "https://www.youtube-nocookie.com/embed/" + VIDEO_ID + "?autoplay=1&playsinline=1&rel=0";
const POSTER = "/images/office-client-testimonial-cover.webp";

export function ClientTestimonialTeaser() {
  const { lang, t } = useLanguage();
  return (
    <div className="bg-[#F5F2EC] px-6 pb-8 md:pb-12">
      <a data-testimonial-teaser="" href={`/${lang}/case-studies#client-testimonials`} className="mx-auto flex min-h-16 max-w-6xl items-center gap-4 border border-[#B9A37A]/60 bg-[#F9F6F0] p-4 text-[#571C24] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#571C24] sm:p-5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#571C24] text-[#FFF4E5]"><Play size={18} fill="currentColor" aria-hidden="true" /></span>
        <span className="min-w-0 flex-1">
          <span className="block text-xs font-semibold">{t("客户见证 · 45秒", "Client testimonial · 45 seconds")}</span>
          <span className="mt-1 block text-base font-semibold leading-snug text-[#211D1B]">{t("办公室风水调整后的客户回访", "Client follow-up after an office Feng Shui consultation")}</span>
        </span>
        <ArrowRight size={20} aria-hidden="true" className="shrink-0" />
      </a>
    </div>
  );
}

const QIMEN_VIDEO = "/videos/qimen-testimonial-website-1080p-v2.mp4";
const QIMEN_POSTER = "/images/qimen-testimonial-v2-poster.jpg";

export function QimenTestimonialTeaser() {
  const { lang, t } = useLanguage();
  return (
    <a data-qimen-testimonial-teaser="" href={`/${lang}/case-studies#qimen-client-testimonial`} className="mt-6 flex min-h-16 items-center gap-4 border border-[#B9A37A]/60 bg-[#F9F6F0] p-4 text-[#571C24] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#571C24] sm:p-5">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#571C24] text-[#FFF4E5]"><Play size={18} fill="currentColor" aria-hidden="true" /></span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-semibold">{t("奇门咨询 · 客户见证 · 63秒", "Qimen consultation · Client testimonial · 63 seconds")}</span>
        <span className="mt-1 block text-base font-semibold leading-snug text-[#211D1B]">{t("为什么这次咨询让她意外？", "What surprised her about this consultation?")}</span>
      </span>
      <ArrowRight size={20} aria-hidden="true" className="shrink-0" />
    </a>
  );
}

export function QimenClientTestimonial({ onConsultationPage = false }: { onConsultationPage?: boolean } = {}) {
  const { t, lang } = useLanguage();
  const tracked = useRef(false);
  const title = t("为什么这次咨询让她意外？", "What surprised her about this consultation?");
  const enquiry = "https://wa.me/6589418791?text=" + encodeURIComponent(t(
    "您好，启明遁甲，我看了奇门咨询客户见证，想了解奇门遁甲决策咨询。",
    "Hello Qimen Strategy Feng Shui, I watched your Qimen client testimonial and would like to enquire about Qimen decision consultation."
  ));
  function trackPlay() {
    if (tracked.current) return;
    tracked.current = true;
    window.gtag?.("event", "video_embed_open", {
      send_to: "G-D2Y8103TK2",
      video_id: "qimen-testimonial-website-1080p-v2",
      video_provider: "self_hosted",
      page_path: window.location.pathname,
    });
  }

  return (
    <article id="qimen-client-testimonial" data-qimen-testimonial="" className="mt-6 scroll-mt-28 grid items-center gap-5 border border-[#C9C3B8] bg-[#F9F6F0] p-3 sm:p-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-8">
      <div className="min-w-0">
        <video data-qimen-testimonial-video="" aria-label={title} controls playsInline preload="none" poster={QIMEN_POSTER} onPlay={trackPlay}
          className="mx-auto block aspect-[9/16] w-full max-w-[304px] bg-[#211D1B] object-contain">
          <source src={QIMEN_VIDEO} type="video/mp4" />
          {t("您的浏览器暂不支持视频播放。", "Your browser does not support video playback.")}
        </video>
      </div>
      <div className="min-w-0 px-1 pb-2 md:px-0 md:pb-0">
        <p className="text-xs font-semibold text-[#6B5A40]">{t("奇门遁甲决策咨询 · 63秒 · 中英文字幕", "Qimen decision consultation · 63 seconds · Chinese and English captions")}</p>
        <h3 className="mt-3 text-xl font-semibold leading-snug text-[#211D1B] sm:text-2xl">{title}</h3>
        <p className="mt-3 text-sm leading-7 text-[#45483F] sm:text-base">{t("客户分享了她对这次咨询的感受：相比以往泛泛的运势分析，这次交流让她对时机与身边的人有了更具体的参考视角。", "A client shares her impressions of the consultation: compared with broad fortune readings she had received before, the discussion offered a more specific perspective on timing and the people around her.")}</p>
        <p className="mt-2 text-xs leading-6 text-[#6B5A40]">{t("以上为客户个人体验，效果因人而异，不保证特定结果。", "This is an individual client experience. Results vary; no specific outcome is guaranteed.")}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
          <a href={enquiry} target="_blank" rel="noopener noreferrer" data-qimen-testimonial-enquiry="" data-conversion="qimen_decision_enquiry" className="inline-flex min-h-11 items-center gap-2 border border-[#571C24] px-4 py-2.5 text-sm font-semibold text-[#571C24] hover:bg-[#571C24] hover:text-[#FFF4E5]">
            {t("预约奇门决策咨询", "Request a Qimen decision consultation")}<ArrowRight size={16} aria-hidden="true" className="shrink-0" />
          </a>
          {!onConsultationPage && <a href={`/${lang}/personal-advisory`} className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-[#571C24] underline underline-offset-4">{t("了解奇门咨询服务", "Explore Qimen consultations")}<ArrowRight size={15} aria-hidden="true" /></a>}
        </div>
      </div>
    </article>
  );
}

export default function ClientTestimonials({ placement = "cases" }: { placement?: "commercial" | "cases" }) {
  const { t, lang } = useLanguage();
  const [opened, setOpened] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const title = t("办公室风水调整后的客户回访", "Client follow-up after an office Feng Shui consultation");
  const enquiry = "https://wa.me/6589418791?text=" + encodeURIComponent(t(
    "您好，启明遁甲，我看了办公室风水的客户见证，想了解办公室风水初步评估。地点：____；面积：____；主要关注：____。",
    "Hello Qimen Strategy Feng Shui, I watched your office Feng Shui client testimonial and would like an initial office assessment. Location: ____. Size: ____. Main concern: ____."
  ));
  function openPlayer() {
    setOpened(true);
    window.gtag?.("event", "video_embed_open", {
      send_to: "G-D2Y8103TK2",
      video_id: VIDEO_ID,
      video_provider: "youtube",
      page_path: window.location.pathname,
    });
  }

  return (
    <section id="client-testimonials" aria-labelledby="client-testimonials-heading" className="scroll-mt-28 border-y border-[#B9A37A]/45 bg-[#F5F2EC] px-4 py-12 text-[#211D1B] md:py-16">
      <div className="mx-auto max-w-5xl">
        <h2 id="client-testimonials-heading" className="mb-2 font-serif text-2xl font-semibold leading-tight text-[#571C24] sm:text-3xl">{t("客户见证", "Client testimonials")}</h2>
        <p className="mb-6 text-sm leading-7 text-[#6B5A40]">{t("真实客户，真实服务体验。", "Real clients, real experiences.")}</p>
        <article data-office-testimonial="" className="grid items-center gap-5 border border-[#C9C3B8] bg-[#F9F6F0] p-3 sm:p-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-8">
          <div className="min-w-0">
            {opened ? (
              <div className="aspect-video w-full overflow-hidden bg-[#211D1B]">
                <iframe src={PLAYER_URL} title={title} className="h-full w-full border-0" referrerPolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
              </div>
            ) : (
              <button type="button" onClick={openPlayer} aria-label={t("播放客户见证视频：", "Play client testimonial: ") + title}
                className="group relative flex aspect-video w-full flex-col items-center justify-center overflow-hidden bg-[#211D1B] text-[#FFF4E5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#571C24]">
                {!posterFailed && <Image src={POSTER} alt="" fill sizes="(max-width: 767px) 95vw, 480px" className="object-cover" onError={() => setPosterFailed(true)} />}
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
                <span className="absolute left-[76%] top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full sm:h-12 sm:w-12 border border-[#C5A36A] bg-[#571C24] shadow-md group-hover:bg-[#211D1B]"><Play size={20} fill="currentColor" aria-hidden="true" /></span>
                <span className="absolute bottom-2 right-2 rounded bg-black/70 px-2 py-1 text-[10px] font-semibold text-white sm:text-xs">{t("点击播放 · YouTube", "Play video · YouTube")}</span>
              </button>
            )}
            {!opened && <p className="mt-2 text-xs leading-5 text-[#6B5A40]">{t("播放器仅在点击后连接 YouTube。", "The YouTube player connects only when you choose to play.")}</p>}
          </div>
          <div className="min-w-0 px-1 pb-2 md:px-0 md:pb-0">
            <p className="text-xs font-semibold text-[#6B5A40]">{t("办公室风水 · 45秒 · 中英文字幕", "Office Feng Shui · 45 seconds · Chinese and English captions")}</p>
            <h3 className="mt-3 text-xl font-semibold leading-snug text-[#211D1B] sm:text-2xl">{title}</h3>
            <p className="mt-3 text-sm leading-7 text-[#45483F] sm:text-base">{t("黄启明老师与客户现场交流，聆听客户分享办公室风水调整后的感受与经营反馈。客户身份已作遮挡处理。", "Master Huang Qiming meets with a client to hear about their workplace experience and business feedback following an office Feng Shui consultation. The client's face is obscured for privacy.")}</p>
            <p className="mt-2 text-xs leading-6 text-[#6B5A40]">{t("客户个人体验不代表未来经营成果承诺。", "Individual client experiences do not guarantee future business outcomes.")}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
              <a href={enquiry} target="_blank" rel="noopener noreferrer" data-testimonial-enquiry="" data-conversion="commercial_feng_shui_enquiry" className="inline-flex min-h-11 items-center gap-2 border border-[#571C24] px-4 py-2.5 text-sm font-semibold text-[#571C24] hover:bg-[#571C24] hover:text-[#FFF4E5]">
                {t("预约办公室风水初评", "Request an office Feng Shui assessment")}<ArrowRight size={16} aria-hidden="true" className="shrink-0" />
              </a>
              <a href={VIDEO_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-[#571C24] underline underline-offset-4">{t("在 YouTube 观看", "Watch on YouTube")}<ArrowUpRight size={15} aria-hidden="true" /></a>
              {lang && <a href={placement === "commercial" ? `/${lang}/case-studies#client-testimonials` : `/${lang}/commercial-feng-shui`} className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-[#571C24] underline underline-offset-4">{placement === "commercial" ? t("查看客户见证专区", "Explore client testimonials") : t("了解企业风水服务", "Explore commercial Feng Shui")}<ArrowRight size={15} aria-hidden="true" /></a>}
            </div>
          </div>
        </article>
        {placement === "cases" && <QimenClientTestimonial />}
      </div>
    </section>
  );
}
