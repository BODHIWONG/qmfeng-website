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
  return `/liunian?src=web&lang=${locale}&service=annual`;
}

export const ratArticle: Record<ZodiacLocale, Guide> = {
  "zh": {
    "title": "2027年属鼠运势详解：子未相害，如何稳住事业、财运与人际关系？",
    "description": "2027丁未羊年属鼠运势：子未相害、害太岁、事业财运、感情、不同出生年份、十二节气流月与认知重评。启明遁甲新加坡。",
    "intro": "有些消耗，不是来自一场激烈的争执，而是来自那些没有说清楚的事情。合作伙伴迟迟不确认付款日期，主管的口头承诺没有下文，家人明明关心彼此，却总是说不到一起。对属鼠的朋友而言，2027年不妨把注意力放在这些容易被忽略的细节上。稳，不是停下来什么都不做，而是知道什么值得继续，什么需要重新谈清楚。",
    "sections": [
      [
        "一、丁未年子未相害：害太岁究竟是什么意思？",
        [
          "子属阳水，藏癸水；未属阴土，藏己、丁、乙。2027丁未，丁火在上、未土在下，子未在传统地支关系中属于六害。《三命通会》卷二《论六害》以未土与子水的关系解释子未之害，又从午未合与子午冲的关系说明六害的结构。与丑未直接相冲不同，子未之害可从关系牵制、条件不协调的角度理解。",
          "但年支只是八字的一部分。子水是否得令、有无金水扶助、未土在全局中的作用，以及大运如何参与，都影响传统个案判断。不能只凭一个害字就断定小人、破财或疾病，更不能据此要求客户购买所谓化解物品。"
        ]
      ],
      [
        "二、事业与经营：先理清责任，再谈发展",
        [
          "职场上，最值得留意的是责任和权限不匹配：任务已经交给你，资源和决定权却仍在别人手里。接受新项目之前，问清谁批准、谁提供资源、何时验收。若出现不同意见，先确认事实，再选择合适的沟通渠道。",
          "经营者宜把注意力放在毛利、回款周期、交付成本与合作协议上。不要为了维护关系而长期垫付，也不要把尚未签订的订单当成确定收入。可以先设定一个小规模试行阶段，双方明确验收和终止条件，再决定是否扩大合作。"
        ]
      ],
      [
        "三、财运与感情：守住边界，不等于拒绝机会",
        [
          "传统命理中的财星必须以日主为参照，不能把未土一概认作属鼠人的财星。对固定收入、经营收入及投资，应分别核对现金流和风险承受能力。重大投资应有独立专业判断，不因害太岁而恐慌出售，也不因所谓吉日而冒险投入。",
          "亲密关系中的不舒服，有时源于未表达的期待。与其问对方为什么不理解自己，不如说明具体发生了什么、自己的感受以及希望对方怎样协助。善良并不意味着无限让步；若有威胁或控制，应优先保障安全。"
        ]
      ],
      [
        "四、不同出生年份的属鼠人",
        [
          "1948、2008戊子；1960、2020庚子；1972壬子；1984甲子；1996丙子（以立春后的年柱为例）。同为子支，天干分别有土、金、水、木、火的区别。不能以年干替代日干，更不能仅按出生年份排出财富或吉凶名次。",
          "1972年出生者可能更关心事业接续与家庭安排，1984年出生者可能同时承担经营和家庭责任，1996年出生者可能处在职业积累阶段。这些只是人生阶段的例子。个人的真实处境和完整命局，才是进一步分析的基础。"
        ]
      ],
      [
        "五、以奇门审时度势：从暗耗中找出卡点",
        [
          "若有人咨询合作能否继续，时家奇门需针对具体问题起局，结合日干、时干及所取用神，观察宫位之间的生克、八门九星、空亡及四害等。生肖子未相害不能直接等同于奇门的门迫、击刑、入墓或空亡。",
          "识局，先辨明是资金、能力还是沟通出了问题；察势，核实对方履约和现实资源；谋局，比较继续、调整与退出三种方案；破局，设定下一次评估的时间和证据。正心正念，不是把所有阻力归咎于别人，而是在复杂关系中守住诚意与判断力。"
        ]
      ],
      [
        "六、以心理学强大内心：认知重评，不是压抑情绪",
        [
          "心理学家James J. Gross在1998年的实验研究中比较认知重评与表达抑制，发现两者对情绪体验和生理反应的影响不同。认知重评是尝试重新理解事件，而不是强迫自己不难过；该研究并不证明生肖预测。",
          "遇到客户迟迟不回消息时，写下三句话：事实是三天没有回复；我的解释是对方不重视我；另一种可能是对方尚未获得批准。接下来发一次清楚的跟进信息，并设定合理期限。重新理解不是为违约找借口，而是避免在证据不足时被情绪推着做决定。"
        ]
      ]
    ],
    "monthTitle": "七、十二节气流月：把风险管理落实到每个月",
    "monthIntro": "以下采用丁年壬寅起月的节气月口径，交节为界，并非农历初一。传统支象用作年度反思线索，不是个案吉凶预测。",
    "months": [
      [
        "壬寅月｜立春—惊蛰",
        "春木渐旺，先盘点年度责任、可用资金和时间。不要把所有计划同时启动。"
      ],
      [
        "癸卯月｜惊蛰—清明",
        "子卯刑的传统关系提醒沟通边界。重要事项用书面确认，避免以猜测代替事实。"
      ],
      [
        "甲辰月｜清明—立夏",
        "申子辰三合水体系中的子辰两支相见。可回顾已有资源，但不能径断化水；先验证合作条件。"
      ],
      [
        "乙巳月｜立夏—芒种",
        "夏火渐起，检查支出与收入到账的时间差，避免项目越多、现金反而越紧。"
      ],
      [
        "丙午月｜芒种—小暑",
        "子午相冲。遇到意见分歧或计划变更，先留出复核时间，不凭冲象作辞职或投资决定。"
      ],
      [
        "丁未月｜小暑—立秋",
        "年、月皆未，子未相害主题突出。检查长期未解决的职责、付款和家庭沟通问题。"
      ],
      [
        "戊申月｜立秋—白露",
        "申子属于三合水体系中的两支。重新审视能提供实际支持的资源，不把口头意向视为承诺。"
      ],
      [
        "己酉月｜白露—寒露",
        "部分传统体系称子酉相破。可借此检查细小但反复出现的交付漏洞，勿将其当作必然损失。"
      ],
      [
        "庚戌月｜寒露—立冬",
        "戌未属丑未戌三刑体系。这里是年、月关系，非生肖子直接受刑；整理合同及年度未结事项。"
      ],
      [
        "辛亥月｜立冬—大雪",
        "亥子同属冬水，借季节象意放慢节奏，复盘精力分配与人际消耗。"
      ],
      [
        "壬子月｜大雪—小寒",
        "月支与生肖同为子。重新确认自己的目标和边界，避免把同支简单说成伏吟凶兆。"
      ],
      [
        "癸丑月｜小寒—次年立春",
        "子丑六合与丑未冲同时出现于生肖、月、年关系。不可机械论合解冲；把尚未结清的承诺逐项核实。"
      ]
    ],
    "closingTitle": "启明一问",
    "closing": "如果一件事情长期消耗你，真正的问题是别人不够理解你，还是你始终没有把自己的边界说清楚？正心正念，以善待人，也以清醒保护自己。",
    "faq": [
      [
        "属鼠2027年犯太岁吗？",
        "按传统年支关系，子未相害，俗称害太岁。但这不是对个人全年吉凶的判决。"
      ],
      [
        "害太岁需要购买化解物品吗？",
        "不需要因生肖标签而被迫消费。先辨明现实问题，尊重个人信仰和自主选择。"
      ],
      [
        "2027年属鼠适合投资或换工作吗？",
        "生肖不足以决定。应核实合同、财务、职业条件及个人风险承受能力，必要时寻求相关专业意见。"
      ]
    ],
    "disclaimer": "本文为传统生肖文化及心理学行动方法的普及，不是个人八字、实际奇门排盘或确定性预测。重大财务、法律、健康问题请寻求相关专业意见。"
  },
  "en": {
    "title": "Rat Horoscope 2027: Navigating Tai Sui Harm, Career, Money and Relationships",
    "description": "A Singapore guide to the Rat in the 2027 Fire Goat year: Zi–Wei harm, career, finances, relationships, birth years, twelve solar months and cognitive reappraisal.",
    "intro": "Some of the most draining situations begin without a single argument. A partner never confirms the payment date. A manager's verbal promise goes nowhere. Family members care about one another but keep talking past each other. For readers born in the Year of the Rat, 2027 offers a useful occasion to examine these overlooked details. Stability does not mean standing still. It means knowing which commitments deserve your effort and which need to be clarified.",
    "sections": [
      [
        "1. Zi–Wei harm in the Fire Goat year: what does it mean?",
        [
          "Zi (Rat) represents Yang Water and contains Gui Water; Wei (Goat) represents Yin Earth and contains Ji, Ding and Yi. In the traditional Ding Wei year, Ding Fire sits above Wei Earth. Zi and Wei form one of the Six Harm pairings. The classical San Ming Tong Hui, Volume 2, discusses this pairing through Water and Earth and through the interaction of the Wu–Wei combination and Zi–Wu clash. Unlike the direct Chou–Wei clash, it can serve as a symbolic lens on conflicting obligations and poorly aligned conditions.",
          "The birth-year branch is only one part of a Four Pillars chart. Seasonal strength, supporting elements, Wei's role in the full chart and longer cycles all matter in traditional interpretation. A harm pairing alone does not establish betrayal, financial loss or illness, and is not a reason to pressure anyone into buying remedies."
        ]
      ],
      [
        "2. Career and business: clarify responsibility before expanding",
        [
          "At work, look for a mismatch between responsibility and authority: you have been assigned a task but somebody else controls the resources or decisions. Before accepting a new project, clarify approval, resources and acceptance criteria. When opinions differ, establish the facts before choosing how to communicate.",
          "Business owners can review gross margins, collection periods, delivery costs and agreements. Do not keep financing a partner's obligations merely to preserve goodwill, or count unsigned orders as confirmed income. Test a manageable project with agreed acceptance and exit conditions before expanding."
        ]
      ],
      [
        "3. Money and relationships: boundaries need not close doors",
        [
          "Traditional wealth indicators depend on the day stem; Wei Earth is not automatically a wealth star for every Rat. Review cash flow and risk capacity separately for employment income, business earnings and investments. Seek independent professional advice for major investments; neither a harm year nor an auspicious date should determine a transaction.",
          "Discomfort in close relationships sometimes comes from unspoken expectations. Describe what happened, how it affected you and what help you would like, rather than demanding that the other person read your mind. Kindness does not require unlimited concessions. Prioritise safety where there is coercion or abuse."
        ]
      ],
      [
        "4. Different Rat birth years, different circumstances",
        [
          "Selected year pillars after Li Chun: Wu Zi (1948, 2008), Geng Zi (1960, 2020), Ren Zi (1972), Jia Zi (1984) and Bing Zi (1996). The year stems represent Earth, Metal, Water, Wood and Fire respectively. The year stem is not the day stem, and these dates cannot rank anyone's wealth or fortune.",
          "Someone born in 1972 may be considering succession and family arrangements; a person born in 1984 may balance business and family obligations; someone born in 1996 may be developing a career. These are life-stage examples, not predictions. The full chart and actual circumstances are needed for individual interpretation."
        ]
      ],
      [
        "5. Qimen decision thinking: identify the source of friction",
        [
          "For a specific partnership question, a traditional time-based Qimen practitioner casts a chart, selects relevant indicators including the day and hour stems where appropriate, and examines palace interactions, Gates, Stars, emptiness and adverse configurations. Zi–Wei harm in zodiac analysis is not equivalent to Gate Pressure, Punishment, Tomb or Emptiness in Qimen.",
          "Read the situation: is the problem capital, capability or communication? Assess developments: verify delivery and available resources. Plan: compare continuation, renegotiation and exit. Act: set a review date and measurable evidence. Integrity means keeping both goodwill and judgement rather than blaming every obstacle on somebody else."
        ]
      ],
      [
        "6. Psychology: reappraisal is not emotional suppression",
        [
          "In a 1998 experiment, psychologist James J. Gross compared cognitive reappraisal and expressive suppression and found different effects on emotional experience and physiological responses. Reappraisal means reconsidering how we interpret an event, not forcing ourselves to feel nothing. The research does not validate zodiac forecasts.",
          "If a client has not replied, write three sentences: the fact is that there has been no reply for three days; my interpretation is that the client does not value me; another possibility is that approval is pending. Send one clear follow-up and set a reasonable deadline. Reappraisal is not an excuse for broken commitments; it helps prevent decisions driven by unsupported assumptions."
        ]
      ]
    ],
    "monthTitle": "7. Twelve solar-term months: practical risk management",
    "monthIntro": "The Ding-year month sequence starts with Ren Yin at Li Chun. Months change at the relevant solar term, not on the first day of the lunar month. These traditional symbols are reflection prompts, not personalised predictions.",
    "months": [
      [
        "Ren Yin | Li Chun–Jing Zhe",
        "As spring begins, review responsibilities, cash and available time. Avoid starting every project at once."
      ],
      [
        "Gui Mao | Jing Zhe–Qing Ming",
        "The traditional Zi–Mao punishment pairing prompts a review of communication. Confirm important matters in writing."
      ],
      [
        "Jia Chen | Qing Ming–Li Xia",
        "Zi and Chen belong to the Shen–Zi–Chen Water grouping. Review existing resources without assuming transformation; verify partnership conditions."
      ],
      [
        "Yi Si | Li Xia–Mang Zhong",
        "As summer begins, check the timing of expenses and incoming payments. More projects need not mean more cash."
      ],
      [
        "Bing Wu | Mang Zhong–Xiao Shu",
        "Zi and Wu form a traditional clash. Allow time to review disagreements or changes; do not resign or invest on that basis alone."
      ],
      [
        "Ding Wei | Xiao Shu–Li Qiu",
        "Wei appears in both year and month. Review unresolved responsibilities, payment dates and family communication."
      ],
      [
        "Wu Shen | Li Qiu–Bai Lu",
        "Shen and Zi belong to the Water harmony grouping. Reassess practical sources of support; verbal interest is not commitment."
      ],
      [
        "Ji You | Bai Lu–Han Lu",
        "Some traditional systems describe Zi–You as a break pairing. Use this as a prompt to review recurring delivery gaps, not as a prediction of loss."
      ],
      [
        "Geng Xu | Han Lu–Li Dong",
        "Xu and Wei belong to the Chou–Wei–Xu punishment grouping. This concerns the year and month, not a direct punishment of Zi; review unfinished contracts."
      ],
      [
        "Xin Hai | Li Dong–Da Xue",
        "Hai and Zi share the seasonal Water association. Review energy, workload and draining commitments."
      ],
      [
        "Ren Zi | Da Xue–Xiao Han",
        "The month and zodiac share Zi. Reconfirm goals and boundaries; this alone is not an adverse chart repetition."
      ],
      [
        "Gui Chou | Xiao Han–next Li Chun",
        "Zi–Chou combination and Chou–Wei clash appear among sign, month and year. Do not assume one cancels the other; verify outstanding commitments."
      ]
    ],
    "closingTitle": "A question from Qiming",
    "closing": "If a situation has been draining you for a long time, is the real problem that others do not understand you, or that you have never clearly expressed your boundaries? Act with integrity, treat others kindly and protect your own judgement.",
    "faq": [
      [
        "Does the Rat offend Tai Sui in 2027?",
        "In traditional year-branch relations, Zi and Wei form a harm pairing, often called harm Tai Sui. This is not a verdict on individual fortune."
      ],
      [
        "Do I need to buy remedies for Tai Sui harm?",
        "A zodiac label is not a reason for compulsory purchases. Identify the practical problem and respect personal beliefs and choices."
      ],
      [
        "Should a Rat invest or change jobs in 2027?",
        "A sign cannot decide this. Review contracts, finances, career conditions and risk capacity, and seek appropriate professional advice."
      ]
    ],
    "disclaimer": "This guide introduces traditional zodiac culture and psychological reflection methods. It is not a personal BaZi or Qimen chart or a guaranteed forecast. Seek appropriate professional advice for significant financial, legal or health matters."
  }
};
export const ratSources = [zodiacSources[0], zodiacSources[1], {zh:"Gross, J. J. (1998). Antecedent- and response-focused emotion regulation. Journal of Personality and Social Psychology, 74(1), 224–237.",en:"Gross, J. J. (1998). Antecedent- and response-focused emotion regulation. Journal of Personality and Social Psychology, 74(1), 224–237.",href:"https://pubmed.ncbi.nlm.nih.gov/9457784/"}];

export const oxArticle: Record<ZodiacLocale, Guide> = {
  "zh": {
    "title": "2027年属牛运势详解：丑未相冲，事业、财运与人生如何变中求稳？",
    "description": "新加坡启明遁甲2027属牛运势指南：冲太岁、丑未冲、事业财运、感情、出生年、十二节气流月与心理韧性。",
    "intro": "一份做了十年的工作，忽然要重新分配职责；经营多年的店铺，租约即将到期；原本安排好的家庭计划，又遇上新的现实条件。真正令人不安的，往往不是变化本身，而是过去熟悉的办法突然不再适用。2027年属牛的朋友，不妨先问自己：哪些东西值得守住，哪些做法已经到了需要改变的时候？",
    "sections": [
      [
        "一、丑未相冲：冲太岁不等于一整年不顺",
        [
          "丑、未同属阴土，但丑为冬末湿寒之土，藏己、癸、辛；未为夏末偏燥之土，藏己、丁、乙。丁未年与生肖丑构成六冲之一，传统称冲太岁；两支也属于丑未戌三刑体系。不能因两支相见便断定完整三刑已经成立。",
          "《三命通会》卷二《论地支》指出丑见未则冲，《论冲击》则讨论冲的不同结果。四库之冲不能机械地说成开财库，更不能一见冲就论灾。月令、日主、透干、藏干及大运的配合，才是个案判断的基础。以年支观察变化，只是传统命理的第一层。"
        ]
      ],
      [
        "二、事业与经营：主动调整，比被动应付更重要",
        [
          "如果组织正在重组，不必急着证明自己不可替代。先确认新岗位的权限、考核方式、资源与发展空间。将多年积累的能力整理成可展示的成果，同时保留其他职业选择。真正值得守住的是能力与信誉，而非某一个职位。",
          "经营者可把租约、固定成本、客户集中度和供应商依赖列在一张表上。假如原有门店的经营模式已不适合当前需求，比较续租、缩小规模与迁址的真实成本，包括装修、停业时间、押金和客源变化。先算清楚，再决定是否动。"
        ]
      ],
      [
        "三、财运与感情：给变化留下缓冲",
        [
          "丑未皆土不代表每位属牛人都遇到财星；十神必须以日主为参照。大额开支之前，核实收入稳定性、负债和现金储备。对投资或借贷，不凭冲太岁作决定，也不把所谓冲开财库当作收益保证。必要时寻求独立专业意见。",
          "家庭成员面对变化的速度未必一致。有人希望马上搬家，有人担心孩子上学和照顾长辈。先把共同目标与各自不能承受的代价说清楚，再谈方案。关系的稳定来自协商，而不是要求所有人按照自己的节奏改变。"
        ]
      ],
      [
        "四、同属牛，年柱和人生阶段各有不同",
        [
          "1949、2009己丑；1961、2021辛丑；1973癸丑；1985乙丑；1997丁丑（立春后年柱示例）。五组年干不同，不能据此替代日主或确定用神。完整四柱及大运仍须另行分析。",
          "例如1973年出生者可能考虑事业交接，1985年出生者可能关注职业与家庭资源分配，1997年出生者可能探索职业方向。这些是人生阶段的例子，不是出生年份决定的命运。"
        ]
      ],
      [
        "五、以奇门审时度势：变不变，要看条件",
        [
          "面对迁址、转职或合作调整，时家奇门须针对具体事项起局，选取用神，分析相关宫位的生克、旺衰、八门九星及空亡等。生肖六冲不能直接推导奇门宫位，也不等同于奇门反吟。",
          "识局：原来的方案为何失效？察势：哪些条件已经变化？谋局：比较维持、试行调整和全面改变的代价。破局：先完成可逆的小步骤，设置复核节点。没有现实条件支持的变化，不应仅凭一个冲字启动。"
        ]
      ],
      [
        "六、以心理学强大内心：韧性不是硬撑",
        [
          "心理学家George A. Bonanno在2004年的研究综述中区分了韧性与恢复，并指出面对严重不利事件，人们的适应路径并不只有一种。这不是要求每个人保持乐观，也不是生肖预测的科学依据。",
          "借这一思想做一份变化清单：第一栏写必须维持的基本生活功能，如睡眠、家庭照顾和必要收入；第二栏写可以调整的做法；第三栏写能够提供支持的人或资源。每周复核一次。若压力持续影响日常功能，及时寻求专业帮助。"
        ]
      ]
    ],
    "monthTitle": "七、十二节气流月：为变化安排节奏",
    "monthIntro": "按丁年壬寅起月顺排，以交节为界，不以农历初一为界。以下是传统支象与行动提示，并非个案月度预测。",
    "months": [
      [
        "壬寅月｜立春—惊蛰",
        "先做年度资源盘点，列出不可中断的责任与可调整的计划。"
      ],
      [
        "癸卯月｜惊蛰—清明",
        "春木渐旺，检视新项目是否有足够人力与预算，避免同时改变过多事项。"
      ],
      [
        "甲辰月｜清明—立夏",
        "部分传统体系论辰丑相破。借此检查旧流程中的漏洞，不据此断定损失。"
      ],
      [
        "乙巳月｜立夏—芒种",
        "巳丑属巳酉丑三合金体系的两支，尚不能径论成局。试行能提升效率的新流程。"
      ],
      [
        "丙午月｜芒种—小暑",
        "丑午相害。检查合作与家庭安排中未明确的责任，及时沟通。"
      ],
      [
        "丁未月｜小暑—立秋",
        "年、月均未，丑未冲主题突出。重要变动前比较方案、预算及退出成本。"
      ],
      [
        "戊申月｜立秋—白露",
        "从夏入秋，复核上半年调整的实际成效，保留有效做法。"
      ],
      [
        "己酉月｜白露—寒露",
        "酉丑属三合金体系的两支。整理技能、工具及流程，先验证实际效益。"
      ],
      [
        "庚戌月｜寒露—立冬",
        "丑、未、戌三支在生肖、年、月层面齐备；不等于个人命局必然成刑。优先处理积压争议和合同责任。"
      ],
      [
        "辛亥月｜立冬—大雪",
        "冬水渐旺，留出休息与复盘时间，避免疲劳状态下作重大决定。"
      ],
      [
        "壬子月｜大雪—小寒",
        "子丑六合，同时子未相害。合作条件需要逐项核实，不能机械论合解冲。"
      ],
      [
        "癸丑月｜小寒—次年立春",
        "月支与生肖同丑，并与年支未相冲。总结哪些调整值得延续，安排下一年度资源。"
      ]
    ],
    "closingTitle": "启明一问",
    "closing": "你舍不得放下的，究竟是值得坚守的原则，还是已经不适合今天的做法？守住根本，调整方法，才有可能在变化中找到新的出路。",
    "faq": [
      [
        "2027年属牛犯太岁吗？",
        "按传统生肖年支关系，丑未相冲，称冲太岁；并不代表全年必然不顺。"
      ],
      [
        "冲太岁可以搬家或换工作吗？",
        "应结合真实需求、合同、成本与个人处境判断，不能仅凭生肖决定。"
      ],
      [
        "丑未冲一定会冲开财库吗？",
        "不能。四库刑冲的作用须结合完整命局、旺衰和喜忌，不可视为获利保证。"
      ]
    ],
    "disclaimer": "本文介绍传统生肖文化与心理学反思方法，不是个人八字、实际奇门排盘或确定性预测。重大财务、法律、健康事项请寻求相关专业意见。"
  },
  "en": {
    "title": "Ox Horoscope 2027: Tai Sui Clash, Career, Finances and Finding Stability in Change",
    "description": "A Singapore guide to the Ox in the Fire Goat year: Chou–Wei clash, career, finances, relationships, birth years, twelve solar months and psychological resilience.",
    "intro": "A job you have held for ten years is reorganised. A long-running shop reaches the end of its lease. A carefully planned family arrangement meets a new constraint. What unsettles us is often not change itself, but the discovery that familiar methods no longer work. For the Ox in 2027, a useful question is what deserves to be preserved and what needs to be done differently.",
    "sections": [
      [
        "1. Chou–Wei clash: not a verdict on the whole year",
        [
          "Chou and Wei both represent Yin Earth, but Chou is associated with cold, damp late winter and contains Ji, Gui and Xin; Wei is associated with relatively dry late summer and contains Ji, Ding and Yi. In the Ding Wei year, Chou and Wei form one of the Six Clashes, commonly called a Tai Sui clash. They also belong to the Chou–Wei–Xu punishment grouping, but two branches do not establish the full three-branch configuration.",
          "San Ming Tong Hui, Volume 2, discusses Chou's clash with Wei and the differing implications of clashes. A clash involving storage branches does not automatically release wealth or bring misfortune. Seasonal strength, the day stem, exposed and hidden stems and longer cycles matter in individual traditional analysis."
        ]
      ],
      [
        "2. Career and business: prepare for change rather than merely react",
        [
          "If your organisation is restructuring, clarify the authority, performance criteria, resources and prospects of the new role. Document transferable achievements and keep other options available. Your capability and reputation may be more important than a particular job title.",
          "Business owners can list lease commitments, fixed costs, customer concentration and supplier dependence. Compare renewal, downsizing and relocation, including renovation, downtime, deposits and changes in customer access. Calculate the real costs before deciding."
        ]
      ],
      [
        "3. Money and relationships: leave room for adjustment",
        [
          "Earth is not automatically a wealth indicator for every Ox; the Ten Gods depend on the day stem. Before major expenditure, review income stability, liabilities and cash reserves. Do not invest or borrow on the basis of a zodiac clash or a supposed release of a wealth store. Seek independent professional advice when appropriate.",
          "Family members may adapt at different speeds. One person wants to move immediately while another worries about schooling or caring for older relatives. Clarify shared goals and unacceptable costs before choosing a solution. Stability in relationships comes from negotiation, not imposing one person's pace."
        ]
      ],
      [
        "4. Different Ox birth years and life stages",
        [
          "Selected year pillars after Li Chun: Ji Chou (1949, 2009), Xin Chou (1961, 2021), Gui Chou (1973), Yi Chou (1985) and Ding Chou (1997). Their year stems differ, but none substitutes for the day stem or establishes the useful element. A complete chart and longer cycles are needed.",
          "Someone born in 1973 may be considering succession; someone born in 1985 may be balancing career and family resources; a person born in 1997 may be exploring career directions. These are examples of life stages, not destiny determined by birth year."
        ]
      ],
      [
        "5. Qimen strategy: assess the conditions before moving",
        [
          "For a specific relocation, career or partnership question, traditional time-based Qimen requires a chart for the question, relevant indicators and analysis of palace interactions, strength, Gates, Stars and emptiness. A zodiac clash cannot assign Qimen palace positions or establish a reverse-repetition configuration (Fan Yin).",
          "Read the situation: why has the existing approach stopped working? Assess: which conditions have changed? Plan: compare maintaining the status quo, a trial adjustment and a full transition. Act: take a reversible step and set a review date. A clash symbol alone is not a reason to initiate change."
        ]
      ],
      [
        "6. Psychological resilience is not simply enduring more",
        [
          "In a 2004 review, psychologist George A. Bonanno distinguished resilience from recovery and described multiple pathways of adaptation after serious adversity. This does not require everyone to remain optimistic and does not provide scientific evidence for zodiac predictions.",
          "Make a three-column transition inventory: essential functions to maintain, such as sleep, family care and necessary income; methods you can change; and people or resources that can support you. Review it weekly. Seek appropriate professional help if distress persistently disrupts everyday functioning."
        ]
      ]
    ],
    "monthTitle": "7. Twelve solar-term months: pacing change",
    "monthIntro": "The Ding-year sequence begins with Ren Yin at Li Chun. Months change at the relevant solar term, not the lunar month's first day. These traditional symbols offer reflection prompts, not personal forecasts.",
    "months": [
      [
        "Ren Yin | Li Chun–Jing Zhe",
        "Review resources and distinguish essential obligations from adjustable plans."
      ],
      [
        "Gui Mao | Jing Zhe–Qing Ming",
        "As spring Wood strengthens, check staffing and budgets before starting multiple changes."
      ],
      [
        "Jia Chen | Qing Ming–Li Xia",
        "Some traditional systems describe Chen–Chou as a break pairing. Review gaps in existing processes without assuming losses."
      ],
      [
        "Yi Si | Li Xia–Mang Zhong",
        "Si and Chou belong to the Metal harmony grouping; two branches do not establish transformation. Test a more efficient process."
      ],
      [
        "Bing Wu | Mang Zhong–Xiao Shu",
        "Chou and Wu form a harm pairing. Clarify unresolved responsibilities in partnerships and family arrangements."
      ],
      [
        "Ding Wei | Xiao Shu–Li Qiu",
        "Wei appears in year and month. Compare alternatives, budgets and exit costs before major transitions."
      ],
      [
        "Wu Shen | Li Qiu–Bai Lu",
        "Review the measurable results of earlier changes and retain methods that work."
      ],
      [
        "Ji You | Bai Lu–Han Lu",
        "You and Chou belong to the Metal harmony grouping. Review skills, tools and processes; verify actual benefits."
      ],
      [
        "Geng Xu | Han Lu–Li Dong",
        "Chou, Wei and Xu appear across sign, year and month. This does not establish punishment in a personal chart. Resolve outstanding disputes and contractual obligations."
      ],
      [
        "Xin Hai | Li Dong–Da Xue",
        "As winter Water strengthens, allow time for rest and reflection. Avoid major decisions when exhausted."
      ],
      [
        "Ren Zi | Da Xue–Xiao Han",
        "Zi–Chou combination and Zi–Wei harm coexist symbolically. Verify partnership conditions rather than assuming a combination cancels a clash."
      ],
      [
        "Gui Chou | Xiao Han–next Li Chun",
        "The month shares Chou with the sign and clashes with the year's Wei. Review which changes should continue and allocate next year's resources."
      ]
    ],
    "closingTitle": "A question from Qiming",
    "closing": "Are you holding on to a principle worth preserving, or a method that no longer suits your circumstances? Keep what matters, change what does not work, and make room for a new way forward.",
    "faq": [
      [
        "Does the Ox offend Tai Sui in 2027?",
        "In traditional year-branch relations, Chou and Wei form a clash, often called a Tai Sui clash. It does not determine individual fortune."
      ],
      [
        "Can an Ox move home or change jobs in a clash year?",
        "Assess actual needs, contracts, costs and circumstances. A zodiac sign cannot decide this."
      ],
      [
        "Does the Chou–Wei clash release wealth?",
        "Not automatically. Storage-branch clashes require interpretation of the full chart and cannot guarantee financial returns."
      ]
    ],
    "disclaimer": "This guide introduces traditional zodiac culture and psychological reflection methods. It is not an individual BaZi or Qimen chart or a guaranteed forecast. Seek appropriate professional advice for significant financial, legal or health matters."
  }
};
export const oxSources = [zodiacSources[0], zodiacSources[1], {zh:"Bonanno, G. A. (2004). Loss, trauma, and human resilience. American Psychologist, 59(1), 20–28.",en:"Bonanno, G. A. (2004). Loss, trauma, and human resilience. American Psychologist, 59(1), 20–28.",href:"https://pubmed.ncbi.nlm.nih.gov/14736317/"}];

export const tigerArticle: Record<ZodiacLocale, Guide> = {
  "zh": {
    "title": "2027年属虎运势详解：寅木生丁火，事业财运如何谋定而后动？",
    "description": "启明遁甲新加坡2027属虎运势：丁未羊年寅木五行、事业财运、感情、出生年份、十二节气流月及自我效能。",
    "intro": "机会来了，究竟该不该接？有人手上已经有两三个项目，却仍然舍不得放下新的邀约；有人明明有能力，却迟迟不敢迈出第一步。两种处境看似相反，背后都需要回答同一个问题：我有没有足够的条件，把想做的事真正做好？2027年属虎的朋友，可以把这一年当作检验行动力与承载力的契机。",
    "sections": [
      [
        "一、丁未羊年与寅虎：有生克，不等于有定论",
        [
          "寅为阳木，藏甲、丙、戊；丁为阴火，未为阴土，藏己、丁、乙。传统五行中木生火、火生土，寅木与丁火有生的关系，与未土有克的关系。寅未之间没有直接的六合、六冲、六害或三合关系。不能因为没有冲太岁便认定全年顺利，也不能把寅木生丁火直接断为个人泄气破财。",
          "在完整八字中，十神须以日主为基准。若木为喜用与木为忌神，生泄的意义可能不同；月令、透干、根气、大运均须合参。寅支所藏丙火也不能直接等同于流年丁火。生肖分析提供的是传统象意，而非个人命局结论。"
        ]
      ],
      [
        "二、事业与经营：机会越多，越要选择",
        [
          "面对升职、跨部门项目或创业邀约，不妨先核实三个条件：有没有决定权、有没有可调用的资源、有没有明确的交付标准。一个看似重要的头衔，若只有责任而没有资源，可能并不值得接受。",
          "经营者可以把新项目分为三类：已经验证需求、需要小规模试验、暂时缺少证据。把主要资源投入第一类，给第二类设定试验预算和截止日期，第三类暂不承诺。与其同时开拓五条业务线，不如先把一项真正有需求的服务做扎实。"
        ]
      ],
      [
        "三、财运与感情：行动需要边界",
        [
          "寅木克未土不能直接推导为属虎人得财。财星取决于日主，实际财务表现还取决于收入、成本、负债及市场。签约或投资之前，明确最坏情形下的损失、退出条件及资金来源；重大投资应寻求独立专业意见。",
          "感情中的主动，不等于替对方决定。讨论共同生活、购房或家庭责任时，先询问对方的真实意愿。若自己总是承担所有任务，也可以练习提出明确的协助请求。真正的担当既包括行动，也包括尊重他人的选择。"
        ]
      ],
      [
        "四、不同出生年份：同为寅虎，不同命局",
        [
          "1950、2010庚寅；1962、2022壬寅；1974甲寅；1986丙寅；1998戊寅（立春后年柱示例）。年干五行分别为金、水、木、火、土。不能用年干代替日主，也不能凭这些组合给不同年份的属虎人排列吉凶。",
          "1974年出生者可能关注事业接续与家庭资源，1986年出生者可能面临管理责任和专业发展之间的选择，1998年出生者可能正在建立职业技能。这些是可能的人生阶段，而不是命理预测。"
        ]
      ],
      [
        "五、以奇门审时度势：先判断局势，再决定投入",
        [
          "若咨询一项商业合作，时家奇门应针对实际问题起局，依事项取用神，考察宫位生克、旺衰、九星八门八神以及空亡等。生肖的木火土关系不能替代奇门盘，也不能直接判定某个宫位吉凶。",
          "例如一个尚未验证的项目，先辨明客户需求与资源缺口，再比较试行、延后与放弃的代价。若决定试行，明确预算、交付指标及停止条件。识局是为了看清限制，谋局是为了找到合适的行动，而非证明自己永远正确。"
        ]
      ],
      [
        "六、以心理学强大内心：用行动建立自我效能",
        [
          "班杜拉在1977年的自我效能研究中讨论了四类信息来源：亲身完成任务的经验、观察他人、言语鼓励及生理状态。自我效能是对完成特定任务能力的判断，不等同于自尊，也不意味着相信自己就一定成功。该理论并非生肖预测的科学依据。",
          "选一件你一直想做却没有开始的事，把它拆成一个七天内能够完成的任务。例如想开发新客户，先访谈三位潜在客户，记录他们真正需要什么；观察一位有经验的人如何沟通，再根据反馈改进。每次记录实际完成的动作与证据，让信心建立在经验上，而不是口号上。"
        ]
      ]
    ],
    "monthTitle": "七、十二节气流月：让行动有节奏",
    "monthIntro": "丁年以壬寅起月，交节为界。以下结合传统地支象意提出反思方向，并非个人月运预测。",
    "months": [
      [
        "壬寅月｜立春—惊蛰",
        "月支与生肖同寅。选定年度最重要的目标，不把同支直接论作伏吟或凶兆。"
      ],
      [
        "癸卯月｜惊蛰—清明",
        "寅卯同属春木。把学习与拓展转化为一项可以验证的实际成果。"
      ],
      [
        "甲辰月｜清明—立夏",
        "寅辰属于寅卯辰三会木体系，但缺卯不能径论成会。盘点现有资源及尚未补齐的条件。"
      ],
      [
        "乙巳月｜立夏—芒种",
        "寅巳相害，并属寅巳申三刑体系。核对合作分工，避免以口头理解代替书面约定。"
      ],
      [
        "丙午月｜芒种—小暑",
        "寅午属寅午戌三合火体系的两支。检查项目扩张是否超过人力和资金承载能力。"
      ],
      [
        "丁未月｜小暑—立秋",
        "年、月同未。回顾投入与产出的差距，减少没有验证需求的支出。"
      ],
      [
        "戊申月｜立秋—白露",
        "寅申相冲。遇到计划调整时，先比较替代方案及转换成本，不凭冲象决定去留。"
      ],
      [
        "己酉月｜白露—寒露",
        "秋金渐旺。借季节象意检查流程、质量标准及合同履约情况。"
      ],
      [
        "庚戌月｜寒露—立冬",
        "寅戌属于三合火体系的两支，缺午不能直接论成局。整理已取得的成果与下一阶段资源。"
      ],
      [
        "辛亥月｜立冬—大雪",
        "寅亥六合，部分传统体系也论相破；不能机械地以合论吉。合作须核实双方真实承诺。"
      ],
      [
        "壬子月｜大雪—小寒",
        "冬水当令。留出学习、休息和复盘时间，避免以忙碌代替有效行动。"
      ],
      [
        "癸丑月｜小寒—次年立春",
        "丑未冲发生在月支与年支之间，并非寅虎直接受冲。整理年度账目及下一年的优先事项。"
      ]
    ],
    "closingTitle": "启明一问",
    "closing": "你现在缺少的究竟是机会，还是把已有机会做好所需要的能力与资源？真正的行动力，不是每一次都冲在前面，而是知道什么时候出手、为什么出手，以及怎样把事情做成。",
    "faq": [
      [
        "2027年属虎犯太岁吗？",
        "按常见年支关系，寅未没有直接的冲、刑、害、破或同支值太岁关系。但这不能决定个人全年运势。"
      ],
      [
        "属虎2027年适合创业吗？",
        "先验证市场需求、资金、人力与风险承受能力；生肖不能决定创业成败。"
      ],
      [
        "寅木生丁火是不是代表财运好？",
        "不能直接这样判断。五行生克和十神须结合日主及完整命局分析。"
      ]
    ],
    "disclaimer": "本文介绍传统生肖文化与心理学行动方法，不是个人八字、实际奇门排盘或确定性预测。重大财务、法律、健康事项请寻求相关专业意见。"
  },
  "en": {
    "title": "Tiger Horoscope 2027: Career, Wealth and the Wisdom of Acting with Purpose",
    "description": "Qimen Strategy Singapore's Tiger guide for the 2027 Fire Goat year: Yin Wood, career, finances, relationships, birth years, twelve solar months and self-efficacy.",
    "intro": "Should you accept the next opportunity? Some people already have several projects but cannot turn down another invitation. Others have the skills but hesitate to take the first step. Both situations raise a useful question: do I have the conditions to do this well? For readers born in the Year of the Tiger, 2027 offers an occasion to examine the relationship between ambition and capacity.",
    "sections": [
      [
        "1. Yin Wood and the Fire Goat year: relationships are not verdicts",
        [
          "Yin represents Yang Wood and contains Jia, Bing and Wu. Ding represents Yin Fire; Wei represents Yin Earth and contains Ji, Ding and Yi. In the traditional five-phase cycle, Wood generates Fire and Fire generates Earth; Wood controls Earth. Yin and Wei do not form a direct combination, clash, harm or three-harmony pairing. Neither the absence of a Tai Sui clash nor the Wood–Fire relationship establishes personal fortune.",
          "In Four Pillars analysis, the Ten Gods depend on the day stem. Whether Wood is favourable depends on the full chart, seasonal strength, roots and longer cycles. Bing Fire hidden in Yin is not identical to the year's Ding Fire. Zodiac symbolism is not a personal chart conclusion."
        ]
      ],
      [
        "2. Career and business: choose opportunities rather than collecting them",
        [
          "Before accepting a promotion, cross-functional project or business invitation, establish your authority, available resources and delivery criteria. A prestigious title with responsibility but no resources may not be worth accepting.",
          "Separate new projects into those with demonstrated demand, those needing a small test and those lacking evidence. Concentrate resources on the first group, set a trial budget and deadline for the second, and avoid commitments to the third. One well-developed service may be more valuable than five unfinished initiatives."
        ]
      ],
      [
        "3. Finances and relationships: initiative needs boundaries",
        [
          "Yin Wood controlling Wei Earth does not mean every Tiger gains wealth. Traditional wealth indicators depend on the day stem; actual finances depend on income, costs, liabilities and markets. Before a contract or investment, establish potential losses, exit terms and funding. Seek independent professional advice for significant investments.",
          "Taking initiative in a relationship does not mean deciding for someone else. When discussing living arrangements, property or family responsibilities, ask what the other person actually wants. If you routinely carry every task, practise making a specific request for help. Responsibility includes respecting another person's choices."
        ]
      ],
      [
        "4. Tiger birth years and individual circumstances",
        [
          "Selected year pillars after Li Chun: Geng Yin (1950, 2010), Ren Yin (1962, 2022), Jia Yin (1974), Bing Yin (1986) and Wu Yin (1998). The stems represent Metal, Water, Wood, Fire and Earth. None substitutes for the day stem or permits a ranking of personal fortune.",
          "Someone born in 1974 may be considering succession and family resources; someone born in 1986 may be balancing management and professional development; someone born in 1998 may be building career skills. These are possible life stages, not predictions."
        ]
      ],
      [
        "5. Qimen strategy: understand the situation before committing resources",
        [
          "For a specific business question, traditional time-based Qimen requires a chart, relevant indicators and analysis of palace relationships, strength, Stars, Gates, Deities and emptiness. Zodiac Wood–Fire–Earth relationships cannot substitute for a Qimen chart or establish a palace's interpretation.",
          "For an untested project, identify customer demand and resource gaps, then compare a trial, postponement and withdrawal. If proceeding with a trial, define the budget, delivery measures and stopping conditions. Reading the situation is about recognising constraints; planning is about choosing a workable action, not proving yourself right."
        ]
      ],
      [
        "6. Psychology: build self-efficacy through experience",
        [
          "Albert Bandura's 1977 research described four sources of efficacy information: personal accomplishments, observing others, verbal persuasion and physiological states. Self-efficacy concerns perceived ability to perform a particular task. It is not general self-esteem or a guarantee of success, and does not validate zodiac predictions.",
          "Choose something you have postponed and define a task you can complete within seven days. If you want to develop new customers, interview three potential clients, observe how an experienced colleague communicates and improve your approach using feedback. Record what you actually accomplished. Build confidence on experience rather than slogans."
        ]
      ]
    ],
    "monthTitle": "7. Twelve solar-term months: give action a rhythm",
    "monthIntro": "The Ding-year sequence starts with Ren Yin at Li Chun. Months change at the relevant solar term. These symbolic associations are reflection prompts, not individual forecasts.",
    "months": [
      [
        "Ren Yin | Li Chun–Jing Zhe",
        "The month shares Yin with the sign. Choose the year's most important goal without treating repetition as an adverse omen."
      ],
      [
        "Gui Mao | Jing Zhe–Qing Ming",
        "Yin and Mao share the spring Wood association. Turn learning into a verifiable result."
      ],
      [
        "Jia Chen | Qing Ming–Li Xia",
        "Yin and Chen belong to the Yin–Mao–Chen seasonal grouping; without Mao the full grouping is not established. Identify missing resources."
      ],
      [
        "Yi Si | Li Xia–Mang Zhong",
        "Yin and Si form a harm pairing and belong to the Yin–Si–Shen punishment grouping. Confirm responsibilities in writing."
      ],
      [
        "Bing Wu | Mang Zhong–Xiao Shu",
        "Yin and Wu belong to the Fire harmony grouping. Check whether expansion exceeds staffing or funding capacity."
      ],
      [
        "Ding Wei | Xiao Shu–Li Qiu",
        "Wei appears in both year and month. Review returns on effort and reduce spending on unvalidated demand."
      ],
      [
        "Wu Shen | Li Qiu–Bai Lu",
        "Yin and Shen form a clash. Compare alternatives and transition costs rather than deciding on the symbol alone."
      ],
      [
        "Ji You | Bai Lu–Han Lu",
        "As autumn Metal strengthens, review processes, quality standards and contractual delivery."
      ],
      [
        "Geng Xu | Han Lu–Li Dong",
        "Yin and Xu belong to the Fire harmony grouping; without Wu the full grouping is not established. Document results and resources."
      ],
      [
        "Xin Hai | Li Dong–Da Xue",
        "Yin and Hai form a combination and are also described as a break pairing in some systems. Verify commitments rather than assuming favourable outcomes."
      ],
      [
        "Ren Zi | Da Xue–Xiao Han",
        "As winter Water strengthens, allow time for learning, rest and review. Activity is not the same as progress."
      ],
      [
        "Gui Chou | Xiao Han–next Li Chun",
        "Chou clashes with the year's Wei, not directly with Yin. Close the annual accounts and choose next year's priorities."
      ]
    ],
    "closingTitle": "A question from Qiming",
    "closing": "Do you lack opportunities, or the capabilities and resources to make the most of those you already have? Effective action is not about always being first. It is knowing when to act, why to act and how to finish well.",
    "faq": [
      [
        "Does the Tiger offend Tai Sui in 2027?",
        "Under common year-branch conventions, Yin and Wei do not form a direct clash, punishment, harm, break or same-branch Tai Sui relation. This does not establish personal fortune."
      ],
      [
        "Is 2027 a good year for Tigers to start a business?",
        "Verify demand, funding, staffing and risk capacity. A zodiac sign cannot determine business success."
      ],
      [
        "Does Yin Wood generating Ding Fire indicate wealth?",
        "Not by itself. Traditional five-phase and Ten Gods interpretation requires the day stem and full chart."
      ]
    ],
    "disclaimer": "This guide introduces traditional zodiac culture and psychological action methods. It is not a personal BaZi or Qimen chart or a guaranteed forecast. Seek appropriate professional advice for significant financial, legal or health matters."
  }
};
export const tigerSources = [zodiacSources[0], zodiacSources[1], {zh:"Bandura, A. (1977). Self-efficacy: Toward a unifying theory of behavioral change. Psychological Review, 84(2), 191–215.",en:"Bandura, A. (1977). Self-efficacy: Toward a unifying theory of behavioral change. Psychological Review, 84(2), 191–215.",href:"https://pubmed.ncbi.nlm.nih.gov/847061/"}];
