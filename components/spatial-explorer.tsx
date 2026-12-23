"use client";

import { useState } from "react";
import { ArrowUpRight, Building2, Home, Check, MessageCircle, RotateCcw, DoorOpen, Sofa, BedDouble, CookingPot, Armchair, Users, BriefcaseBusiness, Store } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";

const spaces = [
  {types:[["HDB 组屋","HDB flat"],["公寓","Condominium"],["私人住宅","Landed home"],["其他住宅","Other residence"]],
   zones:[
     {zh:"入口",en:"Entrance",icon:DoorOpen,grid:"col-start-1 col-span-1 row-start-3",descZh:"关注主要出入口、进出动线及室内外空间衔接。",descEn:"Consider the main entrance, circulation and transition into the home."},
     {zh:"客厅",en:"Living room",icon:Sofa,grid:"col-start-2 col-span-2 row-start-2 row-span-2",descZh:"关注家庭活动、家具布置及日常使用需求。",descEn:"Consider family activities, furniture arrangement and daily use."},
     {zh:"卧室",en:"Bedroom",icon:BedDouble,grid:"col-start-1 col-span-2 row-start-1",descZh:"关注休息空间、床位布置及私密性。",descEn:"Consider the sleeping area, bed placement and privacy."},
     {zh:"厨房",en:"Kitchen",icon:CookingPot,grid:"col-start-3 col-span-1 row-start-1",descZh:"关注烹饪区、设施位置与实际操作动线。",descEn:"Consider cooking areas, fixtures and practical workflow."},
     {zh:"书房",en:"Study",icon:Armchair,grid:"col-start-1 col-span-1 row-start-2",descZh:"关注工作学习位置、家具及空间使用。",descEn:"Consider work and study positions, furniture and use of space."},
   ]},
  {types:[["办公室","Office"],["店铺 / 餐饮","Retail / F&B"],["诊所 / 工作室","Clinic / Studio"],["工厂","Factory"],["仓库","Warehouse"],["企业总部","Headquarters"]],
   zones:[
     {zh:"入口接待",en:"Reception",icon:DoorOpen,grid:"col-start-1 col-span-1 row-start-3",descZh:"关注入口识别、接待空间与客户进入路线。",descEn:"Consider the entrance, reception and visitor arrival route."},
     {zh:"团队工位",en:"Team area",icon:Users,grid:"col-start-2 col-span-2 row-start-2 row-span-2",descZh:"关注团队工位、协作关系与日常运营动线。",descEn:"Consider workstations, collaboration and everyday circulation."},
     {zh:"管理者空间",en:"Leadership",icon:BriefcaseBusiness,grid:"col-start-1 col-span-2 row-start-1",descZh:"关注管理者办公位置、实际使用及沟通需求。",descEn:"Consider leadership work areas, practical use and communication."},
     {zh:"会议空间",en:"Meeting room",icon:Armchair,grid:"col-start-3 col-span-1 row-start-1",descZh:"关注会议布局、沟通及空间功能。",descEn:"Consider meeting layout, communication and room function."},
     {zh:"经营服务区",en:"Service area",icon:Store,grid:"col-start-1 col-span-1 row-start-2",descZh:"关注展示、服务流程及客户与员工的动线。",descEn:"Consider displays, service flow and customer and staff circulation."},
   ]},
];
const industrialZones=[
 {zh:"主入口 / 装卸",en:"Entrance / loading",icon:DoorOpen,grid:"col-start-1 col-span-1 row-start-3",descZh:"了解车辆、人员及装卸进出动线。",descEn:"Review vehicle access, people and loading circulation."},
 {zh:"生产 / 仓储区",en:"Production / storage",icon:Store,grid:"col-start-2 col-span-2 row-start-2 row-span-2",descZh:"了解主要生产或仓储空间、设备与货物流向。",descEn:"Review production or storage areas, equipment and goods movement."},
 {zh:"管理与办公区",en:"Management / office",icon:BriefcaseBusiness,grid:"col-start-1 col-span-2 row-start-1",descZh:"了解管理者工作位置、行政办公及沟通需求。",descEn:"Review management workspaces, administration and communication needs."},
 {zh:"设备与设施",en:"Equipment",icon:Home,grid:"col-start-3 col-span-1 row-start-1",descZh:"了解设备区域与实际使用需求。",descEn:"Review equipment areas and practical operational needs."},
 {zh:"物流通道",en:"Logistics flow",icon:Users,grid:"col-start-1 col-span-1 row-start-2",descZh:"了解物流、人员与日常运营动线。",descEn:"Review logistics, staff and everyday operational circulation."},
];
const retailZones=[
 {zh:"入口与接待",en:"Entrance / reception",icon:DoorOpen,grid:"col-start-1 col-span-1 row-start-3",descZh:"关注客户进入路线及入口识别。",descEn:"Review customer arrival and entrance visibility."},
 {zh:"顾客活动区",en:"Customer area",icon:Users,grid:"col-start-2 col-span-2 row-start-2 row-span-2",descZh:"关注客户活动、陈列及服务动线。",descEn:"Review customer movement, displays and service flow."},
 {zh:"经营服务区",en:"Service area",icon:Store,grid:"col-start-1 col-span-2 row-start-1",descZh:"关注经营服务区的布置及实际使用。",descEn:"Review the arrangement and practical use of the service area."},
 {zh:"后勤 / 准备区",en:"Back-of-house",icon:CookingPot,grid:"col-start-3 col-span-1 row-start-1",descZh:"关注后勤空间及工作流程。",descEn:"Review support areas and workflow."},
 {zh:"管理与收银区",en:"Management / checkout",icon:BriefcaseBusiness,grid:"col-start-1 col-span-1 row-start-2",descZh:"关注管理、结算与客户服务位置。",descEn:"Review management, checkout and customer service positions."},
];
const zoneType=(kind:number,property:number|null)=>kind===1&&(property===3||property===4)?"industrial":kind===1&&(property===1||property===2)?"retail":"standard";
const phases=[[["选房 / 购置前","Before purchase"],["装修 / 搬家前","Before renovation / move"],["已经入住","Currently living here"],["重新布局","Reconfiguration"]],[["选址 / 签约前","Before lease / selection"],["装修 / 搬迁前","Before renovation / move"],["经营中","Currently operating"],["扩张 / 重新布局","Expansion / reconfiguration"]]];
const goals=[[["评估整体格局","Assess overall layout"],["改善居住空间","Review living spaces"],["确定调整优先级","Prioritise adjustments"],["规划新居","Plan a new home"]],[["评估整体格局","Assess overall layout"],["优化办公与客户动线","Review office and visitor flow"],["梳理经营空间卡点","Review operational bottlenecks"],["规划新经营场所","Plan new premises"]]];
export default function SpatialExplorer(){
 const {t}=useLanguage();
 const [kind,setKind]=useState(0);
 const [property,setProperty]=useState<number|null>(null);
 const [zones,setZones]=useState<number[]>([]);
 const [focused,setFocused]=useState<number|null>(null);
 const [phase,setPhase]=useState<number|null>(null);
 const [goal,setGoal]=useState<number|null>(null);
 const [plan,setPlan]=useState<number|null>(null);
 const [context,setContext]=useState("");
 const [advanced,setAdvanced]=useState(false);
 const current=spaces[kind];
 const mode=zoneType(kind,property);
 const currentZones=mode==="industrial"?industrialZones:mode==="retail"?retailZones:current.zones;
 const chooseProperty=(i:number)=>{const next=property===i?null:i;if(zoneType(kind,next)!==mode){setZones([]);setFocused(null);}setProperty(next);};
 const change=(i:number)=>{if(kind!==i){setKind(i);reset();}};
 const toggle=(i:number)=>{setFocused(i);setZones(old=>old.includes(i)?old.filter(x=>x!==i):[...old,i]);};
 const reset=()=>{setProperty(null);setZones([]);setFocused(null);setPhase(null);setGoal(null);setPlan(null);setContext("");setAdvanced(false);};
 const kindText=kind===0?t("个人住宅风水布局","Residential Feng Shui Planning"):t("企业与商业空间风水布局","Business & Commercial Feng Shui");
 const propertyText=property===null?"":t(...(current.types[property] as [string,string]));
 const zoneText=zones.map(i=>t(currentZones[i].zh,currentZones[i].en)).join(t("、",", "));
 const phaseText=phase===null?"":t(...(phases[kind][phase] as [string,string]));
 const goalText=goal===null?"":t(...(goals[kind][goal] as [string,string]));
 const planText=plan===null?"":plan===0?t("已有平面图","Floor plan available"):t("暂时没有平面图","No floor plan yet");
 const message=[
  t("黄老师您好，我通过官网空间规划页面了解到启明遁甲，希望咨询风水布局。","Hello Master Qiming, I found Qiming Dunjia through your website space planning page and would like to enquire about Feng Shui."),
  kindText, propertyText?t("物业类型：","Property: ")+propertyText:"",
  zoneText?t("关注区域：","Areas: ")+zoneText:"",
  phaseText?t("项目阶段：","Stage: ")+phaseText:"",
  goalText?t("主要需求：","Priority: ")+goalText:"",
  planText?t("平面图：","Floor plan: ")+planText:"",
  context.trim()?t("情况简述：","Context: ")+context.trim():"",
 ].filter(Boolean).join("\n");

 const choiceClass=(on:boolean)=>`min-h-11 border px-3 py-2 text-sm leading-6 transition-colors ${on?"border-[var(--space-accent)] bg-[var(--space-accent)] text-[var(--brand-warm-white)] font-semibold":"border-[var(--brand-stone)] bg-[#FDFBF7] hover:border-[var(--brand-bronze)]"}`;
 return <section id="space-explorer" aria-labelledby="space-explorer-heading" className={`scroll-mt-24 bg-[var(--brand-paper)] px-5 py-12 text-[var(--brand-ink)] sm:px-8 md:py-16 ${kind===1?"[--space-accent:var(--brand-wine)]":"[--space-accent:var(--brand-forest)]"}`}>
  <div className="mx-auto max-w-6xl">
   <header className="mb-6 grid gap-4 border-b border-[var(--brand-stone)] pb-6 md:grid-cols-[1.2fr_.8fr] md:items-end"><div><p className="text-xs font-semibold tracking-[.2em] text-[var(--brand-bronze)]">SPACE PLANNING</p><h2 id="space-explorer-heading" className="mt-4 font-serif text-4xl leading-tight md:text-5xl">{t("从你的空间开始","Start with your space")}</h2></div><p className="text-sm leading-7 text-[var(--brand-body)] md:text-base">{t("选择住宅或企业空间，点击你关注的区域（选填），也可以直接预约黄老师。","Choose a home or business space, select any areas (optional), or book directly with Master Qiming.")}</p></header>
   <div className="grid grid-cols-2 gap-2 border-b border-[var(--brand-stone)] pb-5">
   {[["住宅空间","Residential"],["企业与商业空间","Business & commercial"]].map((item,i)=>{const Icon=i===0?Home:Building2;return <button key={i} type="button" data-space-kind={i} aria-pressed={kind===i} onClick={()=>change(i)} className={`flex min-h-16 items-center justify-between gap-2 border px-3 py-3 text-left text-sm font-semibold sm:px-5 sm:text-base ${kind===i?"border-[var(--space-accent)] bg-[var(--space-accent)] text-[var(--brand-paper)]":"border-[var(--brand-stone)] bg-[#FDFBF7] text-[var(--brand-ink)] hover:border-[var(--brand-bronze)]"}`}><span className="flex items-center gap-2"><Icon size={21} className="shrink-0"/>{t(item[0],item[1])}</span>{kind===i&&<Check size={17} className="shrink-0"/>}</button>})}
   </div>
   <div className="mt-5 grid items-start gap-5 lg:grid-cols-[1.05fr_.95fr]">
    <div className="min-w-0 border border-[var(--brand-stone)] bg-[#EDE9E0] p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--brand-stone)] pb-4"><span className="text-xs font-semibold tracking-[.16em] text-[var(--brand-bronze)]">{t("关注区域（选填）","AREAS OF INTEREST (OPTIONAL)")}</span><span className="text-xs text-[var(--brand-body)]" aria-live="polite">{t("已选择","Selected")} {zones.length}/5</span></div>
      <p className="mt-4 text-sm text-[var(--brand-body)]">{t("点击任意区域，可多选或再次点击取消。","Select any area. Choose multiple or click again to deselect.")}</p>
      <div className="mt-4 grid grid-cols-3 grid-rows-3 gap-1 border-2 border-[var(--space-accent)] bg-[var(--space-accent)] p-1 sm:gap-1.5 sm:p-1.5" role="group" aria-label={t("可交互的空间示意图","Interactive illustrative floor plan")}>
       {currentZones.map((z,i)=>{const Icon=z.icon;const active=zones.includes(i);return <button type="button" key={kind+"-"+i} data-space-zone={i} aria-pressed={active} onClick={()=>toggle(i)} className={`relative flex min-h-[76px] min-w-0 flex-col items-center justify-center gap-2 border p-2 text-center transition-colors sm:min-h-[108px] ${z.grid} ${active?"border-[var(--brand-gold)] bg-[var(--space-accent)] text-[var(--brand-warm-white)]":"border-[var(--brand-stone)] bg-[#FDFBF7] text-[var(--space-accent)] hover:bg-[#EDE9E0]"}`}><Icon size={26} strokeWidth={1.4}/><span className="break-words text-xs font-semibold leading-tight sm:text-sm">{t(z.zh,z.en)}</span>{active&&<Check size={14} className="absolute right-1 top-1 text-[var(--brand-gold-light)]"/>}</button>})}
      </div>
      <div className="mt-3 flex justify-between gap-2 text-[11px] text-[var(--brand-body)]"><span>{t("概念示意 · 非实际户型","Illustrative plan · not an actual property")}</span><span>{t("非比例绘制","Not to scale")}</span></div>
      <div className="mt-4 min-h-[80px] border-l-2 border-[var(--brand-bronze)] bg-[var(--brand-paper)] p-4" aria-live="polite"><p className="text-sm font-semibold">{focused!==null?t(currentZones[focused].zh,currentZones[focused].en):t("从一个区域开始","Start with an area")}</p><p className="mt-2 text-sm leading-6 text-[var(--brand-body)]">{focused!==null?t(currentZones[focused].descZh,currentZones[focused].descEn):t("空间的用途、布局与实际条件，都是进一步咨询的出发点。","Use, layout and practical conditions are starting points for a focused consultation.")}</p></div>
    </div>
    <div className="min-w-0 space-y-4 border border-[var(--brand-stone)] bg-[#FDFBF7] p-5 sm:p-7">
      <p className="text-xs font-semibold tracking-[.16em] text-[var(--brand-bronze)]">{t("告诉我们你的需求","YOUR SPACE REQUIREMENTS")}</p>
      <fieldset><legend className="mb-3 text-sm font-semibold">{t("物业类型（选填）","Property type (optional)")}</legend><div className="grid grid-cols-2 gap-2">{current.types.map((p,i)=><button key={i} type="button" data-space-property={i} aria-pressed={property===i} onClick={()=>chooseProperty(i)} className={choiceClass(property===i)}>{t(p[0],p[1])}</button>)}</div></fieldset>
   <div className="mt-4 border border-[var(--space-accent)] bg-[var(--space-accent)] p-4 text-[var(--brand-warm-white)] sm:p-5">
    <div className="min-w-0"><p className="text-xs tracking-[.18em] text-[var(--brand-gold-light)]">{t("你的空间需求","YOUR SPACE BRIEF")}</p><h3 className="mt-2 font-serif text-xl md:text-2xl">{kindText}</h3>
      <a data-space-enquiry data-conversion="enquiry_whatsapp" href={"https://wa.me/6589418791?text="+encodeURIComponent(message)} target="_blank" rel="noopener noreferrer" className="mt-4 flex min-h-12 w-full items-center justify-center gap-3 bg-[var(--brand-gold)] px-4 py-3 text-center text-sm font-semibold text-[var(--brand-ink)] hover:bg-[var(--brand-gold-light)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"><MessageCircle size={19} className="shrink-0"/>{t("WhatsApp 预约风水咨询","Book a Feng Shui consultation on WhatsApp")}<ArrowUpRight size={16} className="shrink-0"/></a>
     <dl className="mt-3 space-y-1 text-sm leading-6" aria-live="polite">
      {[[t("物业类型","Property"),propertyText],[t("关注区域","Areas"),zoneText],[t("项目阶段","Stage"),phaseText],[t("主要需求","Priority"),goalText],[t("平面图","Floor plan"),planText]].map(([label,value],i)=>value?<div key={i} className="grid grid-cols-[.75fr_1.25fr] gap-3"><dt className="text-[var(--brand-gold-light)]">{label}</dt><dd data-space-summary={i} className="min-w-0 break-words">{value}</dd></div>:null)}
     </dl>
     {(property!==null||zones.length>0||phase!==null||goal!==null||plan!==null||context.length>0)&&<button type="button" data-space-reset onClick={reset} className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm text-[var(--brand-gold-light)]"><RotateCcw size={15}/>{t("重新选择","Reset")}</button>}

    </div>
    <div className="min-w-0">



      <p className="mt-2 text-xs leading-6 text-[var(--brand-warm-white)]">{t("此处仅整理咨询需求，填写内容不会在网站提交或保存；在 WhatsApp 确认后发送。请勿填写敏感资料。","This brief is not submitted or stored by the website. Confirm sending in WhatsApp. Avoid sensitive details.")}</p>
    </div>
   </div>
      <div className="border-t border-[var(--brand-stone)] pt-2">
        <button type="button" aria-expanded={advanced} aria-controls="space-extra" onClick={()=>setAdvanced(v=>!v)} className="flex min-h-11 w-full items-center justify-between gap-3 text-left text-sm font-semibold text-[var(--brand-bronze)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">{t("补充项目需求（选填）","Add project details (optional)")}<span aria-hidden="true" className="text-xl">{advanced?"−":"+"}</span></button>
        <div id="space-extra" hidden={!advanced} className="space-y-5 pt-2">
      <fieldset><legend className="mb-3 text-sm font-semibold">{t("目前处于什么阶段？（选填）","Project stage (optional)")}</legend><div className="grid grid-cols-2 gap-2">{phases[kind].map((p,i)=><button key={i} type="button" data-space-phase={i} aria-pressed={phase===i} onClick={()=>setPhase(phase===i?null:i)} className={choiceClass(phase===i)}>{t(p[0],p[1])}</button>)}</div></fieldset>
      <fieldset><legend className="mb-3 text-sm font-semibold">{t("最希望获得什么帮助？（选填）","Main priority (optional)")}</legend><div className="grid grid-cols-2 gap-2">{goals[kind].map((p,i)=><button key={i} type="button" data-space-goal={i} aria-pressed={goal===i} onClick={()=>setGoal(goal===i?null:i)} className={choiceClass(goal===i)}>{t(p[0],p[1])}</button>)}</div></fieldset>
      <fieldset><legend className="mb-3 text-sm font-semibold">{t("是否已有平面图？（选填）","Do you have a floor plan? (optional)")}</legend><div className="grid grid-cols-2 gap-2">{[["已有","Available"],["暂时没有","Not yet"]].map((p,i)=><button key={i} type="button" data-space-plan={i} aria-pressed={plan===i} onClick={()=>setPlan(plan===i?null:i)} className={choiceClass(plan===i)}>{t(p[0],p[1])}</button>)}</div></fieldset>
      <label className="block text-sm font-medium">{t("补充说明（选填）","Additional context (optional)")}<textarea data-space-context rows={2} maxLength={400} value={context} onChange={e=>setContext(e.target.value)} className="mt-3 w-full resize-y border border-[var(--brand-champagne)]/60 bg-[var(--brand-paper)] p-3 text-base leading-6 text-[var(--brand-ink)] placeholder:text-[#66625C]" placeholder={kind===0?t("例如：准备搬新家，希望了解卧室和客厅布局。","For example: moving home and reviewing bedroom and living room layouts."):t("例如：办公室即将搬迁，希望了解管理者位置和客户动线。","For example: moving office and reviewing leadership positions and visitor flow.")}/></label>
      <p className="mt-2 text-right text-xs text-[var(--brand-body)]">{context.length}/400</p>
        </div>
      </div>


    </div>
   </div>
  </div>
 </section>;
}
