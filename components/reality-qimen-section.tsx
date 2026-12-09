"use client";

import { useState } from "react";
import { ArrowRight, Check, Compass, ListChecks } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";

const perspectives = [
  {
    label: ["现实条件", "Practical checks"],
    icon: ListChecks,
    title: ["先核实这家店能否经营下去", "Check whether the shop can sustain itself"],
    points: [
      ["算清成本", "Calculate costs", "把租金、装修和人手算进去，每天要做多少生意才能打平？", "Including rent, fit-out and staffing, how much daily revenue would break even?"],
      ["验证客源", "Verify demand", "分时段观察人流，再看周边客户是否需要你的产品。", "Observe foot traffic at different times and check whether nearby customers want what you sell."],
      ["看清退路", "Review the exit terms", "如果试营不顺，现金能撑多久？租约允许提前退出吗？", "If the trial is slow, how long can cash last? Does the lease allow an early exit?"],
    ],
  },
  {
    label: ["奇门视角", "Qimen perspective"],
    icon: Compass,
    title: ["换个角度，梳理时机与阻力", "Consider timing and possible obstacles"],
    points: [
      ["时机", "Timing", "现在签约，还是先试营一段时间？有哪些条件值得等一等？", "Sign now or run a trial first? What might be worth waiting for?"],
      ["人事", "People", "合伙人的分工、投入和决策权，还有哪些需要先谈清楚？", "Which responsibilities, commitments and decision rights still need to be agreed?"],
      ["阻力", "Obstacles", "如果推进受阻，最可能卡在哪里？有哪些迹象可以先核实？", "If progress stalls, where might it happen? What signs can you verify early?"],
    ],
  },
] as const;

export default function RealityQimenSection() {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const perspective = perspectives[active];

  return (
    <section id="approach" aria-labelledby="approach-heading" className="scroll-mt-24 bg-[var(--brand-stone)] px-5 py-12 text-[var(--brand-ink)] sm:px-8 md:py-20">
      <div className="mx-auto max-w-6xl">
        <header className="mb-7 grid gap-3 md:grid-cols-[1.2fr_1fr] md:items-end">
          <h2 id="approach-heading" className="text-4xl leading-tight md:text-6xl">Reality × Qimen</h2>
          <p className="max-w-md text-sm leading-7 text-[var(--brand-body)] sm:text-base">
            {t("切换视角，看看如何用现实条件与奇门遁甲分析同一个问题。",
              "Switch perspectives to see how practical checks and Qi Men Dun Jia approach the same decision.")}
          </p>
        </header>

        <div className="grid border border-[#B8B0A3] bg-[var(--brand-paper)] md:grid-cols-[1fr_2.15fr]">
          <div className="flex flex-col justify-center bg-[var(--brand-ink)] p-6 text-[var(--brand-paper)] md:p-8">
            <h3 className="text-2xl leading-snug md:text-3xl">
              {t("看中一个店面，现在该签约吗？", "You found a shop space. Should you sign the lease?")}
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#DAD6CE]">
              {t("假设租金在预算内，但客流和开业安排还未确认。", "The rent fits your budget, but foot traffic and opening plans are still uncertain.")}
            </p>
          </div>

          <div className="p-4 sm:p-6 md:p-8">
            <div role="group" aria-label={t("选择分析视角", "Choose a perspective")} className="grid grid-cols-2 gap-2">
              {perspectives.map(({ label, icon: Icon }, index) => (
                <button key={label[1]} type="button" aria-controls="approach-perspective" aria-pressed={active === index} onClick={() => setActive(index)}
                  className="flex min-h-12 items-center justify-center gap-2 border border-[#ADA394] px-2 py-2 text-sm font-semibold leading-snug transition-colors hover:border-[#6B5A40] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B5A40] aria-pressed:border-[#B9A37A] aria-pressed:bg-[#B9A37A] sm:px-4">
                  <Icon size={17} className="shrink-0" aria-hidden="true" />
                  {t(...label)}
                </button>
              ))}
            </div>

            <div id="approach-perspective" aria-live="polite" className="mt-5">
              <h3 className="text-2xl leading-tight">{t(...perspective.title)}</h3>
              <ul className="mt-4 grid gap-2 sm:grid-cols-3">
                {perspective.points.map(([labelZh, labelEn, descZh, descEn]) => (
                  <li key={labelEn} className="border-t border-[#B8B0A3] px-1 pt-3">
                    <p className="text-sm font-semibold">{t(labelZh, labelEn)}</p>
                    <p className="mt-1 text-sm leading-6 text-[var(--brand-body)]">{t(descZh, descEn)}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-start gap-3 border-l-2 border-[#B9A37A] bg-[var(--brand-paper)] px-4 py-3">
          <Check size={18} className="mt-0.5 shrink-0 text-[#6B5A40]" aria-hidden="true" />
          <div className="text-sm leading-6">
            <span className="font-semibold">{t("综合下一步", "Putting both views together")}</span>
            <ArrowRight size={14} className="mx-2 inline align-middle" aria-hidden="true" />
            <span className="text-[var(--brand-body)]">{t("先验证客流和成本，再谈试营与租约退出条件。奇门视角提出的问题，也要回到现实中核实。",
              "Check demand and costs first, then discuss a trial and exit terms. Use the Qimen questions to guide further checks.")}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
