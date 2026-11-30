"use client";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
const lenses=[
  {en:"Reality",zh:"现实条件",titleEn:"Start with what is known.",titleZh:"先看清现实。",descEn:"Understand the facts, resources and practical constraints before making a commitment.",descZh:"在作出承诺之前，先梳理事实、资源及现实约束。",items:[["商业基本面","Business fundamentals"],["财务与资源","Finance & resources"],["市场与竞争","Market & competition"],["人员与执行","People & execution"],["已知风险","Known risks"]]},
  {en:"Qimen",zh:"奇门视角",titleEn:"Consider another perspective.",titleZh:"再观时机与局势。",descEn:"Use the traditional Qimen framework as an additional perspective on timing, relationships and possible obstacles.",descZh:"借助传统奇门遁甲框架，从时机、关系及潜在阻力等方面获得补充观察视角。",items:[["时机与节奏","Timing & rhythm"],["人事关系","Relationships"],["局势与动能","Situation & momentum"],["潜在阻力","Potential obstacles"],["可能的路径","Possible pathways"]]}
];
export default function RealityQimenSection(){
  const {t}=useLanguage();const [active,setActive]=useState(0);const lens=lenses[active];
  return <section id="approach" className="bg-[var(--brand-stone)] px-6 py-20 text-[var(--brand-ink)] md:py-28">
    <div className="mx-auto max-w-6xl">
      <header className="grid gap-6 border-b border-[#ADA394] pb-10 md:grid-cols-[1.2fr_1fr] md:items-end">
        <div><p className="text-xs font-semibold tracking-[.22em] text-[var(--brand-bronze)]">03 / OUR APPROACH</p><h2 className="mt-5 text-4xl leading-tight md:text-6xl">Reality × Qimen</h2></div>
        <p className="max-w-lg text-base leading-8 text-[var(--brand-body)]">{t("现实条件与东方智慧，两种观察视角，共同服务于更审慎的判断。","Practical reality and Eastern wisdom: two perspectives for more considered judgement.")}</p>
      </header>
      <div className="mt-9 grid overflow-hidden border border-[#B8B0A3] bg-[var(--brand-paper)] md:grid-cols-[.8fr_1.2fr]">
        <div className="flex flex-col justify-between bg-[var(--brand-ink)] p-6 text-[var(--brand-paper)] md:p-10">
          <p className="text-xs tracking-[.18em] text-[var(--brand-champagne)]">SELECT A PERSPECTIVE</p>
          <div className="my-8 space-y-3">{lenses.map((l,i)=><button key={l.en} type="button" aria-pressed={active===i} onClick={()=>setActive(i)} className={`flex min-h-16 w-full items-center justify-between gap-4 border px-4 py-4 text-left transition-colors ${active===i?"border-[#B9A37A] bg-[#B9A37A] text-[#202124]":"border-[#77736B] text-[#F5F2EC] hover:border-[#B9A37A]"}`}><span><span className="block text-xl font-semibold">{l.en}</span><span className="mt-1 block text-xs">{t(l.zh,i===0?"Practical context":"Traditional framework")}</span></span><ArrowUpRight size={18}/></button>)}</div>
          <p className="text-sm leading-7 text-[#DAD6CE]">{t("不是替代，而是互补。","Complementary, not a substitute.")}</p>
        </div>
        <div className="min-h-[360px] p-7 md:p-12">
          <p className="text-xs tracking-widest text-[var(--brand-bronze)]">0{active+1} / 02</p>
          <h3 className="mt-4 text-3xl md:text-4xl">{t(lens.titleZh,lens.titleEn)}</h3>
          <p className="mt-4 text-sm leading-7 text-[var(--brand-body)]">{t(lens.descZh,lens.descEn)}</p>
          <div className="mt-7 divide-y divide-[#DAD6CE] border-y border-[#DAD6CE]">{lens.items.map(([zh,en],i)=><div key={en} className="flex items-center gap-4 py-3"><span className="text-xs tabular-nums text-[var(--brand-bronze)]">0{i+1}</span><span className="text-sm">{t(zh,en)}</span></div>)}</div>
        </div>
      </div>
      <p className="mt-7 max-w-4xl text-sm leading-7 text-[var(--brand-body)]">{t("奇门遁甲提供传统文化视角，不替代事实核查、商业尽职调查或其他专业意见。","Qimen Dunjia offers a traditional cultural perspective and does not replace fact-checking, commercial due diligence or professional advice.")}</p>
    </div>
  </section>;
}
