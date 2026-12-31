import type { Metadata } from "next";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { FixedLanguageProvider } from "@/contexts/language-context";
export const metadata: Metadata = {"title":"2027 HDB MOP Home Selection & Floor Plan Screening | 启明遁甲 | QIMEN STRATEGY FENG SHUI","description":"Selling and buying: timing assessment and remote screening of 2–3 shortlisted floor plans before committing.","alternates":{"canonical":"https://www.qmfeng.com/en/hdb-mop-home-selection-2027","languages":{"zh-SG":"https://www.qmfeng.com/zh/hdb-mop-home-selection-2027","en-SG":"https://www.qmfeng.com/en/hdb-mop-home-selection-2027"}}};
export default function Page() {
 return <FixedLanguageProvider lang="en"><div className="min-h-screen bg-[#F5F2EC] text-[#241b14]"><Navbar/><main id="main-content" className="mx-auto max-w-5xl px-6 pb-20 pt-36">
 <p className="font-semibold text-[#571C24]">启明遁甲 | QIMEN STRATEGY FENG SHUI</p>
 <h1 className="mt-5 font-serif text-4xl font-semibold text-[#571C24] md:text-5xl">2027 HDB MOP Home Selection & Floor Plan Screening</h1>
 <p className="mt-6 text-xl leading-8">Selling and buying: timing assessment and remote screening of 2–3 shortlisted floor plans before committing.</p>
 <section className="mt-10 rounded-lg border border-[#B9A37A] bg-white p-6"><h2 className="font-serif text-2xl font-semibold">Screen before buying, rather than renovating afterwards</h2><p className="mt-4 leading-8">Review household needs, timing and layout across 2–3 shortlisted floor plans remotely. Serving Yishun, Tampines, Punggol, Bidadari and other HDB towns. No fear-based selling or mandatory items. Confirm actual MOP dates and eligibility with HDB.</p></section>
 <a className="mt-8 inline-flex min-h-12 items-center rounded bg-[#571C24] px-5 py-3 font-semibold text-white" href={"https://wa.me/6589418791?text="+encodeURIComponent("Hello, I would like to enquire about MOP floor plan screening and share my shortlisted floor plans.")}>WhatsApp your shortlisted floor plans · +65 8941 8791</a>
 <p className="mt-8 text-sm leading-7">Feng Shui consultation is not a substitute for property valuation, bank financing or legal advice, and does not guarantee property price movements or investment returns. Scope and fees are confirmed before booking.</p>
 </main><Footer/></div></FixedLanguageProvider>;
}
