import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { FixedLanguageProvider } from "@/contexts/language-context";

const title = "在一家公司工作了十多年，该走还是该留？";
const description = "在新加坡工作十多年，该留在原公司还是跳槽？黄启明老师分享两次奇门遁甲职业咨询，谈发展空间、新岗位稳定性与容易忽略的风险。";
export const metadata: Metadata = {
 title: "工作十多年该不该跳槽？新加坡奇门遁甲事业预测｜黄启明", description,
 alternates:{canonical:"https://www.qmfeng.com/zh/case-studies/stay-or-change-jobs",languages:{"zh-SG":"https://www.qmfeng.com/zh/case-studies/stay-or-change-jobs","en-SG":"https://www.qmfeng.com/en/case-studies/stay-or-change-jobs"}},
 openGraph:{title,description,url:"https://www.qmfeng.com/zh/case-studies/stay-or-change-jobs",type:"article",publishedTime:"2026-12-21",authors:["Huang Qiming"]}
};

export default function CareerCase(){
 return <FixedLanguageProvider lang="zh">
  <Navbar />
  <main className="bg-[#F7F4EC] px-5 pb-20 pt-32 text-[#19261F]">
   <article className="mx-auto max-w-3xl text-lg leading-9">
    <Link className="text-sm text-[#654920] underline underline-offset-4" href="/zh/case-studies">← 实战案例</Link>
    <h1 className="mt-7 font-serif text-4xl leading-tight md:text-5xl">{title}</h1>
    <p className="mb-9 mt-5 border-b border-[#C8B893] pb-5 text-sm">黄启明 · 新加坡 · 2026年12月21日</p>
    <p className="mb-5">12月19日，很巧，我在新加坡的工作室先后接待了两位来咨询工作的客户。</p>
    <p className="mb-5">两个人都在各自的公司做了十多年，如今都有了新的工作机会，却拿不定主意。</p>
    <p className="mb-5">新工作会比现在好吗？稳定吗？如果留下来，还有多少发展空间？说到最后，两个人都问到了同一个问题。</p>
    <p className="my-7 font-serif text-2xl leading-relaxed text-[#654920]">现在这份工作，还有必要继续做下去吗？</p>
    <p className="mb-5">我自己也有18年的企业运营与管理经历。一个人在同一家公司做了十多年，积累下来的经验、人脉，还有同事之间的感情，哪一样是说放就能放下的？</p>
    <p className="mb-5">我分别为两位客户起了奇门遁甲盘。天盘看天时，地盘看地利，人盘看人和，神盘看神助。四盘合参，再结合两个人各自的处境，先看眼下的状况，再分别推演留下来和换工作，接下来可能会怎样。</p>
    <h2 className="mb-5 mt-12 font-serif text-2xl font-semibold leading-snug md:text-3xl">第一位客户，工作很努力，身体却未必吃得消</h2>
    <p className="mb-5">从第一张盘来看，他在原公司的工作压力很大。平时任劳任怨，付出了很多。我当时就提醒他，长期这样扛下去，要特别留意工作压力给身体带来的隐患。</p>
    <p className="mb-5">再看新的工作机会，我当时的判断是，换过去以后，他的工作负担会轻很多。</p>
    <p className="mb-5">对这位客户来说，比较两份工作的时候，有一个问题值得和薪水、职位放在一起考虑。</p>
    <p className="my-7 font-serif text-2xl leading-relaxed text-[#654920]">照现在的节奏，再做三年，自己愿不愿意？身体又能不能承受？</p>
    <p className="mb-5">每个月多赚了多少，工资单上写得清清楚楚。为了挣这份钱，自己付出了多少精力、牺牲了多少休息时间，这笔账也值得算一算。</p>
    <h2 className="mb-5 mt-12 font-serif text-2xl font-semibold leading-snug md:text-3xl">第二位客户，领导很关照他，他却干得并不开心</h2>
    <p className="mb-5">第二张盘里，有两点让我印象很深。他在公司做得很辛苦，领导对他也确实比较关照。可说到这份工作本身，他并不快乐。</p>
    <p className="mb-5">一个人可以很感激自己的领导，同时也很想离开现在的岗位。这两种心情，完全可以同时存在。</p>
    <p className="mb-5">这次看盘，我还留意到了一个时间点。</p>
    <p className="my-7 font-serif text-2xl leading-relaxed text-[#654920]">我当时的判断是，2027年4月6日之后，他会离开目前这家公司。</p>
    <p className="mb-5">这是12月19日咨询时的预测，写下这篇文章时还没有得到验证。</p>
    <h2 className="mb-5 mt-12 font-serif text-2xl font-semibold leading-snug md:text-3xl">同样是十多年，两个人的顾虑却不一样</h2>
    <p className="mb-5">第一位客户让我想到，一份看起来很稳定的工作，要付出多大的代价才能维持下去？第二位客户则让我想到，遇到一位好领导很难得，可自己还愿不愿意继续做这份工作，也值得认真想一想。</p>
    <p className="mb-5">两位客户听完分析，都有种恍然大悟的感觉。后来，其中一位通过 WhatsApp 给我发来这样一句话。</p>
    <blockquote className="my-7 border-l-4 border-[#BA9655] bg-[#14251F] p-6 text-[#FAF6EA]">
     <p lang="en" className="font-serif text-2xl">“It was quite an insightful session.”</p>
     <p className="mt-3">“这次咨询让我很受启发。”</p>
     <footer className="mt-3 text-sm text-[#E2C48A]">其中一位客户的 WhatsApp 留言节选，中文为译文</footer>
    </blockquote>
    <p>两位客户后来都告诉我，自己对接下来要走的方向清楚了很多，也注意到了一些之前忽略的隐患。</p>
    <p className="mt-5">做了18年奇门遁甲，收到这样的留言，我心里还是很高兴。</p>
    <p className="mt-5">我常常觉得，奇门遁甲能帮人看清未来的方向。有时候，这样一次谈心，也是一种心灵疗愈。</p>
    <p className="mt-5">一个人走在黑暗里，最难熬的时候，是不知道前面还有没有路。这个时候，哪怕只有一盏灯，照亮脚下的几步，他心里也会多一份踏实。</p>
    <p className="my-8 border-l-2 border-[#B28F52] pl-5 font-serif text-xl leading-9 text-[#123629]">我希望，在一个人最迷茫的时候，我能为他点亮这样一盏灯。让他看见前面的路，对未来重新充满希望，甚至在最艰难的时候，重新找到活下去的勇气。</p>
    <p className="mt-7 font-serif text-xl">正心正念，用心服务，诚信待人。</p>
    <p className="mt-2 text-base">黄启明｜启明遁甲（Qimen Strategy）创始人 · 奇门遁甲实战派导师、风水与决策顾问</p>
    <aside className="mt-12 border-t border-[#C8B893] pt-6">
     <p>手上已经有了新的工作机会，迟迟下不了决定？带着两份工作的具体情况来找我。我会为你起一张奇门盘，把留下来的发展空间、换工作后的压力与稳定性，以及容易忽略的风险，逐一分析给你听。</p>
     <div className="mt-5 flex flex-wrap items-center gap-5 text-base">
      <a className="bg-[#14251F] px-5 py-3 text-white" data-conversion="career_case_whatsapp" href="https://wa.me/6589418791?text=%E6%82%A8%E5%A5%BD%EF%BC%8C%E6%88%91%E6%83%B3%E5%92%A8%E8%AF%A2%E3%80%82">预约黄老师一对一事业咨询</a>
      <Link className="underline underline-offset-4" href="/zh/personal-advisory">了解奇门遁甲咨询</Link>
     </div>
    </aside>
   </article>
  </main>
  <Footer />
 </FixedLanguageProvider>;
}
