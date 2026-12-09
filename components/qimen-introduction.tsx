"use client";

import { useLanguage } from "@/contexts/language-context";

export default function QimenIntroduction() {
  const { t } = useLanguage();

  return (
    <p className="mt-4 max-w-lg text-sm leading-7 text-[#DAD6CE]">
      <strong className="font-semibold text-[#E0C89C]">
        {t("「帝王之术」与「术数之王」", "The “Art of Emperors” and the “King of Chinese Metaphysical Arts”")}
      </strong>
      {t(
        "是奇门遁甲在传统文化中的美誉。这门中国传统术数以九宫为框架，结合时间、方位与盘面符号来分析局势。",
        " are traditional honorifics for Qi Men Dun Jia, a Chinese art that uses the Nine Palaces to interpret situations through time, direction and chart symbols."
      )}
    </p>
  );
}
