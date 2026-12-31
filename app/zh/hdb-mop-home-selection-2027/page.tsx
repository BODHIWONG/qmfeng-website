import type { Metadata } from "next";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { FixedLanguageProvider } from "@/contexts/language-context";
export const metadata: Metadata = {"title":"2027 HDB MOP 换房决策与户型预筛 | 启明遁甲 | QIMEN STRATEGY FENG SHUI","description":"卖一买一：时机评估与下定前2–3套备选户型远程预筛。","alternates":{"canonical":"https://www.qmfeng.com/zh/hdb-mop-home-selection-2027","languages":{"zh-SG":"https://www.qmfeng.com/zh/hdb-mop-home-selection-2027","en-SG":"https://www.qmfeng.com/en/hdb-mop-home-selection-2027"}}};
export default function Page() {
 return <FixedLanguageProvider lang="zh"><div className="min-h-screen bg-[#F5F2EC] text-[#241b14]"><Navbar/><main id="main-content" className="mx-auto max-w-5xl px-6 pb-20 pt-36">
 <p className="font-semibold text-[#571C24]">启明遁甲 | QIMEN STRATEGY FENG SHUI</p>
 <h1 className="mt-5 font-serif text-4xl font-semibold text-[#571C24] md:text-5xl">2027 HDB MOP 换房决策与户型预筛</h1>
 <p className="mt-6 text-xl leading-8">卖一买一：时机评估与下定前2–3套备选户型远程预筛。</p>
 <section className="mt-10 rounded-lg border border-[#B9A37A] bg-white p-6"><h2 className="font-serif text-2xl font-semibold">买前排查，比买后改造更省心</h2><p className="mt-4 leading-8">结合家庭实际需求、换房时机及户型格局，远程比较2–3套备选户型。服务覆盖 Yishun、Tampines、Punggol、Bidadari 等组屋区。不贩卖焦虑，不强制购买摆件。实际 MOP 届满及交易资格以 HDB 核实为准。</p></section>
 <a className="mt-8 inline-flex min-h-12 items-center rounded bg-[#571C24] px-5 py-3 font-semibold text-white" href={"https://wa.me/6589418791?text="+encodeURIComponent("您好，我想咨询 MOP 户型预筛，并发送备选户型图。")}>WhatsApp 发送备选户型图 · +65 8941 8791</a>
 <p className="mt-8 text-sm leading-7">风水咨询不替代房产估值、银行贷款或法律意见，不保证房价涨跌或投资回报。服务范围与费用预约前确认。</p>
 </main><Footer/></div></FixedLanguageProvider>;
}
