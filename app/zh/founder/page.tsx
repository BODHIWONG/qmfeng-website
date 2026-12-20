import type { Metadata } from "next";
import FounderPage from "@/app/founder/page";
import { FixedLanguageProvider } from "@/contexts/language-context";

export const metadata: Metadata = {
  title: "黄启明｜奇门遁甲实战派导师、风水与决策顾问",
  description: "启明遁甲（Qimen Strategy）创始人黄启明拥有18年奇门遁甲实战经验，在新加坡亲授排盘、预测与破局课程，并提供决策咨询及风水布局服务。",
  alternates: {
    canonical: "https://www.qmfeng.com/zh/founder",
    languages: {
      "en-SG": "https://www.qmfeng.com/en/founder",
      "zh-SG": "https://www.qmfeng.com/zh/founder",
    },
  },
};

export default function ChineseFounderPage() {
  return <FixedLanguageProvider lang="zh"><FounderPage /></FixedLanguageProvider>;
}
