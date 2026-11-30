"use client";

import { useEffect, useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Pause, Play, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";

const target = [
  {zh:"信息与噪音",en:"Information & noise",descZh:"区分事实、假设与干扰，从纷繁的信息中建立清晰的问题边界。",descEn:"Separate facts, assumptions and distractions to define the decision boundary.",r:142},
  {zh:"选项与利益",en:"Options & interests",descZh:"梳理可行方案、利益相关方和不同选择之间的取舍。",descEn:"Map viable options, stakeholders and the trade-offs between choices.",r:106},
  {zh:"关键变量",en:"Critical variables",descZh:"识别真正影响结果的资源、风险、时机与关键约束。",descEn:"Identify the resources, risks, timing and constraints that matter most.",r:70},
  {zh:"核心决策",en:"Core decision",descZh:"找到决定全局的那个问题，明确此刻的行动优先级。",descEn:"Identify the question that matters most and establish the immediate action priority.",r:31}
];
const gyro = [
  {zh:"外部环境",en:"Environment",descZh:"观察市场、竞争与外部条件的变化。",descEn:"Monitor changing markets, competition and external conditions."},
  {zh:"人 · 资源",en:"People · resources",descZh:"使人员分工、能力和资源配置与战略方向一致。",descEn:"Align responsibilities, capabilities and resources with strategic direction."},
  {zh:"节奏 · 执行",en:"Timing · execution",descZh:"根据实际进展持续复盘，调整行动节奏及执行路径。",descEn:"Review progress and adapt the pace and execution path."},
  {zh:"战略轴心",en:"Strategic axis",descZh:"明确长期方向与核心原则，让每一次调整都有稳定参照。",descEn:"Keep a clear direction and principles as the reference for every adjustment."}
];
const angles=[-165,-143,-118,-91,-67,-44,-21,4,28,54,80,107,133,155];
const font={fontFamily:"var(--font-cormorant), var(--font-noto-serif), serif"};
const gold="#C8AD79";
function ModelSteps({items,active,onSelect}:{items:typeof gyro;active:number;onSelect:(n:number)=>void}){
  const {t}=useLanguage();
  return <div className="grid grid-cols-2 gap-px border border-[#B9A37A]/25 bg-[#B9A37A]/20 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
    {items.map((item,i)=><button key={item.en} type="button" aria-pressed={active===i} onClick={()=>onSelect(i)} className={`min-h-[72px] px-3 py-3 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#F3D9A6] ${active===i?"bg-[#D1B47D] text-[#161513]":"bg-[#202124] text-[#DAD6CE] hover:bg-[#35322D]"}`}>
      <span className="block text-[10px] tabular-nums tracking-widest opacity-80">0{i+1}</span><span className="mt-1 block text-xs font-semibold leading-5">{t(item.zh,item.en)}</span>
    </button>)}
  </div>;
}
function DynamicTarget(){
  const {t}=useLanguage();
  const uid=useId();
  const reduced=useReducedMotion();
  const [stage,setStage]=useState(0);
  const [playing,setPlaying]=useState(true);
  const active=playing&&!reduced;
  useEffect(()=>{if(!active)return;const timer=window.setTimeout(()=>setStage(s=>(s+1)%4),stage===3?3600:2600);return ()=>window.clearTimeout(timer)},[active,stage]);
  const selected=target[stage];
  const pick=(i:number)=>{setPlaying(false);setStage(i)};
  return <div className="mt-8">
    <div className="relative overflow-hidden border border-[#B9A37A]/20 bg-[#141516]">
      <div className="flex items-center justify-between px-4 pt-4 sm:px-6">
        <span className="text-[10px] tracking-[.2em] text-[#C8AD79]">01 / DECISION FOCUS</span>
        <button type="button" aria-label={playing?t("暂停演示","Pause demonstration"):t("播放演示","Play demonstration")} disabled={!!reduced} onClick={()=>setPlaying(v=>!v)} className="inline-flex min-h-10 items-center gap-2 border border-[#B9A37A]/30 px-3 text-xs text-[#F5F2EC] hover:bg-white/10 focus-visible:outline focus-visible:outline-2 disabled:opacity-50">
          {playing&&!reduced?<Pause size={14}/>:<Play size={14}/>} {reduced?t("手动模式","Manual mode"):playing?t("暂停","Pause"):t("播放","Play")}
        </button>
      </div>
      <svg viewBox="0 0 400 360" className="block w-full" role="img" aria-label={t("动态靶心：信息经过四层筛选，收敛到核心决策","Dynamic target: information converges through four stages to the core decision")}>
        <defs>
          <radialGradient id={uid+"ambient"}><stop stopColor="#A9894F" stopOpacity=".2"/><stop offset="1" stopColor="#A9894F" stopOpacity="0"/></radialGradient>
          <linearGradient id={uid+"metal"} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#F3DFB5"/><stop offset=".3" stopColor="#765A34"/><stop offset=".56" stopColor="#D5B77A"/><stop offset="1" stopColor="#59472F"/></linearGradient>
          <radialGradient id={uid+"core"}><stop stopColor="#FFF2CD"/><stop offset=".45" stopColor="#D9B36E"/><stop offset="1" stopColor="#70502E"/></radialGradient>
        </defs>
        <circle cx="200" cy="177" r="170" fill={`url(#${uid}ambient)`}/>
        <g fill="none" stroke="#B9A37A" strokeOpacity=".12">
          <path d="M25 177H375M200 7V347"/>
          <circle cx="200" cy="177" r="163" strokeDasharray="1 7"/>
          <circle cx="200" cy="177" r="155"/>
          {Array.from({length:60},(_,i)=>{const a=i*Math.PI/30;const inner=i%5===0?151:157;return <line key={i} x1={200+inner*Math.cos(a)} y1={177+inner*Math.sin(a)} x2={200+163*Math.cos(a)} y2={177+163*Math.sin(a)} strokeOpacity={i%5===0?.65:.22}/>})}
        </g>
        {target.map((s,i)=><g key={s.en}>
          <circle cx="200" cy="177" r={s.r} fill="none" stroke="#090A0B" strokeWidth="12"/>
          <motion.circle cx="200" cy="177" r={s.r} fill="none" stroke={`url(#${uid}metal)`} strokeWidth={i===stage?3:1} animate={{opacity:i===stage?1:i<stage?.22:.48}} transition={{duration:reduced?0:.6}}/>
          <circle cx="200" cy="177" r={s.r-6} fill="none" stroke={gold} strokeOpacity=".13" strokeDasharray="2 5"/>
        </g>)}
        <motion.circle cx="200" cy="177" fill="none" stroke="#EDD19C" strokeWidth="1.5" strokeDasharray="22 8 2 8" initial={false} animate={{r:selected.r+5,opacity:stage===3?.9:.65}} transition={{duration:reduced?0:.85,ease:[.22,1,.36,1]}}/>
        {angles.map((deg,i)=>{const a=deg*Math.PI/180;const rr=stage===3?8+(i%3)*5:selected.r-9+(i%3)*3;const x=200+Math.cos(a)*rr,y=177+Math.sin(a)*rr;const ox=200+Math.cos(a)*151,oy=177+Math.sin(a)*151;return <g key={i}>
          <motion.line x1={ox} y1={oy} initial={false} animate={{x2:x,y2:y,opacity:stage===0?.06:stage===3?.12:.2}} stroke={gold} strokeWidth=".8" transition={{duration:reduced?0:1.1}}/>
          <motion.circle r={i%4===0?3:1.8} fill={i%4===0?"#FBE3AC":"#A99774"} initial={false} animate={{cx:x,cy:y,opacity:stage===3?.45:stage===2&&i%2?.25:.9}} transition={{duration:reduced?0:1.1,delay:reduced?0:i*.025,ease:[.22,1,.36,1]}}/>
        </g>})}
        <motion.circle cx="200" cy="177" fill={`url(#${uid}core)`} initial={false} animate={{r:stage===3?21:8,opacity:stage===3?1:.6}} transition={{duration:reduced?0:.7}}/>
        <circle cx="200" cy="177" r="3" fill="#FFF4D9"/>
        <g fill="#C8AD79" fontSize="9" letterSpacing="1.8"><text x="200" y="13" textAnchor="middle">N</text><text x="200" y="353" textAnchor="middle">S</text><text x="13" y="180">W</text><text x="378" y="180">E</text></g>
      </svg>
      <div className="border-t border-[#B9A37A]/20 px-5 py-5 sm:px-6">
        <div className="flex items-center justify-between gap-3"><span className="text-[10px] tracking-[.2em] text-[#C8AD79]">0{stage+1} / 04</span><span className="text-xs text-[#DAD6CE]">{t("从外围到核心","From perimeter to core")}</span></div>
        <div className="mt-3 flex gap-1" aria-hidden="true">{target.map((s,i)=><span key={s.en} className={`h-0.5 flex-1 ${i<=stage?"bg-[#D1B47D]":"bg-[#B9A37A]/20"}`}/>)}</div>
      </div>
    </div>
    <ModelSteps items={target} active={stage} onSelect={pick}/>
    <div className="min-h-[132px] border-l border-[#B9A37A] pl-5 pt-5">
      <h4 className="text-xl font-semibold text-[#F5E5C3]">{t(selected.zh,selected.en)}</h4>
      <p className="mt-2 text-sm leading-7 text-[#DAD6CE]">{t(selected.descZh,selected.descEn)}</p>
    </div>
  </div>;
}
function Gyroscope(){
  const {t}=useLanguage();
  const uid=useId();
  const [stage,setStage]=useState(3);
  const reduced=useReducedMotion();
  const item=gyro[stage];
  return <div className="mt-8">
    <div className="relative overflow-hidden border border-[#B9A37A]/20 bg-[#141516]">
      <div className="flex min-h-[56px] items-center justify-between px-4 pt-4 sm:px-6"><span className="text-[10px] tracking-[.2em] text-[#C8AD79]">02 / STRATEGIC ALIGNMENT</span><ArrowUpRight size={17} className="text-[#C8AD79]"/></div>
      <svg viewBox="0 0 400 360" className="block w-full" role="img" aria-label={t("三维陀螺仪模型，环绕稳定战略轴心","Gyroscope model with gimbals surrounding a stable strategic axis")}>
        <defs>
          <radialGradient id={uid+"a"}><stop stopColor="#A9894F" stopOpacity=".18"/><stop offset="1" stopColor="#A9894F" stopOpacity="0"/></radialGradient>
          <linearGradient id={uid+"g"} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#F7E5BC"/><stop offset=".3" stopColor="#765A34"/><stop offset=".53" stopColor="#D5B77A"/><stop offset="1" stopColor="#59472F"/></linearGradient>
        </defs>
        <circle cx="200" cy="177" r="170" fill={`url(#${uid}a)`}/>
        <circle cx="200" cy="177" r="155" fill="none" stroke={gold} strokeOpacity=".24" strokeDasharray="2 6"/>
        <path d="M25 177H375M200 9V345" stroke={gold} strokeOpacity=".13"/>
        <ellipse cx="200" cy="305" rx="104" ry="20" fill="#0B0C0D" stroke={gold} strokeOpacity=".2"/>
        <g transform="rotate(-14 200 177)">
          <motion.ellipse cx="200" cy="177" rx="145" ry="108" fill="none" stroke="#08090A" strokeWidth="14"/>
          <motion.ellipse cx="200" cy="177" rx="145" ry="108" fill="none" stroke={`url(#${uid}g)`} animate={{strokeWidth:stage===0?8:4,opacity:stage===0?1:.55}} transition={{duration:reduced?0:.45}}/>
          <motion.ellipse cx="200" cy="177" rx="113" ry="61" transform="rotate(57 200 177)" fill="none" stroke="#0A0B0C" strokeWidth="13"/>
          <motion.ellipse cx="200" cy="177" rx="113" ry="61" transform="rotate(57 200 177)" fill="none" stroke={`url(#${uid}g)`} animate={{strokeWidth:stage===1?8:4,opacity:stage===1?1:.65}} transition={{duration:reduced?0:.45}}/>
          <motion.ellipse cx="200" cy="177" rx="83" ry="36" transform="rotate(-37 200 177)" fill="none" stroke="#0A0B0C" strokeWidth="14"/>
          <motion.ellipse cx="200" cy="177" rx="83" ry="36" transform="rotate(-37 200 177)" fill="none" stroke={`url(#${uid}g)`} animate={{strokeWidth:stage===2?9:5,opacity:stage===2?1:.7}} transition={{duration:reduced?0:.45}}/>
          <motion.path d="M200 24V326" stroke={`url(#${uid}g)`} strokeLinecap="round" animate={{strokeWidth:stage===3?6:2,opacity:stage===3?1:.65}} transition={{duration:reduced?0:.45}}/>
          <circle cx="200" cy="177" r="16" fill="#161513" stroke="#F0D39A" strokeWidth="2"/>
          <circle cx="200" cy="177" r="7" fill="#F0D39A"/>
          <circle cx="200" cy="24" r="6" fill="#C8AD79"/><circle cx="200" cy="326" r="6" fill="#C8AD79"/>
        </g>
        <g fill="#C8AD79" fontSize="10" letterSpacing="1.5"><text x="25" y="42">X / Y / Z</text><text x="375" y="333" textAnchor="end">AXIS</text></g>
      </svg>
      <div className="border-t border-[#B9A37A]/20 px-5 py-5 sm:px-6"><div className="flex items-center justify-between gap-3"><span className="text-[10px] tracking-[.2em] text-[#C8AD79]">0{stage+1} / 04</span><span className="text-xs text-[#DAD6CE]">{t("围绕轴心持续校准","Align around the axis")}</span></div><div className="mt-3 flex gap-1" aria-hidden="true">{gyro.map((s,i)=><span key={s.en} className={`h-0.5 flex-1 ${i===stage?"bg-[#D1B47D]":"bg-[#B9A37A]/20"}`}/>)}</div></div>
    </div>
    <ModelSteps items={gyro} active={stage} onSelect={setStage}/>
    <div className="min-h-[132px] border-l border-[#B9A37A] pl-5 pt-5"><h4 className="text-xl font-semibold text-[#F5E5C3]">{t(item.zh,item.en)}</h4><p className="mt-2 text-sm leading-7 text-[#DAD6CE]">{t(item.descZh,item.descEn)}</p></div>
  </div>;
}
export default function DecisionModelsSection(){
  const {t}=useLanguage();
  return <section id="decision-models" className="overflow-hidden bg-[#202124] py-20 text-[#F5F2EC] md:py-28">
    <div className="mx-auto max-w-6xl px-6">
      <header className="border-b border-[#B9A37A]/40 pb-10">
        <p className="text-xs tracking-[.23em] text-[#C8AD79]">QIMING DUNJIA / DECISION FRAMEWORKS</p>
        <h2 className="mt-6 max-w-4xl text-4xl leading-tight md:text-6xl" style={font}>{t("找准靶心，校准轴心。","Find the core. Align the axis.")}</h2>
        <p className="mt-6 max-w-3xl text-sm leading-8 text-[#DAD6CE] md:text-base">{t("复杂决策需要两种能力：从大量变量中识别关键问题，以及围绕明确方向持续校准。以下模型是启明遁甲的战略思考框架示意。","Complex decisions require two capabilities: identifying the critical question among many variables, and continually aligning action around a clear direction. These visual models illustrate Qiming Dunjia’s strategic thinking frameworks.")}</p>
      </header>
      <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-10">
        <article><p className="text-xs tracking-[.2em] text-[#C8AD79]">01 / {t("靶心理论","TARGET THEORY")}</p><h3 className="mt-4 text-3xl leading-tight md:min-h-[96px] md:text-4xl" style={font}>{t("不是解决所有问题，而是找到决定全局的那个问题。","Find the question that determines the rest.")}</h3><DynamicTarget/></article>
        <article><p className="text-xs tracking-[.2em] text-[#C8AD79]">02 / {t("陀螺仪理论","GYROSCOPE THEORY")}</p><h3 className="mt-4 text-3xl leading-tight md:min-h-[96px] md:text-4xl" style={font}>{t("方向只是起点，稳定来自持续校准。","Direction is the start. Stability comes from calibration.")}</h3><Gyroscope/></article>
      </div>
      <div className="mt-10 grid gap-4 border-t border-[#B9A37A]/40 pt-8 md:grid-cols-[1fr_1.6fr] md:items-center"><span className="text-xs tracking-[.2em] text-[#C8AD79]">REALITY × QIMEN</span><p className="text-lg leading-8 text-[#F5E5C3]">{t("靶心决定优先级，轴心决定稳定性。","The target defines priority. The axis defines stability.")}</p></div>
    </div>
  </section>;
}
