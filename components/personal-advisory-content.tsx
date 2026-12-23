"use client";

import { useState, useRef } from "react";
import { ArrowRight, CheckCircle2, UserRound, ChartNoAxesCombined, Compass, MessageCircle, RotateCcw } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ConsultationFaq from "@/components/consultation-faq";
import { useLanguage } from "@/contexts/language-context";

const tiers = [
  {
    nameZh: "个人专题咨询", nameEn: "Personal Consultation",
    labelZh: "个人问题与发展方向", labelEn: "Personal Matters & Direction",
    bodyZh: "聚焦个人生活、关系与发展中的具体问题。", bodyEn: "Focused guidance for personal, relationship and development questions.",
    topicsZh: ["感情与关系", "工作与职业发展", "个人发展方向", "学业与人生选择"],
    topicsEn: ["Relationships", "Work & career development", "Personal direction", "Education & life choices"],
    messageZh: "你好，启明遁甲，我想咨询个人专题问题。我的情况是：", messageEn: "Hello Qiming Dunjia, I would like to enquire about a personal matter. My situation is:",
  },
  {
    nameZh: "商业专题咨询", nameEn: "Business Consultation",
    labelZh: "经营、合作与项目判断", labelEn: "Business, Partnerships & Projects",
    bodyZh: "聚焦经营决策与商业发展中的关键问题。", bodyEn: "Focused guidance for key business and commercial decisions.",
    topicsZh: ["生意经营方向", "合作伙伴评估", "项目选择与投资", "业务发展与推进"],
    topicsEn: ["Business direction", "Partner assessment", "Project selection & investment", "Business growth & execution"],
    messageZh: "你好，启明遁甲，我想咨询商业专题问题。我的情况是：", messageEn: "Hello Qiming Dunjia, I would like to enquire about a business matter. My situation is:",
    featured: true,
  },
  {
    nameZh: "综合决策咨询", nameEn: "Complex Decision Consultation",
    labelZh: "多因素交织的复杂问题", labelEn: "Complex, Interconnected Decisions",
    bodyZh: "适用于多个因素彼此影响、需要统筹分析的复杂决策。", bodyEn: "For complex decisions where multiple factors interact and require an integrated assessment.",
    topicsZh: ["多个方案的比较", "跨领域综合评估", "重大项目与人生转折", "关键选择与风险权衡"],
    topicsEn: ["Comparing multiple options", "Cross-domain assessment", "Major projects & life transitions", "Key choices & risk trade-offs"],
    messageZh: "你好，启明遁甲，我想咨询复杂或综合决策问题。我的情况是：", messageEn: "Hello Qiming Dunjia, I would like to enquire about a complex decision. My situation is:",
  },
];

const goals = [
  ["明确下一步方向","Clarify my next step"],
  ["比较不同选择","Compare available options"],
  ["审视风险与时机","Consider risks and timing"],
  ["梳理复杂问题","Clarify a complex situation"],
];
export default function PersonalAdvisoryContent() {
  const { t } = useLanguage();
  const [selected,setSelected] = useState<number | null>(null);
  const [topic,setTopic] = useState<number | null>(null);
  const [goal,setGoal] = useState<number | null>(null);
  const [details,setDetails] = useState("");
  const builder = useRef<HTMLElement>(null);
  const tier = selected===null?null:tiers[selected];
  const choose = (i:number) => {
    if(selected!==i){setSelected(i);setTopic(null);}
  };
  const start = (i:number) => {
    choose(i);
    requestAnimationFrame(()=>builder.current?.focus({preventScroll:true}));
    builder.current?.scrollIntoView({block:"start"});
  };
  const reset = () => {setSelected(null);setTopic(null);setGoal(null);setDetails("");};
  const typeText = tier?t(tier.nameZh,tier.nameEn):"";
  const topicText = tier&&topic!==null?t(tier.topicsZh[topic],tier.topicsEn[topic]):"";
  const goalText = goal!==null?t(goals[goal][0],goals[goal][1]):"";
  const msg = [
    t("你好，启明遁甲，我希望预约决策咨询。","Hello Qiming Dunjia, I would like to enquire about decision advisory."),
    typeText?t("咨询类型：","Consultation: ")+typeText:"",
    topicText?t("咨询主题：","Topic: ")+topicText:"",
    goalText?t("希望获得的帮助：","Objective: ")+goalText:"",
    details.trim()?t("情况简述：","Context: ")+details.trim():"",
  ].filter(Boolean).join("\n");
  const whatsapp = "https://wa.me/6589418791?text="+encodeURIComponent(msg);
  const ready = selected!==null&&topic!==null;
  return (
    <div className="min-h-screen bg-[var(--brand-paper)] text-[var(--brand-ink)]">
      <Navbar />
      <main>
        <section className="bg-[var(--brand-forest)] px-6 pb-12 pt-28 text-[var(--brand-paper)] md:pb-16 md:pt-36">
          <div className="mx-auto grid max-w-6xl gap-7 md:grid-cols-[1.5fr_.5fr] md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[.22em] text-[var(--brand-champagne)]">QIMING DUNJIA / CONSULTATION</p>
              <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-[1.18] md:text-5xl lg:text-6xl">{t("新加坡奇门遁甲咨询","Qimen Dunjia Consultation in Singapore")}</h1>
              <p className="mt-5 max-w-3xl text-base leading-8 text-[var(--brand-stone)]">{t("黄启明老师以18年奇门遁甲实战经验，为个人、商业与综合决策提供一对一咨询。结合实际处境，分析当下局势、关键阻力、时机与行动方向。","Personal, business and complex decision consultations in Singapore. Master Huang Qiming brings 18 years of practical experience to interpreting your specific question, clarifying timing, circumstances, obstacles and possible next steps.")}</p>
            </div>
            <div className="border-l border-[var(--brand-champagne)]/40 pl-5 text-sm leading-7 text-[var(--brand-stone)]">
              <p className="text-xs tracking-[.17em] text-[var(--brand-champagne)]">YOUR DECISION / YOUR PACE</p>
              <p className="mt-3">{t("先选择，再沟通。个人专题咨询 S$398 起，商业专题 S$698 起，综合决策 S$1,698 起；具体范围与费用预约前确认。","Personal consultation from S$398, business from S$698 and complex decisions from S$1,698. Scope and fees are confirmed before booking.")}</p>
            </div>
          </div>
          <div className="mx-auto mt-6 flex max-w-6xl flex-wrap gap-3">
            <a href={"https://wa.me/6589418791?text="+encodeURIComponent(t("黄老师您好，我想预约奇门遁甲决策咨询。","Hello Master Qiming, I would like to book a Qimen decision consultation."))} target="_blank" rel="noopener noreferrer" data-conversion="enquiry_whatsapp" className="inline-flex min-h-12 items-center gap-2 bg-[var(--brand-gold)] px-5 text-sm font-semibold text-[var(--brand-ink)]"><MessageCircle size={18}/>{t("直接预约黄老师","Book with Master Qiming")}</a>
            <a href="#consultation-options" className="inline-flex min-h-12 items-center border border-[var(--brand-champagne)] px-5 text-sm font-semibold text-[var(--brand-paper)]">{t("选择咨询类型","Compare consultation options")}</a>
          </div>
        </section>
        <section id="consultation-options" className="scroll-mt-24 px-5 py-12 sm:px-8 md:py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-[#C9C3B8] pb-5">
              <div><p className="text-xs font-semibold tracking-[.2em] text-[var(--brand-bronze)]">01 / {t("选择咨询方向","CHOOSE AN AREA")}</p><h2 className="mt-3 font-serif text-3xl md:text-4xl">{t("你正在面对什么样的选择？","What kind of decision are you facing?")}</h2></div>
              <p className="text-sm text-[var(--brand-body)]">{t("点击卡片或主题，开始定制咨询。","Choose a card or topic to personalise your enquiry.")}</p>
            </div>
            <div className="grid items-stretch gap-4 lg:grid-cols-3">
              {tiers.map((item,i)=>{
                const active=selected===i;
                const Icon=i===0?UserRound:i===1?ChartNoAxesCombined:Compass;
                return <article key={item.nameEn} className={`flex min-w-0 flex-col border p-5 transition-colors motion-reduce:transition-none sm:p-6 ${active?"border-[var(--brand-champagne)] bg-[var(--brand-forest)] text-[var(--brand-paper)]":"border-[#C9C3B8] bg-[#FDFBF7] text-[var(--brand-ink)] hover:border-[var(--brand-bronze)]"}`}>
                  <button type="button" data-tier={i} aria-pressed={active} onClick={()=>choose(i)} className="block w-full text-left">
                    <span className="flex items-center justify-between gap-3"><span className={`grid size-11 place-items-center border ${active?"border-[var(--brand-champagne)]/50 text-[var(--brand-champagne)]":"border-[var(--brand-stone)] text-[var(--brand-bronze)]"}`}><Icon size={21}/></span><span className={`flex items-center gap-2 text-xs tracking-widest ${active?"text-[#D8C399]":"text-[var(--brand-bronze)]"}`}>0{i+1}{active&&<CheckCircle2 size={18}/>}</span></span>
                    <span className={`mt-5 block text-xs leading-5 ${active?"text-[#D8C399]":"text-[var(--brand-bronze)]"}`}>{t(item.labelZh,item.labelEn)}</span>
                    <span className="mt-3 block font-serif text-2xl font-semibold leading-tight">{t(item.nameZh,item.nameEn)}</span>
                    <span className="mt-3 block text-lg font-semibold">S${[398,698,1698][i].toLocaleString("en-SG")} {t("起","onwards")}</span>
                    <span className={`mt-3 block text-sm leading-7 ${active?"text-[var(--brand-stone)]":"text-[var(--brand-body)]"}`}>{t(item.bodyZh,item.bodyEn)}</span>
                  </button>
                  <div className={`mt-5 flex-1 border-t pt-4 ${active?"border-[var(--brand-champagne)]/25":"border-[var(--brand-stone)]"}`}>
                    <p className={`mb-2 text-xs font-semibold ${active?"text-[#D8C399]":"text-[var(--brand-bronze)]"}`}>{t("常见咨询主题","TYPICAL TOPICS")}</p>
                    {item.topicsZh.map((zh,j)=><button key={j} type="button" data-card-topic={i+"-"+j} aria-pressed={active&&topic===j} onClick={()=>{setSelected(i);setTopic(j);}} className={`flex min-h-11 w-full items-center gap-3 py-2 text-left text-sm leading-6 ${active&&topic===j?"font-semibold text-[var(--brand-gold-light)]":active?"text-[var(--brand-stone)] hover:text-[var(--brand-gold-light)]":"text-[var(--brand-body)] hover:text-[var(--brand-ink)]"}`}><span aria-hidden="true" className={`grid size-4 shrink-0 place-items-center rounded-full border ${active?"border-[var(--brand-champagne)]":"border-[var(--brand-bronze)]"}`}>{active&&topic===j&&<span className="size-2 rounded-full bg-[var(--brand-gold)]"/>}</span>{t(zh,item.topicsEn[j])}</button>)}
                  </div>
                  <button type="button" onClick={()=>start(i)} className={`mt-5 flex min-h-12 w-full items-center justify-between gap-2 border px-4 py-3 text-sm font-semibold ${active?"border-[var(--brand-champagne)] bg-[var(--brand-gold)] text-[var(--brand-ink)] hover:bg-[var(--brand-stone)]":"border-[var(--brand-bronze)] text-[var(--brand-bronze)] hover:bg-[#E9E5DD]"}`}>{active?t("继续定制咨询","Continue enquiry"):t("选择此咨询","Choose this advisory")}<ArrowRight size={17}/></button>
                </article>
              })}
            </div>
            <section id="consultation-builder" ref={builder} tabIndex={-1} aria-labelledby="builder-heading" className="mt-12 scroll-mt-28 border border-[#C9C3B8] bg-[#E9E5DD] p-5 sm:p-8 md:mt-16 md:p-10">
              <div className="flex flex-wrap justify-between gap-4 border-b border-[#C9C3B8] pb-6">
                <div><p className="text-xs font-semibold tracking-[.2em] text-[var(--brand-bronze)]">02 / {t("定制你的咨询","PERSONALISE YOUR ENQUIRY")}</p><h2 id="builder-heading" className="mt-3 font-serif text-3xl md:text-4xl">{t("从你的实际情况开始。","Start with your situation.")}</h2></div>
                <button type="button" onClick={reset} className="flex min-h-11 items-center gap-2 self-start text-sm text-[var(--brand-bronze)] hover:text-[var(--brand-ink)]"><RotateCcw size={15}/>{t("重新选择","Reset")}</button>
              </div>
              <div className="mt-7 grid gap-8 lg:grid-cols-[1.15fr_.85fr]">
                <div className="min-w-0 space-y-7">
                  <fieldset><legend className="mb-3 text-sm font-semibold">{t("咨询方向","Advisory area")} <span className="text-[var(--brand-bronze)]">*</span></legend>
                    <div className="flex flex-wrap gap-2">{tiers.map((item,i)=><button type="button" key={i} data-builder-tier={i} aria-pressed={selected===i} onClick={()=>choose(i)} className={`min-h-11 border px-3 py-2 text-sm ${selected===i?"border-[var(--brand-ink)] bg-[var(--brand-forest)] text-[var(--brand-paper)]":"border-[#8D8578] bg-[#FDFBF7] hover:border-[var(--brand-ink)]"}`}>{t(item.nameZh,item.nameEn)}</button>)}</div>
                  </fieldset>
                  <fieldset><legend className="mb-3 text-sm font-semibold">{t("具体咨询主题","Specific topic")} <span className="text-[var(--brand-bronze)]">*</span></legend>
                    {tier?<div className="grid gap-2 sm:grid-cols-2">{tier.topicsZh.map((zh,i)=><button type="button" key={i} data-builder-topic={i} aria-pressed={topic===i} onClick={()=>setTopic(i)} className={`flex min-h-12 items-center justify-between gap-2 border px-3 py-2 text-left text-sm leading-6 ${topic===i?"border-[var(--brand-bronze)] bg-[var(--brand-stone)] font-semibold":"border-[#C9C3B8] bg-[#FDFBF7] hover:border-[var(--brand-bronze)]"}`}>{t(zh,tier.topicsEn[i])}{topic===i&&<CheckCircle2 size={17} className="shrink-0 text-[var(--brand-bronze)]"/>}</button>)}</div>:<p className="text-sm text-[var(--brand-body)]">{t("请先选择咨询方向。","Choose an advisory area first.")}</p>}
                  </fieldset>
                  <fieldset><legend className="mb-3 text-sm font-semibold">{t("你希望获得什么帮助？（选填）","What would you like help with? (optional)")}</legend>
                    <div className="flex flex-wrap gap-2">{goals.map((g,i)=><button type="button" key={i} data-goal={i} aria-pressed={goal===i} onClick={()=>setGoal(goal===i?null:i)} className={`min-h-11 border px-3 py-2 text-sm ${goal===i?"border-[var(--brand-bronze)] bg-[var(--brand-stone)] font-semibold":"border-[#C9C3B8] bg-[#FDFBF7] hover:border-[var(--brand-bronze)]"}`}>{t(g[0],g[1])}</button>)}</div>
                  </fieldset>
                  <label className="block"><span className="mb-3 block text-sm font-semibold">{t("简要描述情况（选填）","Brief context (optional)")}</span><textarea data-context value={details} onChange={e=>setDetails(e.target.value)} maxLength={500} rows={4} className="w-full resize-y border border-[#8D8578] bg-[#FDFBF7] p-3 text-base leading-7 placeholder:text-[#66625C]" placeholder={t("例如：我正在考虑两个合作方案，希望梳理关键风险。","For example: I am considering two partnership options and want to clarify the key risks.")}/><span className="mt-1 block text-right text-xs text-[var(--brand-body)]">{details.length}/500</span></label>
                </div>
                <aside className="min-w-0 self-start bg-[var(--brand-forest)] p-5 text-[var(--brand-paper)] sm:p-7">
                  <p className="text-xs font-semibold tracking-[.18em] text-[var(--brand-champagne)]">03 / {t("咨询摘要","YOUR ENQUIRY")}</p>
                  <h3 className="mt-4 font-serif text-2xl">{typeText||t("你的咨询方向","Your advisory area")}</h3>
                  <div aria-live="polite" className="mt-5 space-y-4 border-y border-[var(--brand-champagne)]/30 py-5 text-sm leading-7">
                    <div><p className="text-xs text-[#D8C399]">{t("咨询主题","Topic")}</p><p data-summary-topic>{topicText||t("尚未选择","Not selected")}</p></div>
                    <div><p className="text-xs text-[#D8C399]">{t("希望获得的帮助","Objective")}</p><p>{goalText||t("待沟通","To be discussed")}</p></div>
                    {details.trim()&&<div><p className="text-xs text-[#D8C399]">{t("情况简述","Context")}</p><p className="break-words whitespace-pre-wrap">{details.trim()}</p></div>}
                  </div>
                  <p className="mt-5 text-xs leading-6 text-[var(--brand-stone)]">{t("这里的选择仅用于整理咨询需求，不是自动预测或决策结论。信息在当前页面处理；点击后会打开 WhatsApp 草稿，由你确认发送。请避免填写敏感个人资料。","These choices organise your enquiry; they do not generate a prediction or decision. Information stays on this page until you open a WhatsApp draft and choose to send it. Avoid sensitive personal details.")}</p>
                  {ready?<a data-enquiry-link data-conversion="enquiry_whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer" className="mt-6 flex min-h-12 w-full items-center justify-between gap-3 bg-[var(--brand-gold)] px-4 py-3 text-sm font-semibold text-[var(--brand-ink)] hover:bg-[var(--brand-stone)]"><MessageCircle size={19}/>{t("通过 WhatsApp 开启咨询","Open enquiry in WhatsApp")}<ArrowRight size={16}/></a>:<button data-enquiry-disabled type="button" disabled className="mt-6 min-h-12 w-full border border-[var(--brand-champagne)]/40 px-4 py-3 text-sm text-[var(--brand-stone)]">{t("请选择咨询方向与主题","Select an area and topic")}</button>}
                  <a href="https://wa.me/6589418791" target="_blank" rel="noopener noreferrer" className="mt-4 inline-block min-h-11 text-sm leading-7 text-[#D8C399] underline underline-offset-4">{t("或直接 WhatsApp 沟通","Or chat directly on WhatsApp")}</a>
                </aside>
              </div>
            </section>
            <ConsultationFaq isChinese={t("zh","en")==="zh"} />
            <div className="mt-8 border-t border-[#C9C3B8] pt-6 text-sm leading-7 text-[var(--brand-body)]"><p className="font-semibold text-[var(--brand-bronze)]">{t("咨询原则","Our approach")}</p><p className="mt-2">{t("先厘清问题与现实背景，再结合实际条件进行分析。奇门提供参考视角，不代替客户作出决定。","We first clarify the question and real-world context. Qimen offers a supplementary perspective; the final decision remains yours.")}</p></div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
