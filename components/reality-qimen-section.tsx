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
  [["识局", "Read the situation"], ["现实条件", "Real-world conditions"]],
  [["察势", "Explore the trend"], ["奇门四维", "Four Qimen lenses"]],
  [["破局", "Plan the move"], ["行动方向", "Practical next steps"]],
];

// Questions for reflection, not an automatically generated chart or a prediction.
// Each row follows the order of the four traditional layers above.
const prompts: Record<string, { reality: Copy[]; qimen: Copy[] }> = {
  career: {
    reality: [["比较新旧岗位的职责与待遇", "Compare duties and compensation"], ["核实团队、主管与发展空间", "Verify team, manager and growth prospects"], ["评估转换成本与准备程度", "Assess transition costs and readiness"]],
    qimen: [["当下是准备期，还是适合转换的阶段？", "Is this a time to prepare or to consider a move?"], ["现有平台与新机会，哪一方条件更值得核实？", "Which workplace conditions merit closer examination?"], ["自身与主管、团队之间，有哪些关系需要看清？", "What needs clarity in your relationships with leaders and colleagues?"], ["哪些助力或潜在限制尚未被察觉？", "What overlooked support or constraints deserve attention?"]],
  },
  business: {
    reality: [["梳理获客、成交与复购", "Review acquisition, conversion and repeat business"], ["核对利润、成本与现金流", "Review margins, costs and cash flow"], ["找出团队执行与运营卡点", "Identify operational and execution bottlenecks"]],
    qimen: [["当前经营节奏与市场变化是否需要重新审视？", "Does the pace of business need reconsidering as markets change?"], ["现有渠道、空间与资源是否适合经营目标？", "Do channels, premises and resources fit the business goals?"], ["决策者、团队与客户之间，哪里存在制约？", "Where might friction arise between leadership, teams and customers?"], ["哪些潜在助力或阻力值得验证？", "What overlooked sources of support or friction merit verification?"]],
  },
  partnership: {
    reality: [["独立核实资金与履约能力", "Independently verify funding and delivery capacity"], ["厘清权责、收益分配与合同条款", "Clarify responsibilities, distributions and contract terms"], ["确认风险承担与退出机制", "Confirm risk allocation and exit provisions"]],
    qimen: [["合作条件与推进节奏是否成熟？", "Are the conditions and pace of the partnership ready?"], ["项目资源与市场条件有哪些限制？", "What constraints exist in the project's resources and market?"], ["双方目标、利益与责任是否协调？", "Are the parties' goals, interests and responsibilities aligned?"], ["哪些尚未核实的承诺或变数需要关注？", "What unverified promises or uncertainties need attention?"]],
  },
  lease: {
    reality: [["核算租金、装修、人手与盈亏平衡", "Calculate rent, fit-out, staffing and break-even costs"], ["验证有效客流、客群与转化", "Verify buying traffic, customer fit and conversion"], ["确认免租期、附加费用与退出条款", "Confirm rent-free periods, fees and exit clauses"]],
    qimen: [["签约、装修与开业的节奏是否衔接？", "Are signing, fit-out and opening timelines aligned?"], ["铺位方位、空间条件与经营需求是否相宜？", "Do the site's orientation and layout fit operating needs?"], ["业主、合伙人与经营团队的条件是否协调？", "Are the landlord, partners and operating team aligned?"], ["有哪些潜在助力或阻力需要进一步核实？", "What less obvious support or friction needs verification?"]],
  },
  cash: {
    reality: [["核对合同、账目与回款记录", "Check contracts, accounts and repayment records"], ["核实偿付能力与资金用途", "Verify solvency and use of funds"], ["厘清风险敞口与专业协助渠道", "Clarify exposure and routes to qualified assistance"]],
    qimen: [["回款节奏与承诺节点有哪些变化？", "What is changing in the timing and promises of repayment?"], ["资金、合同与可用资源有什么现实约束？", "What constraints arise from funds, contracts and resources?"], ["责任方之间是否存在沟通或履约障碍？", "Are there communication or delivery obstacles between parties?"], ["还有哪些潜在风险或支持值得核验？", "What overlooked risks or support need checking?"]],
  },
  relationship: {
    reality: [["梳理反复出现的沟通问题", "Identify recurring communication issues"], ["观察双方真实意愿与行为", "Observe willingness and actual behaviour"], ["明确安全、尊重与个人边界", "Consider safety, respect and personal boundaries"]],
    qimen: [["现在适合沟通，还是先留出冷静空间？", "Is this a time for conversation or space to reflect?"], ["生活环境与日常压力如何影响关系？", "How do living conditions and daily pressures affect the relationship?"], ["双方的需求与配合程度有哪些差异？", "Where do needs and willingness to cooperate differ?"], ["还有哪些未被表达的顾虑值得了解？", "What unspoken concerns deserve understanding?"]],
  },
  study: {
    reality: [["了解孩子的兴趣、优势与目标", "Understand interests, strengths and goals"], ["评估学习方法、休息与环境", "Review study methods, rest and environment"], ["核对升学要求与实际能力", "Compare school requirements with current abilities"]],
    qimen: [["备考、选校与准备的节奏如何安排？", "How should preparation and school choices be paced?"], ["学习环境与可用资源是否合适？", "Do the learning environment and resources fit?"], ["家长、孩子与老师如何更好配合？", "How might parents, child and teachers work together?"], ["哪些潜在压力或支持值得关注？", "What overlooked pressures or support deserve attention?"]],
  },
  life: {
    reality: [["明确长期目标与当前困难", "Clarify long-term goals and present difficulties"], ["比较选择、资源与转换成本", "Compare options, resources and transition costs"], ["确认可尝试且可调整的下一步", "Find a testable, reversible next step"]],
    qimen: [["什么条件成熟后，才适合展开行动？", "What conditions need to be in place before acting?"], ["哪些外部环境与资源更适合目标？", "Which circumstances and resources align with your goals?"], ["个人能力、家人与支持网络如何配合？", "How do personal abilities, family and support networks align?"], ["有哪些未察觉的顾虑或助力？", "What concerns or sources of support may have been overlooked?"]],
  },
  "home-fengshui": {
    reality: [["查看采光、通风、噪音与动线", "Review light, ventilation, noise and circulation"], ["了解家人作息及空间使用需求", "Understand household routines and space needs"], ["确认户型与可行调整范围", "Establish layout and practical scope for changes"]],
    qimen: [["入住、使用与调整的节奏如何安排？", "How should occupancy, use and changes be sequenced?"], ["方位、户型与空间功能如何结合观察？", "How can orientation, layout and function be considered together?"], ["空间是否符合不同家人的生活需求？", "Does the space support the needs of each occupant?"], ["传统象意提示哪些角落值得进一步观察？", "Which areas merit further observation through traditional symbolism?"]],
  },
  "commercial-fengshui": {
    reality: [["审视核心工位、接待与客户动线", "Review key workstations, reception and visitor flow"], ["观察采光、通风与功能分区", "Assess light, ventilation and functional zoning"], ["了解经营需求与改造限制", "Understand operational needs and constraints"]],
    qimen: [["空间调整与企业发展节奏如何协调？", "How can spatial changes align with business development?"], ["办公、厂房方位与功能布局是否适宜？", "How do premises orientation and functional layout fit operations?"], ["员工、管理者与客户的动线如何配合？", "How do staff, leaders and visitor flows work together?"], ["传统象意提示哪些潜在空间问题值得观察？", "What potential spatial issues deserve observation through traditional symbolism?"]],
  },
};

export default function RealityQimenSection() {
  const { t, lang } = useLanguage();
  const [selected, setSelected] = useState(3);
  const [active, setActive] = useState(0);
  const scenario = scenarios[selected];
  const stage = scenario.stages[active];
  const details = prompts[scenario.id];
  const locale = lang === "zh" ? "zh" : "en";
  const isFengShui = scenario.id.endsWith("fengshui");
  const message = t("您好黄老师，我想咨询" + scenario.label[0] + "，希望进一步了解我的实际情况。", "Hello Master Qiming, I would like to discuss my situation regarding " + scenario.label[1] + ".");
  const consultationHref = "https://wa.me/6589418791?text=" + encodeURIComponent(message);
  const consultationLabel = isFengShui ? t("预约一对一风水咨询", "Enquire about Feng Shui") : t("预约一对一奇门咨询", "Book a private Qimen consultation");
  const consultationAccessibleName = lang === "zh" ? `${consultationLabel}：${scenario.label[0]}（WhatsApp）` : `${consultationLabel}: ${scenario.label[1]} (WhatsApp)`;

  return (
    <section id="approach" aria-labelledby="approach-heading" className="scroll-mt-24 overflow-hidden border-y border-[#D7CDB9] bg-[var(--brand-paper)] px-5 py-12 text-[#211D1B] sm:px-8 md:py-20">
      <div className="mx-auto max-w-6xl">
        <header className="grid gap-5 border-b border-[#C5A36A] pb-7 md:grid-cols-[1.3fr_1fr] md:items-end md:gap-12">
          <div>
            <p className="font-semibold text-[#571C24]">{t("识局 · 察势 · 破局", "Understand · Explore · Act")}</p>
            <h2 id="approach-heading" className="mt-3 max-w-3xl font-serif text-3xl font-medium leading-[1.25] tracking-tight sm:text-4xl lg:text-5xl">
              {lang === "zh" ? <><span className="inline-block">看清盘面，</span><span className="inline-block">再决定要不要落子。</span></> : <span className="block text-balance">Read the board before you move.</span>}
            </h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-[#55534F] sm:leading-8">
            {t("黄启明老师以18年奇门遁甲实战经验，结合现实条件与天时、地利、人和、神助四个传统视角，帮助你理清问题、辨明阻力，探索下一步行动方向。", "Drawing on 18 years of practical Qimen Dunjia experience, Huang Qiming brings together real-world conditions and four traditional lenses—timing, setting, people and subtle influences—to clarify the issue, explore constraints and consider the next step.")}
          </p>
        </header>

        <h3 className="mb-3 mt-8 font-serif text-xl font-semibold text-[#14251F]">{t("此刻，你最想看清哪一个问题？", "Which decision is on your mind right now?")}</h3>
        <div role="group" aria-label={t("选择实战场景", "Choose a decision scenario")} className="grid grid-cols-2 gap-2 sm:grid-cols-5 sm:gap-2.5">
          {scenarios.map((item, i) => (
            <button key={item.id} type="button" aria-pressed={selected === i} aria-controls="approach-perspective" onClick={() => { setSelected(i); setActive(0); }}
              className="min-h-12 min-w-0 border border-[#C7BAA3] bg-[#FFFDF8] px-2.5 py-2.5 text-sm font-semibold leading-5 text-[#263B31] transition-colors hover:border-[#1D372C] hover:bg-[#ECE9E0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#80643D] aria-pressed:border-[#1D372C] aria-pressed:bg-[#1D372C] aria-pressed:text-[#FFF9EF] motion-reduce:transition-none">
              {t(...item.label)}
            </button>
          ))}
        </div>

        <div className="mt-5 grid overflow-hidden border border-[#C5A36A] bg-[#FFFDF8] md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.7fr)]">
          <aside className="flex min-w-0 flex-col justify-start gap-7 bg-[#172D24] p-5 text-[#FFF9EF] sm:p-8 lg:p-10">
            <div>
              <p className="text-sm font-semibold text-[#D8BD87]">{t(...scenario.label)}</p>
              <h3 className="mt-4 break-words text-balance font-serif text-2xl font-medium leading-snug text-[#FFF9EF] sm:text-3xl lg:text-[2rem]">{t(...scenario.headline)}</h3>
              <p className="mt-5 border-l border-[#C5A36A] pl-4 text-sm leading-7 text-[#E5DCCB]">{t(...scenario.question)}</p>
              {scenario.casePath && <a className="mt-5 inline-flex min-h-11 items-center text-sm font-medium text-[#EAD2A1] underline decoration-[#C5A36A] underline-offset-4 focus-visible:outline focus-visible:outline-2" href={t(...scenario.casePath)}>{t("阅读相关真实案例", "Read a related real case")} <span aria-hidden="true" className="ml-2">↗</span></a>}
            </div>
            <div className="border-t border-[#C5A36A]/50 pt-5">
              <a href={consultationHref} data-reality-qimen-enquiry="" aria-label={consultationAccessibleName} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-between gap-2 border border-[#D8BD87] bg-[#D8BD87] px-4 py-3 text-sm font-semibold text-[#172D24] transition-colors hover:bg-[#E8D3AA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFF9EF]">
                {consultationLabel} <span aria-hidden="true">↗</span>
              </a>
              <p className="mt-3 text-xs leading-6 text-[#E0D6C3]">{isFengShui ? t("根据空间类型与实际需求确认服务方案及费用。", "Service scope and fees depend on the space and your needs.") : t("决策咨询按具体问题、服务范围及复杂程度评估报价。", "Decision consultation fees are quoted according to your question, scope and complexity.")}</p>
            </div>
          </aside>

          <div className="min-w-0 p-4 sm:p-7 lg:p-9">
            <div role="group" aria-label={t("切换分析阶段", "Explore the decision stages")} className="grid grid-cols-3 gap-1.5 sm:gap-2">
              {labels.map(([name, detail], index) => (
                <button key={index} type="button" aria-controls="approach-perspective" aria-pressed={active === index} onClick={() => setActive(index)}
                  className="min-h-[76px] min-w-0 border border-[#C7BAA3] px-1.5 py-3 text-center leading-tight text-[#172D24] transition-colors hover:border-[#80643D] hover:bg-[#F1EBDD] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#80643D] aria-pressed:border-[#A88D57] aria-pressed:bg-[#D8BD87] motion-reduce:transition-none">
                  <span className="block break-words text-sm font-semibold sm:text-base">{t(...name)}</span>
                  <span className="mt-1.5 block break-words text-xs leading-5 text-[#4F493C]">{t(...detail)}</span>
                </button>
              ))}
            </div>

            <div id="approach-perspective" aria-live="polite" aria-atomic="true" className="mt-6 sm:mt-7">
              <h4 className="font-serif text-xl font-semibold leading-snug text-[#172D24] sm:text-2xl">{t(...stage[0])}</h4>
              <p className="mt-3 text-sm leading-7 text-[#454940] sm:text-base sm:leading-8">{t(...stage[1])}</p>
              {active === 0 && (
                <ul className="mt-5 divide-y divide-[#D8CDB9] border-y border-[#D8CDB9]">
                  {details.reality.map((item, i) => <li key={i} className="flex items-start gap-3 py-3 text-sm leading-6 text-[#263B31]"><span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rotate-45 border border-[#9B7A41] bg-[#D8BD87]" />{t(...item)}</li>)}
                </ul>
              )}
              {active === 1 && (
                <div className="mt-6 grid grid-cols-1 gap-px border border-[#C7BAA3] bg-[#C7BAA3] min-[480px]:grid-cols-2">
                  {layers.map(([zh, en, key, meaning, desc, detail], i) => (
                    <div key={en} className="min-w-0 bg-[#F5F1E8] p-4 sm:p-5">
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                        <span className="font-serif text-xl font-semibold leading-tight text-[#172D24]">{t(key, meaning)}</span>
                        <span className="text-xs font-semibold text-[#571C24]">{t(zh, en)}</span>
                      </div>
                      <p className="mt-2 text-sm font-medium leading-6 text-[#263B31]">{t(...details.qimen[i])}</p>
                      <p className="mt-2 border-t border-[#D8CDB9] pt-2 text-xs leading-6 text-[#595C52]">{t(desc, detail)}</p>
                    </div>
                  ))}
                </div>
              )}
              {active === 2 && (
                <div className="mt-6 border-l-2 border-[#A88D57] bg-[#F2EBDD] p-4 sm:p-5">
                  <p className="font-serif text-lg font-semibold text-[#172D24]">{t("谋定而后动", "Decide deliberately")}</p>
                  <p className="mt-2 text-sm leading-7 text-[#454940]">{t("先辨明关键制约，再核实可行动的条件；把判断落实到具体、可复盘的下一步。", "Identify the key constraint, verify the conditions for action, and define a concrete next step that can be reviewed.")}</p>
                </div>
              )}
            </div>

            {active < 2 ? (
              <button type="button" onClick={() => setActive(active + 1)} className="mt-6 flex min-h-12 w-full items-center justify-between gap-3 border border-[#A88D57] px-4 py-3 text-left text-sm font-semibold text-[#172D24] transition-colors hover:bg-[#F2EBDD] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#80643D]">
                {t(...scenario.bridge[active])} <span aria-hidden="true" className="shrink-0">→</span>
              </button>
            ) : (
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#C7BAA3] pt-4">
                <a href={"/" + locale + "/courses"} className="inline-flex min-h-11 items-center text-sm font-semibold text-[#172D24] underline underline-offset-4 focus-visible:outline focus-visible:outline-2">{t("探索奇门遁甲课程", "Explore Qimen Dunjia courses")} <span aria-hidden="true" className="ml-2">→</span></a>
                <button type="button" onClick={() => setActive(0)} className="min-h-11 text-sm font-semibold text-[#571C24] hover:underline focus-visible:outline focus-visible:outline-2">{t("重新识局", "Start again")}</button>
              </div>
            )}
          </div>
        </div>

        <p className="mt-4 text-xs leading-6 text-[#55534F]">{t("以上为传统奇门应用思路示例，并非实时起盘、个案预测或结果保证。相关真实案例另行标注。奇门不替代法律、财务、投资、医疗等专业意见。", "These scenarios illustrate traditional Qimen approaches, not live readings, individual predictions or guaranteed outcomes. Related real cases are separately identified. Qimen does not replace legal, financial, investment or medical advice.")}</p>
        <p className="mt-7 border-t border-[#C5A36A] pt-5 font-serif text-base leading-8 text-[#263B31] sm:text-lg">{t("以命理认识自己，以奇门审时度势，以心理学强大内心，以智慧指导行动。", "Understand yourself through Chinese metaphysics. Read changing circumstances through Qimen wisdom. Build inner strength through psychology. Turn wisdom into thoughtful action.")}</p>
      </div>
    </section>
  );
}
