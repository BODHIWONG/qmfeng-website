import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { FixedLanguageProvider } from "@/contexts/language-context";
import { academyTopics } from "@/lib/academy-reference";

type Lang = "zh" | "en";
const base = "https://www.qmfeng.com";
export function academyMetadata(lang: Lang, slug?: string): Metadata {
  const t = academyTopics.find(t => t.slug === slug);
  const path = "/academy" + (t ? "/" + t.slug : "");
  const title = lang === "zh" ? (t ? "奇门遁甲"+t.zh+"详解｜启明遁甲奇门学堂" : "奇门遁甲入门知识｜启明遁甲奇门学堂") : (t ? "Qi Men Dun Jia "+t.en+" Explained | Qiming Dunjia Academy" : "Learn Qi Men Dun Jia | Qiming Dunjia Academy Singapore");
  const description = lang === "zh" ? (t ? t.desc+"，源自启明遁甲基础课程学习资料。" : "学习奇门遁甲八门、九星、八神及基础象意，探索新加坡启明遁甲中英文课程。") : (t ? t.descEn+", from Qiming Dunjia foundation study materials." : "Explore the Eight Gates, Nine Stars and Eight Deities in our bilingual learning resources in Singapore.");
  return {title, description, alternates:{canonical:base+"/"+lang+path,languages:{"zh-SG":base+"/zh"+path,"en-SG":base+"/en"+path}},openGraph:{title,description,url:base+"/"+lang+path,siteName:"Qiming Dunjia",locale:lang==="zh"?"zh_SG":"en_SG",type:"website"},twitter:{card:"summary",title,description}};
}
export default function AcademyReference({lang,slug}:{lang:Lang;slug?:string}) {
  const zh=lang==="zh",t=academyTopics.find(t=>t.slug===slug);
  const root="/"+lang+"/academy";
  return <FixedLanguageProvider lang={lang}><div className="min-h-screen bg-[#F5F2EC] text-[#202124]"><Navbar/><main id="main-content" className="mx-auto max-w-5xl px-5 pb-16 pt-28 md:px-10">
    <nav aria-label={zh?"知识导航":"Learning navigation"} className="mb-6 flex flex-wrap gap-3 text-sm"><Link href={root}>{zh?"奇门学堂":"Academy"}</Link>{t&&<span> / {zh?t.zh:t.en}</span>}<Link className="ml-auto underline" href={"/"+(zh?"en":"zh")+"/academy"+(t?"/"+t.slug:"")}>{zh?"English":"中文"}</Link></nav>
    <p className="text-xs tracking-widest text-[#6B5A40]">QIMING DUNJIA · ACADEMY</p>
    <h1 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">{zh?(t?"奇门遁甲"+t.zh:"奇门遁甲知识学堂"):(t?"Qi Men Dun Jia: "+t.en:"Qi Men Dun Jia Learning Academy")}</h1>
    <p className="mt-5 max-w-3xl leading-7">{zh?(t?t.desc+"。本页依据启明遁甲基础课程学习资料整理。":"从核心符号入门，循序学习奇门遁甲。以下资料来自启明遁甲基础课程。"):(t?t.descEn+". Based on Qiming Dunjia foundation study materials.":"Start with the core symbols of Qi Men Dun Jia, using Qiming Dunjia foundation study materials.")}</p>
    {t&&<section className="mt-9"><h2 className="font-serif text-2xl">{zh?t.zh+"基础知识":t.en+" reference"}</h2><div className="mt-4 overflow-x-auto"><table className="w-full border-collapse text-left text-sm"><thead><tr>{(zh?t.headers:t.headersEn).map(h=><th key={h} scope="col" className="border border-[#C9C3B8] bg-[#E9E5DD] p-3">{h}</th>)}</tr></thead><tbody>{(zh?t.rows:t.rowsEn).map(r=><tr key={r[0]}>{r.map((c,i)=>i===0?<th key={i} scope="row" className="border border-[#C9C3B8] p-3">{c}</th>:<td key={i} className="border border-[#C9C3B8] p-3">{c}</td>)}</tr>)}</tbody></table></div><p className="mt-4 text-sm leading-6">{zh?"以上为课程采用的传统基础象意及属性，具体解读需结合完整盘面与现实情况。":"These are traditional meanings and attributes used in our course. Interpretation requires the full chart and real-world context."}</p></section>}
    <section className="mt-10"><h2 className="font-serif text-2xl">{zh?"探索相关知识":"Explore related topics"}</h2><div className="mt-4 grid gap-3 sm:grid-cols-3">{academyTopics.filter(x=>x.slug!==slug).map(x=><Link key={x.slug} href={root+"/"+x.slug} className="border border-[#C9C3B8] bg-[#FDFBF7] p-4"><h3 className="font-serif text-xl">{zh?x.zh:x.en}</h3><p className="mt-2 text-sm">{zh?x.desc:x.descEn}</p></Link>)}</div></section>
    <section className="mt-10 border-t border-[#B9A37A] pt-6"><p className="mb-3 text-sm">{zh?"资料来源：启明遁甲基础课程学习资料。":"Source: Qiming Dunjia foundation course study materials."} <Link className="underline" href={"/"+lang+"/founder"}>{zh?"认识导师黄启明":"Meet instructor Huang Qiming"}</Link></p><h2 className="font-serif text-2xl">{zh?"继续学习":"Continue learning"}</h2><p className="mt-3 leading-7">{zh?"两天线下小班，零基础入门，21天课后练习与群内点评。通过案例练习逐步理解基础读盘。":"Two-day in-person small-group classes for beginners, with 21 days of follow-up practice and group feedback. Learn basic chart reading through guided cases."}</p><div className="mt-4 flex flex-wrap gap-4"><Link href={"/"+lang+"/courses/foundation"} className="bg-[#202124] px-5 py-3 text-[#F5F2EC]">{zh?"探索基础班课程":"Explore the foundation course"}</Link><a href={"/study.html"+(zh?"":"?lang=en")} className="border border-[#B9A37A] px-5 py-3">{zh?"打开互动学习工具":"Open interactive study tools"}</a></div></section>
  </main><Footer/></div></FixedLanguageProvider>;
}
