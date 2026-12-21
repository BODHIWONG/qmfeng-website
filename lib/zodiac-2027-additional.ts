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
  snake: { years:"1953、1965、1977、1989、2001、2013、2025", date:"2026-12-22", sources:[classical,calendar,{zh:"香港天文台：2028年历法",en:"Hong Kong Observatory: 2028 calendar",href:"https://www.hko.gov.hk/tc/gts/time/calendar/pdf/files/2028.pdf"},{
  "zh": "《滴天髓阐微》上篇〈方局〉，任铁樵注",
  "en": "Di Tian Sui Chan Wei, chapter on directional gatherings (Ren Tieqiao commentary)",
  "href": "https://shuyuan.zhiming.life/read/%E6%BB%B4%E5%A4%A9%E9%AB%93%E9%98%90%E5%BE%AE/11"
},{zh:"Kashdan, T. B., & Rottenberg, J. (2010). Psychological flexibility as a fundamental aspect of health. Clinical Psychology Review, 30(7), 865–878.",en:"Kashdan, T. B., & Rottenberg, J. (2010). Psychological flexibility as a fundamental aspect of health. Clinical Psychology Review, 30(7), 865–878.",href:"https://pubmed.ncbi.nlm.nih.gov/21151705/"}],article:{zh:{
  "title": "2027年属蛇运势详解｜巳未相见，如何在变化中保持清醒？",
  "description": "丁未羊年属蛇运势：巳午未方局、职场与经营、财富感情、十二流月及心理灵活性练习。新加坡启明遁甲。",
  "intro": "你是否经历过这样的时刻：所有资料已经看完，风险也想过一遍，仍然迟迟不能决定？另一种情形是计划刚执行，市场或家庭条件突然改变；明知原安排已经不合适，却舍不得修改。认真谋划是优势，过度依赖原计划则可能变成阻力。属蛇篇的年度主题，不是算准每一个变数，而是在变数出现时，仍有能力作出清醒选择。",
  "sections": [
    [
      "一、巳未与南方火：看似同气，仍须条件齐备",
      [
        "巳为蛇年支，属阴火，传统藏丙、庚、戊；未为阴土，藏己、丁、乙。丁未流年的丁火与巳火有五行同类之意，火亦生土。《滴天髓阐微》〈方局〉任铁樵注将巳、午、未归为南方；当午亦在真实有效的命局或岁运位置出现，方可讨论三会结构及是否得势，不可将出生年的巳和流年的未直接说成三会火局。",
        "巳未也不是常见六冲、六合、六害、六破或直接三刑配对。即便火的条件增强，仍须结合月令、根气、天干透出与全局喜忌，不能断定有利或不利。传统火象可借来反思行动中的注意力：聚力重要，但聚错目标时，继续加力未必是智慧。"
      ]
    ],
    [
      "二、事业：不要把周密准备变成延迟行动",
      [
        "有些人并不是能力不足，而是一直等待一个不会出错的时机。准备面试时，可以预先设定三个必须了解的事实：团队职责、绩效指标、真实薪资范围。收到明确答复后再决定是否继续，而非无止境扩大信息范围。",
        "商业经营可采用小规模验证：先试一个新品、一个渠道或一类客户，用事先定义的指标判断是否值得扩大。市场反馈与预想相反时，不急着证明自己是对的，修改假设比维护面子更重要。"
      ]
    ],
    [
      "三、财务与感情：保留改变主意的权利",
      [
        "决定投入资源前写明最大损失、预算和复核日，重大投资以独立财务尽调为主。年支巳不能让丁火自动成为某类十神，也不能凭生肖预测收益。",
        "感情中的谨慎有时会表现为不愿说出需要，或者猜测对方用意。试着把推断说成问题：我看到这件事时有些担心，你如何理解？给双方留下诚实表达和改变做法的余地。遇到安全或长期控制问题，寻求适当专业支持。"
      ]
    ],
    [
      "四、出生年干不同，不以生肖替代命盘",
      [
        "1953、2013癸巳；1965、2025乙巳；1977丁巳；1989己巳；2001辛巳（以各年立春后年柱为例）。年干五行不同，且月日时与大运均不相同。1977年出生者可能正在优化长期职业安排，1989年出生者可能在专业发展和家庭之间选择，2001年出生者可能重视职业探索。这些仅为人生阶段例子。"
      ]
    ],
    [
      "五、奇门实战：调整路径，而不是执着一个答案",
      [
        "面对合作方向发生变化，需就当下具体课题起局，按照用神规则比较自身、对方、所求之事与八门九星等宫位结构。若出现门迫、空亡等传统信号，可视为优先核查的假设，仍要核对协议、信息来源和合作方履约记录。不能用巳未关系代替这些分析。",
        "识局，明确自己真正的需求；察势，区分事实与猜测；谋局，列出至少两条满足核心需求的路径；破局，选择成本可承受的小步行动，并规定何时根据现实反馈重新判断。"
      ]
    ],
    [
      "六、心理灵活性：有原则，但不固执",
      [
        "Kashdan与Rottenberg（2010）在综述中强调心理灵活性的重要性：根据变化的情境调整行为，同时保持与重要价值相符。这是现代心理学的独立研究，并非方局预测的实验证据。",
        "做一个一周的练习：遇到卡住的事情，分别写下我看见的事实、我的解释、我在乎的价值、可以试的新行动。每晚检查一次有没有把解释当成事实。正心正念的意义，不是永远掌控局势，而是即使计划被打乱，仍愿意真诚、负责地回应现实。"
      ]
    ]
  ],
  "monthTitle": "属蛇2027十二节气流月：十二次调整练习",
  "closingTitle": "启明一问｜改变计划，是失败还是智慧？",
  "closing": "你坚持的是正确的价值，还是自己最初的设想？不必为了证明过去的选择而牺牲未来的可能。心正则方向不乱，念清则行动有据。",
  "faq": [
    [
      "属蛇2027犯太岁吗？",
      "巳与未没有常见直接值、冲、刑、害、破太岁关系，不能以此判断个人命局吉凶。"
    ],
    [
      "巳午未出现是否代表大旺？",
      "是否成方及其喜忌必须看完整命局；传统结构本身不等于好运。"
    ],
    [
      "属蛇哪月适合跳槽？",
      "需结合具体工作条件、个人需求及实际机会判断，生肖流月不能保证结果。"
    ]
  ]
,monthIntro:monthIntro.zh,months:months("zh",[
  "寅巳为传统刑害关联。面对紧迫要求先确认真实边界，避免把外部催促当成必须认同的决定。",
  "卯木生火的意象提醒关注新信息。给自己的判断设一个反证问题：什么资料会让我改变主意？",
  "辰土与巳火体现火土相生的传统关系。把已有资料变成一个清晰原型，而非继续累积资料。",
  "巳月与巳年支重见，并非即构成自刑。审视旧方法是否仍适用，删除一个已经失效的步骤。",
  "午与出生年巳、流年未组成南方三支的象征结构；能否成方仍看全局。加快执行之前确认人员与质量。",
  "未与流年重复。检查上半年的承诺，区分可改变的计划与应遵守的原则。",
  "巳申既有六合，也有刑、破等不同传统关系。共同利益不等于永无冲突；先约定分工与争议处理。",
  "巳酉为巳酉丑组合两支，不能判为已化金。与擅长不同领域的伙伴先做一次互补性测试。",
  "戌月关注已投入成本及合同边界。不因为已经做了很久就继续加码。",
  "巳亥为六冲。面对突如其来的不同意见，先延迟情绪化回应，再核对信息与备选方案。",
  "子月不与巳形成直接六冲。把结余精力用于补齐基础技能，避免被年末焦虑推着走。",
  "巳丑同为金局三合组成成员，缺酉不径论成局。总结今年哪些改变有效，保留一个能复制的新习惯。"
]),disclaimer:disclaimer.zh},en:{
  "title": "Snake Horoscope 2027: Staying Clear-Minded When Plans Change",
  "description": "2027 Fire Goat year Snake horoscope: directional Fire gathering, career, money, relationships, twelve solar months and psychological flexibility. Qimen Strategy Singapore.",
  "intro": "Have you ever read every document, considered every risk and still been unable to decide? Or started a carefully designed plan only to find that the market or family circumstances changed? Planning is a strength. Clinging to a plan long after its assumptions fail can become a constraint. This year's question is not how to foresee every variable, but how to respond wisely when one changes.",
  "sections": [
    [
      "1. Si and Wei: directional Fire requires the right conditions",
      [
        "The Snake corresponds to Si, traditionally Yin Fire with Bing, Geng and Wu hidden within it. Wei is Yin Earth containing Ji, Ding and Yi. The annual Ding stem shares Fire imagery with Si, and Fire generates Earth in the five-phase system. In the directional-gatherings chapter of Di Tian Sui Chan Wei, Ren Tieqiao associates Si, Wu and Wei with the southern direction. Si and Wei alone do not establish a full Fire gathering; the actual chart, its timing and strength matter.",
        "Si and Wei do not form a direct standard harmony, clash, harm, break or punishment pair. Stronger Fire does not by itself establish beneficial or adverse personal circumstances. Its cultural imagery offers an opportunity to consider focus: concentrating effort is valuable, but not if it is directed towards the wrong objective."
      ]
    ],
    [
      "2. Career: do not let preparation replace action",
      [
        "Choose three facts you must establish before accepting a job interview or offer: responsibilities, assessment criteria and the realistic compensation range. Once those questions are answered, decide the next step rather than extending your research indefinitely.",
        "In business, test a product, channel or customer segment on a small scale against a predefined criterion. If feedback contradicts your assumptions, revise them instead of trying to protect your earlier judgement."
      ]
    ],
    [
      "3. Money and relationships: leave room to change your mind",
      [
        "Before committing resources, define the budget, tolerable downside and review date. Important investments require independent financial due diligence. The Snake year branch cannot establish a particular Ten God or investment return.",
        "Carefulness in relationships can become silent guessing. Turn an interpretation into a question: 'I felt concerned when this happened; how did you see it?' Make room for both people to respond honestly and change their behaviour. Seek appropriate support for persistent controlling or unsafe behaviour."
      ]
    ],
    [
      "4. Birth-year differences",
      [
        "1953 and 2013 are Gui Si; 1965 and 2025 Yi Si; 1977 Ding Si; 1989 Ji Si; 2001 Xin Si, using the customary BaZi Li Chun boundary. Year stems, other pillars and luck cycles differ. A person born in 1977 may be reviewing a long-term career, someone born in 1989 balancing professional and family responsibilities, and someone born in 2001 exploring early career options. These are illustrative life stages, not predictions."
      ]
    ],
    [
      "5. Qimen in practice: revise the route, not the principle",
      [
        "When a partnership changes direction, a reading requires a chart for the specific question, relevant significators and evaluation of the Gates, Stars and palace relationships. Traditional signals such as Gate pressure or emptiness may prompt questions for verification against the written agreement, information sources and delivery history. Si–Wei cannot replace that analysis.",
        "Read the board: identify the genuine need. Track the shift: separate facts from assumptions. Plan the move: find at least two routes that serve the core need. Act: take an affordable small step and establish when you will reconsider it in light of evidence."
      ]
    ],
    [
      "6. Psychological flexibility: principles without rigidity",
      [
        "Kashdan and Rottenberg's 2010 review highlights flexibility in responding to changing circumstances while acting in line with important values. Psychological research stands independently of traditional directional-gathering interpretations; it does not substantiate fortune forecasts.",
        "For one week, write down four things when stuck: the observable facts, your interpretation, the value that matters to you, and one new action you could try. Each evening, ask whether you mistook an interpretation for a fact. Right intention does not mean controlling every event; it means responding to change responsibly and honestly."
      ]
    ]
  ],
  "monthTitle": "Snake's twelve solar-month exercises for 2027",
  "closingTitle": "A question from Qiming: Is changing your plan a failure or a form of wisdom?",
  "closing": "Are you defending a sound value, or merely your original idea? Do not sacrifice future opportunities to justify a past decision. A grounded intention keeps direction clear; a clear mind lets evidence guide the next action.",
  "faq": [
    [
      "Does the Snake offend Tai Sui in 2027?",
      "Si and Wei have no usual direct same-branch, clash, punishment, harm or break relation. Personal charts require separate interpretation."
    ],
    [
      "Does a Si–Wu–Wei directional gathering mean guaranteed luck?",
      "It depends on the full chart and its conditions. A symbolic structure is not a guaranteed outcome."
    ],
    [
      "Which month is good for a job change for Snakes?",
      "Assess actual job terms, personal needs and opportunities. A zodiac month cannot guarantee success."
    ]
  ]
,monthIntro:monthIntro.en,months:months("en",[
  "Yin and Si have traditional punishment and harm associations. Check the real deadline before letting someone else's urgency determine your decision.",
  "Mao Wood generating Fire suggests learning. Ask what evidence would make you change your mind.",
  "Chen Earth and Si Fire imagery invites turning accumulated knowledge into a tangible prototype.",
  "Si repeats your birth branch; this is not one of the traditional self-punishment branches. Remove an outdated step from your routine.",
  "Si, Wu and the annual Wei make the three southern branches available for examination; no transformation is guaranteed. Check quality and staffing before increasing pace.",
  "The annual Wei repeats. Review commitments and distinguish negotiable plans from principles worth keeping.",
  "Si–Shen has several traditional relations, including harmony and punishment. Agree on responsibilities and how disagreements will be handled.",
  "Si and You are two members of the Metal combination. Test complementary skills with a limited collaboration.",
  "Review sunk costs and contractual boundaries. Past effort alone is not a reason to commit more.",
  "Si–Hai is a traditional clash. Pause before reacting to a surprise disagreement; verify facts and alternative routes.",
  "Zi does not directly clash with Si. Reinforce an essential skill rather than responding to year-end pressure.",
  "Si and Chou belong to the Metal combination, with You absent here. Identify which changes worked and keep one repeatable habit."
]),disclaimer:disclaimer.en}}},
  horse: { years:"1954、1966、1978、1990、2002、2014、2026", date:"2026-12-22", sources:[classical,calendar,{zh:"香港天文台：2028年历法",en:"Hong Kong Observatory: 2028 calendar",href:"https://www.hko.gov.hk/tc/gts/time/calendar/pdf/files/2028.pdf"},{zh:"Deci, E. L., & Ryan, R. M. (2000). The ‘What’ and ‘Why’ of Goal Pursuits: Human Needs and the Self-Determination of Behavior. Psychological Inquiry, 11(4), 227–268.",en:"Deci, E. L., & Ryan, R. M. (2000). The ‘What’ and ‘Why’ of Goal Pursuits: Human Needs and the Self-Determination of Behavior. Psychological Inquiry, 11(4), 227–268.",href:"https://doi.org/10.1207/S15327965PLI1104_01"}],article:{zh:{
  "title": "2027年属马运势详解｜午未六合：合作之外，别忘了自己的方向",
  "description": "2027丁未羊年属马运势，午未六合、事业合作、财务感情、十二流月与自我决定理论。启明遁甲新加坡。",
  "intro": "一个新的合作邀约，一位愿意拉你一把的朋友，一份条件诱人的职位，都会给人带来希望。但如果接受之后，自己的时间、方向与判断却全交给别人，这究竟是机会，还是另一种束缚？2027年属马篇以午未六合为起点，探讨一件事：如何借助关系，又不丢失自己的选择权。",
  "sections": [
    [
      "一、午未六合：有合象，并非所有合都成局",
      [
        "午为阳火，藏丁、己；未为阴土，藏己、丁、乙。丁未岁与马年支午相见，为传统六合。《三命通会》卷二〈论支元六合〉明确将午未归入六合，并讨论不同组合的条件；六合不是一律化土，也不能仅凭年支定贵人、财运或婚姻。是否合化及其喜忌要看全局、月令与透干。",
        "午未同属巳午未南方三支中的两支，三会须另有巳与相应条件。传统合象提示互相联系的可能性。现实中，联系能否形成共同成果，还要看目标和权责是否一致。"
      ]
    ],
    [
      "二、事业与商业：选择能承托你长期成长的伙伴",
      [
        "有机会与更强的团队合作时，先问清谁决定预算、谁承担执行责任、个人能积累哪些技能。不要只因对方声望或承诺就接受不合适的安排。升职也应核对权限、支持与工作强度，而非只盯着名义职级。",
        "企业合作适宜把双方资源写得具体：客户资源对应怎样的交付，资金对应哪些权利，谁承担失败成本？先做一个可复核的合作项目，定期检查目标是否仍一致。"
      ]
    ],
    [
      "三、财务与感情：有情有义，也有边界",
      [
        "亲友推荐的投资不必因为交情好便当作低风险。以书面资料、现金流、资金用途和退出机制验证，自身承受能力比人情更重要。午未合不能推出个人财星或投资回报。",
        "亲密关系中的默契，不代表永远有同一意见。每个人都需要合理空间；与伴侣商量哪些决定共同做、哪些决定个人负责，对方不同意时先听理由，不用爱作施压条件。"
      ]
    ],
    [
      "四、同属马，不同的任务",
      [
        "1954、2014甲午；1966、2026丙午；1978戊午；1990庚午；2002壬午（各年立春后年柱示例）。年干有别，其余三柱、大运不同；例如1978年生者可能面对中长期经营和家庭资源安排，1990年生者可能面临管理角色与个人生活的平衡，2002年生者可能探索独立发展。这些不是年龄决定的运势结论。"
      ]
    ],
    [
      "五、以奇门看合作：先看双方的用神，再看事态",
      [
        "判断合作是否适宜，应针对实际问题起局，按问事规则找自身与对方对应的用神、宫位，参考双方宫间生克和相关门、星结构。若出现方向不一致的信号，需要核对各自的利益、授权和实际行动。午未六合不等同于奇门合作盘一定吉利。",
        "识局：我为什么需要这次合作？察势：双方的资源与承诺是否已经落实？谋局：合作、独立尝试或阶段性合作各有什么成本？破局：先以可验证的小成果确认是否值得继续。"
      ]
    ],
    [
      "六、积极心理学应用：让目标真正属于自己",
      [
        "Deci与Ryan（2000）的自我决定理论讨论自主、胜任与联结三种基本心理需要；支持这些需要的环境，与更好的动机和幸福感相关。自主不是拒绝合作，而是认可自己行动的理由。此研究与生肖命理彼此独立。",
        "做一周三问练习：今天这件事是否是我真正认可的？我有没有在学习、变得更能胜任？它是否有助于建立真诚关系？把其中最弱的一项变成一次可落实的调整。正心正念是在互惠与诚信之中作选择，不把依赖误认成信任。"
      ]
    ]
  ],
  "monthTitle": "2027属马十二节气流月指南",
  "closingTitle": "启明一问｜你是在选择合作，还是害怕独自选择？",
  "closing": "真正值得珍惜的关系，让你拥有更多力量，也保留你的自主。愿你以善意待人，以诚信立约，以清醒作决定。合而有度，同行而不失己。",
  "faq": [
    [
      "属马2027犯太岁吗？",
      "午未在常用传统体系中属于六合，不是典型的直接犯太岁关系。但六合不代表个人必然顺利。"
    ],
    [
      "午未合土是否一定旺财？",
      "不能这样断定。是否合化、是否为喜用及十神关系需根据完整命局。"
    ],
    [
      "属马2027适合合作吗？",
      "可以把六合当作反思合作条件的文化视角，实际以双方利益、契约、资源与风险为准。"
    ]
  ]
,monthIntro:monthIntro.zh,months:months("zh",["寅午为火局三合中两支。联系潜在伙伴前先表述自己的目标及不能放弃的条件。","卯午为常见六破关系。核对双方默认的责任安排；误会出现时先确认具体事实。","辰月关注落地基础，特别是预算和时间表。为一项合作设置可验收的第一阶段。","巳午与流年未同属南方三支，能否成方仍看全局。忙起来时，别让所有会议侵占独立工作时间。","午与本命午相见，传统自刑意象。重点检查过度承诺、急于表现和重复性压力。","午未六合在未月再次出现。审视已有关系是否真正互利，而非把所有邀约都答应。","申月适合把想法落到事实核对：请伙伴提供明确预算、履约资料和负责人。","酉月不与午直接形成六冲。整理能够独立交付的专业能力，避免单一合作依赖。","午戌为寅午戌组合两支。重新连接互补资源，但不把意向当已达成协议。","亥水与午火可从五行角度观察差异。保留复盘时间，不因暂时冷淡便否定关系价值。","子午六冲。对冲的象征不是必然决裂；面对分歧先明确事实、底线和可谈方案。","丑午六害。年末将未结账款、共享资源及下一年度责任写入共同确认的清单。"]),disclaimer:disclaimer.zh},en:{
  "title": "Horse Horoscope 2027: Harmony Without Losing Your Direction",
  "description": "Horse horoscope for the 2027 Fire Goat year: Wu–Wei Six Harmony, career and partnerships, money, relationships, twelve solar months and self-determination theory. Singapore.",
  "intro": "A promising partnership, a supportive friend or an attractive job offer can bring fresh optimism. Yet if accepting means giving someone else control of your time, direction and judgement, is it an opportunity or a new constraint? This Horse guide uses Wu–Wei harmony as a cultural starting point for a practical question: how can you draw strength from relationships without giving up the right to choose?",
  "sections": [
    [
      "1. Wu–Wei Six Harmony: an association, not guaranteed transformation",
      [
        "Wu is Yang Fire with Ding and Ji hidden within it; Wei is Yin Earth containing Ji, Ding and Yi. Wu and Wei are a Six Harmony pair, as described in the branch-harmony chapter of San Ming Tong Hui, volume 2. Harmony alone does not establish an Earth transformation, beneficial people, wealth or marriage; those interpretations depend on the full chart, month and exposed stems.",
        "Wu and Wei are also two of the three southern branches, Si–Wu–Wei. A directional gathering requires the remaining conditions. We use harmony as an image of connection: real cooperation depends on compatible objectives and clearly allocated responsibility."
      ]
    ],
    [
      "2. Career and business: choose partners who support long-term growth",
      [
        "When considering a stronger team, clarify who controls the budget, who carries delivery responsibility, and which skills you can develop. A person's reputation is not proof that a proposal fits your needs. A promotion should be assessed by authority, support and workload as well as title.",
        "Business partners should document the resources each brings. Which services match the customer network? What rights follow the investment? Who bears the cost of a disappointing outcome? Start with a reviewable project and check continuing alignment."
      ]
    ],
    [
      "3. Money and relationships: kindness with boundaries",
      [
        "Do not assume a friend's investment recommendation is low risk. Review written evidence, cash flow, use of funds and exit terms. Your own ability to withstand loss matters more than social pressure. Wu–Wei harmony establishes neither a personal wealth star nor returns.",
        "Intimacy does not mean permanent agreement. Each person needs room for individual decisions. Discuss which responsibilities are shared and which remain yours, and hear disagreements without treating affection as a reason for compliance."
      ]
    ],
    [
      "4. Different life tasks across Horse birth years",
      [
        "1954 and 2014 are Jia Wu; 1966 and 2026 Bing Wu; 1978 Wu Wu; 1990 Geng Wu; and 2002 Ren Wu, for births after the relevant Li Chun. Full charts and personal circumstances differ. A 1978-born adult might review long-term business and household obligations, a 1990-born adult balance leadership and personal life, and a 2002-born adult explore independent career options. These are illustrations, not forecasts."
      ]
    ],
    [
      "5. Qimen for cooperation: examine both parties and the question",
      [
        "A cooperation decision requires its own Qimen chart. Select relevant significators according to the question and consider palace relations, Gates and Stars. If an interpretation suggests competing interests, verify mandates, incentives and demonstrated actions. Wu–Wei harmony is not evidence that a Qimen chart guarantees a successful partnership.",
        "Read the board: why do I need the collaboration? Track the shift: are resources and commitments verified? Plan the move: compare joining, working independently and a limited trial. Act: use an observable shared result before expanding."
      ]
    ],
    [
      "6. Self-determination: choose goals you can endorse",
      [
        "Deci and Ryan's 2000 paper discusses autonomy, competence and relatedness as basic needs; contexts that support these needs can foster better motivation and well-being. Autonomy is not refusing cooperation; it involves endorsing one's reasons for acting. The research is independent of astrology.",
        "For a week, ask: do I genuinely endorse today's task? Am I developing competence? Does this strengthen an honest relationship? Choose one area to improve through a specific adjustment. Right intention supports mutual benefit and integrity; trust is not the same as dependency."
      ]
    ]
  ],
  "monthTitle": "Horse's twelve solar-month reflections for 2027",
  "closingTitle": "A question from Qiming: Are you choosing collaboration, or afraid to choose alone?",
  "closing": "A valuable relationship gives you more strength while respecting your agency. Meet people with goodwill, honour commitments and decide with clarity. Togetherness need not mean losing yourself.",
  "faq": [
    [
      "Does the Horse offend Tai Sui in 2027?",
      "Wu–Wei forms the conventional Six Harmony relation rather than a usual direct Tai Sui offence. It does not guarantee a smooth personal year."
    ],
    [
      "Does Wu–Wei harmony always transform into Earth or wealth?",
      "No. Transformation, useful elements and the Ten Gods depend on the full chart."
    ],
    [
      "Is 2027 good for Horse partnerships?",
      "Harmony offers a cultural lens for reviewing cooperation, but real decisions depend on aligned interests, agreements, resources and risk."
    ]
  ]
,monthIntro:monthIntro.en,months:months("en",["Yin and Wu are two members of the Fire combination. State your aim and non-negotiable conditions before contacting a partner.","Mao–Wu is a conventional Break pair. Check assumed responsibilities and establish facts when a misunderstanding arises.","Establish the practical foundation: budget, schedule and a first deliverable for a collaboration.","Si, Wu and the year branch Wei belong to the southern grouping. Whether it forms depends on the whole chart. Protect independent work time from unnecessary meetings.","Wu repeats Wu, a traditional self-punishment association. Examine overcommitment, pressure to impress and repetitive strain.","Wu–Wei harmony recurs with the Wei month. Check whether existing relationships are genuinely reciprocal.","Move from ideas to verification: ask partners for clear budgets, evidence of previous delivery and accountable contacts.","You does not directly clash with Wu. Develop skills you can deliver independently rather than depending entirely on one partnership.","Wu and Xu are two members of the Fire combination. Explore complementary resources without treating interest as agreement.","Hai Water and Wu Fire provide contrasting imagery. Leave time to reflect rather than dismissing a relationship after a quiet period.","Zi–Wu is a traditional clash. Disagreement is not inevitable separation; clarify facts, boundaries and negotiable options.","Chou–Wu is a traditional Harm pair. Confirm outstanding payments, shared resources and responsibilities for the coming year in writing."]),disclaimer:disclaimer.en}}},
  goat: { years:"1955、1967、1979、1991、2003、2015、2027", date:"2026-12-22", sources:[classical,calendar,{zh:"香港天文台：2028年历法",en:"Hong Kong Observatory: 2028 calendar",href:"https://www.hko.gov.hk/tc/gts/time/calendar/pdf/files/2028.pdf"},{zh:"Neff, K. D. (2003). Self-Compassion: An Alternative Conceptualization of a Healthy Attitude Toward Oneself. Self and Identity, 2(2), 85–101.",en:"Neff, K. D. (2003). Self-Compassion: An Alternative Conceptualization of a Healthy Attitude Toward Oneself. Self and Identity, 2(2), 85–101.",href:"https://doi.org/10.1080/15298860309032"}],article:{zh:{
  "title": "2027年属羊本命年运势详解｜丁未值太岁：不必害怕，学会重新安定自己",
  "description": "2027丁未羊年属羊本命年、值太岁、不同出生年、事业财运感情、十二节气流月及自我关怀。启明遁甲新加坡。",
  "intro": "一提到本命年，不少人第一反应就是担心：是不是做什么都要小心？是不是非要买些什么才能安心？我更愿意把问题反过来问：过去十二年，你逐渐成为了怎样的人，今年又有哪些生活需要重新梳理？本命年是传统历法中熟悉的循环，不应变成一整年的恐惧来源。正心正念，每个人都可以从真实而具体的行动开始。",
  "sections": [
    [
      "一、丁未本命年：值太岁与同柱不是一回事",
      [
        "未属阴土，传统藏己、丁、乙；2027为丁未，属羊人的年支与流年年支同为未，民俗称值太岁或本命年。《三命通会》卷二〈论太岁〉区别出生年的当生太岁及逐年轮转的游行太岁，并以出生年干支再次出现讨论真太岁，再参照大运与日主。",
        "因此1967年丁未出生者逢丁未，可讨论干支同柱；1979己未、1991辛未等仅年支相同。未未也不是传统辰午酉亥自刑组合。无论哪一种，不能凭本命年一词判断灾祸、破财或不得结婚。传统文化中的提醒，可以成为重新校准生活的契机，而不是强迫消费的理由。"
      ]
    ],
    [
      "二、事业与经营：整理自己的生活底盘",
      [
        "过去的经验也许还能帮助你，也许已不适合现在的环境。先把工作按价值、负担及学习机会归类。面对组织重组或岗位调整，了解实际条件后再决定，不因本命年而拒绝变化，也不为了证明自己而故意冒险。",
        "经营者可把一年分为先梳理后调整：清点现有客户、产品质量、应收账款和员工负荷。先把重复出现的问题解决，再考虑增加规模。做决定的依据是实际数据，不是对本命年的恐惧。"
      ]
    ],
    [
      "三、财务与感情：将安全感建立在可验证的事实中",
      [
        "不要因为担心年份不利而支付自己承担不起的费用，更不要为了所谓转运贸然借贷或投资。检视固定支出、备用金与协议；需要时向合资格专业人士求助。没有证据表明购买特定物品就能保证一年平安。",
        "在亲密关系中，面对自己不确定的地方，可以诚实表达需要，不必表现得永远坚强。安排一次不争对错的交流，商量彼此都承担得起的变化。"
      ]
    ],
    [
      "四、不同出生年代的属羊人",
      [
        "1955、2015乙未；1967、2027丁未；1979己未；1991辛未；2003癸未（以立春后年柱为例）。1967年出生者在传统六十甲子中逢同年柱，有些人正迎接退休或重新规划工作；1979年出生者可能关心家庭和事业的资源分配；1991年出生者可能在寻求长期职业与关系目标。不同人生阶段并非命理的必然结论。"
      ]
    ],
    [
      "五、以奇门审时度势：让担忧变成问题",
      [
        "若本命年最担心的是工作、伴侣或签约，可以将模糊担忧转化为一个清楚的问事，例如现有岗位能否继续承托个人发展。奇门需按具体问题起局选用神，分析相应宫位与门星、旺衰等，结合现实反馈理解所见。不能因属羊就预设整张盘的凶吉。",
        "识局，写下真正想改变的事；察势，列出现有证据和未知信息；谋局，寻找可以验证、风险可控的选择；破局，先解决一个自己能够行动的环节。"
      ]
    ],
    [
      "六、以心理学强大内心：自我关怀不是纵容",
      [
        "Kristin Neff（2003）提出自我关怀包含善待自己、理解困境是共同人类经验，以及以平衡的觉察面对痛苦感受。它不同于逃避责任或强迫积极，也不证明本命年吉凶。",
        "每天留三分钟：承认今天确实不容易；想象你会怎样安慰一位处境相同的朋友；把一句温和但真实的话送给自己，然后写下明天可以采取的一个行动。好的心念，不是要求自己没有难处，而是在难处面前仍守住善意、判断力与责任。"
      ]
    ]
  ],
  "monthTitle": "属羊本命年十二节气流月指南",
  "closingTitle": "启明一问｜如果今年不需要证明自己，你会怎样善待自己？",
  "closing": "不必因为本命年恐惧未来，也不必把所有责任都揽在身上。正心正念，善良待人，同样善待自己。真正值得珍惜的安定，是无论时局如何变化，内心仍懂得如何作出负责而清醒的行动。",
  "faq": [
    [
      "属羊2027本命年一定不好吗？",
      "不一定。值太岁是年支重复的传统关系，无法单独决定个人结果。"
    ],
    [
      "属羊本命年必须买生肖法器吗？",
      "没有可靠证据证明购买某种物品可以保证平安。启明遁甲不以焦虑推动消费。"
    ],
    [
      "1967年羊年与1991年羊年有什么不同？",
      "1967为丁未，与2027同干支；1991为辛未，年支相同。完整个人分析仍需其他三柱与岁运。"
    ]
  ]
,monthIntro:monthIntro.zh,months:months("zh",["寅木与未土的传统木土关系可作重整的提示。先梳理一个最消耗自己的安排，不必全盘翻新。","卯未为亥卯未木局的两支。不用期望贵人必来，主动与一位愿意共同承担的人交流需求。","辰未均为土库之支，不构成直接冲合。确认年度预算和家庭需要，清楚知道自己能够承诺多少。","巳与未属于南方三支中的两支。把注意力留给真正有价值的任务，减少被担忧推着走的决定。","午未六合。合作前对齐职责，也保留拒绝过度要求的空间。","丁未流月与流年同柱。给自己半年的总结：哪些习惯已经改变，哪些还需要支持？未未不是自刑。","申金与未土可作输出与积累的比喻。用一个具体成果整理自己上半年学到的东西。","酉月不与未形成直接六冲。收拾闲置事项，保留时间给有意义的关系和日常生活。","戌未有传统刑及六破关系。遇到安排冲突时核实事实，避免把摩擦放大为灾祸。","亥未为亥卯未三合的两支。重视主动求助，和支持你的人约一次认真交流。","子未六害。把口头承诺写清楚，尤其是跨年度账目、家庭分工和工作的交付界限。","丑未六冲，且属于传统丑戌未三刑结构成员。复核变动方案的风险与资源，不因冲象害怕，也不冲动行动。"]),disclaimer:disclaimer.zh},en:{
  "title": "Goat Horoscope 2027: Your Zodiac Year Without Fear",
  "description": "2027 Fire Goat horoscope: Ben Ming Nian and Tai Sui, birth-year differences, career, money, relationships, twelve solar months and self-compassion. Singapore Qimen Strategy.",
  "intro": "Mention the return of one's own zodiac year, or Ben Ming Nian, and people often wonder whether every step must be taken with caution or whether they need to buy something to stay safe. I prefer another question. Who have you become over the past twelve years, and what now deserves attention? This familiar calendar cycle need not create a year of fear. Everyone can act with right intention, beginning with something real and manageable.",
  "sections": [
    [
      "1. The Goat's own year: repeated branch versus repeated pillar",
      [
        "Wei is traditionally Yin Earth containing Ji, Ding and Yi. The 2027 Ding Wei year repeats Wei for Goat-born readers, popularly called Ben Ming Nian or meeting one's own Tai Sui. San Ming Tong Hui, volume 2, distinguishes the natal year from the rotating annual Tai Sui and discusses the return of the same stem–branch pair in relation to the wider chart and luck cycle.",
        "Someone born in Ding Wei 1967 encounters the same year pillar; Ji Wei 1979 and Xin Wei 1991 repeat only the branch. Wei–Wei is not one of the four conventional self-punishment pairs. Neither relationship establishes misfortune, loss or a prohibition on marriage. Treat the cultural cycle as an opportunity to reflect, not a reason to buy protection."
      ]
    ],
    [
      "2. Career and business: strengthen the foundations",
      [
        "Review your work by its relative value, demands and learning potential. Understand the real terms of a reorganisation or new role before responding. Do not reject change out of zodiac-year fear or seek unnecessary risk to prove something.",
        "For business owners, review existing customers, product quality, outstanding payments and staff workload. Resolve recurrent weaknesses before expanding. Use verifiable information rather than fear about the year."
      ]
    ],
    [
      "3. Money and relationships: ground security in evidence",
      [
        "Avoid spending beyond your means because you fear an unlucky year. Do not borrow or invest in order to seek supposed good fortune. Review essential expenses, reserves and agreements, and consult qualified advisers when needed. No particular object has been shown to guarantee a safe year.",
        "In close relationships, express needs honestly rather than pretending to be strong at all times. Have one conversation that prioritises mutual understanding over being right, and agree on a change both can carry."
      ]
    ],
    [
      "4. The Goat across generations",
      [
        "1955 and 2015 are Yi Wei; 1967 and 2027 Ding Wei; 1979 Ji Wei; 1991 Xin Wei; and 2003 Gui Wei, for births from the Li Chun boundary. A person born in 1967 may be planning a changed work pattern or retirement, someone born in 1979 allocating resources across business and family, and someone born in 1991 considering long-term career and relationships. Life-stage examples are not destiny."
      ]
    ],
    [
      "5. Qimen decision practice: turn fear into a specific question",
      [
        "If you worry about work, a relationship or a contract, formulate an actual decision such as whether your role still supports your development. Qimen analysis calls for a chart for that question, relevant significators, palace interactions, Gates and Stars, with comparison against real circumstances. The Goat sign cannot predefine a chart's outcome.",
        "Read the board: identify what needs to change. Track the shift: separate evidence from unknowns. Plan the move: identify testable choices with manageable risks. Act: begin with one part you can influence."
      ]
    ],
    [
      "6. Self-compassion: kindness is compatible with responsibility",
      [
        "Kristin Neff's 2003 article describes being kind to oneself, understanding suffering as part of shared human experience, and holding difficult feelings with balanced awareness. Self-compassion is neither avoiding responsibility nor forced positivity. It does not establish the fortune of a zodiac year.",
        "Take three minutes each day: acknowledge what was genuinely hard, imagine how you would respond to a friend in the same situation, and offer yourself an honest, kind sentence. Then write down one action for tomorrow. Right intention includes retaining kindness, judgement and responsibility even when things are difficult."
      ]
    ]
  ],
  "monthTitle": "Goat's twelve solar-month reflections for the zodiac year",
  "closingTitle": "A question from Qiming: If you did not need to prove yourself this year, how would you treat yourself?",
  "closing": "You need not fear the future because it is your zodiac year or shoulder every responsibility yourself. Practise right intention and kindness towards other people and yourself. Real steadiness means retaining the capacity to act responsibly when circumstances change.",
  "faq": [
    [
      "Is the Goat's own zodiac year necessarily unlucky?",
      "No. A repeated year branch is a traditional relationship, not a reliable determination of individual outcomes."
    ],
    [
      "Must Goats buy zodiac protection objects in 2027?",
      "There is no reliable evidence that buying a particular object guarantees safety. Qimen Strategy does not encourage purchases through fear."
    ],
    [
      "How do Goat birth years 1967 and 1991 differ in 2027?",
      "1967 is Ding Wei, the same stem–branch pair as 2027; 1991 is Xin Wei, sharing the branch. A personal chart still needs the other pillars and individual circumstances."
    ]
  ]
,monthIntro:monthIntro.en,months:months("en",["Yin Wood and Wei Earth invite review. Identify one draining routine rather than attempting to change everything.","Mao and Wei are two members of the Wood combination. Instead of waiting for a benefactor, tell a supportive person what you need.","Chen and Wei are Earth storage branches without a direct clash or harmony. Confirm annual budgets and what you can realistically commit.","Si and Wei are two southern branches. Protect attention for worthwhile tasks rather than decisions pushed by worry.","Wu–Wei harmony invites cooperation. Align duties while retaining the right to decline unreasonable requests.","Ding Wei repeats the annual pillar. Review progress and support needs; Wei–Wei is not a conventional self-punishment.","Shen Metal and Wei Earth imagery invites output. Convert one lesson from the first half-year into a tangible result.","You does not directly clash with Wei. Clear unfinished tasks and preserve time for meaningful relationships.","Xu–Wei has traditional punishment and break associations. Check what happened before interpreting an ordinary conflict as disaster.","Hai and Wei are two members of the Wood combination. Arrange an honest conversation with someone supportive.","Zi–Wei is a traditional Harm pair. Clarify informal commitments, year-end accounts and shared responsibilities in writing.","Chou–Wei forms a traditional clash and belongs to the Chou–Xu–Wei punishment grouping. Review risks and resources for changes without fearful or impulsive action."]),disclaimer:disclaimer.en}}},
  monkey: { years:"1956、1968、1980、1992、2004、2016", date:"2026-12-22", sources:[classical,calendar,{zh:"香港天文台：2028年历法",en:"Hong Kong Observatory: 2028 calendar",href:"https://www.hko.gov.hk/tc/gts/time/calendar/pdf/files/2028.pdf"},{zh:"Fredrickson, B. L. (2001). The role of positive emotions in positive psychology: The broaden-and-build theory of positive emotions. American Psychologist, 56(3), 218–226.",en:"Fredrickson, B. L. (2001). The role of positive emotions in positive psychology: The broaden-and-build theory of positive emotions. American Psychologist, 56(3), 218–226.",href:"https://pubmed.ncbi.nlm.nih.gov/11315248/"}],article:{zh:{
  "title": "2027年属猴运势详解｜申金遇丁未：从灵活应变走向长期积累",
  "description": "2027属猴运势：丁火、未土与申金的关系、事业财运、感情、十二流月及积极情绪拓展建构理论。新加坡启明遁甲。",
  "intro": "你是否试过一口气抓住许多机会，却在年末回头时发现，最初的几件事都没有做深？灵活不是不断换方向，而是识别什么值得长期积累。2027年属猴篇，以丁火、未土和申金的生克关系为文化起点，讨论怎样把好奇心和新机会沉淀成能力、关系与信用。",
  "sections": [
    [
      "一、申金与丁未：生克同时存在",
      [
        "申为阳金，传统藏庚、壬、戊；丁为阴火，未为阴土。传统五行中火克金、土生金、火生土，因此不能只截取其中一条关系断申金受克或得生。《三命通会》卷二〈论五行旺相休囚死并寄生十二宫〉将五行状态结合四时讨论。没有出生月令及完整日主，丁未也不能直接称某种印星、官星。",
        "申与未不属于常见直接六合、六冲、六害、六破、三刑对应。申为申子辰水局一员，亦为巳申六合一员，实际岁月若有相应地支仍须辨认条件。传统多重作用的结构可提醒人不要只看单一指标。"
      ]
    ],
    [
      "二、事业与商业：多试，但少做无效切换",
      [
        "在职业发展中，选定一项能复用的技能，例如沟通、数据分析或交付管理。每接触一项新工具，就附带一个真实项目验证。不断收藏技能课程，却没有实际输出，不代表竞争力在增长。",
        "经营者给新机会设置试验预算、时间与成败指标。新增渠道若只带来浏览量而没有有效客户，不妨与旧渠道作比较。保护真正形成客户信任的长期业务。"
      ]
    ],
    [
      "三、财务与感情：分清新鲜感与长期价值",
      [
        "不要将短期收益或热闹讨论误读为投资能力。申金遇丁火并不能预测收益。重要财务决定须核实项目、成本和风险，留足周转空间，寻求合资格专业意见。",
        "与家人或伴侣相处，不只分享成功的新鲜事，也分享自己真正焦虑或需要帮助的时刻。把一段关系经营深，比认识更多人更能形成彼此信任。"
      ]
    ],
    [
      "四、出生年柱与人生阶段",
      [
        "1956、2016丙申；1968戊申；1980庚申；1992壬申；2004甲申，均以立春后年柱为例。不同年干及完整命局不可互换。1980年出生者可能侧重长期经营，1992年出生者可能在多个职业赛道中取舍，2004年出生者可能需要建立初入职场的基础。这些是情境示例。"
      ]
    ],
    [
      "五、奇门视角：多选项放在同一课题比较",
      [
        "遇到同时出现的多个方案，按具体问事起局，选定自身及各选项的用神，结合宫位生克、八门九星判断传统意义上的条件差别，再与实际机会成本与交付数据验证。不能直接以本命申支断所有选择的方向。",
        "识局：哪个目标最重要？察势：哪些选项真正具备资源？谋局：哪些可在有限成本内试验？破局：到期复盘并把成功经验转成可复制流程。"
      ]
    ],
    [
      "六、积极心理学：积极情绪不是兴奋，而是扩展资源",
      [
        "Fredrickson（2001）提出积极情绪的拓展—建构理论，认为积极体验可能拓宽当下的思考与行为选择，并有助于积累较长期的资源；研究亦指出尚待检验的问题。不能把积极感受当成行情预测或财运指标。",
        "每周做一次资源记录：本周哪次体验让我学到新方法？谁给予我真实帮助？哪些创造性的尝试值得再做？选择一件转化为具体行动，例如感谢并回馈帮助者、整理一份可复用模板。善意和好奇心要落到真实贡献中。"
      ]
    ]
  ],
  "monthTitle": "2027属猴十二节气流月指南",
  "closingTitle": "启明一问｜你正在收集机会，还是在建立能力？",
  "closing": "真正的灵活不是永远追逐下一件新鲜事。发现、试验、积累，并真诚回馈那些帮助你的人，才让智慧留在自己身上。",
  "faq": [
    [
      "属猴2027犯太岁吗？",
      "申未无常见直接值、冲、刑、害、破关系，不代表个人结果已经确定。"
    ],
    [
      "丁火克申金是否必然不好？",
      "不能这样推断，五行生克须结合月令、全局和喜忌。"
    ],
    [
      "属猴2027适合转换职业吗？",
      "从真实职业条件、可迁移能力、资金与家庭承受力判断，再分析具体决策。"
    ]
  ]
,monthIntro:monthIntro.zh,months:months("zh",["寅申六冲并有传统刑关联。遇到变化先确认新条件是否已经落实，避免一时兴奋就换赛道。","卯木与申金可作选择范围的反思。砍掉一个长期不产出成果的活动。","申辰是水局三合的两支。小范围试验与别人技能互补的项目。","巳申有六合及刑破的传统关系。清晰写明交付与退出边界。","午火与申金体现火克金关系。面对考核，把精力用于提升具体任务能力，不把压力人格化。","丁未重复年柱。复盘收入、客户留存与可复制流程，区分新鲜感和成效。","申月与年支相同但不属自刑。把重复工作整理成一份可交接的记录。","酉与申同属西方金的组成部分，尚未构成三会全局。与专业同伴交换实际反馈。","戌与申同属西方组合两支，仍需酉及全局条件。选择值得长期维护的一项专业资源。","申亥六害。碰到隐含分歧先核实沟通事实，避免要求双方猜测对方。","申子属申子辰水局两支。将已验证的试验结果整合为下一年的一个方向。","丑土生金的意象提醒巩固基础。清点合同、应收与交付文件后再布局下一阶段。"]),disclaimer:disclaimer.zh},en:{
  "title": "Monkey Horoscope 2027: Turning Curiosity into Lasting Capability",
  "description": "2027 Fire Goat year Monkey horoscope: Ding Fire, Wei Earth and Shen Metal, career, money, relationships, twelve solar months and positive psychology in Singapore.",
  "intro": "Have you pursued a dozen promising ideas only to realise at year-end that none had time to mature? Adaptability is not endless switching. It is recognising which opportunities deserve sustained effort. This Monkey guide uses the relationships between Ding Fire, Wei Earth and Shen Metal to reflect on building enduring skills, relationships and trust.",
  "sections": [
    [
      "1. Shen Metal and Ding Wei: multiple relationships",
      [
        "Shen is Yang Metal, traditionally containing Geng, Ren and Wu. Ding is Yin Fire, Wei Yin Earth. Fire controls Metal, Earth generates Metal and Fire generates Earth in the five-phase framework. Taking just one relationship cannot establish personal fortune. San Ming Tong Hui, volume 2, discusses elemental strength in relation to the seasons; the full chart and Day Master are essential to Ten Gods interpretation.",
        "Shen and Wei do not form a direct conventional harmony, clash, harm, break or punishment pair. Shen also belongs to the Shen–Zi–Chen Water combination and the Si–Shen harmony. Relevant branches and conditions must actually be present. Multiple interacting relationships offer a reminder to avoid judging a decision by only one indicator."
      ]
    ],
    [
      "2. Career and business: experiment without constant switching",
      [
        "Choose a transferable skill such as communication, data analysis or delivery management. Apply every new technique to a real task. Collecting courses without producing anything does not necessarily build competitive advantage.",
        "Set an experiment budget, a time limit and a success measure for new business opportunities. Compare channels by qualified enquiries or other meaningful results, not simply views. Protect the activities that earn genuine long-term customer trust."
      ]
    ],
    [
      "3. Money and relationships: novelty is not lasting value",
      [
        "Do not mistake a short winning streak or an exciting conversation for investment skill. Metal meeting Fire does not establish returns. Verify costs, evidence and downside, preserve liquidity and consult qualified advisers for significant decisions.",
        "Share concerns and needs with close family or partners, not just exciting successes. Deepening an existing relationship can matter more than meeting more people."
      ]
    ],
    [
      "4. Birth-year and life-stage differences",
      [
        "1956 and 2016 are Bing Shen; 1968 Wu Shen; 1980 Geng Shen; 1992 Ren Shen; and 2004 Jia Shen, for the relevant Li Chun year. Year stems and full charts differ. Someone born in 1980 may focus on growing a sustainable business, someone born in 1992 compare career tracks, and someone born in 2004 establish early career skills. These examples are not predictions."
      ]
    ],
    [
      "5. Qimen: compare options in the same decision",
      [
        "With competing proposals, a dedicated Qimen chart needs relevant significators, palace relations, Gates and Stars. Compare traditional indications against actual opportunity costs and delivery evidence. A Shen birth branch does not determine the direction of every decision.",
        "Read the board: what matters most? Track the shift: which options have real resources? Plan the move: what can be tested within an affordable limit? Act: review the outcome and convert proven methods into a repeatable process."
      ]
    ],
    [
      "6. Positive emotions: broaden choices and build resources",
      [
        "Fredrickson's 2001 broaden-and-build theory proposes that positive emotions can widen momentary possibilities for thought and action and contribute to enduring resources. The paper also identifies research questions still to be tested. Feeling optimistic is not an investment signal or proof of zodiac fortune.",
        "Keep a weekly resource record: which experience taught you a new method, who offered real help, and what creative trial is worth repeating? Convert one entry into an action, such as thanking someone and reciprocating or creating a reusable template. Make curiosity and goodwill practical."
      ]
    ]
  ],
  "monthTitle": "Monkey's twelve solar-month reflections for 2027",
  "closingTitle": "A question from Qiming: Are you collecting opportunities or building capability?",
  "closing": "Flexibility is not the pursuit of perpetual novelty. Discover, test, accumulate and reciprocate the help you receive. That is how wisdom becomes part of your own resources.",
  "faq": [
    [
      "Does the Monkey offend Tai Sui in 2027?",
      "Shen and Wei have no conventional direct same-branch, clash, punishment, harm or break pairing. It does not settle personal fortune."
    ],
    [
      "Is Ding Fire controlling Shen Metal necessarily bad?",
      "No. Traditional relationships depend on season, the full chart and useful elements."
    ],
    [
      "Should Monkeys switch careers in 2027?",
      "Assess actual job terms, transferable skills, household capacity and risk; then examine the concrete choice."
    ]
  ]
,monthIntro:monthIntro.en,months:months("en",["Yin–Shen is a conventional clash with punishment associations. Verify a new opportunity before switching tracks.","Mao Wood and Shen Metal invite a focus check. Remove an activity that has produced little meaningful output.","Shen and Chen are two members of the Water combination. Test a small complementary collaboration.","Si–Shen has harmony and other traditional relationships. Specify deliverables and exit terms.","Wu Fire and Shen Metal invite attention to pressure: improve the task rather than personalising criticism.","Ding Wei repeats the annual pillar. Compare revenue, retention and repeatable processes rather than novelty.","Shen repeats Shen, not a conventional self-punishment branch. Document recurrent work for a colleague.","You and Shen are members of the western grouping; the three-branch gathering is not complete. Exchange practical professional feedback.","Xu and Shen are two western branches, without You here. Choose a professional resource worth maintaining.","Shen–Hai is a traditional Harm pair. Verify communication rather than expecting people to read each other's minds.","Shen and Zi are two Water combination members. Consolidate the tested results into a direction for next year.","Chou Earth generating Metal offers a foundation-building image. Organise contracts, receivables and delivery records."]),disclaimer:disclaimer.en}}},
  rooster: { years:"1957、1969、1981、1993、2005、2017", date:"2026-12-22", sources:[classical,calendar,{zh:"香港天文台：2028年历法",en:"Hong Kong Observatory: 2028 calendar",href:"https://www.hko.gov.hk/tc/gts/time/calendar/pdf/files/2028.pdf"},{zh:"Kluger, A. N., & DeNisi, A. (1996). The effects of feedback interventions on performance: A historical review, a meta-analysis, and a preliminary feedback intervention theory. Psychological Bulletin, 119(2), 254–284.",en:"Kluger, A. N., & DeNisi, A. (1996). The effects of feedback interventions on performance: A historical review, a meta-analysis, and a preliminary feedback intervention theory. Psychological Bulletin, 119(2), 254–284.",href:"https://doi.org/10.1037/0033-2909.119.2.254"}],article:{zh:{
  "title": "2027年属鸡运势详解｜丁未遇酉金：精益求精，不必事事完美",
  "description": "2027属鸡运势：酉金与丁未五行关系、事业财运感情、十二节气流月及建设性反馈心理学。启明遁甲新加坡。",
  "intro": "如果一份工作已经做到九成，你是否还会反复修改，直到错过最佳交付时间？如果别人提出意见，你是否会把它理解为对自己整个人的否定？高标准帮助我们建立信用，也可能成为负担。属鸡篇讨论怎样保留专业的严谨，却不让完美主义挡住行动。",
  "sections": [
    [
      "一、丁火、未土与酉金：不能见克便论凶",
      [
        "酉为阴金，传统独藏辛；丁为阴火，未为阴土，藏己、丁、乙。火克金、土生金是不同的五行作用。金是否需要火炼、是否得土承托，要看全命局而定。《三命通会》卷二〈论天干阴阳生死〉讨论辛金的传统性质及不同条件，不宜将古籍意象机械用于所有酉年出生者。",
        "酉与未没有常见直接冲合刑害破关系；酉逢酉有自刑说，辰酉为六合、卯酉为六冲。2027不能从年支断定原局是否喜火土，也不能仅以本命酉直接推导十神。"
      ]
    ],
    [
      "二、事业与经营：建立可交付的标准",
      [
        "有时坚持修改，是因为交付标准未明确。每份任务约定用途、期限和验收条件，再决定细节需要做到什么程度。面对上司负面反馈，询问应改变的具体行为，而不是一再揣测评价。",
        "经营者区分质量与奢侈的复杂度；若一个流程耗时翻倍却没有改善客户体验，就回到真实交易和服务数据。真正的专业，既讲质量，也讲效率与诚信。"
      ]
    ],
    [
      "三、财务与感情：不用结果衡量整个人",
      [
        "年度财务以收入、支出、备用金和真实负债为依据。不能凭单个生肖预测财运或投资盈亏。遇到不能核实的收益承诺，先做独立尽调。",
        "与伴侣讨论不满时，说清楚事件、感受和希望发生的行为，不用一句话否定对方。你也可以要求反馈以尊重为前提，不把每一个批评都当作必须接受的事实。"
      ]
    ],
    [
      "四、同属鸡的不同年柱",
      [
        "1957、2017丁酉；1969己酉；1981辛酉；1993癸酉；2005乙酉（立春后年柱示例）。丁酉与丁未同干但不同支，不是同柱本命年；其他出生年亦须看完整八字。1981年生者可能面对专业管理任务，1993年生者可能重视晋升与生活平衡，2005年生者可能在学习和职业初期建立技能，均为示例。"
      ]
    ],
    [
      "五、以奇门审时度势：分清事实和评价",
      [
        "遇到工作考核或客户合作是否继续的问题，应以具体事由起局选择用神，比较自身、对象、事由相关宫位，并看八门、九星、格局等传统结构。门迫或其他象意并非他人态度的客观证据，应与明确反馈和实际成果核对。",
        "识局，确认真正的绩效要求；察势，识别最影响结果的具体变量；谋局，制定一个可测试的调整；破局，在下一次交付时观察效果。"
      ]
    ],
    [
      "六、心理学应用：把反馈留在任务层面",
      [
        "Kluger与DeNisi（1996）的反馈干预元分析发现，反馈平均有助于表现，但超过三分之一的干预反而降低表现。研究提示注意力若从任务转向自我评价，反馈效果可能减弱。这是有关反馈的独立实证研究，并非对生肖或命盘的验证。",
        "做一个两周练习：每次反馈写成三栏——可观察的事实、具体可改变的行为、下一次如何测试。对人格评判不照单全收。正心正念也包括不苛责自己和他人，诚实地改善能够改善的部分。"
      ]
    ]
  ],
  "monthTitle": "属鸡2027十二节气流月指南",
  "closingTitle": "启明一问｜你要的是做好事情，还是证明自己不能犯错？",
  "closing": "真正的专业，不是永无瑕疵，而是勇于承认、持续改善、守住诚信。把注意力放回事情本身，才能在严谨之中保有温度。",
  "faq": [
    [
      "属鸡2027犯太岁吗？",
      "酉未没有常见直接值冲刑害破关系，但不能代替个人命局分析。"
    ],
    [
      "丁火克酉金是否一定事业受损？",
      "并非如此，须看月令、日主及五行喜忌；不能由年支判断工作结果。"
    ],
    [
      "酉酉自刑一定发生坏事吗？",
      "传统刑象并非结果保证，也不是科学的心理或健康诊断。"
    ]
  ]
,monthIntro:monthIntro.zh,months:months("zh",["寅木与酉金可作能力与标准的观察。选一个技能，明确什么成果算完成。","卯酉六冲。收到不同意见时先追问事实、目标和实际影响。","辰酉六合。和一位擅长补充你弱项的同伴共同完成一个项目。","巳酉为巳酉丑三合的两支。不以合象跳过审校，制定共享质量标准。","午火克金的传统意象可提醒面对考核。将反馈写成可执行的改进点。","未土生金的意象提醒巩固基础。优化一项减少返工的操作流程。","申酉同为西方组合成员，少戌不能直接论全局。用对照测试检验工作方法。","酉与酉相见为传统自刑。检查自己是否将高标准变成无法交付的反复修改。","酉戌六害。重要沟通用具体语言，不借猜测评价对方的动机。","亥月不直接冲酉。与家人分享实际需要，不只谈效率和任务。","子酉常见六破。清点合作中的细节缺口、未回应反馈和延期事项。","酉丑为金局两支，缺巳不能径化。年末把有效改进整理为清晰的标准清单。"]),disclaimer:disclaimer.zh},en:{
  "title": "Rooster Horoscope 2027: Excellence Without Perfectionism",
  "description": "2027 Fire Goat Rooster horoscope: You Metal and Ding Wei, career, money, relationships, twelve solar months and constructive feedback psychology. Singapore.",
  "intro": "Do you keep revising a task that is almost finished until its ideal delivery window passes? Does criticism of one piece of work feel like criticism of your entire identity? High standards can earn trust, but they can also obstruct progress. The Rooster guide examines how to retain rigour without allowing perfectionism to delay worthwhile action.",
  "sections": [
    [
      "1. Ding Fire, Wei Earth and You Metal",
      [
        "You is Yin Metal, traditionally containing Xin alone. Ding is Yin Fire and Wei Yin Earth, containing Ji, Ding and Yi. Fire controlling Metal and Earth generating Metal are different relationships. Whether a particular chart benefits from either depends on the whole chart. San Ming Tong Hui, vol. 2, discusses Xin Metal in relation to its conditions; its imagery cannot be mechanically applied to every Rooster-born reader.",
        "You and Wei are not a direct conventional harmony, clash, punishment, harm or break pairing. You–You is traditionally self-punishment; Chen–You is harmony and Mao–You a clash. Year branches cannot establish the chart's useful elements or Ten Gods."
      ]
    ],
    [
      "2. Career and business: set deliverable standards",
      [
        "Clarify the purpose, deadline and acceptance criteria before revising a task. Ask a supervisor which observable behaviour should change rather than speculating about their view of you.",
        "Separate quality from expensive complexity in business. If a process takes twice as long but does not improve customer experience, investigate actual service and sales evidence. Professionalism involves quality, efficiency and integrity."
      ]
    ],
    [
      "3. Money and relationships: outcomes are not identity",
      [
        "Base financial reviews on income, expenses, reserves and actual liabilities. A zodiac sign cannot establish investment returns. Verify promised gains independently.",
        "In conversations about disappointment, describe what happened, how you felt and the behaviour you would like to see. Do not reduce a person to a single mistake, and do not treat every negative comment as a fact about yourself."
      ]
    ],
    [
      "4. Different Rooster year pillars",
      [
        "1957 and 2017 are Ding You; 1969 Ji You; 1981 Xin You; 1993 Gui You; and 2005 Yi You, after Li Chun. Ding You shares the Ding stem with 2027 but not the branch. Individual charts are different. A person born in 1981 might have professional management responsibilities, a 1993-born adult seek career–life balance, and a 2005-born adult develop early-career skills. These are examples only."
      ]
    ],
    [
      "5. Qimen: distinguish evidence from evaluation",
      [
        "For an assessment or client decision, use a question-specific Qimen chart, relevant significators and palace relations, Gates, Stars and configurations. Interpretive indications such as Gate pressure are not objective evidence of another person's attitude; compare them with explicit feedback and actual results.",
        "Read the board: establish the performance requirement. Track the shift: identify the factor most affecting outcomes. Plan the move: define a testable adjustment. Act: assess the next deliverable."
      ]
    ],
    [
      "6. Psychology: keep feedback focused on the task",
      [
        "Kluger and DeNisi's 1996 meta-analysis found an average performance benefit from feedback interventions, but more than a third reduced performance. Their analysis suggests that directing attention towards the self rather than the task can reduce effectiveness. This evidence concerns feedback, not zodiac forecasts.",
        "For two weeks, record feedback under observable fact, changeable action and next test. Do not automatically accept character judgements. Right intention includes treating yourself and others fairly while improving what can actually be improved."
      ]
    ]
  ],
  "monthTitle": "Rooster's twelve solar-month reflections for 2027",
  "closingTitle": "A question from Qiming: Are you trying to do good work, or prove you can never make a mistake?",
  "closing": "Professional excellence is not the absence of flaws. It is honesty, steady improvement and the willingness to acknowledge mistakes. Return your attention to the task, and retain warmth alongside rigour.",
  "faq": [
    [
      "Does the Rooster offend Tai Sui in 2027?",
      "You and Wei have no usual direct same-branch, clash, punishment, harm or break relationship. Personal charts still require separate assessment."
    ],
    [
      "Does Ding Fire controlling Metal guarantee career setbacks?",
      "No. The full chart, season and useful elements matter; the year branch alone cannot determine employment outcomes."
    ],
    [
      "Does You self-punishment guarantee misfortune?",
      "No. A traditional symbolic relation is neither a guaranteed event nor a scientific diagnosis."
    ]
  ]
,monthIntro:monthIntro.en,months:months("en",["Define one skill and its completion criterion rather than demanding indefinite improvement.","Mao–You is a clash. Ask for facts, objectives and actual impact when opinions differ.","Chen–You harmony invites testing collaboration with someone who complements your skills.","Si and You are two Metal combination members. Agree on shared quality standards instead of skipping review.","Wu Fire and Metal imagery invites task-specific responses to pressure. Translate feedback into an action.","Wei Earth and Metal imagery suggests strengthening foundations. Improve one process that reduces rework.","Shen and You belong to the western grouping without Xu here. Compare methods using a real test.","You–You is a traditional self-punishment pair. Check whether repeated revisions are preventing delivery.","You–Xu is a traditional Harm pair. Use concrete language instead of guessing motives.","Hai does not directly clash with You. Share needs with family, not only tasks and efficiency.","Zi–You is a conventional Break pair. Review missing responses, unclear commitments and delays.","You and Chou are two Metal combination members. Document proven improvements as a usable checklist."]),disclaimer:disclaimer.en}}},
  dog: { years:"1958、1970、1982、1994、2006、2018", date:"2026-12-22", sources:[classical,calendar,{zh:"香港天文台：2028年历法",en:"Hong Kong Observatory: 2028 calendar",href:"https://www.hko.gov.hk/tc/gts/time/calendar/pdf/files/2028.pdf"},{"zh":"地支六破配对表（现代常用命理关系表，用于与古籍三刑区分）","en":"Conventional Six Break pairs (modern reference, distinguished from classical punishment)","href":"https://baihuamingli.com/zh-hans/bazi/tables/branch_six_destructions/"},{zh:"Cohen, S., & Wills, T. A. (1985). Stress, social support, and the buffering hypothesis. Psychological Bulletin, 98(2), 310–357.",en:"Cohen, S., & Wills, T. A. (1985). Stress, social support, and the buffering hypothesis. Psychological Bulletin, 98(2), 310–357.",href:"https://pubmed.ncbi.nlm.nih.gov/3901065/"}],article:{zh:{
  "title": "2027年属狗运势详解｜戌未刑破：守住原则，也学会借力",
  "description": "2027属狗运势：戌未刑破、太岁关系、丑戌未三刑的条件、事业财运感情、十二流月及社会支持心理学。新加坡启明遁甲。",
  "intro": "有些人习惯把困难留给自己，把好消息留给别人。工作出问题先承担，家里有事先照顾，累了也不好意思开口。认真负责是一种可贵的品质，但长期独自扛住所有事情，并不是责任的唯一表现。2027年属狗篇从传统的戌未刑破出发，讨论如何面对结构性摩擦，而不因所谓犯太岁就陷入恐惧。",
  "sections": [
    [
      "一、戌未刑破：关系名称，不是灾难预告",
      [
        "戌为阳土，藏戊、辛、丁；未为阴土，藏己、丁、乙。《三命通会》卷二〈论三刑〉列丑戌未为传统三刑结构，并明确讨论戌刑未。常见六破关系表也列戌未相破。2027属于丁未，故属狗者在常用民俗分类中有刑、破太岁的说法，但戌未两支并不等同丑戌未三个位置已经齐全。不同流派对两支刑及成局条件有差别。",
        "古籍同章也强调不能见刑便断凶，应结合其他五行与命局条件。这里的刑与破是特定传统关系名，并非法律纠纷、疾病或损失的证据。面对它，更有意义的是主动识别现有责任与资源是否匹配，不恐惧、不花钱购买所谓保证。"
      ]
    ],
    [
      "二、事业与经营：把责任从个人转化为机制",
      [
        "如果同一问题总发生在你负责的环节，先问这是否只是个人表现问题，还是人手不足、权限不清、流程缺失。和团队讨论真实的责任分工，让每项事务有负责人、期限与反馈规则。",
        "企业遇到拖款、执行反复时，应记录协议和实际履约情况。提前确认负责人、升级处理方式与可承受成本。需要时委托会计或法律专业人士，不以生肖代替证据。"
      ]
    ],
    [
      "三、财务与关系：承担责任之前先问能力",
      [
        "替人担保、借贷、代付等可能带来重大责任，应先评估法律条款、自己的承受能力并获取独立专业意见。善良不要求对所有请求说是，也不需要因为戌未刑破而额外消费。",
        "当你在家里感觉自己承担太多，不妨从一项明确请求开始：这周能否由另一位家庭成员负责某件事？说明希望得到的具体支持，让对方有机会回应，而不是等到精疲力尽才爆发。"
      ]
    ],
    [
      "四、不同出生年层次",
      [
        "1958、2018戊戌；1970庚戌；1982壬戌；1994甲戌；2006丙戌（立春后年柱为例）。同为戌支，干支和其他三柱、大运各异。1970年出生者可能处理事业接续与家庭照顾，1982年出生者可能面对管理及子女教育责任，1994年出生者可能需要建立团队协作边界。这些是人生情境示例。"
      ]
    ],
    [
      "五、以奇门审时度势：从独自承担到找准制约",
      [
        "面对经营停滞或团队沟通问题，应在具体起局中观察自身、对方与所求事项用神，再比较相关宫位生克、旺衰、门星及格局。若某种传统制约象出现，要回到现实查证：资源是否到位、权责是否清楚、执行是否得到支持。戌未年支关系不等于实际奇门盘已出现刑格。",
        "识局，找出反复发生的瓶颈；察势，确认哪些责任超出个人权限；谋局，列出可协作的人和资源；破局，先建立一个清楚的协作机制。"
      ]
    ],
    [
      "六、心理学：可靠的支持是力量，不是软弱",
      [
        "Cohen与Wills（1985）综述社会支持与压力缓冲假说，区分社会联系的普遍益处以及合适支持可能缓冲压力影响的条件。不是所有帮助都有效，支持应与实际需要匹配。它不证明刑破吉凶。",
        "写一张支持地图：谁能提供实务帮助？谁能诚实倾听？遇到专业问题应该找谁？每周主动提出一个具体、合理的请求，也用自己力所能及的方式帮助别人。真正的正心正念，既能承担责任，也能接受别人的善意。"
      ]
    ]
  ],
  "monthTitle": "2027属狗十二节气流月指南",
  "closingTitle": "启明一问｜你为什么一定要一个人扛？",
  "closing": "责任并不等于孤军奋战。你可以守住承诺、尊重原则，也可以坦诚说明能力的边界。真正有担当的人，会让自己与他人都有机会持续成长。",
  "faq": [
    [
      "属狗2027犯太岁吗？",
      "传统常用口径称刑、破太岁，因为戌未有刑破关系。两支不能直接说三刑全成，也不代表必有灾祸。"
    ],
    [
      "戌未刑破要购买化解物吗？",
      "没有可靠证据证明特定物品能保证改变结果；不应因担忧强迫购买。"
    ],
    [
      "2027属狗适合签约吗？",
      "核对条款、预算及履约机制，必要时寻求独立法律意见，不凭生肖日期判断合同安全。"
    ]
  ]
,monthIntro:monthIntro.zh,months:months("zh",["寅戌同属寅午戌三合的两支。寻找能共同承担责任的人，从明确分工开始。","卯戌六合。将有意合作的资源变成一次可验证的具体协作。","辰戌六冲。若既有安排改变，先查实际限制与可逆选项。","巳火生戌土的意象提示资源建设。为自己补充一项能减少长期负担的能力或工具。","午戌是火局三合两支。邀团队明确目标，不把所有结果归于个人。","丁未月重复年度戌未刑破关系。检查合同义务、家庭分工与权限，不做恐惧性决策。","申戌属西方三支中的两支。向有相关经验的人询问一个专业问题。","酉戌六害。及时说明期待与事实，避免沉默变成长期误解。","戌月重复本命年支，戌戌并非自刑。回顾过去的责任是否仍应由自己承担。","亥月不直接冲戌。恢复日常交流，向一位可信任的朋友说明近况。","子水与戌土的传统五行差异可作财务检查提醒。处理实际应收及生活缓冲。","丑月与本命戌、流年未形成三刑支组合供完整盘面讨论；不等于确定之灾。优先处理未结责任并准许自己求助。"]),disclaimer:disclaimer.zh},en:{
  "title": "Dog Horoscope 2027: Staying Principled While Accepting Support",
  "description": "Dog horoscope for the 2027 Fire Goat year: Xu–Wei punishment and break, Tai Sui, career, money, relationships, twelve solar months and social support psychology. Singapore.",
  "intro": "Some people keep problems to themselves and share only the good news. They take responsibility at work, look after family and hesitate to ask for help even when exhausted. Responsibility is valuable, but carrying everything alone is not its only expression. Using the traditional Xu–Wei relationship, this Dog guide considers how to recognise structural friction without fear of Tai Sui.",
  "sections": [
    [
      "1. Xu–Wei punishment and break: a name, not a disaster forecast",
      [
        "Xu is Yang Earth containing Wu, Xin and Ding; Wei is Yin Earth containing Ji, Ding and Yi. The Three Punishments chapter of San Ming Tong Hui, vol. 2, describes Chou–Xu–Wei and specifically Xu punishing Wei. Conventional Six Break tables also pair Xu and Wei. Thus common folk classifications describe the Dog as encountering punishment and break Tai Sui in Ding Wei 2027. Two branches alone do not establish the full three-branch structure; schools distinguish these conditions differently.",
        "The same classical chapter cautions against interpreting punishment alone as misfortune. These labels are not evidence of legal problems, illness or financial loss. Use them as a cultural prompt to review whether resources and responsibilities match, not to purchase guarantees."
      ]
    ],
    [
      "2. Career and business: create shared responsibility",
      [
        "If a problem repeatedly occurs in your area, ask whether the cause is performance, inadequate staffing, unclear authority or missing procedures. Agree on accountable people, deadlines and review rules with your team.",
        "When payments or execution are delayed, document agreements and real delivery. Confirm the person responsible, escalation options and affordability. Consult accountants or lawyers when appropriate instead of using zodiac symbolism as evidence."
      ]
    ],
    [
      "3. Money and relationships: capacity before responsibility",
      [
        "Guarantees, lending or paying on behalf of others can create serious obligations. Assess legal terms and financial capacity and seek independent professional advice. Kindness does not mean accepting every request or spending out of fear of Xu–Wei.",
        "At home, start with a clear request: could someone else take responsibility for one specific activity this week? Explain what support would help rather than waiting until resentment accumulates."
      ]
    ],
    [
      "4. Different Dog birth-year pillars",
      [
        "1958 and 2018 are Wu Xu; 1970 Geng Xu; 1982 Ren Xu; 1994 Jia Xu; and 2006 Bing Xu, after Li Chun. Stems, other pillars and cycles differ. Someone born in 1970 may consider succession or caregiving, a 1982-born adult management and family commitments, and a 1994-born adult collaboration boundaries. These are examples of situations, not destiny."
      ]
    ],
    [
      "5. Qimen: identify constraints rather than carrying them alone",
      [
        "For business stagnation or communication issues, analyse a chart for the specific question with relevant significators, palace relationships and Gates, Stars and configurations. Verify any suggested constraint against resources, responsibility and delivery support. Xu–Wei in the year branches does not establish a Qimen configuration.",
        "Read the board: name the recurring bottleneck. Track the shift: identify responsibilities exceeding your authority. Plan the move: list potential collaborators and resources. Act: establish one clear shared process."
      ]
    ],
    [
      "6. Psychology: appropriate support is a strength",
      [
        "Cohen and Wills' 1985 review examines general benefits of social connection and conditions under which appropriate social support may buffer stress. Help is not automatically effective; it should fit the person's needs. This research does not substantiate punishment or break predictions.",
        "Draw a support map: who could provide practical help, listen honestly or offer qualified professional advice? Make one reasonable, specific request each week and reciprocate when you can. Right intention includes carrying responsibilities and accepting the goodwill of others."
      ]
    ]
  ],
  "monthTitle": "Dog's twelve solar-month reflections for 2027",
  "closingTitle": "A question from Qiming: Why must you carry everything alone?",
  "closing": "Responsibility need not mean fighting every battle alone. Keep your commitments and principles while being honest about capacity. People who take responsibility well create room for both themselves and others to grow.",
  "faq": [
    [
      "Does the Dog offend Tai Sui in 2027?",
      "Common classifications call Xu–Wei punishment and break Tai Sui. Two branches do not establish the entire Three Punishments structure or guarantee adversity."
    ],
    [
      "Must Dogs purchase remedies for Xu–Wei?",
      "No reliable evidence shows that a particular object guarantees changed outcomes. Concern should not be used to pressure purchases."
    ],
    [
      "Can Dogs sign a contract in 2027?",
      "Assess terms, budgets and actual delivery arrangements, consulting a lawyer if needed. A zodiac date cannot establish contractual safety."
    ]
  ]
,monthIntro:monthIntro.en,months:months("en",["Yin and Xu are two members of the Fire combination. Find someone who can share responsibility and clarify roles.","Mao–Xu harmony invites one verifiable shared commitment rather than a vague collaboration.","Chen–Xu clash prompts a check of constraints and reversible options if plans change.","Si Fire and Xu Earth offer a resource-building metaphor. Learn a skill or use a tool that reduces recurrent burdens.","Wu and Xu are two Fire combination members. Align a team objective instead of taking sole credit or blame.","Annual Xu–Wei concerns recur as Wei arrives. Check obligations, household roles and authority without fear-driven decisions.","Shen and Xu are two western grouping members. Ask an experienced person one specific professional question.","You–Xu is a traditional Harm pair. State expectations and facts before misunderstandings accumulate.","Xu repeats Xu, which is not a conventional self-punishment pair. Review which responsibilities genuinely belong to you.","Hai does not directly clash with Xu. Reconnect with a trusted friend and share what is happening.","Zi Water and Xu Earth imagery invites a practical financial review of receivables and reserves.","Chou, Xu and annual Wei present the three branches for chart-specific analysis, not a guaranteed event. Resolve outstanding obligations and permit yourself to ask for support."]),disclaimer:disclaimer.en}}},
  pig: { years:"1959、1971、1983、1995、2007、2019", date:"2026-12-22", sources:[classical,calendar,{zh:"香港天文台：2028年历法",en:"Hong Kong Observatory: 2028 calendar",href:"https://www.hko.gov.hk/tc/gts/time/calendar/pdf/files/2028.pdf"},{zh:"Emmons, R. A., & McCullough, M. E. (2003). Counting blessings versus burdens: An experimental investigation of gratitude and subjective well-being in daily life. Journal of Personality and Social Psychology, 84(2), 377–389.",en:"Emmons, R. A., & McCullough, M. E. (2003). Counting blessings versus burdens: An experimental investigation of gratitude and subjective well-being in daily life. Journal of Personality and Social Psychology, 84(2), 377–389.",href:"https://pubmed.ncbi.nlm.nih.gov/12585811/"}],article:{zh:{
  "title": "2027年属猪运势详解｜亥未相见：以感恩积累，以智慧完成",
  "description": "2027属猪运势，亥未与亥卯未三合木局的条件、事业财运感情、十二流月与感恩积极心理学。启明遁甲新加坡。",
  "intro": "回望过去一年，我们很容易记住没有实现的愿望、迟迟没回来的钱、那些没能理解自己的人，却忘了有些力量一直默默托着我们。感恩并不是否认困难，而是认清自己仍拥有什么。2027年的最后一篇生肖专题，从亥未两支与木局的传统结构出发，讨论如何辨认尚未完成的条件，把已有的善缘和资源变成真正可持续的积累。",
  "sections": [
    [
      "一、亥未是三合木局成员，但不是木局已成",
      [
        "亥对应猪，为阴水，传统藏壬、甲；未对应羊，为阴土，藏己、丁、乙。2027为丁未，亥与未为亥卯未三合木局中的两支，传统上可讨论拱卯的意向，有流派称半合或拱合；缺少中间旺支卯，不宜简单等同亥卯半合，更不可认定已化成木局。",
        "《三命通会》卷二〈论支元三合〉解释三合从生、旺、收的关系，并明确三字缺一不可以三合化局论。命局真正是否成局、有没有作用，还需月令、透干及其他关系等条件。本文借这种三阶段结构反思现实：起点、成长、完成，哪一环最需要补足？"
      ]
    ],
    [
      "二、事业与商业：把现有积累推进到交付",
      [
        "机会不一定来自陌生领域。先盘点完成过的工作、客户给予的正面反馈、已掌握的技能和仍需要弥补的不足。选一个曾经有效的方向做深，再决定是否进入新行业。",
        "经营者可分类整理旧客户的实际需求，重新联系时先问对方的问题，而非一开始就销售产品。对需要改进之处诚恳承认，用交付与服务兑现承诺。善缘应该通过长期真实贡献维护，不依靠模糊的人情交换。"
      ]
    ],
    [
      "三、财务与感情：感恩并不等于不设边界",
      [
        "金钱方面，亥水、未土、丁火的年支关系不能推出个人财富。即使合作来自熟人，也须查清成本、付款条件及权责；不为表示谢意而答应自己承担不起的财务要求。",
        "感情方面，试着具体指出一件你欣赏对方做过的事情。与此同时，若存在长期忽视、控制或伤害，感恩并不要求忍耐，也不替代求助和保护自身安全。"
      ]
    ],
    [
      "四、不同出生年柱的属猪人",
      [
        "1959、2019己亥；1971辛亥；1983癸亥；1995乙亥；2007丁亥（各年立春后年柱为例）。2007丁亥与2027丁未天干相同但地支不同，亦非同柱。不同出生年、完整四柱及大运不宜作统一的财富或性格推断。1971年出生者可能在考虑长期工作和家庭规划，1983年出生者可能重视事业持续性，1995年出生者可能在积累专业技能。"
      ]
    ],
    [
      "五、奇门实战：检验尚未齐备的关键条件",
      [
        "如果面前是一项迟迟不能完成的合作，应该针对这一课题起局，按照问事的用神、宫位规则看双方与事项，再分析八门九星、生克、旺衰与格局。盘面上的传统合象，不代表合同已签、资金已到；需要以真实承诺与执行能力核对。",
        "识局，从自己的目标开始；察势，明确目前已拥有什么、还缺什么；谋局，找到可以验证的补足方式；破局，落实阶段性成果和责任。看清盘面，再决定要不要落子。"
      ]
    ],
    [
      "六、积极心理学：感恩是一项具体修习",
      [
        "Emmons与McCullough（2003）的三项实验比较感恩记录与其他对照活动，在部分、而非全部幸福感指标上发现益处，积极情绪方面的结果更稳定。它不意味着感恩可以保证好运，更不证明命理预测。",
        "每天晚上写下一件值得感恩的具体事、一位可以真诚感谢的人，以及明天自己愿意做的一件有价值的事。保持一周后，观察是否更能看见手边资源、珍惜关系且敢于面对难题。正心正念是行为，不是口号；感恩更要体现在诚信、善意和实质帮助之中。"
      ]
    ]
  ],
  "monthTitle": "2027属猪十二节气流月指南",
  "closingTitle": "启明一问｜如果已经拥有的也算作财富，你还缺什么？",
  "closing": "感恩不是停止追求，也不是回避问题。是知道自己从哪里得到力量，愿意把力量用于善待他人、实质行动。以命理认识自己，以奇门审时度势，以心理学强大内心，以智慧指导行动。正心正念，始于自己，也落实在每一件事上。",
  "faq": [
    [
      "属猪2027犯太岁吗？",
      "亥未不是典型直接值、冲、刑、害、破太岁关系，两支同属木局三合组合。完整命局仍需另看。"
    ],
    [
      "亥未半合一定带来贵人吗？",
      "亥未缺卯，部分流派称拱合，不等同三合已成或必获帮助。现实支持取决于关系、资源与行动。"
    ],
    [
      "感恩会让财运更好吗？",
      "心理学的感恩研究关注主观幸福感等结果，不能据此保证收入、财富或投资回报。"
    ]
  ]
,monthIntro:monthIntro.zh,months:months("zh",["寅亥有六合、同时亦见于常用六破表。珍惜互助机会，先确认彼此的实际需要和边界。","亥卯未在本命年支、流月和年度关系中支齐，可供完整命局讨论，非必然化木。把已有合作推进一项可交付成果。","辰月关注资源梳理。整理已完成项目及可证明的成绩，找出一处需要补足的技能。","巳亥六冲。计划遇到不同条件时，先暂停冲动回应，核对现实与替代方案。","午火与亥水的五行差异可用于反思关系。听完异议，找出可以一起解决的事情。","未与亥仍是三合成员两支。核对上半年项目缺的究竟是资金、权限、能力还是执行。","申亥六害。把人情中的隐含期望说清楚，不以善意跳过书面约定。","酉月与亥没有直接六冲。记录一项技能的进步，向给过具体帮助的人表达感谢。","戌月关注长期积累是否稳固。处理工作收尾和客户后续服务。","亥与本命亥相见为传统自刑。减少无意义反刍，给自己一个能够完成的小行动。","亥子属于北方三支的两支，尚缺丑。检查家庭和工作的支持资源，主动补齐一个缺口。","丑、子、亥属于北方三支，但本月只见丑与本命亥，不能径论全会。清理年末应收与承诺，带着感恩和清醒迎接下一年。"]),disclaimer:disclaimer.zh},en:{
  "title": "Pig Horoscope 2027: Build on Gratitude and Complete What Matters",
  "description": "Pig horoscope for the 2027 Fire Goat year: Hai–Wei and the Hai–Mao–Wei Wood combination, career, money, relationships, twelve solar months and gratitude psychology. Singapore.",
  "intro": "Looking back on a year, we may remember wishes that failed to materialise, money still outstanding and people who did not understand us, while overlooking the resources that quietly sustained us. Gratitude does not deny difficulty. It helps us notice what remains available. In the final guide of this zodiac series, the Hai–Wei relationship provides a cultural starting point for completing what matters and turning support already received into sustainable value.",
  "sections": [
    [
      "1. Hai and Wei: two members, not a completed Wood combination",
      [
        "Hai, the Pig branch, is Yin Water, traditionally containing Ren and Jia. Wei is Yin Earth containing Ji, Ding and Yi. In 2027, Hai and Wei belong to the Hai–Mao–Wei Wood combination. Some practitioners call these two outer members an arch or partial combination. Without the middle flourishing branch Mao, it should not simply be equated with Hai–Mao or treated as a complete transformation.",
        "San Ming Tong Hui, vol. 2, describes the stages of generation, flourishing and storage, and says that a Three Harmony transformation cannot be assumed with a member absent. Actual conditions depend on the entire chart. The image invites a practical question: of beginning, developing and completing, which stage needs your attention?"
      ]
    ],
    [
      "2. Career and business: carry existing progress through to delivery",
      [
        "Opportunities need not come from unfamiliar sectors. Review work completed, meaningful customer feedback, skills acquired and gaps remaining. Deepen a proven direction before choosing a new industry.",
        "Business owners can organise existing customers by actual needs and reconnect by listening rather than immediately pitching a product. Acknowledge service gaps and follow through on promises. Maintain goodwill through useful work rather than vague favours."
      ]
    ],
    [
      "3. Money and relationships: gratitude with boundaries",
      [
        "Hai Water, Wei Earth and Ding Fire cannot determine wealth. Even when a friend introduces a deal, examine costs, payment terms and obligations. Gratitude does not require a commitment you cannot afford.",
        "Name one specific action that you appreciate in a partner. At the same time, gratitude does not require tolerating persistent neglect, controlling behaviour or harm. Seeking support and protecting your safety remain important."
      ]
    ],
    [
      "4. Birth-year differences among Pigs",
      [
        "1959 and 2019 are Ji Hai; 1971 Xin Hai; 1983 Gui Hai; 1995 Yi Hai; and 2007 Ding Hai for the relevant Li Chun year. Ding Hai 2007 shares the Ding stem with 2027, not the entire pillar. A person born in 1971 might be considering long-term work and family arrangements, someone born in 1983 sustainable career development, and someone born in 1995 professional skill-building. The illustrations do not prescribe personal fortune."
      ]
    ],
    [
      "5. Qimen for completing a decision",
      [
        "For a partnership that remains unfinished, construct a chart for that question, choose relevant significators and examine palace interactions, Gates, Stars and relative strength. A symbolic harmony does not mean a contract is signed or funds have arrived. Verify commitments and capacity against actual evidence.",
        "Read the board: identify your aim. Track the shift: distinguish resources already available from those still missing. Plan the move: find verifiable ways to address the gap. Act: establish intermediate deliverables and responsibilities. Read the board before you move."
      ]
    ],
    [
      "6. Positive psychology: practise gratitude concretely",
      [
        "Emmons and McCullough's 2003 experiments compared gratitude recording with other activities. The gratitude groups showed benefits on some, though not all, well-being measures; evidence for positive affect was particularly consistent. This neither promises good fortune nor validates metaphysical forecasts.",
        "Each evening, record one specific thing you appreciate, one person you could thank sincerely and one valuable action you will take tomorrow. After a week, notice whether it helps you recognise available resources, value relationships and confront difficulties. Right intention is behaviour, expressed through honesty, kindness and useful assistance."
      ]
    ]
  ],
  "monthTitle": "Pig's twelve solar-month reflections for 2027",
  "closingTitle": "A question from Qiming: If what you already have counts as wealth, what is still missing?",
  "closing": "Gratitude is neither giving up ambition nor avoiding difficulties. It means knowing where your strength comes from and using it to treat others kindly and act meaningfully. Know yourself through classical metaphysics, read circumstances through Qimen, build inner strength through psychology, and act with wisdom. Right intention starts within and is expressed through what we do.",
  "faq": [
    [
      "Does the Pig offend Tai Sui in 2027?",
      "Hai–Wei is not a usual direct same-branch, clash, punishment, harm or break relation. Both belong to the Three Harmony Wood combination, but a personal chart needs separate assessment."
    ],
    [
      "Does Hai–Wei guarantee helpful people?",
      "Without Mao, it is an incomplete combination, sometimes described as an arch. Real support depends on relationships, resources and action."
    ],
    [
      "Can gratitude improve financial fortune?",
      "Gratitude research concerns outcomes such as subjective well-being. It cannot guarantee income, wealth or investment returns."
    ]
  ]
,monthIntro:monthIntro.en,months:months("en",["Yin–Hai appears in both harmony and conventional break tables. Value cooperation while clarifying needs and boundaries.","Hai, Mao and annual Wei provide all three branches for chart-specific assessment, not guaranteed Wood transformation. Move an existing collaboration to one tangible delivery.","Review completed work and evidence of achievement. Identify a skill gap worth addressing.","Si–Hai is a traditional clash. Pause before reacting to changed terms; verify alternatives.","Wu Fire and Hai Water provide contrasting imagery. Hear disagreement and identify one shared problem to solve.","Hai and Wei remain two members of the Wood combination. Establish whether the missing condition is funding, authority, capability or execution.","Shen–Hai is a traditional Harm pair. Clarify expectations; goodwill does not remove the need for written agreements.","You does not directly clash with Hai. Record progress in a skill and thank someone who helped you make it.","Review long-term foundations and finish outstanding client service tasks.","Hai meets Hai, a traditional self-punishment pair. Reduce repetitive unproductive thinking and take one achievable step.","Hai and Zi are two northern grouping members without Chou here. Review your support resources and fill one gap.","Hai and Chou belong to the northern grouping; Zi is absent from these two branches. Settle outstanding obligations and enter the next year with gratitude and clarity."]),disclaimer:disclaimer.en}}},
};
