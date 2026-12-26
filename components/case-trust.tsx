"use client";

import { useLanguage } from "@/contexts/language-context";

export default function CaseTrust() {
  const { t } = useLanguage();
  const cases = [
    { t: t("超过10亿新币并购 · 我劝客户放弃", "Over S$1 billion acquisition · Advising the client to walk away"), d: t("一宗超过10亿新币的并购摆在面前。黄老师以奇门遁甲分析潜在风险，建议客户止步。真正的破局，有时不是拿下，而是敢于放下。", "Master Huang used Qimen Dunjia to explore potential risks in a proposed acquisition exceeding S$1 billion and advised the client to walk away. Sometimes finding a way forward means knowing when to stop."), href: t("/insights/billion-dollar-acquisition-when-to-walk-away-zh", "/en/case-studies") },
    { t: t("二手房风水 · 盘面先说出厨房漏水、屋顶霉点", "Resale home · Kitchen leak and ceiling mould"), d: t("女士买下二手房后，请黄老师以奇门遁甲起盘看风水。上门前的观察包括厨房漏水、屋顶霉点及旧家具，客户反馈与实际情况吻合。现场调整后，客户表示感受到空间变化。", "The client reported that the observations from Master Huang’s chart reading before the visit matched the property, and that she noticed a change in the space after the on-site adjustments."), href: t("/zh/case-studies", "/en/case-studies") },
    { t: t("盘面开口：这房子十多年前出过大事", "A family home · An event from over a decade ago"), d: t("客户来咨询家宅风水，未提及往事。黄老师从盘面提及十多年前的一场变故，客户当场证实。出于对家人隐私的尊重，具体细节不公开。", "During a residential consultation, Master Huang raised an event from over a decade earlier, which the client confirmed. Details are withheld to respect the family’s privacy."), href: t("/zh/case-studies", "/en/case-studies") },
    { t: t("职场转机 · 老板成贵人，专开Party引客", "Career turning point · Support from her employer"), d: t("8月底她工作压力大，不知该留还是该走。黄老师建议先稳住局面。客户反馈：9月17日老板专为她举办派对，邀请潜在顾客，工作迎来新局面。", "The client reported that on 17 September her boss held a party for her, inviting potential customers and opening a new chapter in her work."), href: t("/zh/case-studies", "/en/case-studies") },
    { t: t("移民留学顾问 · 调整后连续开大单", "Immigration and study consultancy · Consecutive major orders"), d: t("办公室风水调整后，客户反馈连续开大单，并同意公开分享。经营成果受多种因素影响，个案并非未来业绩承诺。", "After an office Feng Shui adjustment, the client reported consecutive major orders and agreed to share the experience. Business results depend on many factors; future performance is not guaranteed."), href: t("/zh/case-studies", "/en/case-studies") },
    { t: t("双胞胎小六会考 · 预考16/15分 → 会考10/13分", "Twins’ PSLE · From prelim scores of 16/15 to 10/13"), d: t("9月初双胞胎妈妈求助，孩子预考一个16分、一个15分。黄老师择9月9日调整居家风水布局与文昌位。客户反馈会考为10分和13分。成绩受学习投入等多种因素影响，不作提分承诺。", "Following adjustments to the home and study positions on 9 September, the client reported PSLE scores of 10 and 13. Academic results depend on study and many other factors; no improvement is promised."), href: t("/zh/case-studies", "/en/case-studies") },
    { t: t("一位妈妈的转身：从为孩子焦虑，到主动学奇门", "A mother’s turning point · From client to Qimen student"), d: t("孩子先天健康问题，让她日夜牵挂。黄老师陪她梳理思路与关注方向，她随后决定学习奇门遁甲。奇门咨询不替代医疗专业意见。", "A mother concerned about her child’s congenital health condition sought a consultation to explore perspectives and next steps. She later decided to study Qimen Dunjia. Qimen consultation does not replace medical advice."), href: t("/zh/case-studies", "/en/case-studies") },
    { t: t("超哥 · 看到卡点后调整风水", "A client · Addressing business concerns through Feng Shui"), d: t("客户反馈：看到生意卡点后邀请黄老师到家调整，调整后主动反馈，并同意公开分享。", "The client invited Master Huang to make on-site Feng Shui adjustments after a consultation, later volunteered feedback and agreed to share it."), href: t("/zh/case-studies", "/en/case-studies") },
    { t: t("中医养生馆 · 净化后空间通透轻盈", "Wellness centre · Client impressions of the space"), d: t("客户反馈：空间净化后感觉通透轻盈，并对服务表示满意。", "The client described the space as feeling lighter and more open after the traditional space-cleansing service and expressed satisfaction."), href: t("/zh/insights", "/en/insights") },
  ];
  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <h2 className="mb-2 text-center text-2xl font-semibold">{t("真实案例 · 专业智慧 · 实战破局", "Real cases · Professional insight · Practical ways forward")}</h2>
      <p className="mb-8 text-center text-sm opacity-80">{t("十八年实战，每一份信任都值得珍惜。以下案例记录真实服务经历与客户反馈，部分内容匿名整理。个案结果受多种因素影响，不代表未来结果的承诺。", "Eighteen years of practice, built on client trust. These cases record real service experiences and client feedback, with some details anonymised. Individual outcomes depend on many factors and are not guarantees of future results.")}</p>
      <div className="grid gap-4 md:grid-cols-2">
        {cases.map(c => (
          <a key={c.t} href={c.href} className="rounded-xl border p-6 hover:shadow-md">
            <h3 className="mb-2 font-semibold">{c.t}</h3>
            <p className="text-sm leading-relaxed opacity-90">{c.d}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
