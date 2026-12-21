"use client";
import { useLanguage } from "@/contexts/language-context";

const background = [
  ["18年奇门遁甲实战经验", "18 years of practical Qimen Dunjia experience"],
  ["18年企业运营与管理经验", "18 years in business operations and management"],
  ["清华大学社会科学学院积极心理学指导师培训（2022年，56学时）", "Positive Psychology Instructor training, School of Social Sciences, Tsinghua University (2022, 56 hours)"],
  ["逾12年禅修与修行经历", "Over 12 years of Zen meditation and spiritual practice"],
];

export default function FounderCredentials() {
  const { t } = useLanguage();
  return <div className="mx-auto max-w-6xl">
    <h3 className="font-serif text-xl font-semibold">{t("专业背景与修习经历", "Professional background and personal practice")}</h3>
    <ul className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2">
      {background.map(([zh,en]) => <li key={zh} className="border-t border-[#9A8865]/60 pt-3 text-base leading-7">{t(zh,en)}</li>)}
    </ul>
  </div>;
}
