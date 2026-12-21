import { rabbitArticle, zodiacSources, type ZodiacLocale } from "@/lib/zodiac-2027";
type Guide = typeof rabbitArticle["zh"];
type Source = (typeof zodiacSources)[number];
export type AdditionalGuide = { article: Record<ZodiacLocale, Guide>; sources: Source[]; years: string; date: string };
const classical = zodiacSources[0];
const calendar = zodiacSources[1];
const labels = [
["壬寅月｜2月4日立春起","Ren Yin (Tiger) month · from 4 Feb"],
["癸卯月｜3月6日惊蛰起","Gui Mao (Rabbit) month · from 6 Mar"],
["甲辰月｜4月5日清明起","Jia Chen (Dragon) month · from 5 Apr"],
["乙巳月｜5月6日立夏起","Yi Si (Snake) month · from 6 May"],
["丙午月｜6月6日芒种起","Bing Wu (Horse) month · from 6 Jun"],
["丁未月｜7月7日小暑起","Ding Wei (Goat) month · from 7 Jul"],
["戊申月｜8月8日立秋起","Wu Shen (Monkey) month · from 8 Aug"],
["己酉月｜9月8日白露起","Ji You (Rooster) month · from 8 Sep"],
["庚戌月｜10月8日寒露起","Geng Xu (Dog) month · from 8 Oct"],
["辛亥月｜11月7日立冬起","Xin Hai (Pig) month · from 7 Nov"],
["壬子月｜12月7日大雪起","Ren Zi (Rat) month · from 7 Dec"],
["癸丑月｜2028年1月6日小寒起","Gui Chou (Ox) month · from 6 Jan 2028"],
] as const;
const months = (locale: ZodiacLocale, bodies: string[]): [string,string][] => labels.map((label,i)=>[label[locale==="zh"?0:1],bodies[i]]);
const monthIntro = {
zh:"流月以节气交节点换月，而非农历初一；日期按香港天文台东八区历表，具体以交节时刻为准。《三命通会》卷二〈论遁月时〉载丁壬年起壬寅，顺推十二月。以下是传统支关系与现实行动提示，不是个人月运定论。",
en:"BaZi months change at the relevant solar-term instant, not on the first lunar day. Dates follow the Hong Kong Observatory calendar (UTC+8, also Singapore time). San Ming Tong Hui, vol. 2, describes the Ren Yin opening month for Ding and Ren years. The twelve prompts below pair traditional branch imagery with practical reflection, not personalised monthly forecasts.",
};
const disclaimer = {
zh:"本文为传统命理文化与积极心理学行动练习，不能替代完整八字、具体奇门起局或科学验证；不承诺预测准确率、风水效果或既定结果。财务、法律、健康等重大事项应由合资格专业人士协助。",
en:"This is a cultural interpretation of traditional BaZi alongside practical psychology exercises, not a personal birth chart, a live Qimen reading or a scientifically established forecast. No accuracy or Feng Shui outcome is guaranteed. Seek qualified professional advice on significant financial, legal and health matters.",
};
export const additionalGuides: Partial<Record<string, AdditionalGuide>> = {
  dragon: { years:"1952、1964、1976、1988、2000、2012、2024", date:"2026-12-22", sources:[classical, calendar,{zh:"香港天文台：2028年历法",en:"Hong Kong Observatory: 2028 calendar",href:"https://www.hko.gov.hk/tc/gts/time/calendar/pdf/files/2028.pdf"},{zh:"Locke, E. A., & Latham, G. P. (2002). Building a practically useful theory of goal setting and task motivation: A 35-year odyssey. American Psychologist, 57(9), 705–717.",en:"Locke, E. A., & Latham, G. P. (2002). Building a practically useful theory of goal setting and task motivation: A 35-year odyssey. American Psychologist, 57(9), 705–717.",href:"https://pubmed.ncbi.nlm.nih.gov/12237980/"}],article:{zh:{
  "title": "2027年属龙运势详解｜丁未羊年：把野心变成可完成的目标",
  "description": "2027年属龙运势，辰未五行关系、事业财运、感情、十二节气流月及目标设定心理学。启明遁甲黄启明，新加坡。",
  "intro": "很多时候，一个人最难放下的，并不是手中已经拥有的东西，而是心里那个必须证明自己的人。新一年，你是否又写下一长串想完成的事？升职、创业、投资、买房、家庭责任，每一项都值得认真对待。但如果所有事情都重要，哪一件才真正决定今年的方向？2027年属龙篇想讨论的，是如何把壮志沉淀为能够完成的积累。",
  "sections": [
    [
      "一、丁未与辰土：同属土，不等于同一种局",
      [
        "龙对应辰，羊年为丁未。辰为阳土，传统藏戊、乙、癸；未为阴土，藏己、丁、乙。丁火生土是五行框架中的关系，但土的性质、旺衰与实际喜忌仍须看月令、日主和全盘。辰未之间不是常见的六合、六冲、六害、六破或三刑直接组合，不能据此称为相冲或全年必旺。",
        "《三命通会》卷二〈论三刑〉讨论辰与辰相见的自刑，亦提醒出现刑象不宜直接论凶；〈论支元三合〉以申子辰为水局，不能仅凭两支断已经化局。辰未同属四库之支，但两支相逢并非所谓四库全开。这里借土的承载意象提醒自己：目标越大，越要检查资源、责任与持续能力。"
      ]
    ],
    [
      "二、事业与经营：拒绝样样都要赢",
      [
        "职场中最容易被忽略的不是机会，而是边界。若争取更高职位，先问清岗位的授权、考核标准、薪资评估条件，再判断自己真正希望的是收入、影响力，还是能够发挥长处的空间。不要用一个头衔替代全部职业目标。",
        "经营者可把项目分成现金流、长期竞争力、探索性尝试三个类别。为每类设一个可衡量指标，尤其要辨别账面增长与实际收款的差异。若当前交付队伍已经饱和，先验证产能，而非仅凭进取心加开网点。"
      ]
    ],
    [
      "三、财务与关系：承诺之前，先确认能承载什么",
      [
        "属龙不代表能从任何年份得到特定财星。十神需以日干为参照。面对看好但不熟悉的投资，先列出最大可能损失、资金使用期限和退出条件，保留必要生活储备，并咨询独立专业人士。",
        "家人真正需要的也不一定是你再多承担一些。有时可能是商量，而非代替他们做决定。每周保留一次不带工作议题的家庭交流，听彼此今年最需要的支持。"
      ]
    ],
    [
      "四、不同出生年的层次与限制",
      [
        "1952、2012为壬辰；1964、2024为甲辰；1976为丙辰；1988为戊辰；2000为庚辰（八字年柱以立春交节为常用分界）。同一个辰支配不同年干，且完整年月日时各异，不能按出生年划分财富等级。",
        "1976年出生者可能着重事业传承与家庭财务安排，1988年出生者可能在职业晋升和照顾家庭之间分配精力，2000年出生者可能更在意职业方向和技能积累。这是人生阶段示例，不是生肖为人设定的人格。"
      ]
    ],
    [
      "五、以奇门审时度势：看见瓶颈，而不是寻找万能答案",
      [
        "若要决定一个大项目是否启动，启明遁甲会按具体事由起局，依据问事规则选定用神，比较自身、项目及相关宫位的生克、旺衰与八门等结构。若盘面显示某种制约，需要回到预算、合同、人员与现实交付能力核实。生肖辰不能直接推导奇门宫位吉凶。",
        "识局：最值得解决的问题是什么？察势：当前资源最缺哪一环？谋局：缩小范围、分阶段试行或等待资料齐备，哪条路径可行？破局：给下一次行动一个期限和退出边界。看清盘面，再决定要不要落子。"
      ]
    ],
    [
      "六、以心理学强大内心：从证明自己到目标设定",
      [
        "Locke与Latham（2002）综述长期目标设定研究，指出目标的具体性、挑战程度及反馈等条件与任务表现有关，也讨论了能力、承诺与任务复杂度等限制。这不是生肖理论的科学证明。",
        "试一个三周练习：选择一个真正重要的目标，写成可以检验的行为（例如完成三次客户访谈，而不是成为行业第一）。每周五复盘投入与结果；如果条件不支持，调整方法或目标而非责备自己。正心正念，不是永远逼自己成功，而是对自己的动机、他人的利益和行动的后果保持诚实。"
      ]
    ]
  ],
  "monthTitle": "2027属龙十二节气流月指南",
  "closingTitle": "启明一问｜你真正想实现什么？",
  "closing": "如果没有任何人会为你的成就鼓掌，你依然愿意把什么事做好？目标不是给别人看的证明，而是让自己的时间、心念与行动更一致。知进退，守诚信，做真正有价值的事。",
  "faq": [
    [
      "属龙2027犯太岁吗？",
      "辰与未并非通常所说的值、冲、刑、害、破太岁直接关系。个人完整命局仍需另行分析。"
    ],
    [
      "2027属龙哪几个月适合创业？",
      "不能从生肖指定开业吉月。应评估需求、现金流、团队准备和现实风险，并按具体问题分析。"
    ],
    [
      "辰辰自刑是不是一定有灾？",
      "不是。传统典籍也要求结合其他条件看刑；它不是疾病、事故或损失的科学指标。"
    ]
  ]
, monthIntro:monthIntro.zh, months:months("zh",[
  "寅木与辰土可作新计划与承载能力的观察。写下三个候选目标，只选择一个先做，明确停止条件。",
  "卯辰是传统六害关系。遇到口头承诺，先确认责任与时间；不要把误会理解为别人必然针对你。",
  "甲辰月与出生年支辰重叠，传统有辰辰自刑说。用它提醒自己检查重复返工、过高标准和无意义的自责。",
  "巳火生土可作资源转为能力的比喻。给一个学习计划安排实际输出，例如用新知识解决一个工作问题。",
  "午火当令，不因事务增加就认定好运。重新查看人手配置与待办，避免让紧急任务占满所有时间。",
  "丁未与流年同柱，辰未仍非直接冲合。季度复盘只比较真实进度、剩余预算和必要承诺。",
  "申辰属于申子辰组合的两支，不能说水局已成。探索互补合作，先从小范围共同交付开始。",
  "辰酉六合是传统支关系。签订合作前，用书面约定核实利益、贡献和售后，不因合象免除尽调。",
  "辰戌为六冲。若目标与现实互相牴触，先比较调整、暂停、退出的可逆性，而非一冲即换工作。",
  "亥月不直接与辰形成六冲。整理长期技能与人脉资源，与一个值得信任的同伴交换反馈。",
  "子与辰为申子辰的两支。年末检查回款、履约与长期客户关系；保留有价值的积累。",
  "丑与辰在常见六破表中为一组。清理未完成事项和账目，重新判断哪些责任可以移交、减少或结束。"
]),disclaimer:disclaimer.zh},en:{
  "title": "Dragon Horoscope 2027: Turning Ambition into Achievable Goals",
  "description": "Dragon Chinese zodiac guide for the 2027 Fire Goat year: Chen–Wei Earth imagery, career, money, relationships, twelve solar months and goal-setting psychology. Qimen Strategy, Singapore.",
  "intro": "Sometimes the hardest thing to let go of is not what we own, but the person we feel we must prove ourselves to be. Your plans may include a promotion, a business, investment, a home and family responsibilities. All deserve consideration. But if everything matters equally, what will actually shape the year? This Dragon guide asks how ambition can become something you can sustain and complete.",
  "sections": [
    [
      "1. Ding Wei and Chen: Earth is not a single uniform influence",
      [
        "The Dragon corresponds to Chen and the Goat year is Ding Wei. Chen is traditionally Yang Earth, containing Wu, Yi and Gui; Wei is Yin Earth, containing Ji, Ding and Yi. Fire generating Earth belongs to the five-phase framework, but strength and usefulness depend on the month, Day Master and full chart. Chen and Wei do not form a direct standard Six Harmony, Six Clash, Six Harm, Six Break or Three Punishment pair. Neither automatic luck nor a direct clash follows.",
        "Volume 2 of San Ming Tong Hui describes Chen meeting Chen as a self-punishment and warns against treating punishment alone as misfortune. It also describes Shen–Zi–Chen as a Water combination, which requires more than two branches to establish transformation. Chen and Wei belong to the four storage branches, but meeting two is not the same as opening all four. We use Earth as a metaphor for capacity: can your commitments actually carry your ambitions?"
      ]
    ],
    [
      "2. Career and business: choose what is worth winning",
      [
        "Before pursuing a senior position, clarify authority, assessment criteria and pay-review conditions. Is the real goal higher income, greater influence or work that makes better use of your abilities? A title is not a substitute for a career direction.",
        "Business owners can separate cash-generating activities, long-term competitive advantages and exploratory projects. Set a measurable outcome for each. Revenue booked is not necessarily cash received. If your delivery team is stretched, validate capacity before expanding to another location."
      ]
    ],
    [
      "3. Money and relationships: capacity precedes commitment",
      [
        "Being born in a Dragon year does not establish a wealth star. The Ten Gods depend on the Day Master. For unfamiliar investments, examine potential loss, liquidity needs and exit conditions; retain essential reserves and obtain independent professional advice.",
        "Family members may not need you to take on still more responsibility. They may need a conversation rather than a decision made for them. Protect time each week to hear what support would genuinely help each person."
      ]
    ],
    [
      "4. Birth-year distinctions without fortune rankings",
      [
        "1952 and 2012 are Ren Chen; 1964 and 2024 Jia Chen; 1976 Bing Chen; 1988 Wu Chen; and 2000 Geng Chen, using the customary Li Chun boundary for the BaZi year pillar. Different stems and individual four-pillar charts mean no birth year can be ranked for wealth on this basis.",
        "Someone born in 1976 may be considering succession and household finances; someone born in 1988 might balance career growth with caring duties; someone born in 2000 may focus on transferable skills. These are examples of life stages, not traits dictated by a zodiac sign."
      ]
    ],
    [
      "5. Qimen decision thinking: find the constraint",
      [
        "For a particular launch decision, a Qimen practitioner must construct a chart for that question, select relevant significators and consider palace interactions, relative strength and the Eight Gates. A possible constraint should be checked against the budget, contracts, people and delivery capacity. A Chen birth branch cannot establish an auspicious or inauspicious Qimen palace.",
        "Read the board: what problem deserves priority? Track the shift: which resource is missing? Plan the move: would a smaller test, staged launch or waiting for information be viable? Act: define the next step, deadline and exit condition. Read the board before you move."
      ]
    ],
    [
      "6. Positive psychology in practice: from proving yourself to setting goals",
      [
        "Locke and Latham's 2002 review of goal-setting research explains the importance of specificity, challenge and feedback, and examines limits involving capability, commitment and task complexity. It does not validate zodiac forecasts.",
        "Try a three-week exercise: select one important aim and express it as a verifiable action, such as completing three customer interviews rather than becoming the industry leader. Review inputs and outcomes each Friday. Adjust the method or target if conditions change, without turning setbacks into self-blame. Right intention means being honest about your motives, other people's interests and the consequences of your actions."
      ]
    ]
  ],
  "monthTitle": "Dragon's twelve solar-month reflections for 2027",
  "closingTitle": "A question from Qiming: What do you truly want to achieve?",
  "closing": "If nobody applauded your achievement, what would you still want to do well? A goal is not a performance for others. It is a way to align your time, intentions and actions. Know when to advance and when to pause; honour your commitments and create genuine value.",
  "faq": [
    [
      "Does the Dragon offend Tai Sui in 2027?",
      "Chen and Wei do not form the usual direct same-branch, clash, punishment, harm or break relation. A personal chart requires separate assessment."
    ],
    [
      "Which month should Dragons launch a business?",
      "A zodiac sign cannot select a reliable opening month. Assess demand, cash flow, team readiness and risk, then examine the particular decision."
    ],
    [
      "Does Chen self-punishment guarantee misfortune?",
      "No. Classical texts condition their interpretation on the wider chart. It is not a scientific indicator of illness, accidents or loss."
    ]
  ]
, monthIntro:monthIntro.en, months:months("en",[
  "Yin Wood and Chen Earth invite a capacity check: list three possible goals, choose one first and define when to stop.",
  "Mao and Chen form a traditional Harm pair. Confirm responsibilities and deadlines instead of interpreting misunderstandings as hostility.",
  "Chen meets Chen, traditionally called self-punishment. Examine repeated rework, unrealistic standards and unhelpful self-criticism.",
  "Si Fire and Earth imagery invites learning: produce one real work outcome using a skill you have practised.",
  "With Wu Fire imagery, separate urgency from importance. Check staffing and workload rather than assuming activity signals good fortune.",
  "Ding Wei repeats the year pillar; Chen–Wei is still not a direct clash or harmony. Review actual progress, budget and outstanding commitments.",
  "Shen and Chen are two members of the Water combination. Test complementary partnerships through a small, shared deliverable.",
  "Chen and You form a traditional Six Harmony pair. Put contributions, benefits and follow-through in writing; harmony is not due diligence.",
  "Chen and Xu form a traditional clash. Compare the reversibility of revising, pausing and exiting before making a major career decision.",
  "Hai does not directly clash with Chen. Take stock of skills and relationships, and seek feedback from a trusted colleague.",
  "Zi and Chen are two members of the Water combination. Check receivables, delivery and long-term client relationships.",
  "Chou and Chen form a conventional Six Break pair. Resolve unfinished commitments and decide what to delegate, reduce or end."
]),disclaimer:disclaimer.en}}},
};
