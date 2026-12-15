"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import { useLocalizedHref } from "@/hooks/use-localized-href";

export function foundationEnquiryHref(language: "zh" | "en") {
  const message = language === "zh"
    ? "您好，我想了解新加坡奇门遁甲基础班。请问下一期的日期、授课语言及报名方式是什么？"
    : "Hello, I would like to enquire about the Qi Men Dun Jia Foundation Course in Singapore. Could you share the next intake dates, teaching language and enrolment details?";
  return "https://wa.me/6589418791?text=" + encodeURIComponent(message);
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
            {t("黄启明老师亲授，两天线下精品小班，适合零基础学员。从九宫、八门、九星、八神入门，通过工作与合作案例练习基础读盘。",
              "Learn with Huang Qiming in a two-day, in-person small-group course. Start with the Nine Palaces, Eight Doors, Nine Stars and Eight Deities, then practise reading a chart through work and partnership cases. Beginners are welcome.")}
          </p>
          <ul className="mt-4 space-y-2 text-sm leading-6 text-[#45483F]">
            <li>{t("两天课程 · 周六及周日 10:00–16:00（具体日期请咨询）", "Two-day course · Saturday and Sunday, 10am–4pm (confirm intake dates)")}</li>
            <li>{t("21天课后练习与群内点评", "21 days of post-course practice and group feedback")}</li>
            <li>{t("同类课程复训仅收场地费，具体安排请咨询", "Repeat the equivalent course with venue fees only, subject to scheduling")}</li>
          </ul>
          {!onCoursePage && (
            <Link href={localizeHref("/courses/foundation")} className="mt-4 inline-flex min-h-11 items-center gap-2 border-b border-[#A4854F] text-sm font-semibold">
              {t("了解基础班", "View Foundation Course")}<ArrowUpRight size={16} />
            </Link>
          )}
        </div>
        <div className="border-l-4 border-[#B9975B] bg-[#17372B] p-6 text-[#FFF9EF] sm:p-8">
          <p className="text-base font-semibold text-[#E6C58D]">{t("新加坡 Bedok 线下小班", "In-person small-group classes in Bedok")}</p>
          <p className="mt-2 text-sm leading-6 text-[#F4EBD9]">Blk 210 New Upper Changi Road #01-729, Singapore 460210</p>
          <p className="mt-2 text-sm leading-6 text-[#F4EBD9]">
            {t("咨询下一期日期，并确认适合你的中文或英文授课安排。",
              "Ask about the next intake and confirm a suitable Mandarin or English class arrangement.")}
          </p>
          <a href={foundationEnquiryHref(lang)} target="_blank" rel="noopener noreferrer" data-conversion="course_enquiry" data-course-level-id="foundation" data-course-placement="foundation_overview" className="mt-4 inline-flex min-h-11 items-center gap-2 bg-[#D9AF63] px-5 text-sm font-semibold text-[#14251C] hover:bg-[#E8C98E]">
            {t("WhatsApp 咨询下一期", "Ask about the next intake on WhatsApp")}<ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
