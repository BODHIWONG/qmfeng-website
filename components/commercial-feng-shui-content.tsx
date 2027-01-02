"use client";

import { useEffect } from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  Check,
  Compass,
  Factory,
  Landmark,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Users,
  Warehouse,
} from "lucide-react";
import Navbar from "@/components/navbar";
import CommercialVideo from "@/components/commercial-video";
import ClientTestimonials from "@/components/client-testimonials";
import Footer from "@/components/footer";
import FloatingActions from "@/components/floating-actions";
import { useLanguage } from "@/contexts/language-context";

const WHATSAPP_BASE = "https://wa.me/6589418791";

function whatsappLink(message: string) {
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

const GENERAL_WHATSAPP_MESSAGE =
  "Hello Qimen Strategy Feng Shui, I would like to enquire about Commercial Feng Shui. Property type: Office / Factory / Warehouse / Corporate Building. Approximate size: ____. Location: ____. Industry: ____. My main business concern is: ____.";

const serviceTypes = [
  {
    image: "/images/commercial/office-circulation-and-seating.webp",
    icon: Building2,
    id: "office-feng-shui",
    navZh: "办公室",
    navEn: "Office",
    titleZh: "办公室风水",
    titleEn: "Office Feng Shui",
    ctaZh: "评估办公室",
    ctaEn: "Assess Your Office",
    suitableZh: "适合办公室、店铺、诊所、教育机构、工作室及一般商业单位。",
    suitableEn: "For offices, shops, clinics, education centres, studios and general commercial units.",
    bodyZh:
      "重点评估入口与接待区、老板及管理层位置、员工工位、部门关系、会议区、客户动线、光线、噪音与空间使用效率。",
    bodyEn:
      "Reviews the entrance and reception, founder and leadership positions, workstations, departmental relationships, meeting areas, client flow, light, noise and practical use of space.",
    bulletsZh: ["管理者专注与判断环境", "团队沟通与部门协作", "客户接待与第一印象"],
    bulletsEn: ["Leadership focus and decision environment", "Team communication and collaboration", "Client reception and first impression"],
    message:
      "Hello Qimen Strategy Feng Shui, I would like to enquire about Office Feng Shui. Property type: Office. Approximate size: ____. Location: ____. Industry: ____. Team size: ____. My main concern is: ____. ",
  },
  {
    // Unsplash warehouse scene, not a Qiming client case.
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=85",
    icon: Factory,
    id: "factory-feng-shui",
    navZh: "工厂与工业空间",
    navEn: "Factory & Industrial",
    titleZh: "工厂与工业空间风水",
    titleEn: "Factory & Industrial Feng Shui",
    ctaZh: "评估工厂与仓储",
    ctaEn: "Assess Factory & Warehouse",
    suitableZh: "适合工厂、厂房、生产设施、仓库、物流及工业单位。",
    suitableEn: "For factories, production facilities, warehouses, logistics and industrial units.",
    bodyZh:
      "重点结合生产与现实运营，评估厂区入口、原料进入、生产线、设备区域、仓储、装卸、成品出货、行政办公区与管理动线。",
    bodyEn:
      "Reviews the site entrance, raw-material flow, production lines, equipment zones, storage, loading, finished-goods movement, administrative offices and management circulation in relation to actual operations.",
    bulletsZh: ["生产、仓储与物流动线", "生产区与行政管理关系", "扩建、搬迁及设备安装时机"],
    bulletsEn: ["Production, storage and logistics flow", "Relationship between operations and administration", "Expansion, relocation and equipment-installation timing"],
    message:
      "Hello Qimen Strategy Feng Shui, I would like to enquire about Factory & Industrial Feng Shui. Property type: Factory / Industrial Facility / Warehouse. Approximate size: ____. Location: ____. Industry: ____. Main production or logistics concern: ____. ",
  },
  {
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85",
    icon: Landmark,
    id: "corporate-headquarters-feng-shui",
    navZh: "企业办公大楼与总部",
    navEn: "Corporate Building & HQ",
    titleZh: "企业总部与办公大楼风水",
    titleEn: "Corporate & Headquarters Feng Shui",
    ctaZh: "评估总部大楼",
    ctaEn: "Assess Headquarters",
    suitableZh: "适合企业总部、独立办公大楼、多层办公空间及企业园区。",
    suitableEn: "For corporate headquarters, standalone office buildings, multi-storey offices and business campuses.",
    bodyZh:
      "重点评估大楼整体朝向与入口、大堂接待、高层办公室、董事会会议室、多楼层部门关系、电梯楼梯动线、客户区域及企业形象空间。",
    bodyEn:
      "Reviews the building orientation and main entrance, lobby and reception, executive offices, boardrooms, departments across floors, lift and stair circulation, client areas and corporate-image spaces.",
    bulletsZh: ["董事长、CEO及高层管理空间", "多楼层部门关系与组织动线", "总部形象、客户信任与接待体验"],
    bulletsEn: ["Chairperson, CEO and executive spaces", "Cross-floor departmental and organisational flow", "Headquarters image, client confidence and reception experience"],
    message:
      "Hello Qimen Strategy Feng Shui, I would like to enquire about Corporate Building & Headquarters Feng Shui. Property type: Corporate Building / Headquarters / Multi-storey Office. Approximate size or number of floors: ____. Location: ____. Industry: ____. Main concern: ____. ",
  },
];

const importancePoints = [
  {
    icon: Building2,
    titleZh: "办公室不是单纯的装修空间",
    titleEn: "An Office Is More Than Interior Design",
    bodyZh:
      "办公室承载管理、沟通、客户接待和日常执行。入口、座位、动线、会议区与管理者位置，都会影响员工如何使用空间。",
    bodyEn:
      "An office carries management, communication, client reception and daily execution. The entrance, seating, circulation, meeting areas and leadership position all shape how people use the space.",
  },
  {
    icon: Compass,
    titleZh: "管理者的位置影响专注与判断",
    titleEn: "Leadership Position Affects Focus and Judgment",
    bodyZh:
      "老板或管理层长期处在受干扰、背后无靠、动线冲击或视野受限的位置，可能增加疲劳、分心和管理压力。",
    bodyEn:
      "When founders or managers work in exposed, interrupted or poorly supported positions, the environment may add distraction, fatigue and management pressure.",
  },
  {
    icon: Users,
    titleZh: "团队布局影响协作方式",
    titleEn: "Team Layout Shapes Collaboration",
    bodyZh:
      "工位密度、部门位置、通道、噪音与会议空间，会影响专注、沟通效率、隐私和团队之间的互动。",
    bodyEn:
      "Workstation density, departmental placement, circulation, noise and meeting areas can influence concentration, communication, privacy and team interaction.",
  },
  {
    icon: BriefcaseBusiness,
    titleZh: "客户接待空间代表企业第一印象",
    titleEn: "Reception Space Shapes the First Business Impression",
    bodyZh:
      "入口、接待区、洽谈区和客户动线是否清楚、稳定、有秩序，会直接影响客户进入公司的体验。",
    bodyEn:
      "The entrance, reception, discussion areas and client route influence whether the business feels clear, stable and professionally organised from the first visit.",
  },
];

const environmentReviews = [
  {
    icon: Building2,
    titleZh: "办公室重点",
    titleEn: "Office Review",
    itemsZh: [
      "入口、门向与接待区",
      "老板办公室与管理层位置",
      "员工工位、部门关系与协作动线",
      "会议室、谈判区与客户沟通空间",
      "光线、通风、噪音与空间压迫感",
    ],
    itemsEn: [
      "Entrance, orientation and reception",
      "Founder office and leadership positions",
      "Workstations, departments and collaboration flow",
      "Meeting, negotiation and client discussion areas",
      "Light, ventilation, noise and spatial pressure",
    ],
  },
  {
    icon: Factory,
    titleZh: "工厂与工业空间重点",
    titleEn: "Factory & Industrial Review",
    itemsZh: [
      "厂区总入口、主要门向与车辆动线",
      "原料进入、生产加工、仓储与成品出货",
      "机器设备、生产线及大型设施位置",
      "装卸区、物流通道与仓库关系",
      "厂长、管理层、行政与生产区域关系",
    ],
    itemsEn: [
      "Site entrance, main orientation and vehicle circulation",
      "Raw materials, production, storage and finished-goods flow",
      "Machinery, production lines and major equipment positions",
      "Loading areas, logistics routes and warehouse relationships",
      "Factory management, administration and production-zone relationships",
    ],
  },
  {
    icon: Landmark,
    titleZh: "企业办公大楼与总部重点",
    titleEn: "Corporate Building & Headquarters Review",
    itemsZh: [
      "大楼整体朝向、主要入口与大堂",
      "董事长、CEO与高层办公室",
      "董事会会议室与重大谈判区域",
      "不同楼层、部门及核心功能的关系",
      "电梯、楼梯、公共区域与访客动线",
    ],
    itemsEn: [
      "Building orientation, main entrance and lobby",
      "Chairperson, CEO and executive offices",
      "Boardrooms and major negotiation areas",
      "Relationships between floors, departments and key functions",
      "Lifts, stairs, common areas and visitor circulation",
    ],
  },
];

const suitableSituations = [
  {
    titleZh: "准备租用、购买或开发新空间",
    titleEn: "Selecting or Developing a New Space",
    bodyZh: "在签约、装修、设备规划或搬入前，先评估空间是否适合企业当前阶段与实际运营。",
    bodyEn: "Review whether the site fits the company’s stage and operations before signing, designing, installing equipment or moving in.",
  },
  {
    titleZh: "现有空间长期使用不顺",
    titleEn: "The Current Space Does Not Work Well",
    bodyZh: "员工分心、生产或物流动线混乱、空间拥堵、管理困难、客户体验差，或老板长期感到疲惫。",
    bodyEn: "Useful when distraction, production or logistics confusion, congestion, management difficulty, weak client experience or founder fatigue persists.",
  },
  {
    titleZh: "企业正在扩张、转型或重组",
    titleEn: "Expansion, Transition or Restructuring",
    bodyZh: "团队、生产、部门与管理方式变化后，旧空间布局可能已经不再支持新的经营需求。",
    bodyEn: "When teams, production, departments or management structures change, the existing layout may no longer support the new operating model.",
  },
  {
    titleZh: "装修、扩建或设备安装前",
    titleEn: "Before Renovation, Expansion or Equipment Installation",
    bodyZh: "先确认入口、管理层、工位、生产仓储、会议区和主要动线，再进入设计、施工与设备安排。",
    bodyEn: "Clarify entrances, leadership, workstations, production and storage, meeting areas and circulation before design, construction or equipment planning.",
  },
];

const process = [
  {
    no: "01",
    titleZh: "说明企业与空间情况",
    titleEn: "Share the Business and Space Context",
    bodyZh: "提供物业类型、面积或楼层、地点、行业、团队或生产规模及希望改善的重点。",
    bodyEn: "Provide the property type, size or floors, location, industry, team or production scale and the main concern to improve.",
  },
  {
    no: "02",
    titleZh: "确认资料与评估范围",
    titleEn: "Confirm Information and Scope",
    bodyZh: "顾问会说明是否需要平面图、厂区图、照片、现场查看，以及本次评估的具体范围。",
    bodyEn: "The consultant confirms whether floor plans, site plans, photos or an on-site visit are required and defines the assessment scope.",
  },
  {
    no: "03",
    titleZh: "结合经营与运营需求评估空间",
    titleEn: "Assess the Space Against Business Operations",
    bodyZh: "不只看方位，也结合管理、团队、生产、物流、客户动线与实际经营目标进行判断。",
    bodyEn: "The review considers not only direction, but also management, teams, production, logistics, client flow and the actual business objective.",
  },
  {
    no: "04",
    titleZh: "确认调整重点与实施次序",
    titleEn: "Prioritise Adjustments and Implementation",
    bodyZh: "根据确认的服务范围，整理应优先调整的位置、动线、部门关系与空间使用方式。",
    bodyEn: "Within the confirmed scope, prioritise positions, circulation, departmental relationships and the use of space that require adjustment.",
  },
];

export default function CommercialFengShuiContent() {
  const { lang, t } = useLanguage();

  // Native fragment navigation may align the card flush with the viewport.
  // Keep the real target below the fixed header on direct links, same-page
  // navigation and browser history without changing the URL or disabling links.
  useEffect(() => {
    let frame = 0;
    let secondFrame = 0;
    const alignTarget = () => {
      const id = window.location.hash.slice(1);
      if (id !== "service-types" && !serviceTypes.some(service => service.id === id)) return;
      cancelAnimationFrame(frame);
      cancelAnimationFrame(secondFrame);
      frame = requestAnimationFrame(() => {
        secondFrame = requestAnimationFrame(() => {
          const target = document.getElementById(id);
          if (!target) return;
          const header = document.querySelector("header")?.getBoundingClientRect().bottom ?? 0;
          const top = Math.max(0, window.scrollY + target.getBoundingClientRect().top - header - 16);
          window.scrollTo({ top, behavior: "instant" });
        });
      });
    };
    alignTarget();
    window.addEventListener("hashchange", alignTarget);
    window.addEventListener("popstate", alignTarget);
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(secondFrame);
      window.removeEventListener("hashchange", alignTarget);
      window.removeEventListener("popstate", alignTarget);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#211D1B] text-white">
      <Navbar />
      <main>
        <section className="relative isolate overflow-hidden border-b border-[#C5A36A]/20 px-4 pb-20 pt-36 md:pb-28 md:pt-44">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_18%,rgba(214,173,99,0.20),transparent_36%)]" />
          <div className="absolute inset-y-0 right-0 hidden w-[58%] md:block">
            <img src="/images/office-panorama.jpg" alt="" className="h-full w-full object-cover object-center opacity-75" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#211D1B] via-[#211D1B]/85 to-[#211D1B]/30" />
          </div>
          <div className="absolute inset-0 md:hidden">
            <img src="/images/office-panorama.jpg" alt="" className="h-full w-full object-cover opacity-20" />
            <div className="absolute inset-0 bg-[#211D1B]/80" />
          </div>
          <div className="container relative mx-auto max-w-6xl">
            <div className="max-w-5xl">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#C5A36A]">
                {t(
                  "商业风水｜办公室、工厂与企业办公大楼",
                  "Commercial Feng Shui · Office, Factory & Corporate Building"
                )}
              </p>
              <h1
                className="mt-6 text-[clamp(1.875rem,8.5vw,2.25rem)] font-semibold leading-[1.23] text-balance text-[#f4dfb0] md:text-7xl md:leading-[1.04]"
                style={{ fontFamily: "var(--font-cormorant), var(--font-noto-serif), serif" }}
              >
                {t(
                  "企业空间，应当支持企业每天如何运作",
                  "Your Business Space Should Support How the Organisation Operates"
                )}
              </h1>
              <p data-commercial-hero-copy="" className="mt-7 max-w-4xl text-pretty text-base leading-8 text-white/80 md:text-lg">
                {lang === "zh" ? <>
                  启明遁甲的商业风水服务覆盖办公室、工厂与工业空间，以及企业办公大楼与总部。以奇门遁甲时空分析为核心，运用启明遁甲决策风水实战方法，结合风水形势与理气，评估朝向、空间格局及团队与客户动线。根据企业实际经营需求，<span className="whitespace-nowrap">提出针对性布局建议。</span>
                </> : "Qimen Strategy Feng Shui provides Commercial Feng Shui for offices, factories and industrial facilities, as well as corporate buildings and headquarters. The Qimen Strategy Feng Shui approach combines Qimen time-space analysis, Feng Shui form and Li Qi with an assessment of orientation, layout, staff and visitor circulation, tailored to actual business needs."}
              </p>
              <nav id="commercial-service-navigation" aria-label={t("选择企业风水服务", "Choose commercial Feng Shui services")} className="mt-8 flex flex-wrap gap-3 text-sm font-semibold text-[#F4EFE5] max-md:pr-14">
                {serviceTypes.map((service) => (
                  <a key={service.id} href={`#${service.id}`} data-commercial-space-link={service.id} className="inline-flex min-h-11 max-w-full items-center gap-2 border border-[#C5A36A]/65 px-4 py-2.5 text-left leading-snug transition-colors hover:border-[#C5A36A] hover:bg-[#C5A36A]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A36A]">
                    <span>{t(service.navZh, service.navEn)}</span>
                    <ArrowRight size={16} className="shrink-0 text-[#C5A36A]" aria-hidden="true" />
                  </a>
                ))}
                <a href={whatsappLink(t("您好，启明遁甲，我想咨询企业风水 S$888 起的服务及初步评估。场所：____；面积：____；希望改善的问题：____。", "Hello Qimen Strategy Feng Shui, I would like to enquire about commercial Feng Shui from S$888 and an initial assessment. Property: ____. Size: ____. Main concern: ____."))} target="_blank" rel="noopener noreferrer" data-commercial-initial-enquiry="" data-conversion="commercial_feng_shui_enquiry" className="inline-flex min-h-11 max-w-full items-center gap-2 border border-[#C5A36A] bg-[#571C24] px-4 py-2.5 text-left leading-snug text-[#F4EFE5] transition-colors hover:bg-[#40141b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A36A]">
                  <span>{t("企业风水 S$888 起", "Commercial Feng Shui from S$888")}</span>
                  <MessageCircle size={16} className="shrink-0" aria-hidden="true" />
                </a>
              </nav>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-white/80">{t("按物业面积、项目范围与服务内容评估报价，初评与完整布局分别确认费用。","Fees depend on property size, project scope and service requirements. Initial assessment and full layout are quoted separately.")}</p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <a
                  href={whatsappLink(GENERAL_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 brand-booking-cta px-7 py-4 text-sm font-bold uppercase tracking-[0.12em]"
                >
                  <MessageCircle size={18} />
                  {t("咨询商业风水", "Enquire About Commercial Feng Shui")}
                </a>
                <a
                  href="#service-types"
                  className="inline-flex items-center justify-center gap-3 border border-[#C5A36A]/65 px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-[#f4dfb0] hover:bg-[#C5A36A]/10"
                >
                  {t("查看三类企业空间服务", "View Commercial Space Services")}
                  <ArrowRight size={17} />
                </a>
              </div>
              <a href={lang==="zh"?"/zh/feng-shui-lab":"/en/feng-shui-lab"} className="mt-5 inline-flex min-h-11 items-center gap-2 text-[#f4dfb0] underline underline-offset-4"><Compass size={18}/>{t("体验办公室与工厂风水模型","Try the office & factory Feng Shui model")}<ArrowRight size={16}/></a>
            </div>
          </div>
        </section>

        <section id="light-touch-optimization" className="bg-[#F4EFE5] px-5 py-16 text-[#211D1B]">
          <div className="mx-auto max-w-5xl">
            <h2 className="font-serif text-3xl font-semibold text-[#571C24]">{t("企业风水轻量化调整", "Light-touch commercial Feng Shui optimization")}</h2>
            <p className="mt-4 leading-8">{t("优先采用不动硬装的方案，不强制购买摆件。先排查商业逻辑、工位及办公动线，再确定调整优先级。", "No renovation where feasible, no mandatory items. We first review business operations, workstation arrangements and office circulation before prioritizing adjustments.")}</p>
            <p className="mt-4 leading-8">{t("交付《一页纸空间调整优先级清单》，并提供调整后30天回访复盘。按物业与项目范围评估报价。", "Receive a one-page spatial adjustment priority checklist and a 30-day follow-up review after adjustments. Scope-based quotation.")}</p>
            <a className="mt-6 inline-flex min-h-12 items-center rounded border border-[#C5A36A] bg-[#571C24] px-5 py-3 font-semibold text-[#F4EFE5]" data-conversion="commercial_feng_shui_enquiry" target="_blank" rel="noopener noreferrer" href={WHATSAPP_BASE + "?text=" + encodeURIComponent(t("您好，我想咨询企业风水轻量化调整，并提供办公室或工厂平面图。", "Hello, I would like to enquire about light-touch commercial Feng Shui and share my office or factory floor plan."))}>{t("WhatsApp 发送办公室／工厂平面图", "WhatsApp your office or factory floor plan")} · +65 8941 8791</a>
          </div>
        </section>
        <section id="service-types" style={{ scrollMarginTop: "6rem" }} className="scroll-mt-28 px-4 py-20 md:py-28">
          <div className="container mx-auto max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#C5A36A]">
              {t("商业风水服务范围", "Commercial Feng Shui Services")}
            </p>
            <h2
              className="mt-4 max-w-4xl text-3xl font-semibold leading-tight text-[#f4dfb0] md:text-5xl"
              style={{ fontFamily: "var(--font-cormorant), var(--font-noto-serif), serif" }}
            >
              {t(
                "不同企业空间，需要不同的评估重点",
                "Different Business Environments Require Different Review Priorities"
              )}
            </h2>
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {serviceTypes.map((service) => {
                const Icon = service.icon;
                const bullets = lang === "zh" ? service.bulletsZh : service.bulletsEn;
                return (
                  <article key={service.titleEn} id={service.id} style={{ scrollMarginTop: "6rem" }} className="flex h-full scroll-mt-28 md:scroll-mt-32 flex-col overflow-hidden border border-[#C5A36A]/25 bg-white/[0.035]">
                    <div className="relative h-48 overflow-hidden">
                      <img src={service.image} alt={service.icon === Factory ? t("仓储物流实景示意：货架、库存与工业空间", "Warehouse logistics reference photograph: storage racks, inventory and industrial space") : t(service.titleZh, service.titleEn)} loading="lazy" className="h-full w-full object-cover transition duration-500 hover:scale-[1.03]" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#211D1B]/75 via-transparent to-transparent" />
                      <Icon className="absolute bottom-4 left-5 text-[#f0c875]" size={27} />
                      {service.icon === Factory && <span className="absolute bottom-4 right-4 text-xs text-white/90">{t("仓储物流场景示意", "Warehouse reference photo")}</span>}
                    </div>
                    <div className="flex flex-1 flex-col p-7">
                    <h3 className="text-2xl font-semibold leading-tight text-[#f4dfb0] lg:min-h-[3.75rem] lg:text-xl xl:text-2xl">{t(service.titleZh, service.titleEn)}</h3>
                    <p className="mt-3 text-sm font-semibold leading-6 text-[#C5A36A]">{t(service.suitableZh, service.suitableEn)}</p>
                    <p className="mt-4 text-sm leading-7 text-white/62">{t(service.bodyZh, service.bodyEn)}</p>
                    <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
                      {bullets.map((bullet) => (
                        <p key={bullet} className="flex items-start gap-3 text-sm leading-6 text-white/70">
                          <Check className="mt-1 shrink-0 text-[#C5A36A]" size={16} />
                          {bullet}
                        </p>
                      ))}
                    </div>
                    <div className="mt-auto pt-6">
                    <a
                      data-commercial-service-cta=""
                      href={whatsappLink(service.message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 w-full items-center justify-between gap-3 border border-[#C5A36A]/60 px-5 py-3.5 text-sm font-bold text-[#f4dfb0] transition hover:bg-[#C5A36A] hover:text-black"
                    >
                      {t(service.ctaZh, service.ctaEn)}
                      <ArrowRight size={16} className="shrink-0" aria-hidden="true" />
                    </a>
                    </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <CommercialVideo enquiryHref={whatsappLink(t("您好，启明遁甲，我想预约企业风水初步评估。场所：办公室／商铺／工厂；地点：____；面积：____；希望了解的问题：____。", "Hello Qimen Strategy Feng Shui, I would like to arrange an initial Commercial Feng Shui assessment. Property: Office / Shop / Factory. Location: ____. Approximate size: ____. Main concern: ____."))} />

        <ClientTestimonials placement="commercial" />

        <section id="office-importance" className="bg-[#F4EFE5] px-4 py-20 text-[#211D1B] md:py-28">
          <div className="container mx-auto max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#a8753f]">
              {t("办公空间风水的重要性", "Why Office Feng Shui Matters")}
            </p>
            <h2
              className="mt-4 max-w-4xl text-3xl font-bold leading-tight md:text-5xl"
              style={{ fontFamily: "var(--font-cormorant), var(--font-noto-serif), serif" }}
            >
              {t(
                "企业每天的判断、沟通与执行，都发生在同一个空间里",
                "Daily Decisions, Communication and Execution All Happen Inside the Same Space"
              )}
            </h2>
            <p className="mt-5 max-w-4xl text-base leading-8 text-[#5f4e3d]">
              {t(
                "办公空间风水是商业风水的重要组成部分。老板和管理层长期工作的环境、员工如何协作、客户如何进入和感受公司，都会在日常经营中不断重复。",
                "Office Feng Shui remains a core part of Commercial Feng Shui. The environment in which leaders work, the way teams collaborate and the experience clients have when entering the company are repeated every business day."
              )}
            </p>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {[
                { src: "/images/commercial/commercial-reception-lounge.webp", zh: "商务接待与洽谈空间", en: "Commercial reception and discussion area", detailZh: "入口、接待与访客体验", detailEn: "Reception, visitor experience" },
                { src: "/images/commercial/office-circulation-and-seating.webp", zh: "办公室通道与工位布局", en: "Office circulation and workstation layout", detailZh: "人员动线与工位位置", detailEn: "Circulation and seating positions" },
                { src: "/images/commercial/office-team-workstations.webp", zh: "开放式团队工位", en: "Open-plan team workstations", detailZh: "团队协作与办公环境", detailEn: "Team collaboration and workplace environment" },
                { src: "/images/commercial/office-workspace-operations.webp", zh: "日常办公与功能分区", en: "Office work areas and functional zones", detailZh: "空间使用与设备位置", detailEn: "Space use and equipment placement" },
              ].map((photo) => (
                <figure key={photo.src} className="overflow-hidden border border-[#d8c6ae] bg-white">
                  <img src={photo.src} alt={t(photo.zh, photo.en)} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" width={1200} height={900} />
                  <figcaption className="px-5 py-4"><p className="font-semibold">{t(photo.zh, photo.en)}</p><p className="mt-1 text-sm text-[#5f4e3d]">{t(photo.detailZh, photo.detailEn)}</p></figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-3 text-xs text-[#5f4e3d]">{t("空间场景展示 · 依据原始照片作光线与匿名化处理。","Illustrative interiors based on original photographs, retouched for lighting and anonymisation.")}</p>
            <div className="mt-12 grid gap-5 md:grid-cols-2">
              {importancePoints.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.titleEn} className="border border-[#d8c6ae] bg-white p-7 shadow-sm">
                    <Icon className="text-[#a8753f]" size={25} />
                    <h3 className="mt-5 text-2xl font-bold">{t(item.titleZh, item.titleEn)}</h3>
                    <p className="mt-4 text-sm leading-7 text-[#5f4e3d]">{t(item.bodyZh, item.bodyEn)}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="px-4 py-20 md:py-28">
          <div className="container mx-auto max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#C5A36A]">
              {t("不同空间的评估重点", "Review Priorities by Environment")}
            </p>
            <h2
              className="mt-4 max-w-4xl text-3xl font-semibold leading-tight text-[#f4dfb0] md:text-5xl"
              style={{ fontFamily: "var(--font-cormorant), var(--font-noto-serif), serif" }}
            >
              {t(
                "从老板办公室到生产物流，再到总部多楼层组织关系",
                "From Leadership Offices to Production Flow and Multi-Floor Headquarters"
              )}
            </h2>
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {environmentReviews.map((review) => {
                const Icon = review.icon;
                const items = lang === "zh" ? review.itemsZh : review.itemsEn;
                return (
                  <article key={review.titleEn} className="border border-[#C5A36A]/20 bg-white/[0.035] p-7">
                    <Icon className="text-[#C5A36A]" size={26} />
                    <h3 className="mt-5 text-2xl font-semibold text-[#f4dfb0]">{t(review.titleZh, review.titleEn)}</h3>
                    <div className="mt-6 space-y-3">
                      {items.map((item) => (
                        <p key={item} className="flex items-start gap-3 text-sm leading-7 text-white/65">
                          <Check className="mt-1 shrink-0 text-[#C5A36A]" size={16} />
                          {item}
                        </p>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-[#F4EFE5] px-4 py-20 text-[#211D1B] md:py-28">
          <div className="container mx-auto max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#a8753f]">
              {t("何时适合评估", "When to Review the Space")}
            </p>
            <h2
              className="mt-4 max-w-4xl text-3xl font-bold leading-tight md:text-5xl"
              style={{ fontFamily: "var(--font-cormorant), var(--font-noto-serif), serif" }}
            >
              {t("不要等装修完成、设备落位或问题扩大后才处理", "Do Not Wait Until Renovation, Equipment Placement or Problems Are Finalised")}
            </h2>
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {suitableSituations.map((item) => (
                <article key={item.titleEn} className="border-t-2 border-[#a8753f] bg-white p-6 shadow-sm">
                  <h3 className="text-xl font-bold">{t(item.titleZh, item.titleEn)}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#5f4e3d]">{t(item.bodyZh, item.bodyEn)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-20 md:py-28">
          <div className="container mx-auto max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#C5A36A]">
              {t("评估流程", "Assessment Process")}
            </p>
            <h2
              className="mt-4 max-w-4xl text-3xl font-semibold leading-tight text-[#f4dfb0] md:text-5xl"
              style={{ fontFamily: "var(--font-cormorant), var(--font-noto-serif), serif" }}
            >
              {t("先理解企业运营，再判断空间", "Understand the Operations Before Assessing the Space")}
            </h2>
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {process.map((item) => (
                <article key={item.no} className="border border-[#C5A36A]/20 bg-white/[0.035] p-6">
                  <p className="text-sm font-bold text-[#C5A36A]">{item.no}</p>
                  <h3 className="mt-4 text-xl font-semibold text-[#f4dfb0]">{t(item.titleZh, item.titleEn)}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/62">{t(item.bodyZh, item.bodyEn)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-[#C5A36A]/20 bg-[#211D1B] px-4 py-20 md:py-24">
          <div className="container mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <ShieldCheck className="text-[#C5A36A]" size={27} />
              <h2
                className="mt-5 text-3xl font-semibold leading-tight text-[#f4dfb0] md:text-5xl"
                style={{ fontFamily: "var(--font-cormorant), var(--font-noto-serif), serif" }}
              >
                {t("专业服务与项目范围", "Professional Service and Project Scope")}
              </h2>
            </div>
            <div className="space-y-4">
              {[
                t("结合企业现实处境与空间条件，明确布局调整的优先事项；经营成果也受市场与管理等因素影响。", "We clarify layout priorities in the context of each business; commercial outcomes also depend on market and management factors."),
                t("不会强迫客户购买任何摆件、物品或额外产品。", "Clients are not pressured to purchase objects, products or additional items."),
                t("工厂风水不替代工业工程、生产管理、机械、电气、消防、职业安全与法定合规意见。", "Factory Feng Shui does not replace industrial engineering, production management, mechanical, electrical, fire-safety, occupational-safety or statutory compliance advice."),
                t("办公大楼风水不替代建筑、室内设计、结构、消防、工程、安全或其他受监管专业意见。", "Corporate-building Feng Shui does not replace architectural, interior-design, structural, fire-safety, engineering, safety or other regulated professional advice."),
                t("具体服务范围、是否上门及费用，会在了解物业后确认。", "The exact scope, whether an on-site visit is required and the quotation are confirmed after reviewing the property."),
              ].map((item) => (
                <p key={item} className="flex items-start gap-3 border-b border-white/10 pb-4 text-sm leading-7 text-white/65">
                  <Check className="mt-1 shrink-0 text-[#C5A36A]" size={17} />
                  {item}
                </p>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-[#C5A36A]/20 px-4 py-16">
          <div className="container mx-auto max-w-6xl">
            <p className="text-xs font-bold tracking-[0.24em] text-[#C5A36A]">{t("真实案例", "REAL CASE STUDY")}</p>
            <h2 className="mt-4 text-3xl font-semibold text-[#f4dfb0]">{t("从奇门财位分析到现场风水调整", "From Qimen Wealth Sector Analysis to On-Site Feng Shui")}</h2>
            <p className="mt-4 max-w-3xl text-base leading-8 text-white/70">{t("客户曾咨询三位风水师。黄启明老师结合奇门盘与现场环境进行调整，一周后客户反馈经营有了起色、欠款开始收回。", "After consulting three Feng Shui practitioners, a business owner sought Huang Qiming’s assessment. One week after the site adjustment, the client reported improving business and recovery of outstanding payments.")}</p>
            <a href={lang === "zh" ? "/insights/singapore-business-feng-shui-wealth-sector-case-zh" : "/insights/singapore-business-feng-shui-wealth-sector-case"} className="mt-6 inline-flex items-center gap-3 border border-[#C5A36A]/60 px-5 py-3 text-sm font-semibold text-[#f4dfb0] hover:bg-[#C5A36A]/10">{t("阅读完整企业风水案例", "Read the full business Feng Shui case study")}<ArrowRight size={16} /></a>
            <div className="mt-8 border-t border-[#C5A36A]/30 pt-6"><h3 className="text-2xl font-semibold text-[#f4dfb0]">{t("办公室调整后客户反馈案例","Client feedback after office layout adjustment")}</h3><p className="mt-3 max-w-3xl leading-7 text-white/70">{t("11月30日调整办公室动线后，客户在12月6日与17日先后反馈各接到四个大单。","Following the 30 November office layout adjustment, the client reported four major orders on 6 December and another four on 17 December.")}</p><a href={lang==="zh"?"/insights/singapore-office-feng-shui-eight-orders-case-zh":"/insights/singapore-office-feng-shui-eight-orders-case"} className="mt-4 inline-flex min-h-11 items-center gap-2 text-[#f4dfb0] underline underline-offset-4">{t("阅读完整办公室案例","Read the office case")}<ArrowRight size={16}/></a></div>
            <div className="mt-8 border-t border-[#C5A36A]/30 pt-6">
              <h3 className="text-2xl font-semibold text-[#f4dfb0]">{t("工厂经营卡点：客户反馈生意好转、应收账款陆续收回", "Factory Feng Shui: improved business and recovery of outstanding payments")}</h3>
              <p className="mt-3 max-w-3xl leading-7 text-white/70">{t("2026年9月，黄启明老师结合奇门遁甲与现场格局，针对工厂财位及大门纳气口进行调整。约一个月后，客户反馈经营已有起色。", "In September 2026, Huang Qiming reviewed a factory’s wealth sector and main entrance through Qimen Dunjia and an on-site assessment. About a month later, the client reported improved business.")}</p>
              <a href={lang === "zh" ? "/insights/singapore-factory-commercial-feng-shui-case-study-zh" : "/insights/singapore-factory-commercial-feng-shui-case-study"} className="mt-4 inline-flex min-h-11 items-center gap-2 text-[#f4dfb0] underline underline-offset-4">{t("阅读新加坡工厂风水案例", "Read the Singapore factory Feng Shui case")}<ArrowRight size={16}/></a>
            </div>
            <div className="mt-8 border-t border-[#C5A36A]/30 pt-6">
              <h3 className="text-2xl font-semibold text-[#f4dfb0]">{t("企业风水的核心：识气、察势、调局", "Commercial Feng Shui: understanding qi, reading the situation and refining the layout")}</h3>
              <p className="mt-3 max-w-3xl leading-7 text-white/70">{t("从古典气论到现代办公室、工厂、仓库及企业总部的实际应用，了解启明遁甲如何运用启明遁甲决策风水实战方法。", "Explore how classical qi theory and Qimen Dunjia inform the assessment of modern offices, factories, warehouses and headquarters.")}</p>
              <a href={lang === "zh" ? "/insights/what-is-qi-feng-shui-sheng-qi-singapore-zh" : "/insights/what-is-qi-feng-shui-sheng-qi-singapore"} className="mt-4 inline-flex min-h-11 items-center gap-2 text-[#f4dfb0] underline underline-offset-4">{t("阅读企业风水专题", "Explore the commercial Feng Shui guide")}<ArrowRight size={16}/></a>
            </div>
          </div>
        </section>

        <section id="phased-engagement" aria-labelledby="phased-engagement-heading" className="px-4 py-12 md:py-16">
          <div className="container mx-auto max-w-6xl border border-[#C5A36A] bg-[#F4EFE5] p-6 text-[#211D1B] sm:p-10">
            <h2 id="phased-engagement-heading" className="text-2xl font-semibold leading-tight text-[#571C24] md:text-4xl">
              {t("分段合作机制｜以结果为导向的企业破局专项", "Phased Engagement Model | Outcome-Focused Business Breakthrough Advisory")}
            </h2>
            <p className="mt-5 max-w-4xl leading-8">{t("启明遁甲深知，许多企业主在找到我们之前，或许已经尝试过不同方法、甚至调整过环境，却仍未真正解开眼前的经营卡点。", "Many business owners come to us after trying multiple approaches—or even previous consultations—without resolving the core bottlenecks holding their company back.")}</p>
            <p className="mt-4 max-w-4xl leading-8">{t("针对符合条件的企业经营破局专项，我们提供「分段式合作机制」——先完成现实问题拆解、奇门局势分析与空间规划落地，后续结合实际推进与阶段性反馈进行评估结算。", "For qualifying Business Breakthrough & Commercial Advisory engagements, we offer a phased engagement structure. We begin with practical business diagnostics, Qimen strategic analysis, and actionable spatial planning, with subsequent milestones aligned to real-world execution and review.")}</p>
            <p className="mt-4 max-w-4xl leading-8">{t("先看清问题，再谈合作；重实际落地，不空谈承诺。具体适用资格与合作细则，将于 1 对 1 初步诊断后为您单独说明。", "Clarity before commitment; substance over hype. Eligibility and specific engagement terms are discussed privately following your initial 1-on-1 diagnostic consultation.")}</p>
            <a href={whatsappLink(t("您好，启明遁甲，我想预约1对1企业破局初步诊断。", "Hello Qimen Strategy Feng Shui, I would like to book a 1-on-1 Business Breakthrough diagnostic consultation."))} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 max-w-full flex-wrap items-center justify-center gap-2 border border-[#C5A36A] bg-[#571C24] px-5 py-3 text-sm font-semibold text-[#F4EFE5] hover:bg-[#40141b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#571C24]">
              <MessageCircle size={18} aria-hidden="true" />
              {t("预约 1 对 1 企业破局初步诊断", "Book a 1-on-1 Diagnostic Consultation")}
            </a>
            <p className="mt-3 text-sm">WhatsApp: +65 8941 8791</p>
          </div>
        </section>

        <section className="px-4 py-20 text-center md:py-24">
          <div className="container mx-auto max-w-4xl">
            <MapPin className="mx-auto text-[#C5A36A]" size={28} />
            <h2
              className="mt-6 text-3xl font-semibold text-[#f4dfb0] md:text-5xl"
              style={{ fontFamily: "var(--font-cormorant), var(--font-noto-serif), serif" }}
            >
              {t(
                "准备搬办公室、规划工厂，或评估企业总部？",
                "Planning an Office Move, Factory Layout or Corporate Headquarters Review?"
              )}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/65">
              {t(
                "请先说明物业类型、面积或楼层、地点、行业和希望改善的问题。顾问会确认所需资料、评估方式与服务范围。",
                "Start by sharing the property type, size or floors, location, industry and main concern. The consultant will confirm the required information, assessment method and service scope."
              )}
            </p>
            <a
              href={whatsappLink(GENERAL_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-3 brand-booking-cta px-8 py-4 text-sm font-bold uppercase tracking-[0.12em]"
            >
              <MessageCircle size={18} />
              {t("WhatsApp咨询商业风水", "WhatsApp Commercial Feng Shui Enquiry")}
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
