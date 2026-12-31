"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, MessageCircle, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { foundationEnquiryHref } from "@/components/foundation-overview";
import { useLanguage } from "@/contexts/language-context";
import { springFestival2027 } from "@/lib/seasonal-theme";

const localized = new Set(["/","/personal-advisory","/bazi-consultation","/decision","/feng-shui-planning","/hdb-mop-home-selection-2027","/feng-shui-lab","/enterprise-strategic-advisory","/commercial-feng-shui","/family-business-succession","/chairman-founder-advisory","/case-studies","/case-studies/stay-or-change-jobs","/insights","/zodiac-2027","/zodiac-2027/rabbit","/zodiac-2027/rat","/zodiac-2027/ox","/zodiac-2027/tiger","/zodiac-2027/dragon","/zodiac-2027/snake","/zodiac-2027/horse","/zodiac-2027/goat","/zodiac-2027/monkey","/zodiac-2027/rooster","/zodiac-2027/dog","/zodiac-2027/pig","/founder","/courses","/courses/foundation","/academy","/academy/eight-gates","/academy/nine-stars","/academy/eight-deities","/relationship-clarity-reading-singapore","/contact","/contact-success"]);
const links = [
  { href:"/commercial-feng-shui", zh:"企业风水", en:"Commercial Feng Shui" },
  { href:"/feng-shui-planning", zh:"居家风水", en:"Residential Feng Shui" },
  { href:"/personal-advisory", zh:"奇门遁甲咨询", en:"Qimen Consultation" },
  { href:"/courses", zh:"课程教学", en:"Courses" },
  { href:"/case-studies", zh:"实战案例", en:"Case Studies" },
  { href:"/insights", zh:"博客文章", en:"Blog" },
  { href:"/founder", zh:"关于启明", en:"About" },
];
const contact="https://wa.me/6589418791";
function basePath(path:string){return path.replace(/^\/(en|zh)(?=\/|$)/,"")||"/";}
function localizedPath(path:string,locale:string){
  const [base,hash]=path.split("#");
  const next=localized.has(base)?(base==="/"?"/"+locale:"/"+locale+base):base;
  return hash?next+"#"+hash:next;
}
export default function Navbar(){
  const {lang,setLang,t}=useLanguage();
  const pathname=usePathname();
  const router=useRouter();
  const current=basePath(pathname);
  const locale=/^\/en(?:\/|$)/.test(pathname)?"en":/^\/zh(?:\/|$)/.test(pathname)?"zh":lang;
  const [open,setOpen]=useState(false);
  const [scrolled,setScrolled]=useState(false);
  const [hash,setHash]=useState("");
  const header=useRef<HTMLElement>(null);
  const menuButton=useRef<HTMLButtonElement>(null);
  const href=(path:string)=>localizedPath(path,locale);
  const isCurrent=(path:string)=>path.includes("#")?current==="/"&&hash==="#approach":current===path;
  useEffect(()=>{
    const scroll=()=>setScrolled(window.scrollY>12);
    const readHash=()=>setHash(window.location.hash);
    scroll();readHash();
    window.addEventListener("scroll",scroll,{passive:true});
    window.addEventListener("hashchange",readHash);
    return ()=>{window.removeEventListener("scroll",scroll);window.removeEventListener("hashchange",readHash)};
  },[]);
  useEffect(()=>{setOpen(false);setHash(window.location.hash)},[pathname]);
  useEffect(()=>{
    if(!open)return;
    const key=(e:KeyboardEvent)=>{if(e.key==="Escape"){setOpen(false);menuButton.current?.focus()}};
    const outside=(e:PointerEvent)=>{if(!header.current?.contains(e.target as Node))setOpen(false)};
    const resize=()=>{if(window.matchMedia("(min-width:1280px)").matches)setOpen(false)};
    window.addEventListener("keydown",key);window.addEventListener("pointerdown",outside);window.addEventListener("resize",resize);
    return ()=>{window.removeEventListener("keydown",key);window.removeEventListener("pointerdown",outside);window.removeEventListener("resize",resize)};
  },[open]);
  const switchLanguage=()=>{
    const next=locale==="zh"?"en":"zh";
    setOpen(false);
    if(localized.has(current)){router.push(localizedPath(current+window.location.hash,next));return;}
    if(current.startsWith("/insights/")){router.push("/"+next+"/insights");return;}
    setLang(next);
  };
  const academyHref=locale==="en"?"/study.html?lang=en":"/study.html";
  function courseMenu(mobile:boolean){
    if(mobile)return <div key="courses" className="border-b border-[#DAD6CE]">
      <a href={href("/courses")} aria-current={current==="/courses"?"page":undefined} className="flex min-h-14 items-center gap-4 py-3">
        <span aria-hidden="true" className="text-xs tabular-nums text-[#6B5A40]">04</span>
        <span className="flex-1">{t("课程教学","Courses")}</span><ArrowUpRight size={16}/>
      </a>
      <Link href={href("/academy")} className="mb-2 ml-7 flex min-h-12 items-center justify-between border-l border-[#C9C3B8] pl-4 text-sm">{t("奇门知识库","Knowledge library")}<ArrowUpRight size={16}/></Link>
      <a href={academyHref} className="mb-2 ml-7 flex min-h-12 items-center justify-between border-l border-[#C9C3B8] pl-4 text-sm">
        {t("奇门学堂","Academy")}<ArrowUpRight size={16}/>
      </a>
    </div>;
    return <details key={pathname+"-courses"} className={"relative"} onBlur={e=>{
      if(!e.currentTarget.contains(e.relatedTarget))e.currentTarget.open=false;
    }} onKeyDown={e=>{
      if(e.key==="Escape" && e.currentTarget.open){
        e.stopPropagation();
        e.currentTarget.open=false;
        e.currentTarget.querySelector("summary")?.focus();
      }
    }}>
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1 whitespace-nowrap text-xs font-medium 2xl:text-sm [&::-webkit-details-marker]:hidden">
        <span className="flex-1">{t("课程教学","Courses")}</span><ChevronDown size={15}/>
      </summary>
      <div className={"absolute left-0 top-full w-48 border border-[#DAD6CE] bg-[#FDFBF7] p-1 shadow-md"}>
        {[[href("/courses"),t("课程介绍","Course overview")],[href("/academy"),t("奇门知识库","Knowledge library")],[academyHref,t("奇门学堂","Academy")]].map(([url,label])=>
          <Link key={url} href={url} aria-current={pathname===url?"page":undefined} className="flex min-h-11 items-center px-4 text-sm hover:bg-[#E9E5DD]" onClick={e=>{
            e.currentTarget.closest("details")?.removeAttribute("open");
            setOpen(false);
          }}>{label}</Link>)}
      </div>
    </details>;
  }
  const isCoursePage = current === "/courses" || current === "/courses/foundation";
  const cta = isCoursePage ? t("咨询课程", "Course enquiry") : t("预约咨询", "Consultation");
  const contactHref = isCoursePage ? foundationEnquiryHref(lang) : contact;
  const contactTracking = isCoursePage
    ? { "data-conversion": "course_enquiry", "data-course-level-id": "foundation", "data-course-placement": "navigation" }
    : { "data-conversion": "navigation_consultation" };
  return <header ref={header} className={`fixed inset-x-0 top-0 z-50 border-b bg-[#F8EFDF]/[.98] text-[#202124] backdrop-blur-md transition-[border-color,box-shadow] duration-300 ${scrolled?"border-[#C9C3B8] shadow-[0_4px_20px_rgba(32,33,36,0.06)]":"border-[#B9975B]"} ${springFestival2027 && (current === "/" || current === "/zodiac-2027" || current.startsWith("/zodiac-2027/")) ? "spring-festival-nav" : ""}`}>
    <nav aria-label={t("主导航","Main navigation")} className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-1.5 px-2 min-[375px]:gap-3 min-[375px]:px-4 sm:h-20 sm:px-8 xl:gap-4 xl:px-8">
      <Link href={href("/")} onClick={()=>setOpen(false)} aria-label={t("启明遁甲首页","Qimen Strategy Feng Shui home")} className="flex min-w-0 flex-1 items-center gap-1.5 min-[375px]:gap-2 sm:gap-3 xl:flex-none">
        <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" data-nav-seal className="h-8 w-8 shrink-0 min-[375px]:h-10 min-[375px]:w-10 sm:h-14 sm:w-14">
          <rect width="64" height="64" rx="3" fill="#20211E"/>
          <g fill="none" stroke="#C7A76A" strokeWidth="1.8" strokeLinejoin="miter">
            <path d="M7 22V7H22M42 7H57V22M57 42V57H42M22 57H7V42"/>
            <path d="M32 11V22L42 32L32 42L22 32L32 22M11 32H22M42 32H53M32 42V53"/>
          </g>
          <g fill="#D9BD83" fontSize="13" fontWeight="600" fontFamily="'Noto Serif SC','Songti SC',SimSun,serif" textAnchor="middle">
            <text x="18" y="22">启</text><text x="46" y="22">明</text>
            <text x="18" y="51">遁</text><text x="46" y="51">甲</text>
          </g>
          <circle cx="32" cy="32" r="6.1" fill="#20211E" stroke="#D9BD83" strokeWidth=".7"/>
          <path d="M32 26A6 6 0 0 1 32 38A3 3 0 0 1 32 32A3 3 0 0 0 32 26Z" fill="#D9BD83"/>
          <circle cx="32" cy="29" r="1" fill="#D9BD83"/><circle cx="32" cy="35" r="1" fill="#20211E"/>
        </svg>
        <span className="min-w-0">
          <span className="block whitespace-nowrap font-serif text-base font-bold leading-tight tracking-[.06em] min-[375px]:text-lg sm:text-xl">启明遁甲</span>
          <span className="mt-1 block text-[8px] font-semibold leading-[1.15] tracking-[.08em] text-[#6B5A40] min-[375px]:text-[9px] sm:whitespace-nowrap sm:text-[10px] sm:tracking-[.18em]">QIMEN STRATEGY FENG SHUI</span>
        </span>
      </Link>
      <div className="hidden min-w-0 flex-1 items-center justify-center gap-2 xl:flex 2xl:gap-4">
        {links.map(item=>item.href==="/courses"?courseMenu(false):<Link key={item.href} href={href(item.href)} aria-current={isCurrent(item.href)?(item.href.includes("#")?"location":"page"):undefined} onClick={()=>{if(item.href.includes("#"))setHash("#approach");else setHash("")}} className={`group relative whitespace-nowrap py-5 text-[13px] 2xl:text-sm font-medium transition-colors hover:text-[#6B5A40] ${isCurrent(item.href)?"text-[#6B5A40]":"text-[#202124]"}`}>
          {t(item.zh,item.en)}
          <span aria-hidden="true" className={`absolute inset-x-0 bottom-3 h-px origin-left bg-[#6B5A40] transition-transform duration-300 motion-reduce:transition-none ${isCurrent(item.href)?"scale-x-100":"scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100"}`}/>
        </Link>)}
      </div>
      <div className="flex shrink-0 items-center gap-0.5 min-[375px]:gap-2 sm:gap-4">
        <button type="button" onClick={switchLanguage} aria-label={locale==="zh"?"Switch to English":"Switch to Chinese"} className="flex min-h-11 min-w-11 items-center justify-center px-1 text-xs font-semibold tracking-wide text-[#6B5A40] hover:text-[#202124] sm:px-3">
          {locale==="zh"?"EN":"ZH"}
        </button>
        <span className="hidden h-6 w-px bg-[#C9C3B8] xl:block" aria-hidden="true"/>
        <a href={contactHref} {...contactTracking} target="_blank" rel="noopener noreferrer" data-nav-contact="" aria-label={cta + " · WhatsApp"} className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 bg-[#571C24] px-3 text-xs font-semibold text-[#F4EFE5] transition-colors hover:bg-[#211D1B] sm:px-5">
          <MessageCircle size={17} className="sm:hidden"/><span className="hidden whitespace-nowrap sm:inline">{cta}</span><ArrowUpRight size={14} className="hidden sm:block"/>
        </a>
        <button ref={menuButton} type="button" onClick={()=>setOpen(v=>!v)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open?t("关闭菜单","Close menu"):t("打开菜单","Open menu")} className="flex min-h-11 min-w-11 items-center justify-center text-[#202124] xl:hidden">{open?<X size={24}/>:<Menu size={24}/>}</button>
      </div>
    </nav>
    {open&&<div id="mobile-navigation" className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-[#DAD6CE] bg-[#F8EFDF] px-6 pb-7 pt-4 sm:max-h-[calc(100dvh-80px)] xl:hidden">
      <p className="mb-3 text-xs font-semibold tracking-[.2em] text-[#6B5A40]">{t("探索启明遁甲","EXPLORE QIMEN STRATEGY FENG SHUI")}</p>
      {[{href:"/",zh:"首页",en:"Home"},...links].map((item,i)=>item.href==="/courses"?courseMenu(true):<Link key={item.href} href={href(item.href)} onClick={()=>{setOpen(false);setHash(item.href.includes("#")?"#approach":"")}} aria-current={isCurrent(item.href)?(item.href.includes("#")?"location":"page"):undefined} className={`flex min-h-14 items-center justify-between gap-4 border-b border-[#DAD6CE] py-3 ${isCurrent(item.href)?"font-semibold text-[#6B5A40]":"text-[#202124]"}`}><span className="flex items-center gap-4"><span className="text-xs tabular-nums text-[#6B5A40]">0{i+1}</span><span className="text-[17px] leading-7">{t(item.zh,item.en)}</span></span><ArrowUpRight size={16}/></Link>)}
      <a href={contactHref} {...contactTracking} target="_blank" rel="noopener noreferrer" onClick={()=>setOpen(false)} className="mt-6 flex min-h-12 items-center justify-center gap-3 bg-[#571C24] px-5 py-3 text-sm font-semibold text-[#F4EFE5] hover:bg-[#211D1B]"><MessageCircle size={18}/>{isCoursePage ? t("WhatsApp 咨询课程","Course enquiry on WhatsApp") : t("WhatsApp 预约私人咨询","Private consultation on WhatsApp")}</a>
    </div>}
  </header>;
}
