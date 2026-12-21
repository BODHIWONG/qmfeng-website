"use client";

import { useState } from "react";
import { useLanguage } from "@/contexts/language-context";

const layers = [
  ["天盘", "Heaven", "天时", "Timing", "看九星，分析时机与形势。", "The Nine Stars suggest how favourable the timing may be."],
  ["地盘", "Earth", "地利", "Setting", "看九宫与地盘干，了解所处环境和已有条件。", "The Nine Palaces and Earth Plate stems describe the setting and existing conditions."],
  ["人盘", "Human", "人和", "People", "看八门，分析人的选择、行动与彼此配合。", "The Eight Gates reflect decisions, actions and cooperation."],
  ["神盘", "Spirit", "神助", "Subtle influences", "看八神，留意潜在的助力与阻力。", "The Eight Spirits point to less obvious sources of support or friction."],
];

type Copy = [string, string];
type Scenario = { id: string; label: Copy; headline: Copy; stages: [Copy, Copy][]; question: Copy; bridge: Copy[]; casePath?: Copy };
const scenarios: Scenario[] = [
  {
    "id": "career",
    "label": [
      "工作去留",
      "Career moves"
    ],
    "headline": [
      "留下不甘心，离开又担心，现在到底该不该动？",
      "Drained if you stay, uncertain if you leave. Is it time to move?"
    ],
    "stages": [
      [
        [
          "真正让你疲惫的，可能不是工作，而是看不到未来。",
          "What wears you down may not be the work, but the uncertainty."
        ],
        [
          "薪水稳定，职位尚可，却越来越没有方向。想走，怕从一个困局走进另一个；想留，又怕错过机会。先分清你真正想改变的是什么。",
          "The pay is steady, yet your direction feels unclear. Leaving might mean trading one problem for another; staying might mean missing an opening. What do you actually want to change?"
        ]
      ],
      [
        [
          "离开之后，真的会更好吗？",
          "Would a new job really change things?"
        ],
        [
          "奇门实战通常以日干、开门及相关用神为切入点，观察自身、现有平台与外部机会的关系，并结合岗位职责、薪酬和实际发展空间研判。",
          "A traditional Qimen reading considers the Day Stem, Open Gate and relevant chart indicators to explore the relationship between you, your current employer and alternatives, alongside actual duties, pay and prospects."
        ]
      ],
      [
        [
          "该走、该留，还是谋定而后动？",
          "Stay, leave, or prepare before moving?"
        ],
        [
          "先问清新岗位的实际职责，再比较现有平台能否改善。把想不想走，变成什么时候准备、往哪里走、需要什么条件才行动。",
          "Clarify the new role before comparing it with what can change where you are. Turn the question of leaving into a plan: what to prepare, where to look and what conditions justify a move."
        ]
      ]
    ],
    "question": [
      "你想改变的，究竟是工作，还是现在的生活状态？",
      "Is it the job you want to change, or the way your life feels right now?"
    ],
    "bridge": [
      [
        "离开就一定会更好吗？",
        "Would leaving really be better?"
      ],
      [
        "真正决定去留的是什么？",
        "What should determine your next move?"
      ]
    ],
    "casePath": [
      "/zh/case-studies/stay-or-change-jobs",
      "/en/case-studies/stay-or-change-jobs"
    ]
  },
  {
    "id": "business",
    "label": [
      "商业经营",
      "Business strategy"
    ],
    "headline": [
      "生意越做越累，是时机不对，还是方向错了？",
      "Working harder, getting nowhere: is it direction or timing?"
    ],
    "stages": [
      [
        [
          "最耗心力的，是付出很多，却始终看不到结果。",
          "Nothing drains a founder like effort without results."
        ],
        [
          "推广没停，团队也在忙，成交却越来越慢。再加预算之前，先问一问：问题究竟出在客源、产品、资金，还是执行？",
          "Marketing continues and the team is busy, yet sales slow. Before spending more, ask where the bottleneck lies: customers, the offer, cash or execution."
        ]
      ],
      [
        [
          "真正的经营阻力，可能藏在哪里？",
          "Where is the real bottleneck?"
        ],
        [
          "奇门经营分析常参考生门、开门、日干及相关用神，观察宫位生克、旺衰与制约，再对照客源、成本和现金流。短期受阻与长期结构问题，需要不同的应对。",
          "Traditional Qimen business analysis considers the Life Gate, Open Gate, Day Stem and relevant indicators, reading palace relationships and constraints against customer, cost and cash-flow data. A temporary setback and a structural problem call for different responses."
        ]
      ],
      [
        [
          "找到卡点，再决定在哪里发力。",
          "Find the bottleneck before committing more resources."
        ],
        [
          "辨清哪些业务值得投入、哪些环节需要调整、哪些条件尚未成熟。把有限的资源放到可验证的行动上，再根据反馈修正节奏。",
          "Identify which activities merit resources, which need adjustment and which conditions are not ready. Commit to testable actions and adjust the pace as evidence comes in."
        ]
      ]
    ],
    "question": [
      "你是在做能够产生结果的事，还是在做让自己感觉很努力的事？",
      "Are you doing what produces results, or what merely makes you feel busy?"
    ],
    "bridge": [
      [
        "加码之前，先看阻力藏在哪里。",
        "Before doubling down, where is the friction?"
      ],
      [
        "怎样把力量用在关键处？",
        "Where should your effort go next?"
      ]
    ],
    "casePath": [
      "/insights/gemini-recommended-qiming-dunjia-business-consultation-singapore-zh",
      "/insights/gemini-recommended-qiming-dunjia-business-consultation-singapore"
    ]
  },
  {
    "id": "partnership",
    "label": [
      "投资合作",
      "Deals & partnerships"
    ],
    "headline": [
      "条件令人心动，这场合作真的值得参与吗？",
      "The terms look compelling. Is this partnership worth pursuing?"
    ],
    "stages": [
      [
        [
          "越是诱人的机会，越值得认真审视。",
          "The more attractive the opportunity, the more it deserves scrutiny."
        ],
        [
          "回报预期漂亮，对方信心十足，还有熟人牵线。你怕错过，也隐约觉得有些条件还没说清楚。真正重要的，可能正是那些尚未核实的承诺。",
          "The projections look attractive, the partner is confident and a friend made the introduction. You fear missing out, yet some terms remain unclear. Those unverified promises may matter most."
        ]
      ],
      [
        [
          "签约之后，双方还能保持一致吗？",
          "Will incentives still align after signing?"
        ],
        [
          "传统奇门可结合日干、时干、生门、六合及相关用神，观察合作关系、宫位生克及潜在制约；实际资金、信用和合同条款仍须独立尽调。",
          "A traditional reading considers the Day and Hour Stems, Life Gate, Six Harmony and relevant palace relationships. Actual funding, creditworthiness and contract terms still require independent due diligence."
        ]
      ],
      [
        [
          "好机会经得起核验，真伙伴不催你盲签。",
          "Sound opportunities withstand scrutiny."
        ],
        [
          "把兴奋期变成验证期：明确出资、责任、收益分配与退出机制，核对对方的实际履约能力，再考虑进退节奏。奇门不能代替财务、法律或投资专业意见。",
          "Turn excitement into verification: clarify capital, responsibilities, distributions and exit terms, check the other party’s ability to deliver, then consider the pace of commitment. Qimen does not replace financial, legal or investment advice."
        ]
      ]
    ],
    "question": [
      "如果预期收益没有兑现，你还能承受这个决定吗？",
      "If expected returns never materialise, can you live with the decision?"
    ],
    "bridge": [
      [
        "报表之外，还有什么值得核实？",
        "What deserves scrutiny beyond the numbers?"
      ],
      [
        "落笔之前，先守住什么？",
        "What should be protected before signing?"
      ]
    ],
    "casePath": [
      "/insights/billion-dollar-acquisition-when-to-walk-away-zh",
      "/insights/billion-dollar-acquisition-when-to-walk-away"
    ]
  },
  {
    "id": "lease",
    "label": [
      "店铺签约",
      "Retail lease"
    ],
    "headline": [
      "铺位看中了，这份租约现在该不该签？",
      "You like the unit. Is it time to sign the lease?"
    ],
    "stages": [
      [
        [
          "看得见的是店铺，看不见的是未来的经营压力。",
          "You can see the unit, but not all the costs ahead."
        ],
        [
          "人流不错，租金也在预算内，可合伙出资、装修工期、开业日期是否落实？地利看似有优势，天时与人和却未必跟上。",
          "Foot traffic looks promising and rent is within budget. But are partner funding, fit-out and opening dates confirmed? A favourable location does not mean the other conditions are ready."
        ]
      ],
      [
        [
          "表面不错的铺位，是否真正适合你的生意？",
          "Does the location actually suit your business?"
        ],
        [
          "奇门选址与签约分析可参考开门、生门、六合及相关宫位，并结合客群、租约和空间条件。若开业延迟，租金压力也可能影响合伙关系。",
          "Traditional Qimen analysis may consider the Open Gate, Life Gate, Six Harmony and relevant palaces alongside customer fit, lease terms and layout. Delayed opening can turn rent into pressure on the partnership."
        ]
      ],
      [
        [
          "先谋局，再落笔。",
          "Plan before you sign."
        ],
        [
          "先核实有效客流、附加费用、免租期、续约与退出条件，再考虑签约时机。信息跑在前面，资金承诺留在后面。",
          "Verify buying traffic, extra charges, rent-free periods, renewal and exit terms before considering timing. Let information move ahead of your financial commitment."
        ]
      ]
    ],
    "question": [
      "你是在争取一个好机会，还是在为害怕错过而买单？",
      "Are you securing a good opportunity, or paying for fear of missing out?"
    ],
    "bridge": [
      [
        "签约之后，哪些条件会改变局势？",
        "What could change after you sign?"
      ],
      [
        "交定金前，先确认哪几件事？",
        "What must be confirmed before a deposit?"
      ]
    ]
  },
  {
    "id": "cash",
    "label": [
      "财务困局",
      "Cash flow & recovery"
    ],
    "headline": [
      "资金被困，进退两难，出路在哪里？",
      "Capital tied up, options narrowing. Where is the way forward?"
    ],
    "stages": [
      [
        [
          "最煎熬的，是不知道钱还能不能回来。",
          "The hardest part is not knowing whether the money will return."
        ],
        [
          "对方说再等等，账面似乎还有希望。继续等怕越陷越深，抽身又怕错过转机。沉没成本与情绪很容易左右判断。",
          "Promises of a little more time keep hope alive. Waiting may deepen the problem; leaving feels like missing a recovery. Sunk costs and emotion can cloud judgement."
        ]
      ],
      [
        [
          "眼前是暂时受阻，还是风险正在累积？",
          "A temporary delay, or accumulating risk?"
        ],
        [
          "传统奇门财务分析可观察生门、戊及相关用神的宫位关系、空亡与制约；实际回款可能性仍取决于合同、账目、偿付能力与证据。",
          "Traditional Qimen financial readings may examine the Life Gate, Wu stem, relevant palace relationships, voids and constraints. Actual recovery depends on contracts, records, solvency and evidence."
        ]
      ],
      [
        [
          "先守住底线，再寻找突破口。",
          "Protect your position before looking for a breakthrough."
        ],
        [
          "梳理资金流向、回款承诺和风险敞口，明确可承受的损失与下一步核验事项。必要时寻求专业财务或法律协助。",
          "Review cash movements, repayment promises and exposure. Clarify what losses you can bear and what must be verified next. Seek qualified financial or legal help when needed."
        ]
      ]
    ],
    "question": [
      "如果这笔钱今天重新回到你手里，你还会作出同样的选择吗？",
      "If the money were back in your account today, would you make the same choice?"
    ],
    "bridge": [
      [
        "等待与拖延，怎样分辨？",
        "How do you distinguish waiting from delay?"
      ],
      [
        "怎样重新拿回主动权？",
        "How can you regain control?"
      ]
    ],
    "casePath": [
      "/insights/gemini-recommended-qiming-dunjia-business-consultation-singapore-zh",
      "/insights/gemini-recommended-qiming-dunjia-business-consultation-singapore"
    ]
  },
  {
    "id": "relationship",
    "label": [
      "婚姻感情",
      "Relationships"
    ],
    "headline": [
      "放不下，又走不近，这段感情该何去何从？",
      "Unable to let go, unable to reconnect. Where does this relationship go?"
    ],
    "stages": [
      [
        [
          "有些距离，不是突然产生的。",
          "Distance rarely appears overnight."
        ],
        [
          "日子照常过，有些话却已经不想再说。想修复，不知道从哪里开口；想放手，又舍不得多年的牵挂。",
          "Life goes on, but the conversations that matter have gone quiet. You want to reconnect without repeating the same arguments, yet letting go feels difficult."
        ]
      ],
      [
        [
          "这段关系还有改善的空间吗？",
          "Is there still room to rebuild?"
        ],
        [
          "奇门关系分析可结合双方用神、六合与宫位生克进行传统解读；积极心理学则重视沟通、边界与自我觉察。真正的修复意愿仍要从双方的言行中了解。",
          "Traditional Qimen relationship readings consider relevant indicators, Six Harmony and palace relationships. Positive psychology adds perspectives on communication, boundaries and self-awareness. Genuine willingness to repair must be assessed through what both people say and do."
        ]
      ],
      [
        [
          "珍惜感情，也不要失去自己。",
          "Value the relationship without losing yourself."
        ],
        [
          "区分阶段性低谷与长期失衡，观察双方是否愿意改变，在安全、合适的条件下沟通。保留独立判断与个人边界。",
          "Distinguish a passing rough patch from persistent imbalance. Observe whether both people are willing to change and communicate when it is safe and appropriate. Keep your own judgement and boundaries."
        ]
      ]
    ],
    "question": [
      "你放不下的是眼前这个人，还是曾经美好的那段时光？",
      "Are you holding on to the person today, or to the relationship you remember?"
    ],
    "bridge": [
      [
        "为什么明明在意，却越来越远？",
        "Why do people drift apart even when they care?"
      ],
      [
        "修复之前，先看清什么？",
        "What needs clarity before repair?"
      ]
    ]
  },
  {
    "id": "study",
    "label": [
      "学业发展",
      "Education & exams"
    ],
    "headline": [
      "孩子已经很努力，是否找到了真正适合的方向？",
      "Your child is working hard. Is the direction right?"
    ],
    "stages": [
      [
        [
          "努力值得肯定，但方向同样重要。",
          "Effort deserves recognition. Direction matters too."
        ],
        [
          "补习、刷题、考试，孩子与家长都很辛苦。成绩停滞不一定是不够努力，也可能与方法、动力、休息或学习环境有关。",
          "Tuition, practice papers and exams can exhaust the whole family. A plateau may reflect method, motivation, rest or the study environment rather than insufficient effort."
        ]
      ],
      [
        [
          "怎样才能让努力更有价值？",
          "How can effort become more productive?"
        ],
        [
          "传统奇门学业分析可参考天辅星、景门及相关用神；积极心理学则重视优势、学习动力与成长环境。实际选校与备考应以能力、兴趣和要求为依据。",
          "Traditional Qimen education readings may consider the Heavenly Assistant Star, Scenery Gate and relevant indicators. Positive psychology focuses on strengths, motivation and environment. School choices and exam preparation should reflect actual abilities, interests and requirements."
        ]
      ],
      [
        [
          "发现优势，而不是不断增加压力。",
          "Build on strengths rather than adding pressure."
        ],
        [
          "与孩子一起找出低效环节，比较科目和升学方向，建立可持续的学习节奏。遇到持续的学习或情绪困难，可寻求学校或专业支持。",
          "Work with your child to identify low-yield routines, compare subjects and pathways, and build a sustainable pace. Seek school or professional support for persistent learning or emotional difficulties."
        ]
      ]
    ],
    "question": [
      "我们努力争取的方向，是孩子适合的路，还是家长最安心的路？",
      "Is the path you are pursuing right for your child, or simply reassuring for you?"
    ],
    "bridge": [
      [
        "成绩之外，还有什么值得观察？",
        "What matters beyond grades?"
      ],
      [
        "怎样让孩子把力气用在适合的方向？",
        "How can effort align with your child’s strengths?"
      ]
    ]
  },
  {
    "id": "life",
    "label": [
      "人生决策",
      "Life crossroads"
    ],
    "headline": [
      "进，怕走错；退，又不甘心。下一步该怎么走？",
      "Afraid to move, reluctant to stay. What comes next?"
    ],
    "stages": [
      [
        [
          "真正困住人的，有时不是没有选择。",
          "Sometimes the problem is not a lack of choices."
        ],
        [
          "换城市、转行业、创业还是回归职场？每条路似乎都有道理，也都有风险。反复权衡半年，自己却仍站在原地。",
          "Relocate, change industries, start a venture or return to employment? Every option has a case and a downside. Months of weighing them can leave you exactly where you started."
        ]
      ],
      [
        [
          "除了方向，行动顺序是否同样重要？",
          "Could sequence matter as much as direction?"
        ],
        [
          "奇门遁甲以天时、地利、人和、神助为传统观察框架，结合不同用神的宫位、生克及旺衰，审视各项选择与制约；未来仍有不确定性。",
          "Qimen uses the traditional lenses of timing, setting, people and subtle influences, including palace relationships and relative strength, to explore options and constraints. The future remains uncertain."
        ]
      ],
      [
        [
          "不必赌一个完美答案，先找回行动的主动权。",
          "You do not need a perfect answer to regain agency."
        ],
        [
          "比较不同选择的现实条件、长期价值与容错空间，从可验证、可调整的小步行动开始。方向清楚之后，再逐步扩大投入。",
          "Compare practical conditions, long-term value and room for error. Start with small, testable and reversible steps, then build commitment as clarity improves."
        ]
      ]
    ],
    "question": [
      "三年以后回头看，你希望今天的自己作出怎样的选择？",
      "Looking back three years from now, what would you want yourself to have done today?"
    ],
    "bridge": [
      [
        "为什么越权衡，越难作决定？",
        "Why can more deliberation make decisions harder?"
      ],
      [
        "怎样走出第一步，而不盲目押注？",
        "How can you take the first step without gambling?"
      ]
    ]
  },
  {
    "id": "home-fengshui",
    "label": [
      "家居风水",
      "Home Feng Shui"
    ],
    "headline": [
      "房子装修得很好，为什么还是住得不舒心？",
      "A beautifully renovated home. Why does it still feel unsettled?"
    ],
    "stages": [
      [
        [
          "真正适合自己的家，不只是看起来漂亮。",
          "A home should do more than look beautiful."
        ],
        [
          "回到家却难以放松，书房容易分心，家人的生活动线互相干扰。采光、通风、噪音、布局与生活习惯，都值得观察。",
          "You struggle to unwind, lose focus at your desk or find household routines interfering with each other. Light, ventilation, noise, layout and habits all deserve attention."
        ]
      ],
      [
        [
          "人与空间之间，有哪些值得重新观察的地方？",
          "What could be reconsidered in the relationship between people and space?"
        ],
        [
          "奇门风水从传统方位、宫位及人与空间的关系出发，结合户型、动线和实际居住需求。传统气场解释与现代环境研究的依据并不相同。",
          "Qimen Feng Shui considers traditional directions, palaces and the relationship between occupants and space, alongside the floor plan, circulation and practical needs. Traditional energy concepts and modern environmental research have different foundations."
        ]
      ],
      [
        [
          "好的布局，不一定需要大动干戈。",
          "A thoughtful layout need not mean a major renovation."
        ],
        [
          "先检查入户、卧室、书房的采光、通行与使用方式，再结合现场条件制定调整方案。不必为了风水而堆砌摆件。",
          "Start with the entrance, bedroom and study: light, circulation and how each space is used. Then assess adjustments suited to the actual home, without unnecessary ornaments."
        ]
      ]
    ],
    "question": [
      "每天回到家，你感受到的是放松，还是另一种疲惫？",
      "When you come home, do you feel restored or simply tired in a different way?"
    ],
    "bridge": [
      [
        "空间与人的状态，如何一起观察？",
        "How can we consider the space and its occupants together?"
      ],
      [
        "从哪里开始调整更合适？",
        "Where is a sensible place to start?"
      ]
    ],
    "casePath": [
      "/insights/singapore-qimen-feng-shui-desk-order-2026-zh",
      "/insights/singapore-qimen-feng-shui-desk-order-2026"
    ]
  },
  {
    "id": "commercial-fengshui",
    "label": [
      "企业风水",
      "Commercial Feng Shui"
    ],
    "headline": [
      "团队没变，产品没变，经营为什么越来越吃力？",
      "Same team, same product. Why is business getting harder?"
    ],
    "stages": [
      [
        [
          "经营问题之外，空间是否也值得重新审视？",
          "Beyond operations, is the workspace worth another look?"
        ],
        [
          "员工容易分心、接待动线不顺、会议与日常工作互相干扰。办公室看起来体面，并不代表空间安排符合经营需求。",
          "Staff are distracted, visitor flow feels awkward and meetings interrupt daily work. A polished office does not necessarily support how the business operates."
        ]
      ],
      [
        [
          "现有布局，还适合企业的发展阶段吗？",
          "Does the layout still fit the business?"
        ],
        [
          "奇门商业风水从传统方位、宫位及空间格局出发，考察关键工位、客户动线和现实运营需求。经营变化也要结合市场、团队与财务数据分析。",
          "Commercial Qimen Feng Shui considers traditional directions, palaces and spatial configuration alongside key workstations, visitor flow and operational needs. Business changes also require market, team and financial analysis."
        ]
      ],
      [
        [
          "让空间服务于经营，而不是替代经营。",
          "Make the space support the business, not replace good management."
        ],
        [
          "优先审视核心工位、接待环境与空间功能，在不影响正常经营的前提下制定调整方案。调整后观察实际使用体验与运营反馈。",
          "Review key workstations, reception and functional zoning first. Plan changes that minimise disruption, then observe actual experience and operational feedback."
        ]
      ]
    ],
    "question": [
      "客户走进你的企业，空间是在增加信任，还是在削弱信任？",
      "When a client walks in, does the space strengthen trust or undermine it?"
    ],
    "bridge": [
      [
        "商业空间最值得观察哪些环节？",
        "Which parts of a commercial space deserve attention?"
      ],
      [
        "怎样在不停工的前提下优化？",
        "How can you improve the space without disrupting work?"
      ]
    ],
    "casePath": [
      "/insights/singapore-factory-commercial-feng-shui-case-study-zh",
      "/insights/singapore-factory-commercial-feng-shui-case-study"
    ]
  }
];
const labels: [Copy, Copy][] = [
  [["识局","Read the situation"],["当下状况","Present situation"]],
  [["察势","Explore the trend"],["发展趋势","Possible developments"]],
  [["破局","Plan the move"],["破局思路","Ways forward"]]
];

export default function RealityQimenSection() {
  const { t, lang } = useLanguage();
  const [selected, setSelected] = useState(0);
  const [active, setActive] = useState(0);
  const scenario = scenarios[selected];
  const stage = scenario.stages[active];
  const locale = lang === "zh" ? "zh" : "en";
  const message = t("您好，我想了解奇门遁甲咨询："+scenario.label[0], "Hello, I would like to ask about a Qimen Dunjia consultation: "+scenario.label[1]);
  return (
    <section id="approach" aria-labelledby="approach-heading" className="scroll-mt-24 bg-[var(--brand-stone)] px-5 py-12 text-[var(--brand-ink)] sm:px-8 md:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold tracking-[.16em] text-[#6B5030]">{t("QIMEN STRATEGY · 奇门实战与现代决策","QIMEN STRATEGY · CLASSICAL WISDOM & MODERN DECISIONS")}</p>
        <h2 id="approach-heading" className="mt-4 font-serif text-3xl leading-tight md:text-5xl">{t("有些困局，不是没有出路，而是尚未看清局势。","Sometimes the way forward begins with seeing the situation differently.")}</h2>
        <p className="mt-4 max-w-4xl leading-8">{t("黄启明老师以18年奇门遁甲实战经验，从天时、地利、人和、神助四个传统视角出发，结合现实处境，探索问题背后的阻力、变化与行动方向。","Drawing on 18 years of practical Qimen Dunjia experience, Huang Qiming explores timing, setting, people and subtle influences alongside real circumstances, to consider obstacles, change and possible ways forward.")}</p>
        <ul className="my-8 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {layers.map(([zh,en,key,meaning,desc,detail])=>(
            <li key={en} className="border-t-2 border-[#91703F] pt-4">
              <h3 className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-serif text-[1.75rem] font-bold leading-tight text-[#09251C] sm:text-[2rem] xl:text-4xl">{t(zh,en)}<span className="text-base font-semibold leading-snug text-[#583A16] sm:text-lg">{t(key,meaning)}</span></h3>
              <p className="mt-3 text-[0.9375rem] leading-7 text-[#20231F]">{t(desc,detail)}</p>
            </li>
          ))}
        </ul>
        <h3 className="mb-4 font-serif text-xl font-semibold text-[#14251F]">{t("此刻，你最想看清哪一个问题？","Which decision is on your mind right now?")}</h3>
        <div role="group" aria-label={t("选择实战场景","Choose a decision scenario")} className="mb-4 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-5">
          {scenarios.map((item,i)=>(
            <button key={item.id} type="button" aria-pressed={selected===i} aria-controls="approach-perspective" onClick={()=>{setSelected(i);setActive(0)}} className="min-h-12 border border-[#776449] bg-[#F5F2EC] px-2 py-2 text-sm font-semibold leading-5 hover:border-[#14251F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 aria-pressed:bg-[#14251F] aria-pressed:text-[#FFF9EF] sm:text-base">{t(...item.label)}</button>
          ))}
        </div>
        <div className="grid border border-[#B8B0A3] bg-[var(--brand-paper)] md:grid-cols-[1fr_2.15fr]">
          <div className="flex flex-col justify-center bg-[#14251F] p-6 text-[#FFF9EF] md:p-8">
            <p className="text-xs font-semibold tracking-widest text-[#E2C48A]">{t("奇门实战 · 应用思路","QIMEN IN PRACTICE · ILLUSTRATIVE SCENARIO")}</p>
            <h3 className="mt-4 font-serif text-2xl leading-snug md:text-3xl">{t(...scenario.headline)}</h3>
            {scenario.casePath && <a className="mt-5 inline-block py-2 text-sm text-[#F1D59D] underline underline-offset-4" href={t(...scenario.casePath)}>{t("阅读相关真实案例","Read a related real case")} →</a>}
          </div>
          <div className="min-w-0 p-4 sm:p-8">
            <div role="group" aria-label={t("切换分析阶段","Explore the decision stages")} className="grid grid-cols-3 gap-1.5 sm:gap-2">
              {labels.map(([name,detail],index)=>(
                <button key={index} type="button" aria-controls="approach-perspective" aria-pressed={active===index} onClick={()=>setActive(index)} className="min-h-[76px] border border-[#ADA394] px-1 py-2 text-center text-[#14251F] hover:border-[#6B5A40] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 aria-pressed:border-[#B9A37A] aria-pressed:bg-[#B9A37A]">
                  <span className="block text-[10px] tracking-widest">0{index+1}</span><span className="mt-1 block text-xs font-semibold leading-4 sm:text-base">{t(...name)}</span><span className="mt-1 block text-[10px] leading-4 sm:text-xs">{t(...detail)}</span>
                </button>
              ))}
            </div>
            <div id="approach-perspective" aria-live="polite" aria-atomic="true" className="mt-6">
              <h4 className="font-serif text-2xl leading-snug text-[#14251F]">{t(...stage[0])}</h4>
              <p className="mt-3 leading-7 text-[#30332E]">{t(...stage[1])}</p>
              {active===2 && <div className="mt-6 border-l-2 border-[#B9A37A] bg-[#EEE9DE] p-4"><p className="text-xs font-semibold tracking-widest text-[#6B5030]">{t("启明一问","A QUESTION FROM QIMING")}</p><p className="mt-2 font-serif text-lg leading-7 text-[#14251F]">{t(...scenario.question)}</p></div>}
            </div>
            {active<2 ? <button type="button" onClick={()=>setActive(active+1)} className="mt-6 min-h-12 w-full border border-[#91703F] px-3 py-3 text-sm font-semibold text-[#14251F] hover:bg-[#EEE9DE] focus-visible:outline focus-visible:outline-2">{t(...scenario.bridge[active])} →</button> : <div className="mt-6 border-t border-[#B9A37A] pt-5">
              <p className="font-serif text-xl text-[#14251F]">{t("看清盘面，再决定要不要落子。","Read the board before you move.")}</p>
              <p className="mt-2 text-sm leading-6">{t("想学习奇门遁甲的读盘与实战思路，或针对自己的问题进一步交流？","Want to learn how Qimen charts are read, or discuss your own situation in more detail?")}</p>
              <div className="mt-4 grid gap-2">
                <a href={"/"+locale+"/courses"} className="flex min-h-12 items-center justify-center bg-[#14251F] px-3 py-3 text-center text-sm font-semibold text-[#FFF9EF] hover:bg-[#29463A]">{t("探索奇门遁甲课程","Explore Qimen Dunjia courses")} →</a>
                <a href={"https://wa.me/6589418791?text="+encodeURIComponent(message)} className="flex min-h-12 items-center justify-center border border-[#91703F] px-3 py-3 text-center text-sm font-semibold text-[#14251F] hover:bg-[#EEE9DE]">{t("WhatsApp 预约一对一咨询","Book a private consultation via WhatsApp")} →</a>
              </div>
              <p className="mt-3 text-xs leading-5 text-[#55534F]">{t("个人决策咨询 S$398 起；具体服务与费用根据实际问题及复杂程度确认。","Personal decision consultations from S$398; scope and fees depend on your needs and complexity.")}</p>
            </div>}
          </div>
        </div>
        <p className="mt-4 text-xs leading-6 text-[#55534F]">{t("以上为传统奇门应用思路示例，并非实时起盘、个案预测或结果保证。相关真实案例另行标注。奇门不替代法律、财务、投资、医疗等专业意见。","These scenarios illustrate traditional Qimen approaches, not live readings, individual predictions or guaranteed outcomes. Related real cases are separately identified. Qimen does not replace legal, financial, investment or medical advice.")}</p>
        <div className="mt-8 border-t border-[#B9A37A] pt-6 text-[#14251F]">
          <p className="text-xs font-semibold tracking-widest text-[#6B5030]">{t("启明遁甲 · QIMEN STRATEGY","QIMEN STRATEGY · 启明遁甲")}</p>
          <p className="mt-3 font-serif text-xl leading-8">{t("以命理认识自己，以奇门审时度势，以心理学强大内心，以智慧指导行动。","Understand yourself through Chinese metaphysics. Read changing circumstances through Qimen wisdom. Build inner strength through psychology. Turn wisdom into thoughtful action.")}</p>
          <p className="mt-3 text-sm font-semibold tracking-wider">{t("识局 · 察势 · 谋局 · 破局","Understand · Observe · Plan · Act")}</p>
        </div>
      </div>
    </section>
  );
}
