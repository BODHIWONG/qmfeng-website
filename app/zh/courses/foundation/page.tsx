import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import FoundationOverview from "@/components/foundation-overview";
import { FixedLanguageProvider } from "@/contexts/language-context";

export const metadata: Metadata = {
  title: "新加坡奇门遁甲基础班｜两天线下课程（标准班与精品小班）｜启明遁甲",
  description: "黄启明老师亲授14小时零基础课程，涵盖排盘、读盘与案例练习。标准班S$990，精品小班S$1,988，包含讲义、结业证书及相应课后指导。",
  alternates: { canonical: "https://www.qmfeng.com/zh/courses/foundation", languages: { "zh-SG": "https://www.qmfeng.com/zh/courses/foundation", "en-SG": "https://www.qmfeng.com/en/courses/foundation" } },
};

export default function FoundationPage() {
  return <FixedLanguageProvider lang="zh">
    <div className="min-h-screen bg-[#F5F2EC] text-[#202124]">
      <Navbar />
      <main id="main-content">
        <section className="bg-[#202124] px-6 pb-12 pt-28 text-[#F5F2EC] sm:px-12">
          <div className="mx-auto max-w-5xl">
            <p className="text-sm tracking-widest text-[#E0C89C]">QIMEN STRATEGY FENG SHUI · SINGAPORE</p>
            <h1 className="mt-5 font-serif text-4xl leading-tight md:text-6xl">新加坡奇门遁甲基础班</h1>
            <p className="mt-5 max-w-2xl leading-7">黄启明老师亲授14小时零基础课程，涵盖排盘、读盘与案例练习。标准班S$990，精品小班S$1,988，包含讲义、结业证书及相应课后指导。</p>
            <a href="#foundation-overview" className="mt-6 inline-flex min-h-12 items-center bg-[#B9A37A] px-5 font-semibold text-[#202124]">课程详情与报名咨询</a>
          </div>
        </section>
        <FoundationOverview onCoursePage />
        <section className="mx-auto max-w-5xl px-6 py-12">
          <h2 className="font-serif text-3xl">课程学习内容</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <article className="border-t border-[#B9A37A] pt-4"><h3 className="text-lg font-semibold">阴阳五行与九宫</h3><p className="mt-2 leading-7">认识天干地支、八卦与九宫的基本关系。</p></article>
<article className="border-t border-[#B9A37A] pt-4"><h3 className="text-lg font-semibold">八门、九星与八神</h3><p className="mt-2 leading-7">理解传统符号的基本含义与组合意象。</p></article>
<article className="border-t border-[#B9A37A] pt-4"><h3 className="text-lg font-semibold">排盘与读盘</h3><p className="mt-2 leading-7">认识时家奇门排盘步骤及单宫基础解读。</p></article>
<article className="border-t border-[#B9A37A] pt-4"><h3 className="text-lg font-semibold">实际案例练习</h3><p className="mt-2 leading-7">以工作、合作等案例练习用神选择、读盘思路及判断依据。</p></article>
          </div>
          <Link href="/zh/courses" className="mt-8 inline-flex border-b border-[#B9A37A] py-3 font-semibold">了解完整四级课程体系</Link>
        </section>
      </main>
      <Footer />
    </div>
  </FixedLanguageProvider>;
}
