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
      title:t("工作很熟悉，心里为什么没底？","Why does a familiar job feel uncertain?"),
      body:t("同一天，两位在各自公司工作了十多年的客户来找黄老师。两人都想知道，新工作会不会更好、更稳定。把问题倒过来想一想：如果没有这次新机会，你还愿意在原来的岗位上做三年吗？","Two clients came to see Huang Qiming on the same day. Each had spent over a decade with one employer. Both wondered if a new role would be better and more secure. Turn the question around. If the new opportunity disappeared, would you still want three more years in your current role?"),
      action:t("先写下你想离开的原因，再写下新工作吸引你的地方。","List your reasons for leaving separately from what attracts you to the new role.")
    },
    {
      label:t("发展趋势","Trend"),
      title:t("留下来，下一步能走到哪里？","What would another year bring?"),
      body:t("四盘合参，既看时机与环境，也看人事配合和潜在阻力。比如上司愿意提拔你，部门却迟迟没有空缺。有人支持是一回事，岗位何时出现、谁能拍板，又是另一回事。","A reading considers timing, circumstances, people and less visible obstacles together. A supportive manager, for example, may have no vacancy to offer. When might a role open up, and who can approve it?"),
      action:t("把已经确定的安排，和还在等的承诺分开。","Separate confirmed plans from promises still waiting for approval.")
    },
    {
      label:t("可能结果","Outcomes"),
      title:t("换了公司，原来的难题会跟着你走吗？","Could the same problem follow you?"),
      body:t("假如你想离开，是因为一直没有机会带团队，新职位虽然升了一级，却没有人员编制，换过去可能仍要独自扛下所有工作。看清两个岗位的实际差别，才能判断这一步值不值得走。","Suppose you want to lead a team. A more senior title without approved headcount could leave you doing the same work alone. Compare what you could actually do in each role."),
      action:t("问清新职位上任半年后，能调动哪些资源、对什么结果负责。","Ask what resources you will have and what you will be accountable for after six months.")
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
