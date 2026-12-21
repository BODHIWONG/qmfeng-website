import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { FixedLanguageProvider } from "@/contexts/language-context";

const title = "在一家公司工作了十多年，该走还是该留？";
const description = "在新加坡工作十多年，该留在原公司还是跳槽？黄启明老师分享两次奇门遁甲职业咨询，谈发展空间、新岗位稳定性与容易忽略的风险。";
export const metadata: Metadata = {
 title, description,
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
    <p className="mb-6 font-serif text-2xl leading-relaxed text-[#704D1D]">在这家公司，你已经做了十多年。再给你十年，你还会选它吗？</p>
    <p className="mb-5">12月19日，两位客户先后来到我在新加坡的工作室。很巧，两个人都在各自的公司工作了十多年，也都在考虑换工作。</p>
    <p className="mb-5">他们想知道，新工作会比现在好吗？能做得长久吗？</p>
    <p className="mb-5">让我印象最深的，是他们对手上这份工作的疑问。</p>
    <h2 className="mb-5 mt-12 font-serif text-2xl font-semibold leading-snug md:text-3xl">这份工作，我还有必要继续做下去吗？</h2>
    <p className="mb-5">做了十多年，哪些事自己能处理，遇到困难该找谁，心里大概都有数。可要说再做三年，自己能走到哪里，反倒未必答得出来。</p>
    <p className="mb-5">十多年的经验、人脉和信任，当然有分量。只是，过去十年值得，并不能替你回答下一个十年该怎么过。</p>
    <h2 className="mb-5 mt-12 font-serif text-2xl font-semibold leading-snug md:text-3xl">同一个问题，我分别起了两张奇门盘</h2>
    <p className="mb-5">我先看两个人各自的现状，再把留在原公司和接受新机会这两条路分开来分析。顺着两条路往下看，哪条路更有机会解决眼前的困扰？哪条路上，有容易忽略的隐患？</p>
    <p className="mb-5">在奇门遁甲里，我会把天盘、地盘、人盘、神盘放在一起看。天盘看时机，地盘看已有的条件，人盘看当事人和相关的人能怎样配合，神盘看潜在的助力与阻力。</p>
    <p className="mb-5">举个例子，假如你等的是一次晋升，上司很赏识你，部门却一直没有新增职位。上司的支持是人和，岗位和预算是现实条件，什么时候能落实又牵涉天时。至于还有谁能推动这件事，哪一环可能把它卡住，也要一并考虑。</p>
    <p className="mb-5">这就是四盘合参的用处。只听到一句“有贵人”，很容易漏掉后面那个更要紧的问题。这个人能不能在你需要的时候，帮你把事情办成？</p>
    <h2 className="mb-5 mt-12 font-serif text-2xl font-semibold leading-snug md:text-3xl">新工作稳不稳，先问这个职位为什么空出来</h2>
    <p className="mb-5">有人换工作，最看重的是薪水。也有人愿意少拿一点，只想找一个能安心做下去的地方。对后者来说，面试时有个问题很值得问。</p>
    <p className="mb-5">这个岗位是业务扩大后新设的，还是接替离职的同事？</p>
    <p className="mb-5">如果是新设的，团队和预算批下来了吗？如果是接任，上一位做了多久，接手后最难处理的是什么？这些答案，往往比一个好听的职位名称更能说明你将面对的日常。</p>
    <p className="mb-5">上面是帮助大家理解分析方法的例子。两位客户的具体盘局和个人情况，我留在了咨询室里。</p>
    <h2 className="mb-5 mt-12 font-serif text-2xl font-semibold leading-snug md:text-3xl">咨询结束后，收到了一条信息</h2>
    <blockquote className="my-7 border-l-4 border-[#BA9655] bg-[#14251F] p-6 text-[#FAF6EA]">
     <p lang="en" className="font-serif text-2xl">“It was quite an insightful session.”</p>
     <p className="mt-3">“这次咨询让我很受启发。”</p>
     <footer className="mt-3 text-sm text-[#E2C48A]">其中一位客户的 WhatsApp 留言节选，中文为译文</footer>
    </blockquote>
    <p>两位客户后来都告诉我，自己的方向更清楚了，也注意到一些之前忽略的隐患。至于他们最后有没有换工作，那是另一个问题。</p>
    <p className="mt-6">如果你也在两份工作之间犹豫，不妨先想一想。假如两边给你的薪水一样，明年这个时候，你更愿意在哪家公司度过一个普通的星期一？</p>
    <aside className="mt-12 border-t border-[#C8B893] pt-6">
     <p>想和我谈谈你的去留？可以先告诉我，你最舍不得现在这份工作的什么，又最担心新工作的哪一点。</p>
     <div className="mt-5 flex flex-wrap items-center gap-5 text-base">
      <a className="bg-[#14251F] px-5 py-3 text-white" data-conversion="career_case_whatsapp" href="https://wa.me/6589418791?text=%E6%82%A8%E5%A5%BD%EF%BC%8C%E6%88%91%E6%83%B3%E5%92%A8%E8%AF%A2%E3%80%82">WhatsApp 咨询黄老师</a>
      <Link className="underline underline-offset-4" href="/zh/personal-advisory">了解奇门遁甲咨询</Link>
     </div>
    </aside>
   </article>
  </main>
  <Footer />
 </FixedLanguageProvider>;
}
