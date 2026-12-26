"use client";

import { ArrowRight, BriefcaseBusiness, Compass, ShieldCheck } from "lucide-react";
import Link from "next/link";
import FounderCredentials from "@/components/founder-credentials";
import { useLanguage } from "@/contexts/language-context";
import { useLocalizedHref } from "@/hooks/use-localized-href";

const FOUNDER_IMAGE = "/images/master-study-luopan.jpg";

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
              {t("奇门遁甲实战派 · 风水与决策顾问", "Qimen Dunjia Practitioner · Feng Shui & Decision Consultant")}
            </p>
            <p className="mt-8 max-w-3xl text-base leading-8 text-[#DAD6CE] md:text-lg">
              {t(
                "黄启明老师拥有18年奇门遁甲实战经验，在新加坡以个人及商业决策咨询、住宅与企业风水服务为核心，同时亲授奇门遁甲课程，将真实案例与实战经验传承给学员。",
                "With 18 years of practical Qimen Dunjia experience, Huang Qiming focuses on personal and business decision consultations and residential and commercial Feng Shui in Singapore. He also teaches structured courses grounded in real cases."
              )}
            </p>
            <p className="mt-5 max-w-3xl text-base leading-8 text-[#DAD6CE]">
              {t("在个人与商业咨询中，黄老师从天时、地利、人和、神助四个角度分析局势，结合当事人的实际处境，探讨行动时机与可行选择。他也为住宅和商业空间提供风水布局建议。", "In consultations, he considers timing, environment, relationships and spiritual influences alongside the circumstances of each decision. He also advises on Feng Shui for homes and business premises.")}
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <Link href={localizeHref("/personal-advisory")} className="inline-flex items-center justify-center gap-3 bg-[#B9A37A] px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-[#202124] hover:bg-[#F5F2EC]">
                {t("了解决策咨询", "Explore decision consultations")}<ArrowRight size={17} />
              </Link>
              <a href="https://wa.me/6589418791" data-conversion="founder_whatsapp" className="inline-flex items-center justify-center gap-3 border border-[#B9A37A]/65 px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-[#F5F2EC] hover:bg-[#B9A37A]/10">
                {t("预约黄老师咨询", "Contact Huang Qiming")}<ArrowRight size={17} />
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md overflow-hidden border border-[#B9A37A]/30 bg-[#202124]">
            <img src={FOUNDER_IMAGE} alt={t("黄启明｜Qimen Strategy Feng Shui创始人", "Huang Qiming, Founder of Qimen Strategy Feng Shui")} className="aspect-[4/5] w-full object-cover object-center" />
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

      <section className="bg-[#17372B] px-5 py-14 text-[#F5F2EC] md:py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-serif text-3xl font-semibold text-[#E6C58D] sm:text-4xl">{t("以智慧助力破局，以利他之心践行东方智慧", "Eastern wisdom in action, with service to others at heart")}</h2>
          <p className="mt-5 max-w-3xl leading-8">{t("十八年来，黄启明老师秉持正心正念，将传统东方智慧运用于人生选择、企业经营与风水实践。一个个真实案例与客户的反馈，记录着专业实践的积累，也见证了真诚待人、用心服务的初心。启明遁甲以实战分析和因人、因事、因地的方案为核心，不贩卖焦虑，不以吉祥物销售为核心。","For 18 years, Huang Qiming has brought traditional Eastern wisdom to life decisions, business challenges and Feng Shui practice. Real cases and client feedback reflect both his practical experience and his commitment to serving others with sincerity and care. Qimen Strategy focuses on practical analysis and tailored recommendations, not fear-based selling or the sale of auspicious objects.")}</p>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {[
              [t("以命理认识自己","Know yourself through classical metaphysics"),t("以传统命理为认识自身与反思选择的文化视角。","Use traditional metaphysics as a cultural lens for self-reflection.")],
              [t("以奇门审时度势","Read circumstances through Qimen"),t("针对实际问题识局、察势、谋局、破局，并与事实互证。","Examine the question, circumstances, options and practical next steps alongside evidence.")],
              [t("以心理学强大内心","Build inner strength through psychology"),t("借鉴积极心理学的希望、目标与行动方法，增强自主选择能力；不替代临床心理服务。","Draw on hope, goal-setting and action strategies from positive psychology; not a substitute for clinical mental health care.")],
              [t("以智慧指导行动","Act with wisdom"),t("把分析化为清晰、实际、可复核的下一步。","Turn reflection into clear, practical and reviewable next steps.")],
            ].map(([title,body])=><li key={title} className="border border-[#B9A37A]/45 p-4"><h3 className="font-semibold text-[#E6C58D]">{title}</h3><p className="mt-2 text-sm leading-7">{body}</p></li>)}
          </ul>
          <Link href={localizeHref("/zodiac-2027")} className="mt-6 inline-flex min-h-11 items-center text-[#E6C58D] underline underline-offset-4">{t("阅读2027年生肖专题","Explore the 2027 Chinese zodiac")} →</Link>
        </div>
      </section>

      <section id="feng-shui-philosophy" aria-labelledby="feng-shui-philosophy-title" className="border-y border-[#B9A37A]/20 bg-[#202124] px-5 py-16 text-[#F5F2EC] md:py-24">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-semibold tracking-widest text-[#C9B58D]">{t("黄启明 · 风水理念", "Huang Qiming · Feng Shui Philosophy")}</p>
          <h2 id="feng-shui-philosophy-title" className="mt-5 font-serif text-3xl font-semibold leading-tight text-[#F5F2EC] md:text-5xl">
            {t("风水之道，贵在识气、察势、调局", "Feng Shui: Understand Qi, Read the Environment, Refine the Layout")}
          </h2>
          <blockquote className="mt-9 border-l-2 border-[#B9A37A] pl-5 text-xl font-medium leading-relaxed text-[#E6C58D] md:pl-7 md:text-2xl">
            {t("风水布局不难，难的是读懂一个空间。", "Arranging a space is one thing; truly understanding it is another.")}
          </blockquote>
          <div className="mt-8 space-y-5 text-base leading-8 text-[#DAD6CE] md:text-lg md:leading-9">
            <p>{t("在我看来，风水的本质在于藏风纳气，精髓在于辨识气机的流动、聚散与变化，顺势而为，因势利导。", "To me, the essence of classical Feng Shui lies in sheltering from wind and gathering qi. Its practice involves understanding how classical Feng Shui interprets the flow, gathering and dispersal of qi, and working with the conditions of each space.")}</p>
            <p>{t("同一套房屋，不同的人居住，适合的风水布局未必相同。时间、环境与居住者的情况不同，布局也应有不同的考量。", "The same home may call for different layouts for different occupants. Timing, surroundings and the circumstances of the people who live there all deserve consideration.")}</p>
            <p>{t("在启明遁甲，我以奇门遁甲的时空分析体系为核心，融合传统风水智慧，参考居住者的八字五行喜忌，从天时、地利、人和、神助四个传统维度综合分析，结合空间实际情况与生活需求，因人、因宅、因时而施策。", "At Qimen Strategy, I bring together Qimen Dunjia's traditional analysis of time and space, classical Feng Shui and the Five Element preferences of each occupant's BaZi chart. I consider four traditional dimensions — timing, environment, human relationships and spiritual influences — alongside the practical conditions of the property and the needs of its occupants.")}</p>
            <p>{t("我重视的不仅是如何布局，更是为什么这样布局。每一项调整，都应有清晰的分析依据，让客户明白其中的道理，而不是盲目摆放风水物件。", "What matters to me is not only how a space is arranged, but why. Each recommendation should have a clear rationale that clients can understand, rather than asking them to place Feng Shui objects without explanation.")}</p>
            <p>{t("从事奇门遁甲与风水实战十八年，我始终认为，术数是工具，智慧是根本，利他是初心。", "After 18 years of practising Qimen Dunjia and Feng Shui, I believe that traditional metaphysics is a tool, wisdom is the foundation, and serving others is the guiding intention.")}</p>
            <p>{t("不贩卖焦虑，不夸大效果，不以吉祥物销售为核心。以专业找准问题，以智慧提供方向，以真诚对待每一份信任。", "I do not sell through fear, exaggerate results or make the sale of auspicious objects the focus of my practice. My aim is to identify the issue carefully, offer thoughtful direction and honour every client's trust with sincerity.")}</p>
          </div>
          <div className="mt-10 border-t border-[#B9A37A]/35 pt-6">
            <p className="font-serif text-xl font-semibold leading-relaxed text-[#E6C58D] md:text-2xl">{t("正心正念，真诚待人，用心服务。", "Integrity in intention. Sincerity towards others. Dedication in service.")}</p>
            <p className="mt-4 text-right text-sm font-medium text-[#C9B58D]">{t("—— 黄启明", "— Huang Qiming")}</p>
          </div>
        </div>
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
