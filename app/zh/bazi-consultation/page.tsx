import type { Metadata } from "next";
import BaziConsultationContent from "@/components/bazi-consultation-content";
import { FixedLanguageProvider } from "@/contexts/language-context";

export const metadata: Metadata = {
  title: "新加坡八字命理咨询｜2027流年、详批、奇门合参｜启明遁甲",
  description: "黄启明老师亲自提供新加坡八字命理咨询，2027流年S$288、详批S$488、八字奇门合参S$698。比较服务范围及预约。",
  alternates: {
    canonical: "https://www.qmfeng.com/zh/bazi-consultation",
    languages: {
      "en-SG": "https://www.qmfeng.com/en/bazi-consultation",
      "zh-SG": "https://www.qmfeng.com/zh/bazi-consultation",
      "x-default": "https://www.qmfeng.com/zh/bazi-consultation",
    },
  },
  openGraph: {
    title: "新加坡八字命理咨询｜2027流年、详批、奇门合参｜启明遁甲",
    description: "黄启明老师亲自提供新加坡八字命理咨询，2027流年S$288、详批S$488、八字奇门合参S$698。比较服务范围及预约。",
    url: "https://www.qmfeng.com/zh/bazi-consultation",
    siteName: "Qimen Strategy Feng Shui | 启明遁甲",
    locale: "zh_SG",
    type: "website",
  },
};

export default function Page() {
  return <FixedLanguageProvider lang="zh"><BaziConsultationContent /></FixedLanguageProvider>;
}
