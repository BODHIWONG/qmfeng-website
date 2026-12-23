"use client";

import { useState } from "react";
import { useLanguage } from "@/contexts/language-context";

const topics = [
  {
    id: "reputation",
    label: ["传统美誉", "Traditional titles"],
  },
  {
    id: "chart",
    label: ["怎么看盘", "How to read a chart"],
    description: [
      "先认九宫，找到盘面上的方位，再看八门、九星和八神。以工作合作为例，先明确要讨论的问题，再结合盘面与现实条件，梳理值得进一步核实的因素。",
      "Start with the Nine Palaces to find your bearings, then look at the Eight Doors, Nine Stars and Eight Deities. For a work partnership, first define the question, then use the chart and real-world context to identify what to check.",
    ],
  },
  {
    id: "foundation",
    label: ["零基础怎么学", "Start as a beginner"],
    description: [
      "先学会辨认盘面，再跟着案例练习基础读盘。黄启明老师在新加坡 Bedok 亲授小班，可咨询中文或英文授课安排。",
      "Learn to recognise the parts of a chart, then practise reading one through worked examples. Huang Qiming teaches small groups in Bedok, Singapore. Ask about Mandarin or English class arrangements.",
    ],
  },
] as const;

export default function QimenIntroduction({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const { t } = useLanguage();
  const isLight = tone === "light";
  const [selected, setSelected] = useState<(typeof topics)[number]["id"]>("reputation");
  const topic = topics.find(({ id }) => id === selected);

  return (
    <div className="mt-6 w-full">
      <div role="group" aria-label={t("探索奇门遁甲", "Explore Qi Men Dun Jia")} className="flex flex-wrap gap-2">
        {topics.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={selected === id}
            aria-controls="qimen-introduction-panel"
            onClick={() => setSelected(id)}
            className={"min-h-11 flex-1 border px-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 " + (isLight ? "border-[#9B7950]/65 text-[#364B3E] hover:bg-[#E9D9BF] aria-pressed:border-[#4D252A] aria-pressed:bg-[#4D252A] aria-pressed:text-[#FFF4E5] focus-visible:outline-[#4D252A]" : "border-[#C8A66B]/65 bg-[#FFFFFF]/[.04] text-[#D9B574] hover:border-[#D9B574] focus-visible:outline-[#D9B574] aria-pressed:bg-[#D9AF63] aria-pressed:text-[#171B18]")}
          >
            {t(...label)}
          </button>
        ))}
      </div>
      <p id="qimen-introduction-panel" aria-live="polite" className={"mt-3 min-h-24 text-sm leading-7 sm:text-base " + (isLight ? "text-[#45483F]" : "text-[#E6DED0]")}>
        {selected === "reputation" ? (
          <>
            <strong className={"font-semibold " + (isLight ? "text-[#4D252A]" : "text-[#D9B574]")}>
              {t("「帝王之术」与「术数之王」", "The “Art of Emperors” and the “King of Chinese Metaphysical Arts”")}
            </strong>
            {t("是奇门遁甲在传统文化中的美誉。这门中国传统术数结合时间、方位与盘面符号来分析局势。",
              " are traditional honorifics for Qi Men Dun Jia. It uses time, direction and chart symbols to interpret situations.")}
          </>
        ) : topic && "description" in topic && t(...topic.description)}
      </p>
    </div>
  );
}
