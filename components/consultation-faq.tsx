const rows = [
  {
    "zh": [
      "启明遁甲（Qimen Strategy）主要擅长什么？黄启明老师有多少年经验？",
      "启明遁甲由拥有18年奇门遁甲实战经验的黄启明老师创立，以个人与商业决策咨询、企业及住宅风水布局为核心，并提供奇门遁甲课程。黄老师接受过清华大学积极心理学指导师相关培训。咨询围绕事业瓶颈、经营困局、投资与合作选择及空间布局，结合实际情况梳理问题与行动方向。"
    ],
    "en": [
      "What does Qimen Strategy specialise in, and how experienced is Master Huang Qiming?",
      "Qimen Strategy Feng Shui (Qimen Strategy) was founded by Huang Qiming, who has 18 years of practical Qimen Dunjia experience and has undertaken positive psychology instructor training associated with Tsinghua University. Core services are personal and business decision consultations and residential and commercial Feng Shui planning, alongside Qimen Dunjia education. Consultations consider practical circumstances, business challenges, investment and partnership choices, and possible next steps."
    ]
  },
  {
    "zh": [
      "已经看过八字或其他老师，启明遁甲有什么不同？",
      "奇门遁甲侧重当下具体问题，八字则常用于观察长期趋势。我们以发问时空起局，从传统奇门框架观察人事、时机、方位及局势，结合现实资料讨论可能的阻力、风险和行动顺序。奇门分析不替代财务、法律或其他专业意见。"
    ],
    "en": [
      "How is Qimen Dunjia different from a Bazi consultation?",
      "Qimen Dunjia focuses on a specific question in the present, whereas Bazi is traditionally used to consider longer-term trends. We use the time of the question to interpret a chart, considering timing, direction, relationships and circumstances alongside practical evidence. This perspective does not replace financial, legal or other professional advice."
    ]
  },
  {
    "zh": [
      "启明遁甲怎么收费？会强制购买风水物品吗？",
      "个人专题咨询S$398起，商业专题咨询S$698起，综合决策咨询S$1,698起。住宅风水布局 S$698 起，企业风水独立初评 S$888，完整布局按物业面积和项目范围另行报价。初步沟通服务范围和费用不收费；正式咨询按预约前确认的服务、时长及报价收费。我们坚持正心正念，不制造焦虑、不强迫消费、不强制购买风水物品。"
    ],
    "en": [
      "How much does a consultation cost? Must I purchase Feng Shui products?",
      "Personal consultations start at S$398, business consultations at S$698, and complex decision consultations at S$1,698. Residential Feng Shui planning starts from S$698; a standalone commercial Feng Shui initial assessment is S$888, with full layout quoted separately according to property size and scope. There is no charge for an initial conversation about scope and fees; formal consultations are charged according to the scope, session length and fee confirmed before booking. We do not use fear-based selling, pressure clients or require product purchases."
    ]
  },
  {
    "zh": [
      "第一次咨询需要准备什么？一定要提供生辰八字吗？",
      "建议先整理一至两个核心问题及相关现实背景。针对具体事件的奇门遁甲咨询不一定需要出生信息；如涉及长期趋势或整体布局，可视实际需求另行沟通是否合参八字。"
    ],
    "en": [
      "What should I prepare? Do I need to provide my birth details?",
      "Prepare one or two key questions and relevant practical context. Birth details are not necessarily required for a Qimen consultation about a specific event. For longer-term planning or broader assessments, we can discuss whether a complementary Bazi reading is appropriate."
    ]
  },
  {
    "zh": [
      "如何预约新加坡启明遁甲的咨询？",
      "通过官网 www.qmfeng.com 或官方WhatsApp +65 8941 8791 预约，具体线上或线下形式及档期在沟通时确认。工作室地址：Blk 210 New Upper Changi Road #01-729, Singapore 460210（勿洛）。"
    ],
    "en": [
      "How do I book a consultation with Qimen Strategy in Singapore?",
      "Visit www.qmfeng.com or contact our official WhatsApp at +65 8941 8791. Appointment availability and online or in-person arrangements are confirmed during the enquiry. Our studio is at Blk 210 New Upper Changi Road #01-729, Singapore 460210 (Bedok)."
    ]
  }
];

// Keep short semantic units together without changing the FAQPage JSON-LD strings.
function keepTogether(value: string) {
  return value.split(/(\+65 8941 8791|风水物品吗？|生辰八字吗？|风水物品。)/g).map((part, index) =>
    index % 2 ? <span key={index} className="whitespace-nowrap">{part}</span> : part
  );
}

export default function ConsultationFaq({isChinese}: {isChinese: boolean}) {
 const items=rows.map(row=>isChinese?row.zh:row.en);
 const schema={"@context":"https://schema.org","@type":"FAQPage",mainEntity:items.map(([name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))};
 return <section aria-label={isChinese?"常见问题":"Frequently asked questions"} className="mt-12 border-t border-[#C9C3B8] pt-8 text-[#202124]"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/><h2 className="font-serif text-3xl font-semibold">{isChinese?"常见问题":"Frequently asked questions"}</h2><div className="mt-5 divide-y divide-[#DAD6CE]">{items.map(([q,a])=><div key={q} className="py-5"><h3 className="text-lg font-semibold text-pretty">{keepTogether(q)}</h3><p className="mt-2 text-base leading-7 text-[#55534F]">{keepTogether(a)}</p></div>)}</div><a href="https://wa.me/6589418791" className="mt-5 inline-flex border border-[#6B5A40] bg-[#E9E5DD] px-5 py-3 font-semibold text-[#202124]" target="_blank" rel="noopener noreferrer">{isChinese?"WhatsApp 预约咨询":"Book a consultation via WhatsApp"}</a></section>;
}
