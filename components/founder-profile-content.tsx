"use client";

import { ArrowRight, BriefcaseBusiness, Compass, ShieldCheck } from "lucide-react";
import Link from "next/link";
import FounderCredentials from "@/components/founder-credentials";
import { useLanguage } from "@/contexts/language-context";
import { useLocalizedHref } from "@/hooks/use-localized-href";

const FOUNDER_IMAGE = "/master-qiming-about.jpg";

const strengths = [
  {icon: BriefcaseBusiness, titleZh:"先把问题问清楚", titleEn:"Define the question",
   bodyZh:"同样是换工作，有人看重收入，有人在意发展空间。先弄清楚自己最想改变什么，才知道该比较什么。", bodyEn:"A job change might be about pay, career growth or both. Students first decide what matters most to the person in the case."},
  {icon: Compass, titleZh:"从盘面找依据", titleEn:"Read the chart",
   bodyZh:"找出代表求测人和工作机会的宫位，结合八门、九星与宫位之间的关系，讨论哪些条件有利，哪里可能受阻。", bodyEn:"Students locate the palaces representing the person and the opportunity, then examine the Eight Gates, Nine Stars and relationships between palaces."},
  {icon: ShieldCheck, titleZh:"回到现实，寻找破局方法", titleEn:"Check the details",
   bodyZh:"条件看起来不错，奖金如何兑现？岗位职责是否明确？把读盘时产生的疑问列出来，看看接受邀约前还有哪些事需要核实。", bodyEn:"How is the bonus calculated? Are the responsibilities clear? Students turn their questions into a list of details to check before accepting an offer."},
];

export default function FounderProfileContent() {
  const { t } = useLanguage();
  const localizeHref = useLocalizedHref();

  return (
    <main className="bg-[#202124] text-white">
      <section className="relative overflow-hidden border-b border-[#B9A37A]/20 px-4 pb-20 pt-36 md:pb-28 md:pt-44">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(214,173,99,0.18),transparent_34%)]" />
        <div className="container relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#B9A37A]">{t("启明遁甲（Qimen Strategy）创始人","Founder of Qimen Strategy · Singapore")}</p>
            <h1 className="mt-6 text-5xl font-semibold leading-[0.98] text-[#F5F2EC] md:text-7xl" style={{ fontFamily: "var(--font-cormorant), var(--font-noto-serif), serif" }}>
              {t("黄启明", "Huang Qiming")}
            </h1>
            <p className="mt-5 text-xl font-semibold leading-tight text-[#C9B58D] md:text-2xl">
              {t("奇门遁甲实战派导师、风水与决策顾问", "Qimen Dunjia Instructor, Feng Shui & Decision Consultant")}
            </p>
            <p className="mt-8 max-w-3xl text-base leading-8 text-[#DAD6CE] md:text-lg">
              {t(
                "黄启明老师拥有18年奇门遁甲实战经验，在新加坡亲授奇门遁甲课程。他将工作选择、合作洽谈与生意经营中的真实案例带进课堂，从手工排盘讲起，带学员一步步练习读盘、预测与破局。",
                "Huang Qiming brings 18 years of Qimen Dunjia practice to his classes in Singapore. Students learn to draw charts by hand, interpret them and explore possible outcomes through real cases involving career moves, partnerships and business decisions."
              )}
            </p>
            <p className="mt-5 max-w-3xl text-base leading-8 text-[#DAD6CE]">
              {t("在个人与商业咨询中，黄老师从天时、地利、人和、神助四个角度分析局势，结合当事人的实际处境，探讨行动时机与可行选择。他也为住宅和商业空间提供风水布局建议。", "In consultations, he considers timing, environment, relationships and spiritual influences alongside the circumstances of each decision. He also advises on Feng Shui for homes and business premises.")}
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <Link href={localizeHref("/courses")} className="inline-flex items-center justify-center gap-3 bg-[#B9A37A] px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-[#202124] hover:bg-[#F5F2EC]">
                {t("探索奇门课程", "Explore courses")}<ArrowRight size={17} />
              </Link>
              <a href="https://wa.me/6589418791" data-conversion="founder_whatsapp" className="inline-flex items-center justify-center gap-3 border border-[#B9A37A]/65 px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-[#F5F2EC] hover:bg-[#B9A37A]/10">
                {t("预约黄老师咨询", "Contact Huang Qiming")}<ArrowRight size={17} />
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md overflow-hidden border border-[#B9A37A]/30 bg-[#202124]">
            <img src={FOUNDER_IMAGE} alt={t("黄启明｜Qiming Dunjia创始人", "Huang Qiming, Founder of Qiming Dunjia")} className="aspect-[4/5] w-full object-cover object-center" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-6 md:p-7">
              <p className="text-3xl font-semibold text-[#F5F2EC]" style={{ fontFamily: "var(--font-cormorant), var(--font-noto-serif), serif" }}>{t("黄启明", "Huang Qiming")}</p>
              <p className="mt-2 text-sm font-semibold leading-6 text-[#B9A37A]">{t("启明遁甲创始人","Founder of Qimen Strategy")}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#B9A37A]/15 bg-[#DAD6CE] px-4 py-12 text-[#202124]">
        <FounderCredentials />
      </section>

      <section className="bg-[#F5F2EC] px-4 py-20 text-[#202124] md:py-28">
        <div className="container mx-auto max-w-6xl">
          <div className="max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#6B5A40]">{t("课堂案例", "Inside the classroom")}</p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight text-[#202124] md:text-5xl" style={{ fontFamily: "var(--font-cormorant), var(--font-noto-serif), serif" }}>
              {t("一份新工作，值得去吗？", "Should I take the new job?")}
            </h2>
            <p className="mt-6 max-w-3xl text-base leading-8 text-[#55534F]">
              {t("拿到一张奇门盘，先看哪里？黄老师会用这样一个常见的职业选择，带学员练习三个步骤。", "Where do you start when you see a Qimen chart? Huang guides students through three steps using a familiar career decision.")}
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {strengths.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.titleEn} className="border border-[#DAD6CE] bg-[#FDFBF7] p-7">
                  <Icon className="text-[#6B5A40]" size={24} />
                  <h3 className="mt-5 text-2xl font-semibold text-[#202124]">{t(item.titleZh, item.titleEn)}</h3>
                  <p className="mt-4 text-sm leading-7 text-[#55534F]">{t(item.bodyZh, item.bodyEn)}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>



      <section className="border-t border-[#B9A37A]/20 bg-[#202124] px-4 py-20 text-center md:py-24">
        <div className="container mx-auto max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B9A37A]">{t("正心正念，知行合一。","Integrity in thought and action")}</p>
          <h2 className="mt-5 text-3xl font-semibold text-[#F5F2EC] md:text-5xl" style={{ fontFamily: "var(--font-cormorant), var(--font-noto-serif), serif" }}>
            {t("从第一张奇门盘开始", "Start with your first Qimen chart")}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#DAD6CE]">
            {t("基础班从九宫、八门、九星、八神入门，配合手工排盘与案例练习，适合零基础学员。", "The foundation course introduces the Nine Palaces, Eight Gates, Nine Stars and Eight Deities through hands-on charting and case discussions. No prior experience is needed.")}
          </p>
          <Link href={localizeHref("/courses")} className="mt-8 inline-flex items-center justify-center gap-3 bg-[#B9A37A] px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] text-[#202124] hover:bg-[#F5F2EC]">
            {t("探索奇门课程", "Explore courses")}<ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
