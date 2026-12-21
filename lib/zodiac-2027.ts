export type ZodiacLocale = "zh" | "en";
export const zodiacAnimals = [
  ["rat", "鼠", "Rat"], ["ox", "牛", "Ox"], ["tiger", "虎", "Tiger"], ["rabbit", "兔", "Rabbit"],
  ["dragon", "龙", "Dragon"], ["snake", "蛇", "Snake"], ["horse", "马", "Horse"], ["goat", "羊", "Goat"],
  ["monkey", "猴", "Monkey"], ["rooster", "鸡", "Rooster"], ["dog", "狗", "Dog"], ["pig", "猪", "Pig"],
] as const;
type Guide = {title:string;description:string;intro:string;sections:[string,string[]][];monthTitle:string;monthIntro:string;months:[string,string][];closingTitle:string;closing:string;faq:[string,string][];disclaimer:string;};
export const rabbitArticle: Record<ZodiacLocale, Guide> = {
  "zh": {
    "title": "2027年属兔运势详解：卯未半合，如何把机会变成结果？",
    "description": "丁未羊年属兔人的传统生肖分析：卯未半合、事业与财运、感情、不同出生年、十二节气流月及积极心理学行动练习。黄启明 · 启明遁甲新加坡。",
    "intro": "翻一翻去年的聊天记录，有没有一位客户，当时谈得很好，后来只留下一句“我们过阵子再聊”？主管说等部门有了空缺再谈升职；伴侣说忙完这一阵就去旅行。一转眼，一年过去了。2027年，属兔人值得思考的，不只是机会会不会来，而是已有的机会为什么迟迟没有结果。",
    "sections": [
      [
        "一、认识丁未年与卯未半合",
        [
          "2027为丁未年，丁属阴火，未属土，未中传统藏干为己、丁、乙；兔对应卯，卯中藏乙木。亥、卯、未在传统命理中构成三合木局的组合，卯与未两支相见，通常称卯未半合。在《三命通会》卷二〈论支元三合〉中，明确提醒三支缺一不能径作成局论。这里的半合是一种传统关系结构，不等同于命局已化木，更不等同于一整年必然顺利。",
          "借这个结构来审视生活，我更关注已经有基础但条件尚未齐备的事情。合是可以合作的可能，不是无条件的承诺。有人情未必有预算，有意向未必有授权。真正缺的第三环是什么？是信任、能力、资金、还是决策权？找到它，比单纯等待所谓贵人更有意义。"
        ]
      ],
      [
        "二、事业与经营：把人情变成有边界的合作",
        [
          "如果正在争取升职，先整理一页可核验的成果：解决的问题、节省的时间、创造的收入，以及下一岗位需要承担的责任。与主管约定下一次评估日期，而不是只问“有没有机会”。如果部门没有编制，应同时培养外部可迁移技能，避免将全部希望寄托于一个承诺。",
          "经营者可以梳理旧客户、搁置项目、能够互补的合作方。重新联系时，不妨先提供一项对方尚不知道的新方案，例如分阶段交付、明确的成本调整方案或更贴合实际需求的产品。先试一单，再谈长期。若交付、收款或退出边界仍不清楚，再热络的关系也要保留审慎。"
        ]
      ],
      [
        "三、财运与感情：不要把“有合”误读成“有结果”",
        [
          "生肖年支不能单独判定正财偏财；八字十神须以日干为参照，并结合全局、大运和流年。遇到合伙、投资及大额支出，应凭现金流、书面协议与独立专业意见判断，不宜凭生肖标签作资金决定。建立应急储备、核实应收款、分清个人与企业账目，是更可操作的准备。",
          "在感情中，半合也可以作为反思关系的一种比喻：有感情不等于已有共同计划。把“有空再说”变成一个约定的时间，把对方的顾虑听完，再讨论双方都愿意承担的那一步。若关系存在伤害或控制，优先保证安全并寻求适当支持。"
        ]
      ],
      [
        "四、同属兔，为什么体验不同？",
        [
          "1951、2011辛卯；1963、2023癸卯；1975乙卯；1987丁卯；1999己卯（以各年立春后年柱为例）。卯支相同，年干有别；更关键的是每个人的日主、月令、时柱与人生阶段都不同。不可根据这些出生年直接排名吉凶或断定财富。",
          "例如1975年出生者可能正在规划事业接续，1987年出生者可能更关注团队和家庭责任，1999年出生者可能面对职业选择。这些是人生阶段的示例，不是出生年份决定的性格或命运。问清自己今年真正要解决的问题，再谈个案的取舍。"
        ]
      ],
      [
        "五、以奇门审时度势：识局、察势、谋局、破局",
        [
          "生肖不是奇门盘。假如要问是否接受一份工作或签下一份合作，奇门实战中需针对具体问题起局、选择用神，观察相关宫位、八门九星以及宫间生克、旺衰、空亡等，再与现实条件互证。不凭本篇的年支推导某个宫位，也不把合局说成必然成交。",
          "识局：我真正要解决什么？察势：眼下有哪些证据、有哪几个未确定的条件？谋局：哪些方案可行，哪些需要先试？破局：把行动拆成可验证的下一步，保留调整和退出的空间。正心正念，是用清醒与诚意面对问题，而不是要求别人服从自己对未来的想象。"
        ]
      ],
      [
        "六、以心理学强大内心：从等待贵人到建立希望",
        [
          "心理学家C. R. Snyder的希望理论强调两项相互关联的能力：寻找通向目标的路径，以及推动自己沿路径前进的动力。它与古籍三合不是同一个理论，更不能作为命理预测的科学证明；两者可以分别用于文化理解与日常行动反思。",
          "试做一张“机会三环”行动卡：写下一个具体目标；设计至少两条路径；列出本周可以完成的一步。例如希望转职：路径一为内部转岗，路径二为申请外部职位；本周完成一份简历并约一次职业沟通。再借用Gollwitzer的实施意图方法，把行动写成“如果周四下班前仍没有反馈，那么周五上午发一封简短跟进邮件”。不替任何结果做保证，却能让行动不再停留在愿望上。"
        ]
      ]
    ],
    "monthTitle": "七、十二节气流月：每月一个行动重点",
    "monthIntro": "以下按传统节气月排列，起于立春，止于下一年立春，非农历初一；每月以交节时刻为界。月干支按丁年壬寅起顺排。这里的支象只作观察提示与行动计划，不是按月份发布的个案预测或吉凶排名。",
    "months": [
      [
        "壬寅月｜立春—惊蛰",
        "同属春木，先梳理目标。把去年搁置的三件事列出，选最有现实基础的一件重新接触。"
      ],
      [
        "癸卯月｜惊蛰—清明",
        "月支与生肖同为卯。盘点可迁移技能和成果；沟通前先准备证据，勿因熟悉而省略关键条件。"
      ],
      [
        "甲辰月｜清明—立夏",
        "传统有卯辰相害之说；检查合作中的隐含期待，明确职责、付款节点与交付边界。"
      ],
      [
        "乙巳月｜立夏—芒种",
        "木火相生可作输出能力的象意。选择一个可以交付的项目展示专业，控制承诺数量。"
      ],
      [
        "丙午月｜芒种—小暑",
        "火旺的传统季节象意提醒节奏管理。先核实工作量和可用时间，安排休息，不因热情无限加码。"
      ],
      [
        "丁未月｜小暑—立秋",
        "年、月均见未，卯未半合主题再次出现。检查机会缺失的第三环，约定明确的决策节点。"
      ],
      [
        "戊申月｜立秋—白露",
        "从夏入秋，适合做阶段审视。对照真实成本、回款与项目进度，停掉无法验证的假设。"
      ],
      [
        "己酉月｜白露—寒露",
        "卯酉相冲为传统支象。若遇意见分歧，比较证据与备选方案；不要仅因生肖冲就辞职或拒绝合作。"
      ],
      [
        "庚戌月｜寒露—立冬",
        "卯戌六合的传统关系提示合作复核。把过去的口头约定转为双方可接受的清晰安排。"
      ],
      [
        "辛亥月｜立冬—大雪",
        "生肖卯、年支未和月支亥呈现三支齐备的象意；仍不等于个人八字成局。检查已有资源能否汇合，并先做小规模验证。"
      ],
      [
        "壬子月｜大雪—小寒",
        "子卯刑的传统象意提醒沟通边界。避免把猜测当成对方意图；及时澄清误会和未完成事项。"
      ],
      [
        "癸丑月｜小寒—次年立春",
        "丑未冲为年、月支关系；梳理年度合同、资金计划与家庭时间，把可控的事项落实到下一年度。"
      ]
    ],
    "closingTitle": "启明一问",
    "closing": "如果你一直在等一个机会，今天就先问自己：我缺的究竟是机会，还是把机会变成结果所需的下一步？以命理认识自己，以奇门审时度势，以心理学强大内心，以智慧指导行动。",
    "faq": [
      [
        "属兔2027年是犯太岁吗？",
        "按常见年支关系，卯与未属三合体系中的两支，不属于子未害、丑未冲或未年值太岁。其他命局因素仍须另行分析，不以生肖判断全年吉凶。"
      ],
      [
        "2027年适合升职或换工作吗？",
        "先核实岗位、待遇、成长空间和家庭条件。仅凭生肖不能确定去留或具体日期；个案咨询也不替代劳动合同与职业判断。"
      ],
      [
        "2027年羊年何时开始？",
        "民俗生肖通常以农历新年为界，2027年2月6日为正月初一；八字年柱常以2月4日立春交节为界。年初出生者尤其须区分。"
      ]
    ],
    "disclaimer": "本文为传统生肖文化与现代行动方法的普及内容，不是个人八字排盘、实际奇门盘或确定性预测。重大财务、法律、健康等问题请寻求相关专业意见。"
  },
  "en": {
    "title": "Rabbit Horoscope 2027: Turning Partial Alignment into Real Progress",
    "description": "A detailed 2027 Fire Goat year guide for the Rabbit: traditional branch relationships, career, money, relationships, twelve solar-term months, and positive psychology practices by Huang Qiming in Singapore.",
    "intro": "Look back at last year's messages. Was there a client who sounded genuinely interested, then left you with ‘Let's talk again in a while’? A manager promised to revisit your promotion when a role opened. At home, you meant to book that trip together once work quietened down. Suddenly another year has passed. For the Rabbit in 2027, a more useful question than whether opportunity will arrive is what remains missing from opportunities already within reach.",
    "sections": [
      [
        "1. Understanding the Fire Goat year and the Rabbit–Goat relationship",
        [
          "In the traditional sexagenary calendar, 2027 is Ding Wei: Ding represents Yin Fire and Wei represents Earth, with Ji, Ding and Yi among Wei's traditional hidden stems. Rabbit corresponds to Mao, which contains Yi Wood. Hai (Pig), Mao (Rabbit) and Wei (Goat) form the Three Harmonies pattern associated with Wood. Mao and Wei alone are often called a partial combination. The Ming-era San Ming Tong Hui, Volume 2, cautions against treating a three-branch combination as complete when one branch is absent. Partial combination does not prove transformation into Wood, still less a uniformly fortunate year.",
          "As a symbolic framework for reflection, this invites us to examine relationships and projects that already have a foundation but lack a decisive condition. Goodwill is not a budget; interest is not approval. Is the missing element trust, capability, capital or decision authority? That question is more useful than waiting passively for someone to rescue the situation."
        ]
      ],
      [
        "2. Career and business: good relationships need clear commitments",
        [
          "If you are seeking a promotion, prepare a concise evidence-based summary: problems solved, time saved, value created and the responsibilities of the next position. Agree on a date for review rather than repeatedly asking if there is a chance. If no position is available, develop portable skills and explore other options instead of relying on one promise.",
          "Business owners can revisit former clients, paused projects and potential partners with complementary strengths. Bring something new to the conversation: a phased proposal, a revised cost structure or a product that better addresses the actual need. Test a manageable project before committing to a long arrangement. However cordial the relationship, clarify delivery, payment and exit provisions."
        ]
      ],
      [
        "3. Money and relationships: connection does not guarantee an outcome",
        [
          "In Four Pillars analysis, the birth-year branch alone cannot establish Direct Wealth or Indirect Wealth. These categories depend on the day stem, the whole chart and broader cycles. For investment, partnership or major expenses, use cash-flow evidence, written terms and independent professional advice, not a zodiac label. An emergency reserve, verified receivables and clear separation between business and personal accounts are practical starting points.",
          "In close relationships, partial alignment can serve as a metaphor: caring for each other does not mean you already have a shared plan. Turn ‘when we have time’ into an agreed appointment, listen to one another's concerns and choose one step both are willing to take. Where a relationship involves harm or control, prioritise safety and appropriate support."
        ]
      ],
      [
        "4. Why two Rabbits may experience the year differently",
        [
          "Selected year pillars for births after Li Chun: Xin Mao (1951, 2011), Gui Mao (1963, 2023), Yi Mao (1975), Ding Mao (1987) and Ji Mao (1999). The Mao branch repeats; the year stem changes. Individual day stems, birth months, birth hours, circumstances and life stages differ even more. These dates alone cannot rank anyone's wealth or fortune.",
          "A person born in 1975 may be considering business succession; someone born in 1987 may be balancing leadership and family responsibilities; a person born in 1999 may be exploring career directions. These are life-stage examples, not personality predictions based on birth year. Identify the actual decision before considering personalised analysis."
        ]
      ],
      [
        "5. Applying Qimen strategy: read, assess, plan and act",
        [
          "A zodiac sign is not a Qimen Dunjia chart. For a specific job offer or partnership, Qimen practitioners cast a chart for the question, select relevant indicators (Yong Shen), and examine palace relationships, the Eight Gates, Nine Stars, generating and controlling relationships, strength and emptiness. These traditional interpretations are considered alongside real circumstances. This article assigns no personal chart positions and promises no specific outcome.",
          "Read the board: what problem am I actually solving? Assess the shift: what evidence is available and what is missing? Plan the move: which options are feasible and which should be tested? Act: choose a measurable next step, retaining room to adjust or withdraw. Integrity in thought and action means approaching uncertainty sincerely, without imposing our expectations on others."
        ]
      ],
      [
        "6. Positive psychology: build hope rather than wait for good fortune",
        [
          "Psychologist C. R. Snyder's hope theory connects two capacities: finding pathways to valued goals and generating the motivation to pursue them. This psychological theory is distinct from classical astrology; it does not scientifically establish zodiac predictions. Used independently, it offers a practical way to approach a delayed opportunity.",
          "Try a three-part opportunity card. Write one specific goal, identify at least two routes towards it and choose one action for this week. If you want a new role, one route might be an internal transfer and another an external application. Update your CV and arrange one career conversation. Then use Peter Gollwitzer's implementation-intention approach: ‘If there is no reply by Thursday evening, I will send a short follow-up on Friday morning.’ The exercise cannot guarantee a result, but it turns a wish into an action you can actually take."
        ]
      ]
    ],
    "monthTitle": "7. Twelve solar-term months: one useful action at a time",
    "monthIntro": "The traditional months below run from Li Chun to the next Li Chun, beginning at the relevant solar term rather than the lunar month's first day. Their stems follow the Ding-year sequence beginning with Ren Yin. Treat the branch symbolism as a reflection prompt and planning structure, not personalised monthly predictions or rankings of lucky and unlucky months.",
    "months": [
      [
        "Ren Yin (Tiger) | Li Chun–Jing Zhe",
        "Spring Wood suggests a useful starting image. List three paused projects and reconnect about the one with the strongest practical foundation."
      ],
      [
        "Gui Mao (Rabbit) | Jing Zhe–Qing Ming",
        "The month and Rabbit share Mao. Inventory transferable skills and measurable achievements; prepare evidence before an important conversation."
      ],
      [
        "Jia Chen (Dragon) | Qing Ming–Li Xia",
        "Mao and Chen are traditionally a harm pairing. Review unspoken expectations, clarify responsibilities and write down payment and delivery milestones."
      ],
      [
        "Yi Si (Snake) | Li Xia–Mang Zhong",
        "Wood feeding Fire is a traditional image of bringing skills into view. Choose one demonstrable project and limit the promises you make."
      ],
      [
        "Bing Wu (Horse) | Mang Zhong–Xiao Shu",
        "Summer Fire provides a symbolic prompt to manage pace. Check your workload and available time; keep room for rest instead of accepting everything."
      ],
      [
        "Ding Wei (Goat) | Xiao Shu–Li Qiu",
        "Wei appears in both the year and month. Revisit the missing condition in a promising opportunity and agree on an actual decision date."
      ],
      [
        "Wu Shen (Monkey) | Li Qiu–Bai Lu",
        "As autumn approaches, review progress against costs, cash received and delivery dates. Retire assumptions that cannot be supported."
      ],
      [
        "Ji You (Rooster) | Bai Lu–Han Lu",
        "Mao and You form a traditional clash. If disagreement occurs, compare evidence and alternatives rather than resigning or refusing a deal because of the sign."
      ],
      [
        "Geng Xu (Dog) | Han Lu–Li Dong",
        "Mao and Xu form a traditional Six Harmony pairing. Convert a verbal understanding into a clear arrangement acceptable to both sides."
      ],
      [
        "Xin Hai (Pig) | Li Dong–Da Xue",
        "The month, year and Rabbit sign now display Hai, Wei and Mao symbolically. This does not establish transformation in an individual's chart. Check whether existing resources can come together and test on a small scale."
      ],
      [
        "Ren Zi (Rat) | Da Xue–Xiao Han",
        "The Zi–Mao punishment pairing is a traditional prompt about boundaries. Distinguish what someone actually said from what you assumed, and clarify outstanding matters."
      ],
      [
        "Gui Chou (Ox) | Xiao Han–next Li Chun",
        "Chou and Wei form the year's branch clash with this month. Review contracts, financial plans and family time; carry concrete next steps into the following year."
      ]
    ],
    "closingTitle": "A question from Qiming",
    "closing": "If you have been waiting for an opportunity, ask yourself: am I missing the opportunity itself, or the next step that could turn it into reality? Know yourself through classical metaphysics. Read circumstances through Qimen. Build inner strength through psychology. Act with wisdom.",
    "faq": [
      [
        "Does the Rabbit offend Tai Sui in 2027?",
        "In the common birth-year branch framework, Mao and Wei belong to the Three Harmonies grouping. This is distinct from the Rat–Goat harm, Ox–Goat clash or the Goat's own year. A sign alone cannot determine individual fortune."
      ],
      [
        "Is 2027 a good year to change jobs or seek a promotion?",
        "Verify the position, compensation, development prospects and family circumstances. A zodiac sign cannot determine whether to leave or name a particular date; individual readings do not replace employment advice."
      ],
      [
        "When does the 2027 Year of the Goat start?",
        "The common lunar zodiac convention starts on Lunar New Year's Day, 6 February 2027. Four Pillars year calculations often use Li Chun, 4 February, instead. The distinction matters for births near the boundary."
      ]
    ],
    "disclaimer": "This article introduces traditional zodiac culture and practical reflection methods. It is not an individual BaZi or Qimen chart, nor a guaranteed forecast. Seek appropriate professional advice for significant financial, legal or health matters."
  }
};
export const zodiacSources = [
  { zh: "《三命通会》卷二：论支元三合、六合、六害、三刑与冲击", en: "San Ming Tong Hui, Volume 2: traditional branch relations", href: "https://zh.wikisource.org/wiki/三命通會/卷二" },
  { zh: "香港天文台：2027年公历与农历日期对照表", en: "Hong Kong Observatory: Gregorian–Lunar calendar for 2027", href: "https://www.weather.gov.hk/en/gts/time/calendar/pdf/files/2027e.pdf" },
  { zh: "Snyder, C. R. (2002). Hope Theory: Rainbows in the Mind. Psychological Inquiry, 13(4), 249–275.", en: "Snyder, C. R. (2002). Hope Theory: Rainbows in the Mind. Psychological Inquiry, 13(4), 249–275.", href: "https://doi.org/10.1207/S15327965PLI1304_01" },
  { zh: "Gollwitzer, P. M. (1999). Implementation intentions: Strong effects of simple plans. American Psychologist, 54(7), 493–503.", en: "Gollwitzer, P. M. (1999). Implementation intentions: Strong effects of simple plans. American Psychologist, 54(7), 493–503.", href: "https://doi.org/10.1037/0003-066X.54.7.493" },
];
export const hubInfo = {
  zh: {title:"2027年十二生肖运势｜丁未羊年专题",description:"启明遁甲新加坡2027年十二生肖运势专题，结合传统八字命理、奇门决策思维及积极心理学，逐篇发布中英文生肖详解。"},
  en: {title:"2027 Chinese Zodiac Horoscope | Year of the Fire Goat",description:"Explore the 2027 Chinese zodiac in Singapore: traditional BaZi, Qimen decision thinking and positive psychology, with detailed bilingual articles released individually."},
};
export const zodiacBase = "https://www.qmfeng.com";
export function zodiacHref(locale: ZodiacLocale, animal?: string) {
  return `/${locale}/zodiac-2027${animal ? "/" + animal : ""}`;
}
export function annualBookingHref(locale: ZodiacLocale) {
  return `/liunian?src=web&lang=${locale}`;
}
