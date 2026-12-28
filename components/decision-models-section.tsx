"use client";

import { useEffect, useId, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Pause, Play, RotateCcw } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";

const target = [
  {zh:"混沌",en:"Complexity",descZh:"市场、现金流、人事与合作等信息同时出现。首先看清问题的全貌，而不是急于寻找答案。",descEn:"Market conditions, cash flow, people and partnerships compete for attention. Understand the landscape before seeking answers."},
  {zh:"筛选",en:"Filtering",descZh:"区分事实、假设与干扰，保留与当前决策有关的信息。",descEn:"Separate facts, assumptions and distractions. Retain information relevant to the decision."},
  {zh:"关联",en:"Correlation",descZh:"梳理关键变量之间的关系，识别影响结果的约束与依赖。",descEn:"Map relationships between critical variables, identifying constraints and dependencies."},
  {zh:"收敛",en:"Convergence",descZh:"比较可行路径与取舍，让关键变量指向真正需要解决的问题。",descEn:"Compare viable paths and trade-offs until the critical question becomes clear."},
  {zh:"命中",en:"Precision",descZh:"确定核心问题和行动优先级，让决策回到现实条件与明确目标。",descEn:"Establish the core question and action priority against real constraints and a clear objective."}
];
const gyro = [
  {zh:"外部环境",en:"Environment",descZh:"观察市场、竞争与外部条件的变化。",descEn:"Monitor changing markets, competition and external conditions."},
  {zh:"人 · 资源",en:"People · resources",descZh:"使人员分工、能力和资源配置与战略方向一致。",descEn:"Align responsibilities, capabilities and resources with strategic direction."},
  {zh:"节奏 · 执行",en:"Timing · execution",descZh:"根据实际进展持续复盘，调整行动节奏及执行路径。",descEn:"Review progress and adapt the pace and execution path."},
  {zh:"战略轴心",en:"Strategic axis",descZh:"明确长期方向与核心原则，让每一次调整都有稳定参照。",descEn:"Keep a clear direction and principles as the reference for every adjustment."}
];
const font={fontFamily:"var(--font-cormorant), var(--font-noto-serif), serif"};
function ModelSteps({items,active,onSelect}:{items:typeof gyro;active:number;onSelect:(n:number)=>void}){
  const {t}=useLanguage();
  return <div className="grid grid-cols-2 gap-px border border-[#B9A37A]/25 bg-[#B9A37A]/20 sm:grid-cols-4">
    {items.map((item,i)=><button key={item.en} type="button" aria-pressed={active===i} onClick={()=>onSelect(i)} className={`min-h-[76px] px-2 py-3 text-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#F3D9A6] ${active===i?"bg-[#D1B47D] text-[#161513]":"bg-[#20372D] text-[#E5E1D8] hover:bg-[#30493C]"}`}>
      <span className="block text-[10px] tabular-nums tracking-widest opacity-80">0{i+1}</span><span className="mt-1 block text-sm font-semibold leading-5">{t(item.zh,item.en)}</span>
    </button>)}
  </div>;
}
const nodes = Array.from({length:48},(_,i)=>{
  const a=i*2.39996323; const r=38+((i*47)%137);
  return {x:240+Math.cos(a)*r,y:185+Math.sin(a)*r,keep:i%4===0,group:Math.floor(i/4)%4};
});
const hubs=[[174,126],[307,128],[175,244],[305,241]];
function position(i:number,stage:number){
  const n=nodes[i];
  if(!n.keep||stage<2)return [n.x,n.y];
  const h=hubs[n.group];
  if(stage===2)return [h[0]+Math.cos(i*2)*13,h[1]+Math.sin(i*2)*13];
  if(stage===3)return [240+(h[0]-240)*.43,185+(h[1]-185)*.43];
  return [240,185];
}
function DynamicTarget(){
  const {t}=useLanguage();
  const uid=useId(), ref=useRef<HTMLDivElement>(null);
  const visible=useInView(ref,{amount:.35});
  const reduced=useReducedMotion();
  const [stage,setStage]=useState(0);
  const [playing,setPlaying]=useState(false);
  const active=playing&&visible&&!reduced&&stage<4;
  useEffect(()=>{if(!active)return;const timer=window.setTimeout(()=>setStage(s=>Math.min(s+1,4)),3000);return ()=>window.clearTimeout(timer)},[active,stage]);
  const selected=target[stage];
  const pick=(i:number)=>{setPlaying(false);setStage(i)};
  const replay=()=>{setStage(0);setPlaying(true)};
  const transition={duration:reduced?0:1.1,ease:[.22,1,.36,1] as [number,number,number,number]};
  return <div ref={ref} className="mt-5">
    <div className="overflow-hidden border border-[#B9A37A]/20 bg-[#13241D]">
      <div className="flex items-center justify-between gap-2 border-b border-[#B9A37A]/15 px-4 py-3 sm:px-6">
        <span className="text-[10px] tracking-[.18em] text-[#E1C68E]">01 / DECISION FOCUS</span>
        <button type="button" disabled={!!reduced} onClick={()=>stage===4?replay():setPlaying(v=>!v)} className="inline-flex min-h-11 items-center gap-2 border border-[#B9A37A]/35 px-3 text-sm text-[#F5F2EC] hover:bg-white/10 focus-visible:outline focus-visible:outline-2 disabled:opacity-60">
          {stage===4?<RotateCcw size={14}/>:playing&&!reduced?<Pause size={14}/>:<Play size={14}/>} {reduced?t("手动模式","Manual mode"):stage===4?t("重播","Replay"):playing?t("暂停","Pause"):t("播放","Play")}
        </button>
      </div>
      <svg viewBox="0 0 480 370" className="block w-full" role="img" aria-label={t("五幕动态靶心：混沌、筛选、关联、收敛、命中","Five-stage target: complexity, filtering, correlation, convergence and precision")}>
        <defs>
          <radialGradient id={uid+"halo"}><stop stopColor="#AC8650" stopOpacity=".22"/><stop offset="1" stopColor="#AC8650" stopOpacity="0"/></radialGradient>
          <radialGradient id={uid+"core"}><stop stopColor="#FFF7DE"/><stop offset=".5" stopColor="#DEBC7C"/><stop offset="1" stopColor="#8B6338"/></radialGradient>
        </defs>
        <rect width="480" height="370" fill="#13241D"/>
        <circle cx="240" cy="185" r="181" fill={`url(#${uid}halo)`}/>
        <g stroke="#B9A37A" strokeOpacity=".09" strokeWidth=".7">
          {Array.from({length:13},(_,i)=><path key={i} d={`M${24+i*36} 17V353`}/>)}
          {Array.from({length:10},(_,i)=><path key={i} d={`M24 ${23+i*36}H456`}/>)}
        </g>
        <g fill="none" stroke="#B9A37A">
          {[162,123,84,45].map((r,i)=><motion.circle key={r} cx="240" cy="185" r={r} initial={false} animate={{opacity:stage===4?(i===3?.85:.25):stage===3?.25:.08}} strokeWidth={i===3?1.5:.7} transition={transition}/>)}
          <motion.path d="M63 185H417M240 8V362" initial={false} animate={{opacity:stage===4?.55:.12}} strokeWidth=".7" transition={transition}/>
        </g>
        {nodes.map((n,i)=>{
          const p=position(i,stage);
          const next=position((i+4)%nodes.length,stage);
          return <g key={i}>
            {n.keep&&<motion.line initial={false} animate={{x1:p[0],y1:p[1],x2:stage===2?next[0]:240,y2:stage===2?next[1]:185,opacity:stage===2?.65:stage===3?.85:0}} stroke="#E1C68E" strokeWidth=".85" transition={transition}/>}
            <motion.circle initial={false} animate={{cx:p[0],cy:p[1],r:stage===4?0:n.keep?3.3:1.65,opacity:stage===4?0:stage===0?.78:n.keep?1:stage===1?.075:0}} fill={n.keep?"#F1D49D":"#9D9B94"} transition={{...transition,delay:reduced?0:(i%7)*.035}}/>
          </g>
        })}
        {hubs.map((h,i)=><motion.circle key={i} initial={false} cx={h[0]} cy={h[1]} r="23" fill="none" stroke="#D8B77B" strokeDasharray="3 5" animate={{opacity:stage===2?.7:0}} transition={transition}/>)}
        <motion.circle cx="240" cy="185" fill="none" stroke="#D7B77B" initial={false} animate={{r:stage===4?30:12,opacity:stage===4?.6:0}} transition={transition}/>
        <motion.circle cx="240" cy="185" fill={`url(#${uid}core)`} initial={false} animate={{r:stage===4?13:3,opacity:stage>=3?1:.25}} transition={transition}/>
        <motion.g initial={false} animate={{opacity:stage===4?1:0}} transition={transition}>
          <path d="M274 185H327L345 164" stroke="#E4C68C" fill="none" strokeWidth="1"/>
          <text x="349" y="151" fill="#F0D5A4" fontSize="11" letterSpacing="1">{t("核心决策","CORE")}</text>
        </motion.g>
      </svg>
      <div className="border-t border-[#B9A37A]/20 px-5 py-5 sm:px-6">
        <div className="flex items-center justify-between gap-3"><span className="text-[10px] tracking-[.2em] text-[#E1C68E]">0{stage+1} / 05</span><span className="text-xs text-[#E5E1D8]">{t(selected.zh,selected.en)}</span></div>
        <div className="mt-3 flex gap-1" aria-hidden="true">{target.map((s,i)=><span key={s.en} className={`h-0.5 flex-1 ${i<=stage?"bg-[#D1B47D]":"bg-[#B9A37A]/20"}`}/>)}</div>
      </div>
    </div>
    <div className="grid grid-cols-3 gap-px border border-[#B9A37A]/25 bg-[#B9A37A]/20 sm:grid-cols-5">{target.map((item,i)=><button key={item.en} type="button" aria-pressed={stage===i} onClick={()=>pick(i)} className={`min-h-[76px] px-1 py-3 text-center focus-visible:outline focus-visible:outline-2 ${stage===i?"bg-[#D1B47D] text-[#161513]":"bg-[#20372D] text-[#E5E1D8] hover:bg-[#30493C]"}`}><span className="block text-[10px] tracking-widest">0{i+1}</span><span className="mt-2 block break-words text-sm font-semibold leading-5">{t(item.zh,item.en)}</span></button>)}</div>
    <div className="min-h-[120px] border-l border-[#B9A37A]/60 px-5 py-4"><h4 className="text-xl font-semibold text-[#F5E5C3]">{t(selected.zh,selected.en)}</h4><p className="mt-2 text-base leading-7 text-[#E5E1D8]">{t(selected.descZh,selected.descEn)}</p></div>
  </div>;
}
type Point3=[number,number,number];
function rotateX(p:Point3,a:number):Point3{return [p[0],p[1]*Math.cos(a)-p[2]*Math.sin(a),p[1]*Math.sin(a)+p[2]*Math.cos(a)]}
function rotateY(p:Point3,a:number):Point3{return [p[0]*Math.cos(a)+p[2]*Math.sin(a),p[1],-p[0]*Math.sin(a)+p[2]*Math.cos(a)]}
function project(p:Point3){const v=rotateX(rotateY(p,-.38),.28);const f=650/(650-v[2]);return {x:240+v[0]*f,y:185-v[1]*f,z:v[2]}}
function Gyroscope(){
  const {t}=useLanguage();
  const uid=useId();
  const [stage,setStage]=useState(3);
  const reduced=useReducedMotion();
  const [running,setRunning]=useState(false);
  const [time,setTime]=useState(0);
  const ref=useRef<HTMLDivElement>(null);
  const visible=useInView(ref,{amount:.2});
  useEffect(()=>{
    if(!running||!visible||reduced)return;
    let frame=0,start=0;
    const tick=(now:number)=>{if(!start)start=now;const p=Math.min((now-start)/1000,5);setTime(p);if(p<5)frame=requestAnimationFrame(tick);else setRunning(false)};
    frame=requestAnimationFrame(tick);return ()=>cancelAnimationFrame(frame);
  },[running,visible,reduced]);
  const perturb=running?Math.sin(time*3.8)*Math.exp(-time*.8)*.85:0;
  const phase=running?time*1.9:0;
  const specs=[{r:145,a:.18,b:.32},{r:111,a:1.16,b:-.5},{r:79,a:1.57,b:.2},{r:43,a:1.57,b:0}];
  const segments=specs.flatMap((s,j)=>Array.from({length:96},(_,i)=>{
    function pt(k:number){const a=k*Math.PI*2/96+(j===3?phase:0);return project(rotateY(rotateX([s.r*Math.cos(a),s.r*Math.sin(a),0],s.a+perturb*(j===0?1:j===1?-.64:j===2?.3:0)),s.b+perturb*(j===1?.7:0)))}
    const a=pt(i),b=pt(i+1);return {a,b,z:(a.z+b.z)/2,j,i};
  })).sort((a,b)=>a.z-b.z);
  const top=project([0,166,0]),bottom=project([0,-166,0]);
  const item=gyro[stage];
  const simulate=()=>{if(reduced)return;setTime(0);setRunning(true)};
  return <div ref={ref} className="mt-5">
    <div className="overflow-hidden border border-[#B9A37A]/20 bg-[#13241D]">
      <div className="flex items-center justify-between gap-2 border-b border-[#B9A37A]/15 px-4 py-3 sm:px-6"><span className="text-[10px] tracking-[.18em] text-[#E1C68E]">02 / STRATEGIC ALIGNMENT</span><button type="button" onClick={simulate} disabled={running||!!reduced} className="inline-flex min-h-11 items-center gap-2 border border-[#B9A37A]/35 px-3 text-sm text-[#F5F2EC] hover:bg-white/10 focus-visible:outline focus-visible:outline-2 disabled:opacity-60"><Play size={14}/>{t("模拟变化","Simulate change")}</button></div>
      <svg viewBox="0 0 480 370" className="block w-full" role="img" aria-label={t("三维坐标投影陀螺仪，外围环响应变化，中央战略轴保持稳定","Projected three-dimensional gyroscope with responsive outer rings and a stable strategic axis")}>
        <defs><radialGradient id={uid+"a"}><stop stopColor="#AC8650" stopOpacity=".22"/><stop offset="1" stopColor="#AC8650" stopOpacity="0"/></radialGradient></defs>
        <circle cx="240" cy="185" r="180" fill={`url(#${uid}a)`}/>
        <circle cx="240" cy="185" r="162" fill="none" stroke="#B9A37A" strokeOpacity=".2" strokeDasharray="2 6"/>
        <path d="M62 185H418M240 12V358" stroke="#B9A37A" strokeOpacity=".12"/>
        <ellipse cx="240" cy="334" rx="104" ry="15" fill="#0B1712"/>
        {segments.filter(s=>s.z<0).map(s=><line key={s.j+"-"+s.i} x1={s.a.x} y1={s.a.y} x2={s.b.x} y2={s.b.y} stroke={s.j===stage?"#A78B59":"#655942"} strokeWidth={s.j===3?9:5} strokeLinecap="round"/>)}
        <line x1={top.x} y1={top.y} x2={bottom.x} y2={bottom.y} stroke="#102119" strokeWidth="11" strokeLinecap="round"/>
        <line x1={top.x} y1={top.y} x2={bottom.x} y2={bottom.y} stroke={stage===3?"#F2D6A0":"#B9A37A"} strokeWidth="4" strokeLinecap="round"/>
        <circle cx="240" cy="185" r="13" fill="#E6C78F" stroke="#80613B" strokeWidth="3"/>
        {segments.filter(s=>s.z>=0).map(s=><line key={s.j+"-"+s.i} x1={s.a.x} y1={s.a.y} x2={s.b.x} y2={s.b.y} stroke={s.j===stage?(s.i%8<4?"#F2D7A2":"#C5A36A"):(s.i%8<4?"#A28A61":"#8B7451")} strokeWidth={s.j===3?10:s.j===stage?7:5} strokeLinecap="round"/>)}
        <circle cx={top.x} cy={top.y} r="5" fill="#F0D29C"/><circle cx={bottom.x} cy={bottom.y} r="5" fill="#F0D29C"/>
        <g fill="#E1C68E" fontSize="10" letterSpacing="1.3"><text x="24" y="27">X / Y / Z</text><text x="456" y="348" textAnchor="end">STRATEGIC AXIS</text></g>
      </svg>
      <div className="border-t border-[#B9A37A]/20 px-5 py-5 sm:px-6"><div className="flex justify-between gap-3"><span className="text-[10px] tracking-[.15em] text-[#E1C68E]">{running?t("校准中","CALIBRATING"):t("轴心稳定","AXIS ALIGNED")}</span><span className="text-xs text-[#E5E1D8]">{t("变化 · 反馈 · 校准","Change · feedback · alignment")}</span></div><div className="mt-3 h-0.5 bg-[#B9A37A]/20"><div className="h-full bg-[#D1B47D]" style={{width:running?Math.min(time/5*100,100)+"%":"100%"}}/></div></div>
    </div>
    <ModelSteps items={gyro} active={stage} onSelect={setStage}/>
    <div className="min-h-[120px] border-l border-[#B9A37A]/60 px-5 py-4"><h4 className="text-xl font-semibold text-[#F5E5C3]">{t(item.zh,item.en)}</h4><p className="mt-2 text-base leading-7 text-[#E5E1D8]">{t(item.descZh,item.descEn)}</p></div>
  </div>;
}
export default function DecisionModelsSection(){
  const {t}=useLanguage();
  return <section id="decision-models" className="overflow-hidden bg-[#172D24] py-14 text-[#F5F2EC] md:py-20">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <header className="border-b border-[#B9A37A]/40 pb-7">
        <p className="text-xs tracking-[.23em] text-[#E1C68E]">QIMEN STRATEGY FENG SHUI / DECISION FRAMEWORKS</p>
        <h2 className="mt-4 max-w-4xl text-4xl leading-tight text-[#F5E5C3] md:text-5xl" style={font}>{t("找准靶心，校准轴心。","Find the core. Align the axis.")}</h2>
        <p className="mt-4 max-w-4xl text-base leading-8 text-[#E5E1D8] md:text-lg">{t("事业、合作或企业经营出现卡点时，先找准真正需要解决的问题，再围绕目标调整行动。通过下方两个互动模型，了解启明遁甲如何梳理复杂问题。","When a career, partnership or business reaches a bottleneck, identify the real issue first, then adjust your actions around a clear objective. Explore how Qimen Strategy Feng Shui approaches complex decisions through the two interactive models below.")}</p>
      </header>
      <div className="mt-8 grid gap-9 lg:grid-cols-2 lg:gap-8">
        <article><p className="text-xs tracking-[.2em] text-[#E1C68E]">01 / {t("靶心理论","TARGET THEORY")}</p><h3 className="mt-4 text-3xl leading-tight lg:min-h-[84px] md:text-[2rem]" style={font}>{t("不是解决所有问题，而是找到决定全局的那个问题。","Find the question that determines the rest.")}</h3><p className="mt-2 text-sm leading-6 text-[#E1C68E]">{t("点击播放，或选择下方任一阶段。","Press Play or choose any stage below.")}</p><DynamicTarget/></article>
        <article><p className="text-xs tracking-[.2em] text-[#E1C68E]">02 / {t("陀螺仪理论","GYROSCOPE THEORY")}</p><h3 className="mt-4 text-3xl leading-tight lg:min-h-[84px] md:text-[2rem]" style={font}>{t("方向只是起点，稳定来自持续校准。","Direction is the start. Stability comes from calibration.")}</h3><p className="mt-2 text-sm leading-6 text-[#E1C68E]">{t("点击模拟变化，观察轴心如何保持稳定。","Simulate change to observe how the axis stays stable.")}</p><Gyroscope/></article>
      </div>
      <div className="mt-7 flex flex-col gap-5 border-t border-[#B9A37A]/40 pt-7 sm:flex-row sm:items-center sm:justify-between"><p className="font-serif text-xl leading-8 text-[#F5E5C3]">{t("靶心决定","The target defines priority. The axis defines stability.")}<span className="whitespace-nowrap">{t("优先级，","")}</span>{t("轴心决定","")}<span className="whitespace-nowrap">{t("稳定性。","")}</span></p><a href="#enquiry" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 bg-[#D1B47D] px-6 py-3 text-sm font-semibold text-[#172D24] transition-colors hover:bg-[#E1C68E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5E5C3]">{t("与黄老师探讨你的决策卡点","Discuss your decision with Master Qiming")} <span aria-hidden="true">→</span></a></div>
    </div>
  </section>;
}
