"use client";

import { useState, useRef } from "react";
import { ArrowRight, CheckCircle2, UserRound, ChartNoAxesCombined, Compass, MessageCircle, RotateCcw } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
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
    <div className="min-h-screen bg-[#F5F2EC] text-[#202124]">
      <Navbar />
      <main>
        <section className="bg-[#202124] px-6 pb-12 pt-28 text-[#F5F2EC] md:pb-16 md:pt-36">
          <div className="mx-auto grid max-w-6xl gap-7 md:grid-cols-[1.5fr_.5fr] md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[.22em] text-[#B9A37A]">QIMING DUNJIA / DECISION ADVISORY</p>
              <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-[1.18] md:text-5xl lg:text-6xl">{t("个人、商业与综合决策咨询","Personal, Business & Complex Decision Advisory")}</h1>
              <p className="mt-5 max-w-3xl text-base leading-8 text-[#DAD6CE]">{t("每一个重要选择，都值得慎重。选择与你的情况最相关的咨询方向，开启一次有针对性的沟通。","Every important choice deserves careful thought. Choose the advisory area that best fits your situation to begin a focused conversation.")}</p>
            </div>
            <div className="border-l border-[#B9A37A]/40 pl-5 text-sm leading-7 text-[#DAD6CE]">
              <p className="text-xs tracking-[.17em] text-[#B9A37A]">YOUR DECISION / YOUR PACE</p>
              <p className="mt-3">{t("先选择，再沟通。个人专题咨询 S$398 起，商业专题 S$698 起，综合决策 S$998 起；具体范围与费用预约前确认。","Personal consultation from S$398, business from S$698 and complex decisions from S$998. Scope and fees are confirmed before booking.")}</p>
            </div>
          </div>
        </section>
        <section className="px-5 py-12 sm:px-8 md:py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-[#C9C3B8] pb-5">
              <div><p className="text-xs font-semibold tracking-[.2em] text-[#6B5A40]">01 / {t("选择咨询方向","CHOOSE AN AREA")}</p><h2 className="mt-3 font-serif text-3xl md:text-4xl">{t("你正在面对什么样的选择？","What kind of decision are you facing?")}</h2></div>
              <p className="text-sm text-[#55534F]">{t("点击卡片或主题，开始定制咨询。","Choose a card or topic to personalise your enquiry.")}</p>
            </div>
            <div className="grid items-stretch gap-4 lg:grid-cols-3">
              {tiers.map((item,i)=>{
                const active=selected===i;
                const Icon=i===0?UserRound:i===1?ChartNoAxesCombined:Compass;
                return <article key={item.nameEn} className={`flex min-w-0 flex-col border p-5 transition-colors motion-reduce:transition-none sm:p-6 ${active?"border-[#B9A37A] bg-[#202124] text-[#F5F2EC]":"border-[#C9C3B8] bg-[#FDFBF7] text-[#202124] hover:border-[#6B5A40]"}`}>
                  <button type="button" data-tier={i} aria-pressed={active} onClick={()=>choose(i)} className="block w-full text-left">
                    <span className="flex items-center justify-between gap-3"><span className={`grid size-11 place-items-center border ${active?"border-[#B9A37A]/50 text-[#B9A37A]":"border-[#DAD6CE] text-[#6B5A40]"}`}><Icon size={21}/></span><span className={`flex items-center gap-2 text-xs tracking-widest ${active?"text-[#D8C399]":"text-[#6B5A40]"}`}>0{i+1}{active&&<CheckCircle2 size={18}/>}</span></span>
                    <span className={`mt-5 block text-xs leading-5 ${active?"text-[#D8C399]":"text-[#6B5A40]"}`}>{t(item.labelZh,item.labelEn)}</span>
                    <span className="mt-3 block font-serif text-2xl font-semibold leading-tight">{t(item.nameZh,item.nameEn)}</span>
                    <span className="mt-3 block text-lg font-semibold">S${[398,698,998][i]} {t("起","onwards")}</span>
                    <span className={`mt-3 block text-sm leading-7 ${active?"text-[#DAD6CE]":"text-[#55534F]"}`}>{t(item.bodyZh,item.bodyEn)}</span>
                  </button>
                  <div className={`mt-5 flex-1 border-t pt-4 ${active?"border-[#B9A37A]/25":"border-[#DAD6CE]"}`}>
                    <p className={`mb-2 text-xs font-semibold ${active?"text-[#D8C399]":"text-[#6B5A40]"}`}>{t("常见咨询主题","TYPICAL TOPICS")}</p>
                    {item.topicsZh.map((zh,j)=><button key={j} type="button" data-card-topic={i+"-"+j} aria-pressed={active&&topic===j} onClick={()=>{setSelected(i);setTopic(j);}} className={`flex min-h-11 w-full items-center gap-3 py-2 text-left text-sm leading-6 ${active&&topic===j?"font-semibold text-[#F5E5C3]":active?"text-[#DAD6CE] hover:text-[#F5E5C3]":"text-[#55534F] hover:text-[#202124]"}`}><span aria-hidden="true" className={`grid size-4 shrink-0 place-items-center rounded-full border ${active?"border-[#B9A37A]":"border-[#6B5A40]"}`}>{active&&topic===j&&<span className="size-2 rounded-full bg-[#B9A37A]"/>}</span>{t(zh,item.topicsEn[j])}</button>)}
                  </div>
                  <button type="button" onClick={()=>start(i)} className={`mt-5 flex min-h-12 w-full items-center justify-between gap-2 border px-4 py-3 text-sm font-semibold ${active?"border-[#B9A37A] bg-[#B9A37A] text-[#202124] hover:bg-[#DAD6CE]":"border-[#6B5A40] text-[#6B5A40] hover:bg-[#E9E5DD]"}`}>{active?t("继续定制咨询","Continue enquiry"):t("选择此咨询","Choose this advisory")}<ArrowRight size={17}/></button>
                </article>
              })}
            </div>
            <section className="mt-10 border-t border-[#C9C3B8] pt-8"><h2 className="font-serif text-3xl">{t("咨询流程与常见问题","Consultation Process & FAQ")}</h2><div className="mt-5 grid gap-6 md:grid-cols-2">{[
["如何预约？","How do I book?","通过 WhatsApp 简述问题，确认咨询范围、费用及可预约时间，再安排黄启明老师亲自咨询。","Send a brief enquiry via WhatsApp. Confirm the scope, fee and available appointment before meeting Huang Qiming personally."],
["一次咨询需要多久？","How long is a session?","根据问题复杂程度安排，具体时长在预约前确认。","Session length depends on complexity and is confirmed before booking."],
["企业经营遇到瓶颈可以咨询吗？","Can I discuss a business bottleneck?","可以。我们结合奇门遁甲与现实背景，梳理经营、合作、时机与风险，为客户提供补充决策视角。","Yes. We use Qimen Dunjia alongside practical context to consider business operations, partnerships, timing and risk as an additional decision-making perspective."],
["是否必须购买风水物品？","Must I purchase Feng Shui items?","不强制购买。正心正念，不制造焦虑，不强迫消费。以分析、布局建议及行动方向为重点。","No compulsory purchases. We focus on analysis, layout recommendations and possible actions, without fear-based selling or sales pressure."]
].map(([q,e,a,b])=><div key={e}><h3 className="font-semibold">{t(q,e)}</h3><p className="mt-2 text-sm leading-7 text-[#55534F]">{t(a,b)}</p></div>)}</div></section>
            <section id="consultation-builder" ref={builder} tabIndex={-1} aria-labelledby="builder-heading" className="mt-12 scroll-mt-28 border border-[#C9C3B8] bg-[#E9E5DD] p-5 sm:p-8 md:mt-16 md:p-10">
              <div className="flex flex-wrap justify-between gap-4 border-b border-[#C9C3B8] pb-6">
                <div><p className="text-xs font-semibold tracking-[.2em] text-[#6B5A40]">02 / {t("定制你的咨询","PERSONALISE YOUR ENQUIRY")}</p><h2 id="builder-heading" className="mt-3 font-serif text-3xl md:text-4xl">{t("从你的实际情况开始。","Start with your situation.")}</h2></div>
                <button type="button" onClick={reset} className="flex min-h-11 items-center gap-2 self-start text-sm text-[#6B5A40] hover:text-[#202124]"><RotateCcw size={15}/>{t("重新选择","Reset")}</button>
              </div>
              <div className="mt-7 grid gap-8 lg:grid-cols-[1.15fr_.85fr]">
                <div className="min-w-0 space-y-7">
                  <fieldset><legend className="mb-3 text-sm font-semibold">{t("咨询方向","Advisory area")} <span className="text-[#6B5A40]">*</span></legend>
                    <div className="flex flex-wrap gap-2">{tiers.map((item,i)=><button type="button" key={i} data-builder-tier={i} aria-pressed={selected===i} onClick={()=>choose(i)} className={`min-h-11 border px-3 py-2 text-sm ${selected===i?"border-[#202124] bg-[#202124] text-[#F5F2EC]":"border-[#8D8578] bg-[#FDFBF7] hover:border-[#202124]"}`}>{t(item.nameZh,item.nameEn)}</button>)}</div>
                  </fieldset>
                  <fieldset><legend className="mb-3 text-sm font-semibold">{t("具体咨询主题","Specific topic")} <span className="text-[#6B5A40]">*</span></legend>
                    {tier?<div className="grid gap-2 sm:grid-cols-2">{tier.topicsZh.map((zh,i)=><button type="button" key={i} data-builder-topic={i} aria-pressed={topic===i} onClick={()=>setTopic(i)} className={`flex min-h-12 items-center justify-between gap-2 border px-3 py-2 text-left text-sm leading-6 ${topic===i?"border-[#6B5A40] bg-[#DAD6CE] font-semibold":"border-[#C9C3B8] bg-[#FDFBF7] hover:border-[#6B5A40]"}`}>{t(zh,tier.topicsEn[i])}{topic===i&&<CheckCircle2 size={17} className="shrink-0 text-[#6B5A40]"/>}</button>)}</div>:<p className="text-sm text-[#55534F]">{t("请先选择咨询方向。","Choose an advisory area first.")}</p>}
                  </fieldset>
                  <fieldset><legend className="mb-3 text-sm font-semibold">{t("你希望获得什么帮助？（选填）","What would you like help with? (optional)")}</legend>
                    <div className="flex flex-wrap gap-2">{goals.map((g,i)=><button type="button" key={i} data-goal={i} aria-pressed={goal===i} onClick={()=>setGoal(goal===i?null:i)} className={`min-h-11 border px-3 py-2 text-sm ${goal===i?"border-[#6B5A40] bg-[#DAD6CE] font-semibold":"border-[#C9C3B8] bg-[#FDFBF7] hover:border-[#6B5A40]"}`}>{t(g[0],g[1])}</button>)}</div>
                  </fieldset>
                  <label className="block"><span className="mb-3 block text-sm font-semibold">{t("简要描述情况（选填）","Brief context (optional)")}</span><textarea data-context value={details} onChange={e=>setDetails(e.target.value)} maxLength={500} rows={4} className="w-full resize-y border border-[#8D8578] bg-[#FDFBF7] p-3 text-base leading-7 placeholder:text-[#66625C]" placeholder={t("例如：我正在考虑两个合作方案，希望梳理关键风险。","For example: I am considering two partnership options and want to clarify the key risks.")}/><span className="mt-1 block text-right text-xs text-[#55534F]">{details.length}/500</span></label>
                </div>
                <aside className="min-w-0 self-start bg-[#202124] p-5 text-[#F5F2EC] sm:p-7">
                  <p className="text-xs font-semibold tracking-[.18em] text-[#B9A37A]">03 / {t("咨询摘要","YOUR ENQUIRY")}</p>
                  <h3 className="mt-4 font-serif text-2xl">{typeText||t("你的咨询方向","Your advisory area")}</h3>
                  <div aria-live="polite" className="mt-5 space-y-4 border-y border-[#B9A37A]/30 py-5 text-sm leading-7">
                    <div><p className="text-xs text-[#D8C399]">{t("咨询主题","Topic")}</p><p data-summary-topic>{topicText||t("尚未选择","Not selected")}</p></div>
                    <div><p className="text-xs text-[#D8C399]">{t("希望获得的帮助","Objective")}</p><p>{goalText||t("待沟通","To be discussed")}</p></div>
                    {details.trim()&&<div><p className="text-xs text-[#D8C399]">{t("情况简述","Context")}</p><p className="break-words whitespace-pre-wrap">{details.trim()}</p></div>}
                  </div>
                  <p className="mt-5 text-xs leading-6 text-[#DAD6CE]">{t("这里的选择仅用于整理咨询需求，不是自动预测或决策结论。信息在当前页面处理；点击后会打开 WhatsApp 草稿，由你确认发送。请避免填写敏感个人资料。","These choices organise your enquiry; they do not generate a prediction or decision. Information stays on this page until you open a WhatsApp draft and choose to send it. Avoid sensitive personal details.")}</p>
                  {ready?<a data-enquiry-link href={whatsapp} target="_blank" rel="noopener noreferrer" className="mt-6 flex min-h-12 w-full items-center justify-between gap-3 bg-[#B9A37A] px-4 py-3 text-sm font-semibold text-[#202124] hover:bg-[#DAD6CE]"><MessageCircle size={19}/>{t("通过 WhatsApp 开启咨询","Open enquiry in WhatsApp")}<ArrowRight size={16}/></a>:<button data-enquiry-disabled type="button" disabled className="mt-6 min-h-12 w-full border border-[#B9A37A]/40 px-4 py-3 text-sm text-[#DAD6CE]">{t("请选择咨询方向与主题","Select an area and topic")}</button>}
                  <a href="https://wa.me/6589418791" target="_blank" rel="noopener noreferrer" className="mt-4 inline-block min-h-11 text-sm leading-7 text-[#D8C399] underline underline-offset-4">{t("或直接 WhatsApp 沟通","Or chat directly on WhatsApp")}</a>
                </aside>
              </div>
            </section>
            <div className="mt-8 border-t border-[#C9C3B8] pt-6 text-sm leading-7 text-[#55534F]"><p className="font-semibold text-[#6B5A40]">{t("咨询原则","Our approach")}</p><p className="mt-2">{t("先厘清问题与现实背景，再结合实际条件进行分析。奇门提供参考视角，不代替客户作出决定。","We first clarify the question and real-world context. Qimen offers a supplementary perspective; the final decision remains yours.")}</p></div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
