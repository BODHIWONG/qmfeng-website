import type { Metadata } from "next";
import FounderPage from "@/app/founder/page";
import { FixedLanguageProvider } from "@/contexts/language-context";

export const metadata: Metadata = {
  title: "黄启明｜奇门遁甲实战派导师、风水与决策顾问",
  description: "启明遁甲（Qimen Strategy Feng Shui）创始人黄启明拥有18年奇门遁甲实战经验，在新加坡提供决策咨询及风水布局服务，并亲授奇门课程；完成清华大学社会科学学院积极心理学指导师培训。",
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
