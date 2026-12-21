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
};
