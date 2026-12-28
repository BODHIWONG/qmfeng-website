"use client";

import { ArrowRight, BriefcaseBusiness, Compass, ShieldCheck } from "lucide-react";
import Link from "next/link";
import MasterPhotos from "@/components/master-photos";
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
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#B9A37A]">{t("启明遁甲（Qimen Strategy Feng Shui）创始人","Founder of Qimen Strategy Feng Shui · Singapore")}</p>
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
              <p className="mt-2 text-sm font-semibold leading-6 text-[#B9A37A]">{t("启明遁甲创始人","Founder of Qimen Strategy Feng Shui")}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#B9A37A]/15 bg-[#DAD6CE] px-4 py-12 text-[#202124]">
        <FounderCredentials />
      </section>

      <section id="founder-message" aria-labelledby="founder-message-title" className="scroll-mt-24 border-b border-[#B9A37A]/25 bg-[#F7F3EB] px-5 py-16 text-[#302B28] sm:px-8 md:py-24">
        <article className="mx-auto max-w-[760px]">
          <header className="mb-10 border-b border-[#D5C5AF] pb-7 md:mb-12">
            <h2 id="founder-message-title" className="font-serif text-3xl font-semibold leading-tight text-[#701C2B] md:text-4xl">{t("品牌理念 · 创始人寄语", "Our Philosophy · A Message from the Founder")}</h2>
          </header>
          <div className="space-y-6 text-[17px] leading-[1.9] text-[#35322E] md:text-lg md:leading-[1.9]">
            <p>{t("不知不觉，从事奇门遁甲与风水实战已经十八年了。", "Eighteen years have passed since I began practising Qimen Dunjia and Feng Shui.")}</p>
            <p>{t("这些年里，我遇见过形形色色的人：有事业陷入瓶颈的企业家，有对未来感到迷茫的年轻人，也有正为家庭和生活而困扰的朋友。每个人都有自己的故事，也有自己的难处。很多时候，并不是他们不够努力，而是始终没有找到问题真正的卡点。", "Over the years, I have met people from all walks of life: business owners at a crossroads, young people uncertain about their future, and friends struggling with family and everyday concerns. Everyone has a story and difficulties of their own. Often, it is not a lack of effort, but a difficulty in seeing what is really holding them back.")}</p>
            <p>{t("这些年，我见证过许多真实而神奇的案例。有些困扰客户很久的问题，在找准症结、进行针对性的风水调整后，短时间内便迎来了转机。坦白说，即使从事这个行业这么多年，每一次收到客户报喜的消息，我依然会由衷地开心，有时甚至比客户还要兴奋。", "I have witnessed many remarkable experiences in my practice. Some clients have reported encouraging changes soon after we explored their difficulties and made targeted Feng Shui adjustments. To be honest, even after all these years, every message sharing good news still brings me genuine joy. Sometimes I feel even more excited than the person telling me.")}</p>
            <p>{t("那种喜悦，很难用金钱来衡量。我想，那是一种幸福的心流。", "That kind of joy is difficult to measure in money. To me, it is a deeply fulfilling sense of flow.")}</p>
            <p>{t("实践越久，我对这门学问就越心怀敬畏。术数不仅仅是一门技艺，更蕴含着人与天地自然、时间与空间之间的微妙联系。", "The longer I practise, the greater my respect for this discipline. To me, it is more than a set of techniques; it offers a way of contemplating the subtle relationship between people, nature, time and space.")}</p>
            <p>{t("在我看来，这些令人惊喜的经历，不仅离不开专业的积累，也离不开正心正念、真诚利他，以及我在实践中所体悟到的人与天地时空能量之间的感应。奇门遁甲所讲究的天时、地利、人和、神助，在启明遁甲的风水布局实践中，让我有了越来越深刻的体会。", "In my own understanding, these experiences have deepened my appreciation not only of professional practice, but also of integrity of intention, genuine care for others and the sense of connection with nature, time and space that I have come to feel through my work. My practice at Qimen Strategy Feng Shui has given me a deeper appreciation of the four dimensions of Qimen Dunjia: favourable timing, supportive surroundings, human harmony and spiritual support.")}</p>
            <p className="font-medium text-[#701C2B]">{t("奇门察天时，风水察地利，八字察人和，正念敬神明。", "Qimen considers timing, Feng Shui considers the environment, Bazi considers individual circumstances, and sincere intention honours the spiritual dimension.")}</p>
            <p>{t("奇门遁甲对我而言，就如同精准的诊断，透过现象寻找问题的根源；风水布局则如同对症的良方，针对具体问题进行调整。两者相辅相成，相得益彰。", "For me, Qimen Dunjia is like an examination that seeks what lies beneath the surface of a difficulty. Feng Shui layout advice is like a tailored response to the issue identified. The two approaches complement each other.")}</p>
            <p className="font-medium text-[#701C2B]">{t("奇门识局，风水调局，智慧破局。", "Read the situation through Qimen, refine the surroundings through Feng Shui, and find a way forward through wisdom.")}</p>
            <p>{t("这也是我十八年来不断探索、实践与完善启明遁甲决策风水实战方法的初衷。天地之大，智慧之深，越是有所体悟，越觉得自己应该保持谦卑，用一生去学习、实践和感悟。", "This is why I have spent eighteen years exploring, practising and refining the Qimen Strategy Feng Shui practical decision-and-layout approach. The more I learn about the vastness of nature and the depth of wisdom, the more I feel the need for humility and a lifelong commitment to study, practice and reflection.")}</p>
            <p>{t("我常常问自己，从事这份事业这么多年，真正让我感到幸福的到底是什么？渐渐地，我找到了答案。不是自己掌握了多少技法，而是这些所学能够真正帮助到别人。", "I often ask myself what has truly made me happy throughout these years. Gradually, I have found my answer: not how many techniques I have mastered, but being able to use what I have learned to help someone else.")}</p>
            <p>{t("当一位客户带着焦虑而来，带着信心离开；当一位企业家欣喜地与我分享经营上的转机，那种因利他而产生的喜悦，又一次流回了自己的内心。", "When a client arrives anxious and leaves with greater confidence, or when a business owner shares an encouraging development, the joy of helping another person flows back into my own heart.")}</p>
            <p className="font-medium text-[#701C2B]">{t("心流，是内在的专注与喜悦；福流，是善意与幸福在人与人之间的传递。", "Flow is an inner experience of focus and joy; what I call a flow of blessings is the sharing of kindness and happiness between people.")}</p>
            <p>{t("于我而言，这不只是一份职业，更是一种人生修行。学术数，先修心；有能力，更应有善念。", "For me, this is more than a profession; it is a lifelong practice of self-cultivation. Cultivating one's character comes first, and ability should be accompanied by kindness.")}</p>
            <p>{t("我不希望客户因为恐惧而选择我们，而是因为理解、认同和信任，走近启明遁甲。我们不贩卖焦虑，不夸大事实，也不把销售吉祥物作为事业的核心。", "I do not want clients to choose us out of fear, but to come to Qimen Strategy Feng Shui through understanding, shared values and trust. We do not sell through anxiety, exaggerate facts or make auspicious objects the focus of our work.")}</p>
            <p>{t("我们真正珍视的，是找准问题根源的专业能力，是帮助他人寻找破局之道的智慧，以及人与人之间那份难得的信任。", "What we truly value is the professional ability to understand a difficulty, the wisdom to help others look for a way forward, and the precious trust between people.")}</p>
            <p>{t("十八年来，感恩每一位给予我信任的客户，也感恩每一次实战带给我的成长与启迪。未来，我依然会守住这份初心，认真对待每一次咨询、每一次风水布局，用心服务每一位与启明遁甲结缘的朋友。", "Over these eighteen years, I have been grateful to every client who placed their trust in me, and for everything each experience has taught me. I will continue to honour this intention, taking care with every consultation and every Feng Shui layout, and serving everyone who finds their way to Qimen Strategy Feng Shui.")}</p>
            <p>{t("能够运用自己所学，为他人的人生带去一点光亮，于我而言，就是一件很幸福的事。这就是我心中的启明遁甲。", "Being able to bring a little light into another person's life through what I have learned is, to me, a deeply fulfilling thing. That is what Qimen Strategy Feng Shui means to me.")}</p>
          </div>
          <div className="mt-10 space-y-3 font-serif text-xl font-semibold leading-relaxed text-[#701C2B] md:mt-12 md:text-2xl">
            <p>{t("术有其法，道有其本。", "Every method has its principles; every practice has its foundation.")}</p>
            <p>{t("以正念启心流，以利他成福流。", "Let sincere intention awaken flow; let helping others create a flow of blessings.")}</p>
          </div>
          <p className="mt-7 text-right text-lg font-medium text-[#35322E]">{t("—— 黄启明", "— Huang Qiming")}</p>
          <div className="mt-12 border-t border-[#D5C5AF] pt-8 text-center md:mt-16 md:pt-10">
            <p className="font-serif text-lg font-semibold text-[#701C2B]">{t("启明遁甲", "Qimen Strategy Feng Shui")}</p>
            <p className="mt-2 text-xs font-medium tracking-[0.16em] text-[#6B5A40]">{t("QIMEN STRATEGY FENG SHUI", "启明遁甲")}</p>
            <p className="mt-4 text-sm font-medium text-[#701C2B]">{t("正心正念 · 智慧破局 · 真诚利他", "Integrity in purpose · Wisdom in action · Service to others")}</p>
            <p className="mt-2 text-sm text-[#55534F]">{t("您身边的奇门遁甲决策与风水专家。", "Your Trusted Specialist in Qimen Decision-Making & Feng Shui")}</p>
          </div>
        </article>
      </section>

      <section className="bg-[#17372B] px-5 py-14 text-[#F5F2EC] md:py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-serif text-3xl font-semibold text-[#E6C58D] sm:text-4xl">{t("以智慧助力破局，以利他之心践行东方智慧", "Eastern wisdom in action, with service to others at heart")}</h2>
          <p className="mt-5 max-w-3xl leading-8">{t("十八年来，黄启明老师秉持正心正念，将传统东方智慧运用于人生选择、企业经营与风水实践。一个个真实案例与客户的反馈，记录着专业实践的积累，也见证了真诚待人、用心服务的初心。启明遁甲以实战分析和因人、因事、因地的方案为核心，不贩卖焦虑，不以吉祥物销售为核心。","For 18 years, Huang Qiming has brought traditional Eastern wisdom to life decisions, business challenges and Feng Shui practice. Real cases and client feedback reflect both his practical experience and his commitment to serving others with sincerity and care. Qimen Strategy Feng Shui focuses on practical analysis and tailored recommendations, not fear-based selling or the sale of auspicious objects.")}</p>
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
            <p>{t("在我看来，风水的本质在于藏风纳气，精髓在于辨识气机的流动、聚散与变化，顺势而为，因势利导。", "To me, the essence of Feng Shui lies in sheltering from wind and gathering qi. In my practice I consider how qi is understood to flow, gather and disperse, and work with the conditions of each space.")}</p>
            <p>{t("同一套房屋，不同的人居住，适合的风水布局未必相同。时间、环境与居住者的情况不同，布局也应有不同的考量。", "The same home may call for different layouts for different occupants. Timing, surroundings and the circumstances of the people who live there all deserve consideration.")}</p>
            <p>{t("在启明遁甲，我以奇门遁甲的时空分析体系为核心，结合现场风水勘察，参考居住者的八字五行喜忌，从天时、地利、人和、神助四个维度综合分析，运用启明遁甲决策风水实战方法，因人、因宅、因时而施策。", "Using the Qimen Strategy Feng Shui practical decision-and-layout approach, I combine Qimen Dunjia time-and-space analysis with on-site Feng Shui assessment and the Five Element preferences of the occupants' BaZi charts. I consider timing, environment, human relationships and spiritual influences alongside the practical conditions of the property and the needs of its occupants.")}</p>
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
            {t("查看奇门课程详情", "View Qimen course details")}<ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <MasterPhotos />
    </main>
  );
}
