"use client";
import { useState } from "react";
import { ArrowUpRight, Check, Compass, RotateCcw, MessageCircle } from "lucide-react";

type Lang = "zh" | "en";
type Pair = [string,string];
type Zone = {title:Pair; detail:Pair; x:number;y:number;w:number;h:number; color:string};
type Scene = {name:Pair; zones:Zone[]; goals:Pair[]; service:string};
const scenes: Scene[] = [
  {name:["办公室","Office"], service:"commercial-feng-shui",zones:[
    {title:["接待与入口","Reception & entry"],detail:["观察入口是否清晰，访客能否自然找到接待处，避免主要通道拥堵。","Look at how easily visitors find reception and whether circulation is clear."],x:7,y:59,w:36,h:32,color:"#EADBC6"},
    {title:["管理层办公室","Leadership office"],detail:["关注管理者位置、背后环境、视线及干扰来源，并结合实际坐向判断。","Review the leadership position, surroundings, sightlines and distractions with verified orientation."],x:7,y:9,w:36,h:41,color:"#DDD1B1"},
    {title:["员工工作区","Team work area"],detail:["关注座位密度、协作、安静工作区以及人与人的动线关系。","Consider seating density, collaboration, focus and movement between workstations."],x:52,y:9,w:41,h:82,color:"#D9E0D2"}],goals:[["团队协作","Team collaboration"],["客户接待","Client reception"],["管理层工作环境","Leadership environment"],["搬迁与选址","Moving or site selection"]]},
  {name:["工厂","Factory"], service:"commercial-feng-shui",zones:[
    {title:["装卸与入口","Loading & entry"],detail:["核查人车出入口、物流路径与安全分隔。现场评估应尊重消防及工程规范。","Review vehicle and pedestrian access, logistics routes and safe separation. Site advice must respect fire and engineering requirements."],x:6,y:67,w:36,h:24,color:"#EADBC6"},
    {title:["生产区","Production"],detail:["结合设备、原料与成品流向，观察生产动线及空间约束。","Assess the relationship between equipment, materials, finished goods and operating constraints."],x:6,y:9,w:58,h:50,color:"#D9E0D2"},
    {title:["仓储与管理区","Storage & administration"],detail:["观察仓储与管理区的功能关系，避免不同流线造成干扰。","Review the relationship between storage and administration, and avoid conflicting movement routes."],x:73,y:9,w:21,h:82,color:"#DDD1B1"}],goals:[["生产物流","Production & logistics"],["管理空间","Management space"],["扩建及搬迁","Expansion or relocation"],["整体布局","Overall layout"]]},
  {name:["商铺","Retail"],service:"commercial-feng-shui",zones:[
    {title:["店铺入口","Storefront"],detail:["观察店面开口、可见性以及进店后顾客的第一印象。","Review visibility, storefront access and the first impression on arrival."],x:8,y:67,w:84,h:24,color:"#EADBC6"},
    {title:["陈列与顾客动线","Display & customer flow"],detail:["观察顾客能否顺畅浏览，避免陈列遮挡通道，兼顾实际经营模式。","Consider display visibility and unobstructed browsing, in line with the business model."],x:8,y:9,w:57,h:49,color:"#D9E0D2"},
    {title:["收银服务区","Checkout & service"],detail:["留意收银位置、排队空间、员工操作及顾客离场路线。","Review checkout position, queue space, staff operations and customer exit routes."],x:74,y:9,w:18,h:49,color:"#DDD1B1"}],goals:[["店面选址","Site selection"],["顾客动线","Customer flow"],["收银与陈列","Checkout & displays"],["新店规划","New store planning"]]},
  {name:["住宅","Home"],service:"feng-shui-planning",zones:[
    {title:["玄关与客厅","Entry & living"],detail:["观察进门视线、自然光、通风及家庭日常活动动线。","Review entry sightlines, natural light, ventilation and everyday family circulation."],x:7,y:49,w:53,h:42,color:"#EADBC6"},
    {title:["卧室","Bedroom"],detail:["关注休息空间的安静、私密、床位与实际环境，而非只凭单一方位判断。","Consider quiet, privacy, bed position and actual surroundings rather than direction alone."],x:7,y:9,w:53,h:31,color:"#DDD1B1"},
    {title:["厨房与功能区","Kitchen & utilities"],detail:["观察动线、通风、清洁和功能区关系，兼顾实用性及安全。","Review circulation, ventilation, hygiene and functional relationships while keeping safety in mind."],x:69,y:9,w:24,h:82,color:"#D9E0D2"}],goals:[["居住舒适","Comfort"],["休息与空间秩序","Rest & organisation"],["装修布局","Renovation layout"],["购房或搬家","Buying or moving"]]}
];
const directions=["N","NE","E","SE","S","SW","W","NW"];
const palaceLabels=["N","NE","E","SE","S","SW","W","NW"];
const zhDirections=["北","东北","东","东南","南","西南","西","西北"];
export default function FengShuiLab({lang}: {lang:Lang}) {
  const en=lang==="en",tr=(zh:string,english:string)=>en?english:zh, pick=(p:Pair)=>p[en?1:0];
  const [sceneIndex,setSceneIndex]=useState(0);
  const [active,setActive]=useState(-1);
  const [seen,setSeen]=useState<number[]>([]);
  const [angle,setAngle]=useState(0);
  const [showCompass,setShowCompass]=useState(true);
  const [goal,setGoal]=useState(-1);
  const scene=scenes[sceneIndex];
  function selectScene(index:number){setSceneIndex(index);setActive(-1);setSeen([]);setGoal(-1);setAngle(0);window.gtag?.("event","feng_shui_explorer_scene",{space_type:scenes[index].name[1],page_language:lang});}
  function explore(index:number){setActive(index);if(seen.includes(index))return;const next=[...seen,index];setSeen(next);if(next.length===3)window.gtag?.("event","feng_shui_explorer_complete",{space_type:scene.name[1],page_language:lang});}
  function reset(){selectScene(sceneIndex);setShowCompass(true);}
  const directionIndex=Math.round(angle/45)%8;
  const selectedGoal=goal<0?tr("希望了解专业评估","Interested in a professional assessment"):pick(scene.goals[goal]);
  const message=tr("您好黄老师，我体验了启明遁甲风水空间探索，希望咨询"+pick(scene.name)+"风水。关注重点："+selectedGoal+"。请问如何预约专业评估？（来源：官网风水空间探索）","Hello Master Qiming, I tried the Qimen Feng Shui Explorer and would like to enquire about "+pick(scene.name)+" Feng Shui. My focus: "+selectedGoal+". How can I arrange a professional assessment? (Source: Website Feng Shui Explorer)");
  const wa="https://wa.me/6589418791?text="+encodeURIComponent(message);
  return <div className="min-h-screen bg-[#F6F2EA] text-[#292520]">
    <header className="bg-[#711e30] text-[#fff8eb]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-5">
        <a href={"/"+lang} className="text-sm font-semibold">{tr("启明遁甲","Qimen Strategy Feng Shui")}</a>
        <nav className="flex items-center gap-5 text-sm"><a href={"/"+lang} className="underline underline-offset-4">{tr("官网首页","Home")}</a><a href={en?"/zh/feng-shui-lab":"/en/feng-shui-lab"} className="rounded border border-[#ead8b6] px-3 py-2">{en?"中文":"English"}</a></nav>
      </div>
    </header>
    <main className="mx-auto max-w-6xl px-4 pb-14 pt-9 sm:px-7 sm:pt-14">
      <h1 className="max-w-4xl font-serif text-4xl font-semibold leading-tight text-[#711e30] sm:text-5xl">{tr("互动体验风水空间规划","Interactive Feng Shui space planning")}</h1>
      <p className="mt-4 max-w-3xl text-base leading-7 text-[#63594e]">{tr("选择一种空间，旋转罗盘，探索三个关键区域。了解专业风水评估通常会关注什么。无需登录或上传个人图纸。","Choose a space, rotate the compass and explore three key areas. See what a professional Feng Shui assessment considers—no sign-in or personal floor plan required.")}</p>
      <div className="mt-7 grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label={tr("选择空间","Select a space")}>
        {scenes.map((s,i)=><button type="button" key={i} aria-pressed={sceneIndex===i} onClick={()=>selectScene(i)} className={"min-h-12 rounded-lg border px-4 py-3 font-semibold transition "+(sceneIndex===i?"border-[#711e30] bg-[#711e30] text-white":"border-[#ccbda8] bg-white hover:border-[#711e30]")}>{pick(s.name)}</button>)}
      </div>
      <div className="mt-5 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <section className="min-w-0 rounded-2xl border border-[#ded2bf] bg-white p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="font-serif text-2xl font-semibold">{pick(scene.name)}{tr("示意图"," sample plan")}</h2><button type="button" onClick={reset} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#ded2bf] px-3 text-sm"><RotateCcw size={16}/>{tr("重置空间模型","Reset space model")}</button></div>
          <div className="mt-4 flex items-center justify-between gap-2"><span className="text-sm font-medium">{tr("已探索","Explored")} {seen.length}/3</span><span className="text-xs text-[#75685a]">{tr("示意图 · 非真实户型","Illustrative plan only")}</span></div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#eee6db]" role="progressbar" aria-label={tr("探索进度","Exploration progress")} aria-valuenow={seen.length} aria-valuemin={0} aria-valuemax={3}><div className="h-full bg-[#711e30] transition-all" style={{width:seen.length/3*100+"%"}}/></div>
          <div className="relative mt-4 aspect-[5/4] overflow-hidden rounded-lg border-[5px] border-[#493e34] bg-[#f3eadc] sm:aspect-[5/3]">
            {scene.zones.map((z,i)=><button type="button" key={sceneIndex+"-"+i} aria-pressed={active===i} onClick={()=>explore(i)} className={"absolute flex flex-col items-center justify-center gap-1 rounded-sm border p-1 text-center text-[11px] font-semibold leading-tight transition focus-visible:outline focus-visible:outline-4 focus-visible:outline-[#711e30] sm:text-sm "+(active===i?"border-[#711e30] ring-2 ring-[#711e30]":"border-[#9d907c] hover:border-[#711e30]")} style={{left:z.x+"%",top:z.y+"%",width:z.w+"%",height:z.h+"%",background:z.color}}><span className={"flex size-6 items-center justify-center rounded-full text-xs "+(seen.includes(i)?"bg-[#326249] text-white":"bg-[#711e30] text-white")}>{seen.includes(i)?<Check size={14}/>:i+1}</span>{pick(z.title)}</button>)}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">{showCompass&&<div className="relative size-[45%] max-h-[75%] aspect-square rounded-full border-2 border-[#9c6d39]/65 bg-white/10 text-[#711e30]" style={{transform:"rotate("+angle+"deg)"}}>{directions.map((d,i)=><span key={d} className="absolute text-[10px] font-bold sm:text-xs" style={{left:50+43*Math.sin(i*Math.PI/4)+"%",top:50-43*Math.cos(i*Math.PI/4)+"%",transform:"translate(-50%, -50%) rotate("+(-angle)+"deg)"}}>{en?palaceLabels[i]:zhDirections[i]}</span>)}<span className="absolute left-1/2 top-1/2 h-[78%] w-px -translate-x-1/2 -translate-y-1/2 bg-[#9c6d39]/50"/><span className="absolute left-1/2 top-1/2 h-px w-[78%] -translate-x-1/2 -translate-y-1/2 bg-[#9c6d39]/50"/><span className="absolute left-1/2 top-[14%] -translate-x-1/2 text-[#711e30]">▲</span></div>}</div>
          </div>
          <div className="mt-5 rounded-xl bg-[#F6F2EA] p-4">
            <label htmlFor="lab-angle" className="flex items-center justify-between gap-2 text-sm font-semibold"><span className="inline-flex items-center gap-2"><Compass size={19}/>{tr("旋转示意北向","Rotate example north")}</span><output>{angle}° · {en?directions[directionIndex]:zhDirections[directionIndex]}</output></label>
            <input id="lab-angle" className="mt-3 w-full accent-[#711e30]" type="range" min="0" max="359" value={angle} onChange={e=>setAngle(Number(e.target.value))}/>
            <label className="mt-3 flex items-center gap-2 text-sm"><input type="checkbox" className="size-5 accent-[#711e30]" checked={showCompass} onChange={e=>setShowCompass(e.target.checked)}/>{tr("显示方位示意","Show compass overlay")}</label>
          </div>
        </section>
        <section className="min-w-0 rounded-2xl border border-[#ded2bf] bg-white p-5 sm:p-6">
          <h2 className="font-serif text-2xl font-semibold text-[#711e30]">{tr("观察与发现","Observe & discover")}</h2><p className="mt-2 text-sm leading-6 text-[#63594e]">{tr("点击平面图中的区域，或在下方选择。","Select an area on the floor plan or use the list below.")}</p>
          <div className="mt-4 space-y-2">{scene.zones.map((z,i)=><button type="button" key={i} onClick={()=>explore(i)} aria-pressed={active===i} className={"flex min-h-12 w-full items-center justify-between gap-3 rounded-lg border px-3 py-3 text-left text-sm font-semibold "+(active===i?"border-[#711e30] bg-[#f9efeb]":"border-[#ded2bf]")}>{pick(z.title)}{seen.includes(i)?<Check className="text-[#326249]" size={18}/>:<ArrowUpRight size={17}/>}</button>)}</div>
          <div aria-live="polite" className="mt-4 min-h-[106px] rounded-xl bg-[#F6F2EA] p-4 text-sm leading-7">{active<0?tr("从任意一个区域开始，逐步了解专业评估的思路。","Start with any area to discover the thinking behind a professional assessment."):pick(scene.zones[active].detail)}{seen.length===3&&<p className="mt-2 font-semibold text-[#326249]">{tr("三个区域全部探索完成！","All three areas explored!")}</p>}</div>
          <h3 className="mt-6 font-serif text-xl font-semibold">{tr("您最希望改善什么？","What would you like to improve?")}</h3>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label={tr("咨询重点","Consultation focus")}>{scene.goals.map((g,i)=><button key={i} type="button" aria-pressed={goal===i} onClick={()=>setGoal(i)} className={"min-h-11 rounded-full border px-3 py-2 text-sm "+(goal===i?"border-[#711e30] bg-[#711e30] text-white":"border-[#ded2bf]")}>{pick(g)}</button>)}</div>
          <a href={wa} data-conversion={scene.service==="commercial-feng-shui"?"feng_shui_explorer_commercial":"feng_shui_explorer_residential"} target="_blank" rel="noopener noreferrer" className="mt-5 flex min-h-13 items-center justify-center gap-2 rounded-lg bg-[#711e30] px-4 py-4 text-center font-semibold text-white hover:bg-[#8b2940]"><MessageCircle size={20}/>{tr("WhatsApp 咨询风水评估","Enquire about a Feng Shui assessment")}</a>
          <p className="mt-2 text-xs leading-5 text-[#75685a]">{tr("点击后打开预填 WhatsApp 消息，由您自行确认发送。不会自动预约。","Opens a prefilled WhatsApp message for you to review and send. No automatic booking.")}</p>
          <a href={"/"+lang+"/"+scene.service} className="mt-4 inline-flex items-center gap-2 font-medium text-[#711e30] underline underline-offset-4">{tr(scene.service==="commercial-feng-shui"?"查看企业风水方案":"查看住宅风水方案",scene.service==="commercial-feng-shui"?"View commercial Feng Shui services":"View residential Feng Shui services")} <ArrowUpRight size={16}/></a>
        </section>
      </div>
      <aside className="mt-6 rounded-xl border border-[#ded2bf] bg-white px-5 py-4 text-sm leading-6 text-[#63594e]">{tr("本示意工具开放使用，无需付费；不构成针对真实房屋的风水评估，不提供吉凶评分、财运预测或效果保证。方位仅为示意；实际评估需结合现场、实测坐向、空间用途及个人需求。","This illustrative learning tool is available at no charge and does not constitute an assessment of a real property. It does not score fortune, predict wealth or promise outcomes. Directions are illustrative; a real assessment requires site context, measured orientation, actual use and individual needs.")}</aside>
    </main>
    <footer className="border-t border-[#ded2bf] px-5 py-7 text-center text-sm text-[#63594e]">{tr("启明遁甲 · 正心正念，用心服务","Qimen Strategy Feng Shui · Integrity and care")} · <a href="/privacy" className="underline">{tr("隐私政策","Privacy")}</a></footer>
  </div>;
}
