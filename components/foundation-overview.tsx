"use client";

import Link from "next/link";
import QimenIntroduction from "@/components/qimen-introduction";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import { useLocalizedHref } from "@/hooks/use-localized-href";

export function foundationEnquiryHref(language: "zh" | "en", format?: "standard" | "premium") {
  const message = language === "zh"
    ? "您好，我想了解新加坡奇门遁甲基础班。请问下一期的日期、授课语言及报名方式是什么？"
    : "Hello, I would like to enquire about the Qi Men Dun Jia Foundation Course in Singapore. Could you share the next intake dates, teaching language and enrolment details?";
  const selection = format === "standard" ? (language === "zh" ? " 我对标准班（S$990）感兴趣。" : " I am interested in the Standard class (S$990).") : format === "premium" ? (language === "zh" ? " 我对精品小班（S$1,988）感兴趣。" : " I am interested in the Premium small group (S$1,988).") : "";
  return "https://wa.me/6589418791?text=" + encodeURIComponent(message + selection);
}

export default function FoundationOverview({ onCoursePage = false }: { onCoursePage?: boolean }) {
  const { lang, t } = useLanguage();
  const localizeHref = useLocalizedHref();

  return (
    <section id="foundation-overview" aria-labelledby="foundation-heading" className="scroll-mt-24 border-y border-[#B9975B] bg-[#F3E8D4] px-6 py-10 text-[#244536] sm:px-8 md:py-16">
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-[1fr_1fr] md:gap-12">
        <div>
          <div aria-hidden="true" className="mb-4 h-[3px] w-14 bg-[#A4854F]" />
          <h2 id="foundation-heading" className="font-serif font-semibold text-3xl leading-tight md:text-4xl">
            {t("奇门遁甲基础班", "Qi Men Dun Jia Foundation Course")}
          </h2>
          <p className="mt-3 max-w-lg text-base leading-7 text-[#45483F]">
            {t("黄启明老师亲授，两天线下课程，适合零基础学员。从九宫、八门、九星、八神入门，通过工作与合作案例练习基础读盘。",
              "Learn with Huang Qiming in a two-day, in-person foundation course. Start with the Nine Palaces, Eight Doors, Nine Stars and Eight Deities, then practise reading a chart through work and partnership cases. Beginners are welcome.")}
          </p>
          <ul className="mt-4 space-y-2 text-sm leading-6 text-[#45483F]">
            <li>{t("两天课程 · 10:00–17:00，共14小时（具体日期请咨询）", "Two-day course · 10am–5pm, 14 hours (confirm intake dates)")}</li>
            <li>{t("含专业讲义及结业证书", "Course materials and completion certificate included")}</li>
            <li>{t("标准班7天课后练习指导；精品小班21天课后练习指导", "7 days of follow-up practice guidance for Standard; 21 days for Premium")}</li>
          </ul>
          {!onCoursePage && (
            <Link href={localizeHref("/courses/foundation")} className="mt-4 inline-flex min-h-11 items-center gap-2 border-b border-[#A4854F] text-sm font-semibold">
              {t("了解基础班", "View Foundation Course")}<ArrowUpRight size={16} />
            </Link>
          )}
          {!onCoursePage && <div className="mt-5 border-t border-[#B9975B]/50 pt-4"><h3 className="font-serif text-xl font-semibold">{t("认识奇门遁甲","Explore Qimen Dunjia")}</h3><QimenIntroduction tone="light" /></div>}
        </div>
        <div className="border-l-4 border-[#B9975B] bg-[#17372B] p-6 text-[#FFF9EF] sm:p-8">
          <p className="text-base font-semibold text-[#E6C58D]">{t("新加坡 Bedok 线下课程", "In-person classes in Bedok")}</p>
          <p className="mt-2 text-sm leading-6 text-[#F4EBD9]">Blk 210 New Upper Changi Road #01-729, Singapore 460210</p>
          <p className="mt-2 text-sm leading-6 text-[#F4EBD9]">
            {t("咨询下一期日期，并确认适合你的中文或英文授课安排。",
              "Ask about the next intake and confirm a suitable Mandarin or English class arrangement.")}
          </p>
          <div className="mt-5 grid gap-3">
            <div className="border border-[#B9975B]/55 p-4">
              <p className="font-semibold text-[#E6C58D]">{t("标准班","Standard class")} · S$990</p>
              <p className="mt-2 text-sm leading-6">{t("两天课程、讲义、结业证书、7天课后练习指导。","Two days, materials, certificate and 7 days of practice guidance.")}</p>
              <a href={foundationEnquiryHref(lang,"standard")} target="_blank" rel="noopener noreferrer" data-conversion="course_enquiry" data-course-level-id="foundation" data-course-placement="foundation_standard" className="mt-3 inline-flex min-h-11 items-center gap-2 bg-[#D9AF63] px-4 text-sm font-semibold text-[#14251C]">{t("咨询标准班","Enquire about Standard")}<ArrowUpRight size={16}/></a>
            </div>
            <div className="border border-[#B9975B]/75 p-4">
              <p className="font-semibold text-[#E6C58D]">{t("精品小班（5人以内）","Premium small group (up to 5)")} · S$1,988</p>
              <p className="mt-2 text-sm leading-6">{t("因材施教、个性化案例练习、21天课后指导；同类复训仅收场地费。","Tailored instruction, personalised case practice, 21 days of guidance; repeat equivalent course for venue fees only.")}</p>
              <a href={foundationEnquiryHref(lang,"premium")} target="_blank" rel="noopener noreferrer" data-conversion="course_enquiry" data-course-level-id="foundation" data-course-placement="foundation_premium" className="mt-3 inline-flex min-h-11 items-center gap-2 bg-[#D9AF63] px-4 text-sm font-semibold text-[#14251C]">{t("咨询精品小班","Enquire about Premium")}<ArrowUpRight size={16}/></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
