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
  {types:[["办公室","Office"],["店铺 / 餐饮","Retail / F&B"],["诊所 / 工作室","Clinic / Studio"],["工厂 / 企业总部","Factory / Headquarters"]],
   zones:[
     {zh:"入口接待",en:"Reception",icon:DoorOpen,grid:"col-start-1 col-span-1 row-start-3",descZh:"关注入口识别、接待空间与客户进入路线。",descEn:"Consider the entrance, reception and visitor arrival route."},
     {zh:"团队工位",en:"Team area",icon:Users,grid:"col-start-2 col-span-2 row-start-2 row-span-2",descZh:"关注团队工位、协作关系与日常运营动线。",descEn:"Consider workstations, collaboration and everyday circulation."},
     {zh:"管理者空间",en:"Leadership",icon:BriefcaseBusiness,grid:"col-start-1 col-span-2 row-start-1",descZh:"关注管理者办公位置、实际使用及沟通需求。",descEn:"Consider leadership work areas, practical use and communication."},
     {zh:"会议空间",en:"Meeting room",icon:Armchair,grid:"col-start-3 col-span-1 row-start-1",descZh:"关注会议布局、沟通及空间功能。",descEn:"Consider meeting layout, communication and room function."},
     {zh:"经营服务区",en:"Service area",icon:Store,grid:"col-start-1 col-span-1 row-start-2",descZh:"关注展示、服务流程及客户与员工的动线。",descEn:"Consider displays, service flow and customer and staff circulation."},
   ]},
];
const phases=[["选址 / 购置前","Before selection"],["装修 / 搬迁前","Before renovation / move"],["已入住 / 经营中","Currently occupied"],["扩张 / 重新布局","Expansion / reconfiguration"]];
const goals=[["评估整体格局","Assess overall layout"],["优化家具与动线","Review furniture & circulation"],["确定调整优先级","Prioritise adjustments"],["规划新空间","Plan a new space"]];
export default function SpatialExplorer(){
 const {t}=useLanguage();
 const [kind,setKind]=useState(1);
 const [property,setProperty]=useState<number|null>(null);
 const [zones,setZones]=useState<number[]>([]);
 const [focused,setFocused]=useState<number|null>(null);
 const [phase,setPhase]=useState<number|null>(null);
 const [goal,setGoal]=useState<number|null>(null);
 const [plan,setPlan]=useState<number|null>(null);
 const [context,setContext]=useState("");
 const current=spaces[kind];
 const change=(i:number)=>{if(kind!==i){setKind(i);setProperty(null);setZones([]);setFocused(null);}};
 const toggle=(i:number)=>{setFocused(i);setZones(old=>old.includes(i)?old.filter(x=>x!==i):[...old,i]);};
 const reset=()=>{setKind(1);setProperty(null);setZones([]);setFocused(null);setPhase(null);setGoal(null);setPlan(null);setContext("");};
 const kindText=kind===0?t("个人住宅风水布局","Residential Feng Shui Planning"):t("企业与商业空间风水布局","Business & Commercial Feng Shui");
 const propertyText=property===null?"":t(...(current.types[property] as [string,string]));
 const zoneText=zones.map(i=>t(current.zones[i].zh,current.zones[i].en)).join(t("、",", "));
 const phaseText=phase===null?"":t(...(phases[phase] as [string,string]));
 const goalText=goal===null?"":t(...(goals[goal] as [string,string]));
 const planText=plan===null?"":plan===0?t("已有平面图","Floor plan available"):t("暂时没有平面图","No floor plan yet");
 const message=[
  t("你好，启明遁甲，我希望咨询风水空间规划。","Hello Qimen Strategy Feng Shui, I would like to enquire about Feng Shui planning."),
  kindText, propertyText?t("物业类型：","Property: ")+propertyText:"",
  zoneText?t("关注区域：","Areas: ")+zoneText:"",
  phaseText?t("项目阶段：","Stage: ")+phaseText:"",
  goalText?t("主要需求：","Priority: ")+goalText:"",
  planText?t("平面图：","Floor plan: ")+planText:"",
  context.trim()?t("情况简述：","Context: ")+context.trim():"",
 ].filter(Boolean).join("\n");
 const ready=property!==null&&zones.length>0;
 const choiceClass=(on:boolean)=>`min-h-11 border px-3 py-2 text-sm leading-6 transition-colors ${on?"border-[#571C24] bg-[#571C24] font-semibold text-[#F4EFE5]":"border-[#B8B0A3] bg-[#FDFBF7] hover:border-[#6B5A40]"}`;
 return <section id="space-explorer" aria-labelledby="space-explorer-heading" className="scroll-mt-24 bg-[#F5F2EC] px-5 py-9 text-[#211D1B] sm:px-8 md:py-20">
  <div className="mx-auto max-w-6xl">
   <header className="mb-5 grid gap-3 border-b border-[#C9C3B8] pb-5 md:mb-8 md:grid-cols-[1.2fr_.8fr] md:items-end md:pb-8"><div><p className="text-xs font-semibold tracking-[.2em] text-[#6B5A40]">{t("空间探索器","THE SPACE EXPLORER")}</p><h2 id="space-explorer-heading" className="mt-2 font-serif text-[26px] leading-tight text-balance sm:text-4xl md:text-5xl">{t("每个空间，都有故事","Every space has a story.")}</h2></div><p className="text-[15px] text-[#55534F] md:text-base" style={{lineHeight:1.7}}>{t("选择空间类型，点击关注区域，整理你的空间规划需求。","Choose a space, explore the areas that matter and build your planning brief.")}</p></header>
   <div className="grid grid-cols-2 gap-2 border-b border-[#C9C3B8] pb-5">
   {[1,0].map(i=>{const item=i===1?["企业与商业空间","Business & commercial"]:["住宅空间","Residential"];const Icon=i===0?Home:Building2;return <button key={i} type="button" data-space-kind={i} aria-pressed={kind===i} onClick={()=>change(i)} className={`flex min-h-14 min-w-0 items-center justify-between gap-1 border px-2 py-2.5 text-left text-[13px] font-semibold leading-snug sm:min-h-16 sm:gap-2 sm:px-5 sm:text-base ${kind===i?"border-[#571C24] bg-[#571C24] text-[#F5F2EC]":"border-[#C9C3B8] bg-[#FDFBF7] text-[#202124] hover:border-[#6B5A40]"}`}><span className="flex min-w-0 items-center gap-1.5 sm:gap-2"><Icon size={18} className="shrink-0 sm:h-[21px] sm:w-[21px]"/><span className="min-w-0 break-words text-balance">{t(item[0],item[1])}</span></span>{kind===i&&<Check size={17} className="hidden shrink-0 sm:block" aria-hidden="true"/>}</button>})}
   </div>
   <div className="mt-7 grid gap-7 lg:grid-cols-[1.1fr_.9fr]">
    <div className="min-w-0 border border-[#C9C3B8] bg-[#E9E5DD] p-3 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C9C3B8] pb-4"><span className="text-xs font-semibold tracking-[.16em] text-[#6B5A40]">01 / {t("探索空间","EXPLORE THE SPACE")}</span><span className="text-xs text-[#55534F]">{t("已选择","Selected")} {zones.length}/5</span></div>
      <p className="mt-4 text-sm text-[#55534F]">{t("点击任意区域，可多选或再次点击取消。","Select any area. Choose multiple or click again to deselect.")}</p>
      <div data-space-floorplan="" className="mt-4 grid grid-cols-3 grid-rows-3 gap-1 border-[3px] border-[#211D1B] bg-[#211D1B] p-1 sm:gap-2 sm:p-2" role="group" aria-label={t("可交互的空间示意图","Interactive illustrative floor plan")}>
       {current.zones.map((z,i)=>{const Icon=z.icon;const active=zones.includes(i);return <button type="button" key={kind+"-"+i} data-space-zone={i} aria-pressed={active} onClick={()=>toggle(i)} className={`relative flex min-h-[88px] min-w-0 flex-col items-center justify-center gap-2 border p-1.5 text-center sm:p-2 transition-colors sm:min-h-[116px] ${z.grid} ${active?"border-[#C5A36A] bg-[#571C24] text-[#F5F2EC]":"border-[#B8B0A3] bg-[#FDFBF7] text-[#211D1B] hover:bg-[#E9E5DD]"}`}><Icon size={26} strokeWidth={1.4}/><span className="break-words text-[13px] font-semibold leading-tight text-balance sm:text-sm">{t(z.zh,z.en)}</span>{active&&<Check size={14} className="absolute right-1 top-1 text-[#D8C399]"/>}</button>})}
      </div>
      <div className="mt-3 flex justify-between gap-2 text-[11px] text-[#55534F]"><span>{t("概念示意 · 非实际户型","Illustrative plan · not an actual property")}</span><span>{t("非比例绘制","Not to scale")}</span></div>
      <div className="mt-5 min-h-[92px] border-l-2 border-[#571C24] bg-[#F5F2EC] p-4" aria-live="polite"><p className="text-sm font-semibold">{focused!==null?t(current.zones[focused].zh,current.zones[focused].en):t("从一个区域开始","Start with an area")}</p><p className="mt-2 text-sm leading-6 text-[#55534F]">{focused!==null?t(current.zones[focused].descZh,current.zones[focused].descEn):t("空间的用途、布局与实际条件，都是进一步咨询的出发点。","Use, layout and practical conditions are starting points for a focused consultation.")}</p></div>
    </div>
    <div className="min-w-0 space-y-6 border border-[#C9C3B8] bg-[#FDFBF7] p-5 sm:p-7">
      <p className="text-xs font-semibold tracking-[.16em] text-[#6B5A40]">02 / {t("完善项目需求","BUILD YOUR BRIEF")}</p>
      <fieldset><legend className="mb-3 text-sm font-semibold">{t("物业类型 *","Property type *")}</legend><div className="grid grid-cols-2 gap-2">{current.types.map((p,i)=><button key={i} type="button" data-space-property={i} aria-pressed={property===i} onClick={()=>setProperty(i)} className={choiceClass(property===i)}>{t(p[0],p[1])}</button>)}</div></fieldset>
      <fieldset><legend className="mb-3 text-sm font-semibold">{t("目前处于什么阶段？（选填）","Project stage (optional)")}</legend><div className="grid grid-cols-2 gap-2">{phases.map((p,i)=><button key={i} type="button" data-space-phase={i} aria-pressed={phase===i} onClick={()=>setPhase(phase===i?null:i)} className={choiceClass(phase===i)}>{t(p[0],p[1])}</button>)}</div></fieldset>
      <fieldset><legend className="mb-3 text-sm font-semibold">{t("最希望获得什么帮助？（选填）","Main priority (optional)")}</legend><div className="grid grid-cols-2 gap-2">{goals.map((p,i)=><button key={i} type="button" data-space-goal={i} aria-pressed={goal===i} onClick={()=>setGoal(goal===i?null:i)} className={choiceClass(goal===i)}>{t(p[0],p[1])}</button>)}</div></fieldset>
      <fieldset><legend className="mb-3 text-sm font-semibold">{t("是否已有平面图？（选填）","Do you have a floor plan? (optional)")}</legend><div className="grid grid-cols-2 gap-2">{[["已有","Available"],["暂时没有","Not yet"]].map((p,i)=><button key={i} type="button" data-space-plan={i} aria-pressed={plan===i} onClick={()=>setPlan(plan===i?null:i)} className={choiceClass(plan===i)}>{t(p[0],p[1])}</button>)}</div></fieldset>
    </div>
   </div>
   <div className="mt-7 grid gap-6 bg-[#211D1B] p-5 text-[#F5F2EC] sm:p-8 lg:grid-cols-[1fr_1fr] lg:gap-10">
    <div className="min-w-0"><p className="text-xs tracking-[.18em] text-[#D8C399]">03 / {t("你的空间需求摘要","YOUR SPACE BRIEF")}</p><h3 className="mt-4 font-serif text-2xl md:text-3xl">{kindText}</h3>
     <dl className="mt-5 space-y-3 border-y border-[#B9A37A]/30 py-5 text-sm leading-6" aria-live="polite">
      {[[t("物业类型","Property"),propertyText],[t("关注区域","Areas"),zoneText],[t("项目阶段","Stage"),phaseText],[t("主要需求","Priority"),goalText],[t("平面图","Floor plan"),planText]].map(([label,value],i)=><div key={i} className="grid grid-cols-[.75fr_1.25fr] gap-3"><dt className="text-[#D8C399]">{label}</dt><dd data-space-summary={i} className="min-w-0 break-words">{value||t("待沟通","To be discussed")}</dd></div>)}
     </dl>
     <button type="button" data-space-reset onClick={reset} className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm text-[#D8C399]"><RotateCcw size={15}/>{t("重新选择","Reset")}</button>
    </div>
    <div className="min-w-0 self-center">
      <label className="block text-sm font-medium">{t("补充说明（选填）","Additional context (optional)")}<textarea data-space-context rows={3} maxLength={400} value={context} onChange={e=>setContext(e.target.value)} className="mt-3 w-full resize-y border border-[#B9A37A]/60 bg-[#F5F2EC] p-3 text-base leading-6 text-[#202124] placeholder:text-[#66625C]" placeholder={t("例如：预计下月搬迁，希望先了解办公室布局。","For example: moving next month and reviewing the office layout.")}/></label>
      <p className="mt-2 text-right text-xs text-[#DAD6CE]">{context.length}/400</p>
      {ready?<a data-space-enquiry href={"https://wa.me/6589418791?text="+encodeURIComponent(message)} target="_blank" rel="noopener noreferrer" className="mt-4 flex min-h-12 w-full items-center justify-center gap-3 bg-[#B9A37A] px-4 py-3 text-sm font-semibold text-[#202124] hover:bg-[#DAD6CE]"><MessageCircle size={19}/>{t("通过 WhatsApp 沟通布局需求","Open planning enquiry in WhatsApp")}<ArrowUpRight size={16}/></a>:<button data-space-disabled type="button" disabled className="mt-4 min-h-12 w-full border border-[#B9A37A]/50 px-4 py-3 text-sm text-[#DAD6CE]">{t("请选择物业类型及至少一个区域","Choose a property type and at least one area")}</button>}
      <a href="https://wa.me/6589418791" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center text-sm text-[#D8C399] underline underline-offset-4">{t("或直接 WhatsApp 沟通","Or chat directly on WhatsApp")}</a>
      <p className="mt-2 text-xs leading-6 text-[#DAD6CE]">{t("以上是咨询需求整理，不是实际风水评估。填写内容不会由本网站提交或保存；打开 WhatsApp 后由你确认发送。请勿填写敏感资料。","This is an enquiry brief, not a Feng Shui assessment. The website does not submit or store these choices; you confirm sending in WhatsApp. Avoid sensitive details.")}</p>
    </div>
   </div>
  </div>
 </section>;
}
