"use client";

import { useState } from "react";
import { useLanguage } from "@/contexts/language-context";

const layers = [
  ["天盘", "Heaven", "天时", "Timing", "看九星，分析时机与形势。", "The Nine Stars suggest how favourable the timing may be."],
  ["地盘", "Earth", "地利", "Setting", "看九宫与地盘干，了解所处环境和已有条件。", "The Nine Palaces and Earth Plate stems describe the setting and existing conditions."],
  ["人盘", "Human", "人和", "People", "看八门，分析人的选择、行动与彼此配合。", "The Eight Gates reflect decisions, actions and cooperation."],
  ["神盘", "Spirit", "神助", "Subtle influences", "看八神，留意潜在的助力与阻力。", "The Eight Spirits point to less obvious sources of support or friction."],
];

export default function RealityQimenSection() {
  const { t, lang } = useLanguage();
  const [active, setActive] = useState(0);
  const [career,setCareer] = useState(true);
  const stages = career ? [
    {
      label:t("当下状况","Present"),
      title:t("两人都工作了十多年，为什么想走？","Why consider leaving after ten years?"),
      body:t("12月19日，两位客户先后来咨询工作。我分别起盘，看到第一位客户任劳任怨，长期承受很大的工作压力。第二位客户也很辛苦，领导对他颇为关照，他却干得并不开心。","On 19 December I read two charts. The first client had quietly carried a demanding workload for years. The second had a supportive manager but found little joy in the work."),
      action:t("先问问自己，最想改变的是工作强度，还是工作本身？","What would you most like to change, the pace or the work itself?")
    },
    {
      label:t("发展趋势","Trend"),
      title:t("留下来，照现在的节奏还能做多久？","Can you sustain the current pace?"),
      body:t("第一位客户让我担心的是，长期承受这样的压力，身体会不会吃不消。到了第二位客户，我更在意的是，领导的关照能不能改变他每天工作的感受。","I was concerned about the toll of sustained pressure on the first client. For the second, I wondered whether support from a manager could change how he felt about the job each day."),
      action:t("想一想，留在原公司，哪些让你辛苦的事有机会改变？","What could realistically change if you stayed?")
    },
    {
      label:t("可能结果","Outcomes"),
      title:t("两张盘，两个不同的判断","Two charts, two different readings"),
      body:t("我当时的判断很明确。第一位客户换到新岗位，工作会轻松很多。第二位客户会在2027年4月6日之后离开原公司。这是当时的预测，结果有待印证。","I predicted that the first client would find the new job much less demanding and that the second would leave his employer after 6 April 2027. Neither outcome has been confirmed."),
      action:t("把新工作的日常职责问清楚，再比较两份工作的得失。","Ask about day-to-day responsibilities before comparing the two roles.")
    }
  ] : [
    {
      label: t("当下状况", "Present"),
      title: t("铺位合适，开店的条件齐了吗？", "The location looks good. Are you ready to open?"),
      body: t("假设这间店临街，租金也合适，但合伙人的出资还没到位，装修工期也没定。地利虽有优势，人和与天时却还没跟上。眼下要弄清的，是谁能在什么时候把事情落实。", "Suppose the shop has street frontage and affordable rent, but your partner’s funding and the renovation schedule are still uncertain. The location looks promising. The immediate question is who can commit to what, and by when."),
      action: t("先确认出资日期、交铺时间和最早开业日。", "Confirm when funds will arrive, when you get the keys and when you can open.")
    },
    {
      label: t("发展趋势", "Trend"),
      title: t("时间往后推，局面会怎么变？", "What changes if opening day slips?"),
      body: t("如果租期先开始，装修却一再延后，店还没开就得付租金。原本的时机问题，可能逐渐变成资金压力，甚至影响合伙关系。再结合神盘看潜在助力，比如业主是否愿意给装修宽限期。", "If rent starts before renovations are complete, a delay can turn into cash pressure and strain the partnership. The Spirit Plate invites a further question about possible support. Would the landlord allow a rent-free fit-out period?"),
      action: t("把开业日推迟一个月试算，看看多出的成本由谁承担。", "Model a one-month delay and agree who would cover the extra cost.")
    },
    {
      label: t("可能结果", "Outcomes"),
      title: t("现在签，还是谈妥条件再签？", "Sign now or negotiate first?"),
      body: t("按原条件签，可能保住铺位，却要承担空付租金的风险。等出资落实、免租期写进合约再签，开业压力会小一些，但也可能错过铺位。四盘合参，最终要看哪些条件会改变结果。", "Signing now may secure the shop but leave you paying rent before you can trade. Waiting for funding and a written rent-free period may ease the pressure, though another tenant could take the space. Reading all four plates together highlights what could change the outcome."),
      action: t("如果最担心开业延误，先和业主谈起租日，再决定是否签约。", "If delays are the main concern, discuss the rent start date before deciding.")
    }
  ];
  const stage = stages[active];
  return (
    <section id="approach" aria-labelledby="approach-heading" className="scroll-mt-24 bg-[var(--brand-stone)] px-5 py-12 text-[var(--brand-ink)] sm:px-8 md:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 id="approach-heading" className="font-serif text-3xl leading-tight md:text-5xl">{t("奇门遁甲，如何看清一件事？", "How does a Qimen reading work?")}</h2>
        <p className="mt-4 max-w-4xl leading-8">{t("黄启明老师将天盘、地盘、人盘、神盘合在一起，结合当事人的实际处境，看清当下的状况，研判事情的发展趋势，推演不同选择可能带来的结果。", "Huang Qiming reads the Heaven, Earth, Human and Spirit Plates together in the context of your situation. He examines what is happening now, how events may unfold and where different choices could lead.")}</p>
        <ul className="my-8 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {layers.map(([zh,en,key,meaning,desc,detail])=>(
            <li key={en} className="border-t-2 border-[#91703F] pt-4">
              <h3 className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-serif text-[1.75rem] font-bold leading-tight text-[#09251C] sm:text-[2rem] xl:text-4xl">{t(zh,en)}<span className="text-base font-semibold leading-snug text-[#583A16] sm:text-lg">{t(key,meaning)}</span></h3>
              <p className="mt-3 text-[0.9375rem] leading-7 text-[#20231F]">{t(desc,detail)}</p>
            </li>
          ))}
        </ul>
        <div role="group" aria-label={t("选择案例","Choose a case")} className="mb-4 grid grid-cols-2 gap-3">
          {[t("工作去留","Career choice"),t("店铺签约","Shop lease")].map((label,i)=>(
            <button key={i} type="button" aria-pressed={career===(i===0)} onClick={()=>{setCareer(i===0);setActive(0)}} className="min-h-12 border border-[#776449] px-2 font-semibold aria-pressed:bg-[#14251F] aria-pressed:text-[#FFF9EF]">{label}</button>
          ))}
        </div>
        <div className="grid border border-[#B8B0A3] bg-[var(--brand-paper)] md:grid-cols-[1fr_2.15fr]">
          <div className="flex flex-col justify-center bg-[#14251F] p-6 text-[#FFF9EF] md:p-8">
            <p className="text-sm tracking-widest text-[#E2C48A]">{career ? t("真实咨询 · 匿名分享","ANONYMISED CASE") : t("四盘合参 · 情境示例","ILLUSTRATIVE EXAMPLE")}</p>
            <h3 className="mt-4 font-serif text-2xl leading-snug md:text-3xl">{career ? t("在一家公司工作了十多年，该走还是该留？","After a decade with one employer, should I stay or move on?") : t("看中一个店面，现在该签约吗？","Should I sign the lease for this shop?")}</h3>
            {career && <a className="mt-5 py-2 text-[#F1D59D] underline underline-offset-4" href={"/"+lang+"/case-studies/stay-or-change-jobs"}>{t("阅读全文与客户反馈","Read the case and client feedback")} →</a>}
          </div>
          <div className="p-4 sm:p-8">
            <div role="group" aria-label={t("切换分析阶段","Explore the reading")} className="grid grid-cols-3 gap-2">
              {stages.map(({label},index)=>(
                <button key={index} type="button" aria-controls="approach-perspective" aria-pressed={active===index} onClick={()=>setActive(index)}
                  className="min-h-12 border border-[#ADA394] text-xs font-semibold hover:border-[#6B5A40] focus-visible:outline-offset-2 aria-pressed:border-[#B9A37A] aria-pressed:bg-[#B9A37A] sm:text-base">{label}</button>
              ))}
            </div>
            <div id="approach-perspective" aria-live="polite" aria-atomic="true" className="mt-6">
              <h4 className="font-serif text-2xl leading-snug">{stage.title}</h4>
              <p className="mt-3 leading-7">{stage.body}</p>
              <p className="mt-5 border-l-2 border-[#B9A37A] pl-4 text-sm leading-6"><strong className="mr-3">{t("破局思路","Next step")}</strong>{stage.action}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
