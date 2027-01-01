"use client";

import { LanguageProvider, useLanguage } from "@/contexts/language-context";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import FloatingActions from "@/components/floating-actions";
import ClientTestimonials from "@/components/client-testimonials";
import Link from "next/link";
import Image from "next/image";
import { useLocalizedHref } from "@/hooks/use-localized-href";

function CaseStudiesContent() {
  const { t } = useLanguage();
  const localizeHref = useLocalizedHref();

  const studies = [
    {
      category: "Corporate Decision \u00b7 Acquisition",
      title: "Over S$1 Billion Acquisition \u2014 I Advised the Client to Walk Away",
      zhTitle: "\u8d85\u8fc710\u4ebf\u65b0\u5e01\u5e76\u8d2d\u00b7\u6211\u529d\u5ba2\u6237\u653e\u5f03",
      situation: t("\u4e00\u7b14\u8d85\u8fc710\u4ebf\u65b0\u5e01\u7684\u5e76\u8d2d\u6446\u5728\u9762\u524d\uff0c\u8868\u9762\u770b\u662f\u673a\u4f1a\uff0c\u5ba2\u6237\u8bf7\u9ec4\u542f\u660e\u8001\u5e08\u4ee5\u5947\u95e8\u76d8\u9762\u770b\u6e05\u5185\u90e8\u771f\u76f8\u518d\u51b3\u5b9a\u3002","An acquisition of over S$1 billion sat on the table, looking like an opportunity. The client asked Master Huang to read the Qimen chart and see the inside truth before deciding."),
      observation: t("\u76d8\u9762\u770b\u5230\u6807\u7684\u5185\u90e8\u6709\u5f88\u591a\u7ea0\u7f20\u4e0d\u6e05\u7684\u95ee\u9898\uff1a\u4e00\u65e6\u5e76\u8d2d\uff0c\u4e0d\u4ec5\u672c\u91d1\u53d7\u635f\uff0c\u8fd8\u4f1a\u62d6\u4f4f\u6838\u5fc3\u7cbe\u529b\u3002","The chart showed many tangled internal problems in the target: once acquired, not only would principal be damaged, it would also drain core energy."),
      adjustment: t("\u9ec4\u8001\u5e08\u660e\u786e\u5efa\u8bae\u6b62\u6b65\u653e\u5f03\uff1a\u770b\u6e05\u518d\u843d\u5b50\uff0c\u6709\u65f6\u653e\u5f03\u624d\u662f\u4fdd\u4f4f\u672c\u91d1\u3002","Master Huang clearly advised walking away: see clearly before placing the stone; sometimes giving up protects the principal."),
      result: t("客户反馈整理：客户最终选择放弃这项收购。奇门咨询提供决策参考，不代替商业尽职调查。","According to the client account, the client ultimately decided not to pursue the acquisition. Qimen consultation offers a decision-making perspective, not a substitute for commercial due diligence."),
    },
    {
      category: "Corporate Feng Shui \u00b7 Immigration Consultancy",
      title: "Immigration & Study Consultancy: Consecutive Big Deals After Office Adjustment",
      zhTitle: "\u79fb\u6c11\u7559\u5b66\u987e\u95ee\u00b7\u529e\u516c\u5ba4\u8c03\u6574\u540e\u8fde\u7eed\u5f00\u5927\u5355",
      situation: t("\u4e0a\u6708\u4e00\u5bb6\u79fb\u6c11\u7559\u5b66\u987e\u95ee\u516c\u53f8\u8bf7\u9ec4\u542f\u660e\u8001\u5e08\u8c03\u6574\u529e\u516c\u5ba4\u98ce\u6c34\u3002","Last month an immigration and study consultancy invited Master Huang to adjust its office Feng Shui."),
      observation: t("\u4ee5\u4f20\u7edf\u98ce\u6c34\u5bdf\u5730\u5229\u3001\u5947\u95e8\u5bdf\u5929\u65f6\u3001\u516b\u5b57\u5bdf\u4eba\u548c\u4e09\u672f\u5408\u53c2\uff0c\u770b\u529e\u516c\u5ba4\u5c40\u9762\u4e0e\u65f6\u673a\u3002","Traditional Feng Shui, Qimen timing and BaZi were read together to assess the office layout and timing."),
      adjustment: t("\u73b0\u573a\u9010\u4e00\u8c03\u6574\u529e\u516c\u5ba4\u98ce\u6c34\u5e03\u5c40\u3002","The office Feng Shui layout was adjusted on site, item by item."),
      result: t("调整后客户反馈连续开大单，并同意公开分享。经营成果受多种因素影响，个案并非未来业绩承诺。","Following the adjustment, the client reported consecutive major orders and consented to share. Business results depend on many factors; this is not a promise of future performance."),
    },
    {
      category: "Residential Feng Shui \u00b7 Resale Home",
      title: "Resale Home: The Chart Named the Kitchen Leak and Ceiling Mould Before We Arrived",
      zhTitle: "\u4e8c\u624b\u623f\u98ce\u6c34\uff1a\u76d8\u9762\u5148\u8bf4\u51fa\u53a8\u623f\u6f0f\u6c34\u3001\u5c4b\u9876\u9709\u70b9",
      situation:
        t("\u4e00\u4f4d\u5973\u58eb\u4e70\u4e0b\u4e8c\u624b\u623f\u540e\uff0c\u5fc3\u91cc\u59cb\u7ec8\u4e0d\u592a\u5b89\u7a33\u2014\u2014\u522b\u4eba\u4f4f\u8fc7\u7684\u623f\u5b50\uff0c\u5230\u5e95\u9002\u4e0d\u9002\u5408\u81ea\u5df1\u4e00\u5bb6\u4eba\uff1f\u5979\u627e\u5230\u9ec4\u542f\u660e\u8001\u5e08\uff0c\u8bf7\u4ed6\u4ee5\u5947\u95e8\u9059\u7532\u8d77\u76d8\uff0c\u5148\u770b\u8fd9\u623f\u5b50\u7684\u98ce\u6c34\u3002","After buying a resale home, a woman still felt uneasy: a house someone else had lived in \u2014 was it truly right for her family? She asked Master Huang to cast a Qimen chart and read the home's Feng Shui first."),
      observation:
        t("\u8fd8\u6ca1\u4e0a\u95e8\uff0c\u76d8\u9762\u5df2\u7ecf\u628a\u8bdd\u8bf4\u5728\u524d\u9762\uff1a\u53a8\u623f\u6f0f\u6c34\u3001\u5c4b\u9876\u6709\u9709\u70b9\u3001\u5bb6\u91cc\u8fd8\u7559\u7740\u524d\u5c4b\u4e3b\u7684\u65e7\u5bb6\u5177\u3002\u5979\u5f53\u573a\u544a\u8bc9\u9ec4\u8001\u5e08\uff1a\u5168\u90e8\u4e0e\u5b9e\u9645\u60c5\u51b5\u5b8c\u5168\u543b\u5408\uff0c\u4e0d\u53ef\u601d\u8bae\u3002\u76d8\u9762\u540c\u65f6\u770b\u5230\uff1a\u8fd9\u623f\u5b50\u6c14\u573a\u95ed\u585e\u3001\u52a8\u7ebf\u4e0d\u901a\uff0c\u5317\u8fb9\u7a7a\u4ea1\u2014\u2014\u95ee\u9898\u4e0d\u53ea\u5728\u8868\u9762\u7684\u6f0f\u6c34\u548c\u9709\u70b9\uff0c\u6574\u4e2a\u7a7a\u95f4\u7684\u6c14\u662f\u5805\u4f4f\u7684\u3002","Before anyone set foot inside, the chart spoke first: a leaking kitchen, mould spots on the ceiling, and the previous owner's old furniture still in the home. She told Master Huang on the spot: every detail matched reality exactly \u2014 she found it unbelievable. The chart also showed a blocked energy field, poor internal flow, and emptiness (Kong Wang) in the north: the issue was not only the leak and mould on the surface, but a home whose energy was stuck."),
      adjustment:
        t("\u5230\u8fbe\u73b0\u573a\u540e\uff0c\u9ec4\u8001\u5e08\u5bf9\u7167\u76d8\u9762\u4e00\u5904\u4e00\u5904\u6838\u5b9e\uff0c\u518d\u9010\u4e00\u505a\u51fa\u8c03\u6574\uff1a\u5904\u7406\u95ed\u585e\u4e4b\u5904\u3001\u6253\u901a\u52a8\u7ebf\u3001\u8865\u5317\u8fb9\u7a7a\u4ea1\u7684\u4f4d\u7f6e\uff0c\u8ba9\u623f\u5b50\u4ece\u524d\u5c4b\u4e3b\u7684\u6c14\u606f\u91cc\u9000\u51fa\u6765\uff0c\u771f\u6b63\u56de\u5230\u4e3b\u4eba\u8eab\u4e0a\u3002","On site, Master Huang verified the chart point by point, then adjusted each issue in turn: clearing the blocked areas, opening up the flow, and addressing the emptiness in the north \u2014 so the home could step out of the previous owner's energy and truly return to its new owner."),
      result:
        t("客户反馈：调整后很快感受到空间气场的变化。二手房风水，先看清、再调整，让居住空间更贴合自己的生活需求。","The client reported feeling a change in the atmosphere of the home soon after the adjustment. For resale homes, understanding the space first can guide adjustments suited to the residents’ needs."),
    },

    {
      category: "Residential Feng Shui \u00b7 Anonymous Case",
      title: "The Chart Spoke First: Something Big Happened in This House Over a Decade Ago",
      zhTitle: "盘面开口：这房子十多年前出过大事",
      situation:
        t("一位客户来咨询自己家的风水。整个过程里，他没有提过家里的往事，只是想请黄启明老师看看这房子。","A client came to consult on the Feng Shui of his home. Throughout, he never mentioned the family's past \u2014 he simply wanted Master Huang Qiming to look at the house."),
      observation:
        t("黄老师以奇门遁甲起盘，盘面却先说出一件客户从未提过的事：这个家在十多年前发生过一场重大变故，而且与官方有关。一句话落下，客户当场证实：属实。","Master Huang cast a Qimen Dunjia chart, and the chart spoke first of something the client had never mentioned: over a decade ago, this home had gone through a major upheaval, one connected with official matters. The client confirmed on the spot: it was true."),
      adjustment:
        t("细节涉及家人隐私，我们不追问、也不公开。看风水不是翻旧账，而是看清一个家经历过什么、气场结在哪里，再把重点放回当下——让房子从过去的阴影里走出来，重新安顿现在住在里面的人。","The details involve family privacy; we do not press, and we do not publish them. Feng Shui is not about digging up the past \u2014 it is about seeing clearly what a home has been through and where its energy is knotted, then bringing the focus back to the present: letting the house step out of an old shadow and settle the people who live in it now."),
      result:
        t("客户确认了盘面提及的往事。出于对家人隐私的尊重，具体细节匿名整理，不公开。","The client confirmed the past event raised during the chart reading. Details are anonymised and withheld to respect the family’s privacy."),
    },
    {
      category: "Career \u00b7 Qimen Decision",
      title: "Career Turning Point: Her Boss Became Her Benefactor",
      zhTitle: "\u804c\u573a\u8f6c\u673a\uff1a\u8001\u677f\u6210\u8d35\u4eba\uff0c\u4e13\u5f00Party\u5f15\u5ba2",
      situation:
        t("8\u6708\u5e95\uff0c\u4e00\u4f4d\u5973\u58eb\u5de5\u4f5c\u538b\u529b\u5927\u3001\u7126\u8651\u4e0d\u5b89\uff0c\u4e0d\u786e\u5b9a\u662f\u7559\u5728\u73b0\u6709\u516c\u53f8\uff0c\u8fd8\u662f\u5e94\u8be5\u53e6\u5bfb\u65b0\u5de5\u4f5c\u3002","In late August, a woman under heavy work pressure and anxiety could not decide whether to stay at her company or look for a new job."),
      observation:
        t("\u9ec4\u542f\u660e\u8001\u5e08\u4ee5\u5947\u95e8\u76d8\u9762\u5bdf\u770b\uff1a\u5979\u7684\u5de5\u4f5c\u5927\u6982\u57289\u67087\u65e5\u540e\u8fce\u6765\u8f6c\u673a\uff0c\u800c\u5979\u7684\u8001\u677f\u6b63\u662f\u5979\u7684\u8d35\u4eba\u3002","Reading the Qimen chart, Master Huang saw her work turning around after 7 September — and her boss was her benefactor."),
      adjustment:
        t("\u5efa\u8bae\u5979\u5148\u5b89\u5fc3\u7559\u4e0b\u3001\u7a33\u4f4f\u5c40\u9762\uff0c\u7b49\u8f6c\u673a\u5230\u6765\u518d\u987a\u52bf\u53d1\u529b\uff0c\u800c\u4e0d\u662f\u5728\u7126\u8651\u4e2d\u8f9e\u804c\u3002","She was advised to stay, steady the situation, and act when the turning point arrived, rather than resigning in anxiety."),
      result:
        t("客户反馈：9月17日，老板专为她举办派对，邀请了许多潜在顾客，为工作打开新局面。","The client reported that on 17 September her boss hosted a party for her, inviting many potential customers and opening a new chapter in her work."),
    },

    {
      category: "Education · Wen Chang",
      title: "Twins' PSLE: From 16/15 in Prelims to 10/13",
      zhTitle: "双胞胎小六会考：预考16/15分，会考10/13分",
      situation:
        t("9月初，一位双胞胎妈妈求助：孩子小六会考预考成绩不理想，一个16分、一个15分（AL分越低越好），时间紧迫。","In early September, a mother of twins sought help: her children's PSLE prelim scores were 16 and 15 (lower AL is better), with little time left."),
      observation:
        t("黄启明老师以奇门局择时，选定9月9日吉时上门，结合孩子情况察看居家布局与文昌位。","Master Huang used a Qimen chart to select an auspicious time on 9 September, then assessed the home layout and the children's Wen Chang (study) positions."),
      adjustment:
        t("按择定吉时调整风水布局与文昌位，为孩子营造更安定、专注的学习环境。","At the selected time, the home Feng Shui layout and Wen Chang positions were adjusted to support a calmer, more focused study environment."),
      result:
        t("客户反馈：小六会考成绩公布，一个10分、一个13分。成绩受学习投入等多种因素影响，不作提分承诺。","The client reported PSLE scores of 10 and 13. Academic outcomes depend on study and many other factors; no score improvement is promised."),
    },
    {
      category: "Family \u00b7 From Client to Student",
      title: "A Mother's Turning Point: From Anxiety for Her Child to Learning Qimen Herself",
      zhTitle: "\u4e00\u4f4d\u5988\u5988\u7684\u8f6c\u8eab\uff1a\u4ece\u4e3a\u5b69\u5b50\u7126\u8651\uff0c\u5230\u4e3b\u52a8\u5b66\u5947\u95e8",
      situation:
        t("\u5979\u6765\u7684\u65f6\u5019\uff0c\u5fc3\u91cc\u88c5\u7684\u5168\u662f\u5b69\u5b50\u3002\u5b69\u5b50\u6709\u5148\u5929\u6027\u5065\u5eb7\u95ee\u9898\uff0c\u5979\u957f\u671f\u62c5\u5fc3\u3001\u7126\u8651\uff0c\u5374\u4e0d\u77e5\u9053\u81ea\u5df1\u8fd8\u80fd\u518d\u505a\u4e9b\u4ec0\u4e48\u3002\u5f88\u591a\u5988\u5988\u90fd\u662f\u8fd9\u6837\u2014\u2014\u4e0d\u662f\u4e0d\u52aa\u529b\uff0c\u662f\u592a\u6015\u9519\u8fc7\u4efb\u4f55\u4e00\u4e2a\u80fd\u5e2e\u5230\u5b69\u5b50\u7684\u673a\u4f1a\u3002","When she came, her heart was full of her child. Her child has a congenital health condition, and she had worried for a long time, anxious and unsure what more she could do. Many mothers know this feeling \u2014 not a lack of effort, but a fear of missing any chance to help their child."),
      observation:
        t("\u9ec4\u542f\u660e\u8001\u5e08\u6ca1\u6709\u6025\u7740\u7ed9\u7b54\u6848\uff0c\u800c\u662f\u4ee5\u5947\u95e8\u76d8\u9762\u966a\u5979\u4e00\u5c42\u5c42\u68b3\u7406\uff1a\u5f53\u65f6\u7684\u5c40\u9762\u3001\u5bb9\u6613\u88ab\u5ffd\u7565\u7684\u6f5c\u5728\u95ee\u9898\uff0c\u4ee5\u53ca\u63a5\u4e0b\u6765\u503c\u5f97\u5173\u6ce8\u7684\u65b9\u5411\u3002\u76d8\u9762\u8c08\u7684\u662f\u601d\u8def\u4e0e\u65f6\u673a\uff0c\u4e0d\u662f\u8bca\u65ad\uff0c\u66f4\u4e0d\u662f\u66ff\u4ee3\u533b\u751f\uff1b\u4f46\u5b83\u8ba9\u5979\u7b2c\u4e00\u6b21\u4ece\u614c\u4e71\u4e2d\u505c\u4e0b\u6765\uff0c\u770b\u6e05\u81ea\u5df1\u7ad9\u5728\u54ea\u91cc\u3002","Master Huang did not rush to give an answer. Through the Qimen chart, he walked with her layer by layer through the situation at the time, the potential issues easily overlooked, and the direction worth focusing on next. The chart speaks to perspective and timing \u2014 it is not a diagnosis, and never a substitute for a doctor. But it let her pause amid the panic and see clearly where she stood."),
      adjustment:
        t("\u8fd9\u6b21\u54a8\u8be2\u771f\u6b63\u6539\u53d8\u7684\uff0c\u662f\u5979\u770b\u95ee\u9898\u7684\u65b9\u5f0f\u3002\u539f\u672c\u5979\u53ea\u60f3\u627e\u4e00\u4e2a\u7b54\u6848\uff0c\u542c\u5b8c\u4e4b\u540e\u5979\u610f\u8bc6\u5230\uff1a\u4e0e\u5176\u6bcf\u6b21\u7126\u8651\u65f6\u5230\u5904\u6c42\u52a9\uff0c\u4e0d\u5982\u81ea\u5df1\u5b66\u4f1a\u770b\u5c40\u3001\u61c2\u65f6\u673a\u3001\u505a\u5224\u65ad\u3002\u4e8e\u662f\u5979\u505a\u4e86\u4e00\u4e2a\u51b3\u5b9a\u2014\u2014\u7279\u610f\u6765\u8ddf\u9ec4\u542f\u660e\u8001\u5e08\u5b66\u4e60\u5947\u95e8\u9041\u7532\u3002","What this consultation truly changed was how she saw the problem. She had come looking for one answer; she left realising that instead of seeking help everywhere each time anxiety struck, she could learn to read the situation, understand timing, and judge for herself. So she made a decision \u2014 to learn Qimen Dunjia from Master Huang."),
      result:
        t("从客户到学员，她的转变不是因为一句承诺，而是一次咨询让她看见新的方向。奇门咨询不替代医疗专业意见，健康问题请遵循医生指导。","From client to student, her turning point came from a consultation that offered a new perspective, rather than a promise. Qimen consultation does not replace professional medical advice; for health matters, follow your doctor’s guidance."),
    },
    { category: "Commercial Space · Singapore", title: "Commercial Space & Business Environment", zhTitle: "新加坡中小企业商业空间规划", situation: t("一家新加坡中小企业面临应收账款回收及经营表现方面的挑战。","A Singapore SME faced challenges with outstanding receivables and business performance."), observation: t("从实际经营环境出发进行现场风水评估。","The advisory included an on-site Feng Shui assessment of the business environment."), adjustment: t("提供空间布局调整建议。","Spatial layout recommendations were provided."), result: t("据客户反馈，风水布局调整后，部分应收账款陆续收回，企业经营状况较此前明显好转。","The client reported that, following the Feng Shui layout adjustments, some outstanding receivables were collected and business conditions improved noticeably.") },
    {
      category: "Timing Alignment",
      title: "When Expansion Created More Friction Than Growth",
      zhTitle: "当扩张带来的不是增长，而是摩擦",
      situation:
        t("企业主推进扩张，但内部经营结构尚未稳定，投入增加反而带来更多压力。","A business owner was pushing expansion, but the internal operating structure was not yet stable. More effort created more pressure instead of momentum."),
      observation:
        t("问题不仅在执行层面，也涉及行动时机：扩张前需要先巩固内部基础。","The challenge was not simply execution. The deeper issue was timing mismatch: the business needed consolidation before expansion."),
      adjustment:
        t("建议将重点从快速扩张转向内部稳定、决策节奏与环境协调。","We shifted the strategic focus from aggressive growth to internal stabilisation, decision rhythm and environmental alignment."),
      result:
        t("案例叙述显示，客户明确了优先事项，减轻决策压力，并以更现实的节奏推进。","The client gained clearer priorities, reduced decision pressure and rebuilt momentum with a more realistic pace."),
    },
    {
      category: "Human Dynamics",
      title: "A Partnership That Looked Strong on Paper",
      zhTitle: "纸面上完美的合伙关系，为何开始内耗",
      situation:
        t("两位合伙人能力互补、协议明确，但压力下沟通日益困难。","Two partners had complementary skills and a clear agreement, yet communication became increasingly heavy under pressure."),
      observation:
        t("表面结构合理，但决策方式与压力应对存在差异。","The visible structure was correct, but the hidden decision styles and stress responses were misaligned."),
      adjustment:
        t("梳理人事关系、明确角色，并建议在进一步承诺前谨慎推进。","We mapped the human dynamics, clarified roles and advised a more cautious decision rhythm before deeper commitment."),
      result:
        t("案例叙述显示，客户避免了冲突进一步加深，并明确合作边界与预期。","The client avoided deeper conflict and approached the partnership with stronger boundaries and clearer expectations."),
    },
    {
      category: "Space Alignment",
      title: "Retail Space, Customer Flow and Environmental Friction",
      zhTitle: "零售空间、客户流动与环境摩擦",
      situation:
        t("零售空间已有产品及经营投入，但客户动线和转化表现不稳定。","A retail space had products and effort, but customer movement and conversion felt inconsistent."),
      observation:
        t("入口、陈列节奏与动线未能清晰引导顾客注意力。","The issue was environmental friction. The entrance, display rhythm and movement flow were not guiding attention clearly."),
      adjustment:
        t("优化布局及重点区域位置，使空间与顾客决策节点更协调。","We refined the layout, repositioned key areas and aligned the space with clearer customer decision points."),
      result:
        t("企业反馈顾客互动更稳定，店内动线感有所改善。","The business reported more stable customer interaction and a stronger sense of flow within the shop."),
    },
  ];

  return (
    <main className="bg-[#F5F2EC] text-[#202124]">
      <section className="bg-[#202124] text-[#F5F2EC] px-6 pb-24 pt-32 md:pb-36 md:pt-44">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs tracking-[0.28em] text-[#C9B58D]">QIMEN STRATEGY FENG SHUI / SELECTED CASES</p>
          <h1 className="mt-8 max-w-4xl text-5xl leading-tight md:text-7xl" style={{fontFamily:"var(--font-cormorant), var(--font-noto-serif), serif"}}>{t("奇门遁甲与风水实战案例","Qimen and Feng Shui case studies")}</h1>
          <Link href={t("/insights/singapore-qimen-career-consultation-job-search-2027-zh","/insights/singapore-qimen-career-consultation-job-search-2027")} className="mt-8 block max-w-3xl border-t border-[#B9A37A] pt-6">
            <span className="text-sm text-[#E2C48A]">{t("求职与职业方向 · 2026年12月","JOB SEARCH & CAREER DIRECTION · DECEMBER 2026")}</span>
            <h2 className="my-4 font-serif text-2xl md:text-3xl">{t("失业两个月，下一份工作何时出现？","Unemployed for two months: when might the next job appear?")}</h2>
            <p className="leading-7">{t("一位女性通过奇门遁甲了解2027年求职机会、传媒与IT管理方向，以及未来岗位可能带来的压力。","A client sought a Qimen Dunjia perspective on 2027 job opportunities, media and IT management roles, and the pressures a new job might bring.")}</p>
            <span className="mt-4 inline-block text-[#E2C48A]">{t("阅读实战案例","Read the case")} →</span>
          </Link>
          <Link href={localizeHref("/case-studies/stay-or-change-jobs")} className="mt-8 block max-w-3xl border-t border-[#B9A37A] pt-6">
            <span className="text-sm text-[#E2C48A]">{t("职业选择 · 新加坡","CAREER DECISIONS · SINGAPORE")}</span>
            <h2 className="my-4 font-serif text-2xl md:text-3xl">{t("在一家公司工作了十多年，该走还是该留？","After a decade with one employer, should I stay or move on?")}</h2>
            <p className="leading-7">{t("同一天，两位客户带来了同一个问题。新工作更有前途吗？留下来就一定更稳吗？","Two clients, one question. Would a new job offer more room to grow, and is staying really safer?")}</p>
            <span className="mt-4 inline-block text-[#E2C48A]">{t("阅读案例","Read the case")} →</span>
          </Link>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-28">
        <p className="mb-10 max-w-3xl text-sm leading-7 text-[#55534F]">{t("每一个真实案例，都承载一份信任。这里记录黄启明老师的现场实践、分析思路与客户反馈，部分客户信息作匿名处理。个案结果受多种因素影响，不代表未来结果的承诺。","Every real case begins with trust. Explore Huang Qiming's on-site practice, approach to analysis and client feedback. Some client identities are anonymised. Individual outcomes depend on many factors and are not guarantees of future results.")}</p>
        <article id="leoch" className="scroll-mt-28 border-t border-[#B9A37A] pb-16 pt-12 md:pt-16">
          <header className="mb-8 grid gap-6 md:grid-cols-2 md:items-end">
            <div><p className="text-xs tracking-[0.22em] text-[#6B5A40]">01 / LEOCH · CORPORATE SPACE</p><h3 className="mt-5 text-4xl leading-tight md:text-5xl">{t("理士电池 · 企业风水与空间规划","Leoch · Corporate Feng Shui & Spatial Planning")}</h3></div>
            <p className="leading-7 text-[#454440]">{t("以实际现场为基础，从周边建筑环境到内部办公空间，提供企业风水评估与空间规划建议。","An on-site corporate Feng Shui engagement, considering the surrounding built environment and interior workplace layout.")}</p>
          </header>
          <div className="grid gap-6 md:grid-cols-[1.4fr_1fr]">
            <figure><div className="relative aspect-[4/3] overflow-hidden bg-[#DAD6CE]"><Image src="/enterprise-4616.webp" alt={t("理士电池项目外部环境","Leoch project exterior environment")} fill sizes="(max-width: 767px) 100vw, 55vw" className="object-cover" /></div><figcaption className="mt-3 text-xs tracking-wide text-[#6B5A40]">{t("01 · 建筑及周边环境","01 · Built environment")}</figcaption></figure>
            <figure><div className="relative aspect-[4/3] overflow-hidden bg-[#DAD6CE]"><Image src="/enterprise-4619.webp" alt={t("理士电池项目内部空间","Leoch project interior space")} fill sizes="(max-width: 767px) 100vw, 40vw" className="object-cover" /></div><figcaption className="mt-3 text-xs tracking-wide text-[#6B5A40]">{t("02 · 内部办公空间","02 · Workplace interior")}</figcaption></figure>
          </div>
          <div className="mt-9 grid gap-8 border-t border-[#DAD6CE] pt-8 sm:grid-cols-3">
            <div><h4 className="text-xs font-semibold tracking-widest text-[#6B5A40]">{t("外部环境","EXTERNAL ENVIRONMENT")}</h4><p className="mt-3 leading-7">{t("观察建筑形态与周边空间关系。","Consider the building form and its surrounding spatial relationships.")}</p></div>
            <div><h4 className="text-xs font-semibold tracking-widest text-[#6B5A40]">{t("内部空间","INTERIOR SPACE")}</h4><p className="mt-3 leading-7">{t("审视办公环境及内部空间格局。","Review workplace conditions and interior spatial configuration.")}</p></div>
            <div><h4 className="text-xs font-semibold tracking-widest text-[#6B5A40]">{t("专业服务","ADVISORY")}</h4><p className="mt-3 leading-7">{t("结合现场观察提出风水与布局建议。","Provide Feng Shui and spatial recommendations informed by site observations.")}</p></div>
          </div>
        </article>
        <div className="mb-10 border border-[#B9A37A] bg-[#FDFBF7] p-6"><h2 className="text-2xl font-bold">{t("奇门遁甲实战案例与深度分析","Qimen Dunjia Cases & In-depth Analysis")}</h2><p className="mt-3 leading-7">{t("阅读完整案例库，了解商业决策、事业选择、合作关系及风水实践。","Explore the complete library of business decisions, career choices, partnerships and Feng Shui cases.")}</p><Link href={localizeHref("/insights")} className="mt-4 inline-flex border-b border-[#6B5A40] pb-1 font-semibold text-[#6B5A40]">{t("查看全部案例与博客","Browse all cases and articles")}</Link></div>
        <article className="border-t border-[#B9A37A] py-12">
          <p className="text-xs font-semibold tracking-widest text-[#6B5A40]">{t("办公室风水实战 · 2026年12月","OFFICE FENG SHUI · DECEMBER 2026")}</p>
          <h2 className="mt-4 max-w-4xl font-serif text-3xl font-semibold md:text-4xl">{t("办公室风水调整后，客户两次报喜","Office Feng Shui: two positive client updates")}</h2>
          <p className="mt-4 max-w-3xl leading-7 text-[#454440]">{t("11月30日，黄启明老师结合奇门遁甲调整老客户的办公室动线。12月6日与17日，客户先后反馈各接到四个大单。本文记录现场分析与客户反馈。经营成果受多种因素影响，不作未来业绩承诺。","On 30 November, Huang Qiming adjusted a returning client's office layout using the Qimen Strategy Feng Shui approach. The client reported four major orders on 6 December and four more on 17 December. Read the account of the site assessment and client feedback. Business outcomes depend on many factors; future performance is not guaranteed.")}</p>
          <Link href={t("/insights/singapore-office-feng-shui-eight-orders-case-zh","/insights/singapore-office-feng-shui-eight-orders-case")} className="mt-5 inline-flex border-b border-[#6B5A40] pb-1 font-semibold text-[#6B5A40]">{t("阅读完整案例","Read the full case study")} →</Link>
        </article>
        <article className="grid gap-6 border-t border-[#B9A37A] py-12 md:grid-cols-2"><figure><Image src="/sme-layout-plants.webp" alt={t("新加坡企业风水现场植物布局","Singapore commercial Feng Shui project plant arrangement")} width={1280} height={720} className="h-auto w-full" /></figure><div><p className="text-xs tracking-widest text-[#6B5A40]">COMMERCIAL FENG SHUI · SINGAPORE</p><h2 className="mt-4 text-3xl font-bold">{t("工厂风水实战：生意好转与回款反馈","Factory Feng Shui: Client Feedback After One Month")}</h2><p className="mt-4 leading-7">{t("2026年9月，结合奇门遁甲与现场风水调整，客户约一个月后反馈经营好转、账款陆续收回。经营与回款取决于多种因素，不作业绩承诺。","Following a September 2026 Qimen Dunjia and Feng Shui consultation, the owner reported improved business and incoming payments about a month later. Business and payment outcomes depend on many factors and are not guaranteed.")}</p><Link href={t("/insights/singapore-factory-commercial-feng-shui-case-study-zh","/insights/singapore-factory-commercial-feng-shui-case-study")} className="mt-5 inline-flex border-b border-[#6B5A40] pb-1 font-semibold">{t("阅读完整案例","Read the full case study")} →</Link></div></article>
        <article id="vehicle-purchase-decision" className="scroll-mt-28 grid items-start gap-8 border-t border-[#B9A37A] py-12 md:grid-cols-[1fr_1.15fr] md:gap-12 md:py-16">
          <figure className="overflow-hidden">
            <Image src="/images/qimen-vehicle-decision-case.webp" alt={t("奇门遁甲购车决策案例：黄启明老师与客户选定车辆的内饰实景","Qimen vehicle decision case: Master Huang Qiming in the interior of the selected vehicle")} width={1536} height={1152} sizes="(max-width: 767px) calc(100vw - 48px), 480px" className="block h-auto w-full" />
            <figcaption className="mt-3 text-xs leading-5 text-[#6B5A40]">{t("真实案例照片 · 客户身份及车牌不公开","Original case photograph · Client identity and registration number withheld")}</figcaption>
          </figure>
          <div>
            <p className="text-xs font-semibold tracking-widest text-[#6B5A40]">{t("奇门遁甲决策咨询 · 个人重大决策","QIMEN DECISION ADVISORY · PERSONAL DECISIONS")}</p>
            <h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">{t("从十余辆跑车中作出选择","Choosing among more than ten sports cars")}</h2>
            <div className="mt-6 grid gap-5">
              <div><h3 className="text-xs font-semibold tracking-widest text-[#6B5A40]">{t("客户背景","CLIENT CONTEXT")}</h3><p className="mt-2 leading-7 text-[#454440]">{t("一位新加坡客户计划购置心仪的跑车，前后比较了十余辆车，希望在不同选项中找到适合自己的方案。","A client in Singapore was considering a sports car purchase and compared more than ten vehicles, seeking clarity on which option suited them best.")}</p></div>
              <div><h3 className="text-xs font-semibold tracking-widest text-[#6B5A40]">{t("决策分析","DECISION ADVISORY")}</h3><p className="mt-2 leading-7 text-[#454440]">{t("黄启明老师运用奇门遁甲对不同购车选项进行比较分析，为客户提供另一个决策参考角度，最终建议选择其中一辆。","Master Huang Qiming applied Qimen Dunjia to compare the options and offer an additional decision-making perspective, ultimately recommending one of the vehicles.")}</p></div>
              <div><h3 className="text-xs font-semibold tracking-widest text-[#6B5A40]">{t("客户反馈","CLIENT FEEDBACK")}</h3><p className="mt-2 leading-7 text-[#454440]">{t("基于对黄老师的信任，客户最终自行决定购买这辆跑车。尽管价格超出原定预算，客户反馈对最终选择非常满意。","Trusting Master Huang's advice, the client ultimately made their own decision to purchase the sports car. Although the price exceeded the original budget, the client reported being very satisfied with the choice.")}</p></div>
            </div>
            <p className="mt-5 text-sm leading-6 text-[#55534F]">{t("奇门遁甲可为重要选择提供辅助参考；购车仍需综合考虑个人预算、车况及实际需求。","Qimen Dunjia offers an additional perspective for important choices; vehicle purchases should also take account of affordability, vehicle condition and practical needs.")}</p>
            <Link href={localizeHref("/personal-advisory")} className="mt-5 inline-flex min-h-11 items-center border-b border-[#6B5A40] pb-1 text-sm font-semibold text-[#571C24]">{t("了解奇门遁甲决策咨询","Explore Qimen decision advisory")} →</Link>
          </div>
        </article>
        {studies.map((study,index)=>(
          <article id={index===0?"singapore-sme":undefined} key={study.title} className="scroll-mt-28 grid gap-8 border-t border-[#B9A37A] py-12 md:grid-cols-[1fr_1.5fr] md:gap-16 md:py-20">
            <header>
              <p className="text-xs tracking-[0.22em] text-[#6B5A40]">{String(index+2).padStart(2,"0")} / {study.category}</p>
              <h3 className="mt-6 text-3xl leading-tight md:text-4xl" style={{fontFamily:"var(--font-cormorant), var(--font-noto-serif), serif"}}>{t(study.zhTitle,study.title)}</h3>
              {index===0 && <figure className="mt-6"><div className="relative aspect-video overflow-hidden bg-[#DAD6CE]"><Image src="/sme-layout-plants.webp" alt={t("新加坡中小企业植物风水布局","Plant arrangement at a Singapore SME Feng Shui project")} fill sizes="(max-width: 767px) 100vw, 40vw" className="object-cover" /></div><figcaption className="mt-3 text-xs text-[#6B5A40]">{t("真实项目现场 · 植物布局","Project photography · Plant arrangement")}</figcaption></figure>}
            </header>
            <div className="grid gap-8 sm:grid-cols-2">
              {[[t("情境","Situation"),study.situation],[t("战略观察","Strategic observation"),study.observation],[t("调整方向","Adjustment"),study.adjustment],[t("案例结果","Reported outcome"),study.result]].map(([label,value])=>(
                <div key={label}><h4 className="text-xs font-semibold uppercase tracking-wider text-[#6B5A40]">{label}</h4><p className="mt-3 text-base leading-7 text-[#454440]">{value}</p></div>
              ))}
            </div>
          </article>
        ))}
      </section>
      <section className="mx-auto max-w-6xl border-t border-[#B9A37A] px-6 py-12">
        <h2 className="font-serif text-3xl">{t("更多客户经历","More client experiences")}</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <article className="border border-[#B9A37A]/50 p-6"><h3 className="font-semibold">{t("客户咨询与居家风水调整","Client consultation and residential Feng Shui")}</h3><p className="mt-3 leading-7">{t("客户在咨询生意卡点后，邀请黄老师上门调整风水，随后主动反馈，并同意公开分享。","After discussing business concerns, a client invited Master Huang to assess and adjust their home layout, later volunteered feedback and agreed to share their experience.")}</p></article>
          <article className="border border-[#B9A37A]/50 p-6"><h3 className="font-semibold">{t("养生馆空间净化 · 客户感受","Wellness centre space cleansing · Client impressions")}</h3><p className="mt-3 leading-7">{t("客户反馈空间感觉通透轻盈，并对服务表示满意。","The client described the space as feeling lighter and more open and expressed satisfaction with the service.")}</p><Link href={localizeHref("/insights")} className="mt-4 inline-flex border-b border-[#6B5A40] pb-1 text-sm font-semibold">{t("阅读更多文章","Read more articles")} →</Link></article>
        </div>
        <p className="mt-5 text-sm leading-6 text-[#55534F]">{t("以上为客户个人经历与反馈，不代表未来结果承诺。","These are individual client experiences and feedback, not guarantees of future results.")}</p>
      </section>
      <ClientTestimonials />
      <section className="bg-[#202124] px-6 py-20 text-[#F5F2EC]">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs tracking-[0.24em] text-[#C9B58D]">REALITY × QIMEN</p>
          <h2 className="mt-5 max-w-3xl text-3xl leading-tight md:text-5xl">{t("从另一个角度审视重要决策。","Consider important decisions from another perspective.")}</h2>
          <Link href={localizeHref("/contact")} className="mt-8 inline-flex border border-[#B9A37A] px-6 py-4 text-sm transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2">{t("预约私人咨询","Private consultation")}</Link>
        </div>
      </section>
    </main>
  );
}

export default function CaseStudiesPage() {
  return (
    <LanguageProvider>
      <Navbar />
      <CaseStudiesContent />
      <Footer />
      <FloatingActions />
    </LanguageProvider>
  );
}
