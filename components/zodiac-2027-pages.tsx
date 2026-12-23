import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { FixedLanguageProvider } from "@/contexts/language-context";
import { zodiacAnimals, rabbitArticle, ratArticle, ratSources, oxArticle, oxSources, tigerArticle, tigerSources, zodiacSources, hubInfo, zodiacBase, zodiacHref, annualBookingHref, type ZodiacLocale } from "@/lib/zodiac-2027";

import { additionalGuides } from "@/lib/zodiac-2027-additional";
import { springFestival2027 } from "@/lib/seasonal-theme";
type Animal = (typeof zodiacAnimals)[number][0];
const initialGuides = { rabbit:rabbitArticle, rat:ratArticle, ox:oxArticle, tiger:tigerArticle };
function isPublished(animal:Animal){return animal in initialGuides || Boolean(additionalGuides[animal]);}
export function zodiacMetadata(locale: ZodiacLocale, article: boolean | Animal = false): Metadata {
  const animal = typeof article === "string" ? article : article ? "rabbit" : undefined;
  const info = animal ? (additionalGuides[animal]?.article[locale] ?? initialGuides[animal as keyof typeof initialGuides]?.[locale] ?? hubInfo[locale]) : hubInfo[locale];
  const canonical = zodiacBase + zodiacHref(locale, animal);
  return {
    title: info.title,
    description: info.description,
    alternates: { canonical, languages: {
      "zh-SG": zodiacBase + zodiacHref("zh", animal),
      "en-SG": zodiacBase + zodiacHref("en", animal),
      "x-default": zodiacBase + zodiacHref("en", animal),
    }},
    openGraph: { title: info.title, description: info.description, url: canonical,
      type: article ? "article" : "website", locale: locale === "zh" ? "zh_SG" : "en_SG",
      siteName:"启明遁甲 · Qimen Strategy" },
    robots: { index: true, follow: true },
  };
}
function Booking({ locale }: { locale: ZodiacLocale }) {
  const zh = locale === "zh";
  return <aside className={`my-12 border border-[#B9A37A] bg-[#17372B] p-6 text-[#FFF9EF] sm:p-8 ${springFestival2027 ? "spring-festival-consultation" : ""}`}>
    <h2 className="font-serif text-2xl font-semibold sm:text-3xl">{zh ? "2027八字命理流年咨询 · S$168 起" : "2027 Annual BaZi Consultation · From S$168"}</h2>
    <p className="mt-3 max-w-2xl leading-7 text-[#E6DED0]">{zh ? "由黄启明老师亲自咨询，结合出生年月日时与现实处境，梳理个人年度关注点。新加坡中英文服务。具体收费按咨询范围确定，预约前明确报价。" : "Discuss your personal year ahead with Huang Qiming, considering your birth details and present circumstances. Available in Mandarin and English in Singapore. Your fee is confirmed before booking based on the scope of your consultation."}</p>
    <a href={annualBookingHref(locale)} data-conversion="annual_bazi_enquiry" className="mt-5 inline-flex min-h-12 items-center justify-center bg-[#D9AF63] px-5 py-3 font-semibold text-[#171B18] hover:bg-[#E6DED0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">{zh ? "WhatsApp 预约流年咨询" : "Book on WhatsApp"} →</a>
  </aside>;
}
function LanguageLink({locale, article=false}: {locale:ZodiacLocale; article?:boolean | Animal}) {
  return <Link href={zodiacHref(locale === "zh" ? "en" : "zh", typeof article === "string" ? article : article ? "rabbit" : undefined)} className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4 text-[#6B5A40]">{locale === "zh" ? "Read in English" : "阅读中文版"}</Link>;
}
export function ZodiacHub({ locale }: { locale: ZodiacLocale }) {
  const zh = locale === "zh";
  return <FixedLanguageProvider lang={locale}><div className="min-h-screen bg-[#F5F2EC] text-[#202124]"><Navbar/>
    <main id="main-content" lang={zh ? "zh-SG" : "en-SG"} className="mx-auto max-w-6xl px-5 pb-20 pt-32 sm:px-8 md:pt-40">
      <div className="flex flex-wrap items-center justify-between gap-3"><Link className="text-sm text-[#6B5A40] underline underline-offset-4" href={`/${locale}/insights`}>{zh ? "返回博客文章" : "Back to insights"}</Link><LanguageLink locale={locale}/></div>
      <header className={`mt-6 border-y border-[#B9A37A] py-8 md:py-12 ${springFestival2027 ? "spring-festival-zodiac-header" : ""}`}><p className="font-semibold tracking-wide text-[#6B5A40]">{zh ? "丁未羊年 · 启明遁甲" : "FIRE GOAT YEAR · QIMEN STRATEGY"}</p>
        <h1 className="mt-4 max-w-4xl font-serif text-4xl font-semibold leading-tight sm:text-5xl">{springFestival2027 && zh ? <>2027年<span className="inline-block whitespace-nowrap">十二生肖运势</span><span className="block mt-1">丁未羊年专题</span></> : hubInfo[locale].title}</h1>
        <p className="mt-5 max-w-3xl leading-8 text-[#55534F]">{zh ? "以命理认识自己，以奇门审时度势，以心理学强大内心，以智慧指导行动。十二生肖逐篇复核、发布，中英文同步。" : "Know yourself through classical metaphysics, read circumstances through Qimen, build inner strength through psychology, and act with wisdom. Articles are reviewed and released individually in both languages."}</p>
      </header>
      <section className="mt-8" aria-labelledby="zodiac-list"><h2 id="zodiac-list" className="font-serif text-2xl font-semibold">{zh ? "选择您的生肖" : "Choose your zodiac sign"}</h2>
      <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {zodiacAnimals.map(([slug,cn,en]) => <li key={slug} className="min-w-0">
          {isPublished(slug) ? <Link href={zodiacHref(locale,slug)} className={`flex min-h-28 flex-col justify-center border border-[#B9A37A] bg-[#17372B] p-4 text-[#FFF9EF] hover:bg-[#29463A] ${springFestival2027 ? "spring-festival-zodiac-tile" : ""}`}><span className="font-serif text-xl font-semibold">{zh?cn:en}</span><span className="mt-2 text-sm text-[#E6C58D]">{zh?"阅读全文 →":"Read full guide →"}</span></Link>
          : <div className="flex min-h-28 flex-col justify-center border border-[#DAD6CE] bg-[#FDFBF7] p-4"><span className="font-serif text-xl font-semibold">{zh?cn:en}</span><span className="mt-2 text-sm text-[#55534F]">{zh?"后续发布":"Coming later"}</span></div>}
        </li>)}
      </ul></section>
      <section className="mt-10 border-t border-[#DAD6CE] pt-6"><h2 className="font-serif text-xl font-semibold">{zh?"生肖年份与立春":"Lunar New Year and Li Chun"}</h2><p className="mt-3 max-w-3xl leading-7 text-[#55534F]">{zh?"2027年2月6日是农历正月初一，2月4日为立春。民俗生肖采用农历新年口径，八字年柱常以立春交节为界。年初出生者请核对个人出生日期。生肖内容不是个人排盘。":"Lunar New Year's Day is 6 February 2027; Li Chun is 4 February. The popular zodiac uses Lunar New Year, while Four Pillars year pillars often change at Li Chun. Check your birth date if it falls near the boundary. Zodiac articles are not personalised charts."} <a className="underline" href={zodiacSources[1].href}>{zh?"历法来源":"Calendar reference"}</a></p></section>
      <Booking locale={locale}/>
    </main><Footer/></div></FixedLanguageProvider>;
}
export function RabbitGuide({locale, animal="rabbit"}:{locale:ZodiacLocale; animal?:Animal}) {
  const zh = locale === "zh";
  const rat = animal === "rat";
  const ox = animal === "ox";
  const tiger = animal === "tiger";
  const additional = additionalGuides[animal];
  const a = additional?.article[locale] ?? (tiger ? tigerArticle[locale] : ox ? oxArticle[locale] : rat ? ratArticle[locale] : rabbitArticle[locale]);
  const sources = additional?.sources ?? (tiger ? tigerSources : ox ? oxSources : rat ? ratSources : zodiacSources);
  const sign = zodiacAnimals.find(([slug]) => slug === animal);
  const displayDate = additional ? (zh ? "2026年12月22日" : "22 December 2026") : (zh ? "2026年12月21日" : "21 December 2026");
  const canonical = zodiacBase + zodiacHref(locale,animal);
  const schema = {"@context":"https://schema.org","@type":"Article",headline:a.title,description:a.description,inLanguage:zh?"zh-SG":"en-SG",datePublished:additional?.date ?? "2026-12-21",mainEntityOfPage:canonical,author:{"@type":"Organization",name:"启明遁甲 · Qimen Strategy",url:zodiacBase},publisher:{"@id":zodiacBase+"/#organization"},citation:sources.map(s=>s.href)};
  return <FixedLanguageProvider lang={locale}><div className="min-h-screen bg-[#F5F2EC] text-[#202124]"><Navbar/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
    <main id="main-content" lang={zh?"zh-SG":"en-SG"} className="mx-auto max-w-4xl px-5 pb-20 pt-32 sm:px-8 md:pt-40">
      <div className="flex flex-wrap items-center justify-between gap-3"><Link className="text-sm font-semibold text-[#6B5A40] underline underline-offset-4" href={zodiacHref(locale)}>{zh?"← 返回十二生肖专题":"← All zodiac signs"}</Link><LanguageLink locale={locale} article={animal}/></div>
      <article className="mt-6 min-w-0 break-words">
        <header className={`border-y border-[#B9A37A] py-7 sm:py-10 ${springFestival2027 ? "spring-festival-article-header" : ""}`}><p className="font-semibold tracking-wide text-[#6B5A40]">{additional ? (zh ? `丁未年 · 属${sign?.[1]} · 2027` : `FIRE GOAT YEAR · ${sign?.[2].toUpperCase()} · 2027`) : tiger ? (zh?"丁未年 · 属虎 · 2027":"FIRE GOAT YEAR · TIGER · 2027") : ox ? (zh?"丁未年 · 属牛 · 2027":"FIRE GOAT YEAR · OX · 2027") : rat ? (zh?"丁未年 · 属鼠 · 2027":"FIRE GOAT YEAR · RAT · 2027") : (zh?"丁未年 · 属兔 · 2027":"FIRE GOAT YEAR · RABBIT · 2027")}</p><h1 className="mt-4 font-serif text-3xl font-semibold leading-tight sm:text-5xl">{a.title}</h1><p className="mt-4 text-sm text-[#55534F]">{zh ? `启明遁甲专题编辑 · ${displayDate} · 新加坡` : `Qimen Strategy Editorial · ${displayDate} · Singapore`}</p><p className="mt-3 text-sm leading-7">{additional ? (zh ? `常见属${sign?.[1]}出生年：${additional.years}（年初出生者核对农历新年）。` : `Selected ${sign?.[2]} birth years: ${additional.years.replace(/、/g, ", ")} (check Lunar New Year for early-year births).`) : tiger ? (zh?"常见属虎出生年：1950、1962、1974、1986、1998、2010、2022（年初出生者核对农历新年）。":"Selected Tiger birth years: 1950, 1962, 1974, 1986, 1998, 2010, 2022 (check Lunar New Year for early-year births).") : ox ? (zh?"常见属牛出生年：1949、1961、1973、1985、1997、2009、2021（年初出生者核对农历新年）。":"Selected Ox birth years: 1949, 1961, 1973, 1985, 1997, 2009, 2021 (check Lunar New Year for early-year births).") : rat ? (zh?"常见属鼠出生年：1948、1960、1972、1984、1996、2008、2020（年初出生者核对农历新年）。":"Selected Rat birth years: 1948, 1960, 1972, 1984, 1996, 2008, 2020 (check Lunar New Year for early-year births).") : (zh?"常见属兔出生年：1951、1963、1975、1987、1999、2011、2023（年初出生者核对农历新年）。":"Selected Rabbit birth years: 1951, 1963, 1975, 1987, 1999, 2011, 2023 (check Lunar New Year for early-year births).")} </p></header>
        <p className="my-8 text-lg leading-9 text-[#343430]">{a.intro}</p>
        <nav aria-label={zh?"文章目录":"Article contents"} className="mb-10 border border-[#DAD6CE] bg-[#FDFBF7] p-5"><p className="mb-3 font-semibold">{zh?"本文目录":"In this guide"}</p><ul className="space-y-2 text-sm leading-6 text-[#6B5A40]">{a.sections.map(([title],i)=><li key={title}><a href={`#part-${i+1}`} className="underline underline-offset-2">{title}</a></li>)}<li><a href="#months" className="underline">{a.monthTitle}</a></li></ul></nav>
        {a.sections.map(([title,body],i)=><section key={title} id={`part-${i+1}`} className="mb-9 scroll-mt-28"><h2 className="mb-4 font-serif text-2xl font-semibold leading-snug sm:text-3xl">{title}</h2>{body.map(p=><p key={p} className="mb-4 text-base leading-8 text-[#343430]">{p}</p>)}</section>)}
        <section id="months" className="scroll-mt-28"><h2 className="mb-4 font-serif text-2xl font-semibold sm:text-3xl">{a.monthTitle}</h2><p className="mb-5 leading-8 text-[#55534F]">{a.monthIntro}</p><ol className="space-y-3">{a.months.map(([month,body])=><li key={month} className="border border-[#DAD6CE] bg-[#FDFBF7] p-4 sm:p-5"><h3 className="font-semibold text-[#6B5A40]">{month}</h3><p className="mt-2 leading-7">{body}</p></li>)}</ol></section>
        <section className="my-10 border-l-4 border-[#B9A37A] bg-[#EDE6D7] p-5 sm:p-7"><h2 className="font-serif text-2xl font-semibold">{a.closingTitle}</h2><p className="mt-3 leading-8">{a.closing}</p></section>
        <section className="mb-9"><h2 className="font-serif text-2xl font-semibold">{zh?"常见问题":"Frequently asked questions"}</h2>{a.faq.map(([q,ans])=><div key={q} className="mt-5 border-b border-[#DAD6CE] pb-4"><h3 className="font-semibold">{q}</h3><p className="mt-2 leading-7 text-[#55534F]">{ans}</p></div>)}</section>
        <section className="border-t border-[#DAD6CE] pt-6"><h2 className="font-serif text-xl font-semibold">{zh?"典籍与研究出处":"Classical and research references"}</h2><ul className="mt-3 space-y-3 text-sm leading-6">{sources.map(s=><li key={s.href}><a href={s.href} className="text-[#6B5A40] underline underline-offset-2" rel="noopener noreferrer" target="_blank">{s[locale]}</a></li>)}</ul><p className="mt-6 text-sm leading-7 text-[#55534F]">{a.disclaimer}</p></section>
        <p className="mt-6 leading-7"><Link className="font-semibold text-[#6B5A40] underline" href={`/${locale}/founder`}>{zh?"了解黄启明老师的专业背景与服务理念":"About Huang Qiming and his approach"}</Link></p>
        <Booking locale={locale}/>
        <Link href={zodiacHref(locale)} className="font-semibold text-[#6B5A40] underline underline-offset-4">{zh?"返回2027十二生肖专题":"Explore the 2027 Chinese zodiac"}</Link>
      </article>
    </main><Footer/></div></FixedLanguageProvider>;
}
