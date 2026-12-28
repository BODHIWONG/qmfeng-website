"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import { useLocalizedHref } from "@/hooks/use-localized-href";

const palaces = [
 [4,"巽","Xun","东南","Southeast"],[9,"离","Li","南","South"],[2,"坤","Kun","西南","Southwest"],
 [3,"震","Zhen","东","East"],[5,"中","Centre","中央","Centre"],[7,"兑","Dui","西","West"],
 [8,"艮","Gen","东北","Northeast"],[1,"坎","Kan","北","North"],[6,"乾","Qian","西北","Northwest"]
] as const;
const options = [
 ["直接决定开店","Decide to open immediately","仅凭单一信息作决定，容易忽略成本和现实限制。","A decision based on one signal may overlook costs and real-world constraints."],
 ["先梳理问题与现实条件","Clarify the question and real-world conditions","先明确预算、地点、客源和可承受风险，再学习如何将传统盘面信息与现实资料并列讨论。","Start with budget, location, customer demand and risk tolerance, then discuss traditional chart interpretation alongside the real-world evidence."],
 ["只寻找有利的符号","Look only for favourable symbols","应避免只关注支持既有想法的信息；学习时也要识别不确定性和反面证据。","Avoid focusing only on information that supports a prior belief; consider uncertainties and contrary evidence too."]
] as const;

export default function CourseLearningStudio(){
 const {t}=useLanguage();
 const localize=useLocalizedHref();
 const [palace,setPalace]=useState(4);
 const [answer,setAnswer]=useState<number|null>(null);
 const active=palaces[palace];
 return <>
 <section id="course-mentor" className="border-y border-[#C9C3B8] bg-[#FDFBF7] px-5 py-14 sm:px-8 md:py-20">
  <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[.75fr_1.25fr] md:gap-14">
   <div className="relative aspect-[4/5] max-h-[460px] overflow-hidden bg-[#E9E5DD]"><Image src="/images/master-study-luopan.jpg" alt={t("黄启明老师","Master Huang Qiming")} fill sizes="(max-width: 767px) 90vw, 35vw" className="object-cover object-center" /></div>
   <div><p className="text-xs font-semibold tracking-[.18em] text-[#6B5A40]">THE MENTOR / SINGAPORE</p><h2 className="mt-4 font-serif text-3xl leading-tight md:text-5xl">{t("黄启明老师","Master Huang Qiming")}</h2><p className="mt-4 font-serif text-xl text-[#6B5A40]">{t("内修其心，外谋其事。","Cultivate within. Act with clarity.")}</p><p className="mt-5 text-base leading-8 text-[#55534F]">{t("启明遁甲创办人，以传统文化为基础，结合个人与商业情境，带领学员循序渐进地理解奇门遁甲的源流、盘面和应用思路。","Founder of Qimen Strategy Feng Shui. Explore the origins, structure and applications of Qimen through a progressive approach grounded in traditional culture and personal and business contexts.")}</p><Link href={localize("/founder")} className="mt-5 inline-flex min-h-12 items-center gap-2 border-b border-[#6B5A40] text-sm font-semibold text-[#6B5A40]">{t("了解导师","Meet your mentor")}<ArrowUpRight size={16}/></Link></div>
  </div>
 </section>
 <section id="course-studio" className="bg-[#202124] px-5 py-14 text-[#F5F2EC] sm:px-8 md:py-24">
  <div className="mx-auto max-w-6xl"><p className="text-xs tracking-[.18em] text-[#D8C399]">LEARNING STUDIO / 01</p><h2 className="mt-4 font-serif text-3xl leading-tight md:text-5xl">{t("从一张九宫图，开启探索。","Begin with the Nine Palaces.")}</h2><p className="mt-4 max-w-2xl text-sm leading-7 text-[#DAD6CE]">{t("点击任意宫位，认识传统洛书九宫与方位。这是结构教学示意，不是针对个人起局或预测的完整奇门盘。","Select a palace to explore the traditional Luo Shu arrangement and directions. This is a structural teaching aid, not a personalised Qimen chart or prediction.")}</p>
   <div className="mt-8 grid items-center gap-8 md:grid-cols-[.9fr_1.1fr] md:gap-12"><div className="mx-auto w-full max-w-[400px]">
    <div className="mb-3 flex justify-center text-xs tracking-widest text-[#D8C399]">{t("南 · 传统方位图","SOUTH · TRADITIONAL ORIENTATION")}</div>
    <div className="grid grid-cols-3 gap-1 border border-[#B9A37A]/50 p-1">{palaces.map((p,i)=><button key={p[0]} type="button" data-palace={p[0]} aria-pressed={i===palace} onClick={()=>setPalace(i)} className={`flex aspect-square min-w-0 flex-col items-center justify-center gap-1 border p-1 text-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8C399] ${i===palace?"border-[#B9A37A] bg-[#B9A37A] text-[#202124]":"border-[#B9A37A]/30 bg-[#2E3632] text-[#F5F2EC] hover:bg-[#34483F]"}`}><span className="text-xs tabular-nums">{p[0]}</span><span className="font-serif text-xl sm:text-3xl">{p[1]}</span><span className="text-[10px] leading-tight sm:text-xs">{t(p[3],p[4])}</span></button>)}</div>
    <p className="mt-3 text-center text-xs text-[#D8C399]">{t("北","NORTH")}</p>
   </div><div className="border-t border-[#B9A37A]/40 pt-6 md:border-t-0 md:border-l md:pl-8 md:pt-0" aria-live="polite"><p className="text-xs tracking-widest text-[#D8C399]">PALACE 0{active[0]}</p><h3 data-palace-title className="mt-4 font-serif text-3xl md:text-4xl">{t(active[1]+"宫",active[2]+" Palace")}</h3><p className="mt-3 text-sm leading-7 text-[#DAD6CE]">{t("传统方位："+active[3]+"。九宫是认识奇门盘空间结构的基础之一；实际盘面还需要结合八门、九星、八神等信息。","Traditional direction: "+active[4]+". The Nine Palaces provide a spatial framework. A full Qimen chart also incorporates the Eight Doors, Nine Stars and Eight Deities.")}</p><p className="mt-5 text-sm leading-7 text-[#D8C399]">{t("先认识结构，再学习符号与组合，不必一开始就独立排盘。","Learn the structure before interpreting symbols and combinations; independent chart construction is not required at the outset.")}</p><a href="#course-pathway" className="mt-6 inline-flex min-h-12 items-center gap-2 text-sm font-semibold text-[#D8C399] underline underline-offset-4">{t("查看基础班学习内容","View Foundation Course content")}<ArrowRight size={16}/></a></div></div>
  </div>
 </section>
 <section id="course-case" className="border-b border-[#C9C3B8] bg-[#F5F2EC] px-5 py-14 sm:px-8 md:py-20"><div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[.9fr_1.1fr]"><div><p className="text-xs font-semibold tracking-widest text-[#6B5A40]">LEARNING STUDIO / 02</p><h2 className="mt-4 font-serif text-3xl md:text-4xl">{t("如果你要开一家新店？","What if you were opening a new shop?")}</h2><p className="mt-4 text-sm leading-7 text-[#55534F]">{t("教学假设：你正在比较两个店面，希望了解如何梳理决策问题。你会先做什么？","Illustrative scenario: you are comparing two shop locations. What would you do first to frame the decision?")}</p><p className="mt-4 text-xs leading-6 text-[#6B5A40]">{t("仅为教学情境，不是实际客户案例、投资建议或预测结果。","A learning scenario only, not an actual client case, investment advice or a prediction.")}</p></div><div className="space-y-3">{options.map((o,i)=><button type="button" key={i} data-course-case-option={i} aria-pressed={answer===i} onClick={()=>setAnswer(i)} className={`flex min-h-12 w-full items-center gap-3 border p-4 text-left text-sm leading-7 transition-colors ${answer===i?"border-[#34483F] bg-[#34483F] text-[#F5F2EC]":"border-[#C9C3B8] bg-[#FDFBF7] hover:border-[#6B5A40]"}`}><span className="shrink-0 text-xs">0{i+1}</span>{t(o[0],o[1])}</button>)}{answer!==null&&<div data-course-case-feedback role="status" className="border-l-2 border-[#B9A37A] bg-[#E9E5DD] p-4 text-sm leading-7"><strong>{t("思考与复盘","Reflect and review")}</strong><p className="mt-2">{t(options[answer][2],options[answer][3])}</p></div>}</div></div></section>
 </>;
}
