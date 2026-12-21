import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { FixedLanguageProvider } from "@/contexts/language-context";

const title = "After a decade with one employer, should I stay or move on?";
const description = "Two Singapore career consultations with Huang Qiming explore how to compare job security, growth and the risks of changing employers after more than ten years.";
export const metadata: Metadata = {
 title, description,
 alternates:{canonical:"https://www.qmfeng.com/en/case-studies/stay-or-change-jobs",languages:{"zh-SG":"https://www.qmfeng.com/zh/case-studies/stay-or-change-jobs","en-SG":"https://www.qmfeng.com/en/case-studies/stay-or-change-jobs"}},
 openGraph:{title,description,url:"https://www.qmfeng.com/en/case-studies/stay-or-change-jobs",type:"article",publishedTime:"2026-12-21",authors:["Huang Qiming"]}
};

export default function CareerCase(){
 return <FixedLanguageProvider lang="en">
  <Navbar />
  <main className="bg-[#F7F4EC] px-5 pb-20 pt-32 text-[#19261F]">
   <article className="mx-auto max-w-3xl text-lg leading-9">
    <Link className="text-sm text-[#654920] underline underline-offset-4" href="/en/case-studies">← Case studies</Link>
    <h1 className="mt-7 font-serif text-4xl leading-tight md:text-5xl">{title}</h1>
    <p className="mb-9 mt-5 border-b border-[#C8B893] pb-5 text-sm">Huang Qiming · Singapore · 21 December 2026</p>
    <p className="mb-6 font-serif text-2xl leading-relaxed text-[#704D1D]">You have already given one company more than ten years. Would you choose to give it ten more?</p>
    <p className="mb-5">On 19 December, two clients came to my studio in Singapore for separate consultations. Each had spent more than a decade with the same employer. Both were weighing a new job opportunity.</p>
    <p className="mb-5">They wanted to know whether a move would be an improvement and whether the new job would last. What stayed with me was the question they had about the job they already knew.</p>
    <h2 className="mb-5 mt-12 font-serif text-2xl font-semibold leading-snug md:text-3xl">Is this still worth doing?</h2>
    <p className="mb-5">After ten years, you probably know who to call when something goes wrong. You know which problems you can handle yourself. Yet you may find it surprisingly hard to say where another three years in the same role would take you.</p>
    <p className="mb-5">The trust and experience you have built count for a great deal. Your first decade can have been time well spent even if you decide to spend the next one elsewhere.</p>
    <h2 className="mb-5 mt-12 font-serif text-2xl font-semibold leading-snug md:text-3xl">Two people, two separate Qimen charts</h2>
    <p className="mb-5">I drew a separate chart for each client. We started with their present circumstances, then considered how things might develop if they stayed or moved. Which path might address the concern that brought them in? What could they be overlooking?</p>
    <p className="mb-5">I read four plates together. The Heaven Plate concerns timing. The Earth Plate reflects the conditions already in place. The Human Plate brings people and their actions into view. The Spirit Plate draws attention to less obvious sources of support or resistance.</p>
    <p className="mb-5">Consider someone waiting for a promotion. Their manager may be a strong supporter, yet the department has no approved opening. There is a difference between having an advocate, having a funded position and having a date when the move can happen.</p>
    <p className="mb-5">When a reading suggests someone may help, I want to know more. Does that person have the authority to make the change when it matters?</p>
    <h2 className="mb-5 mt-12 font-serif text-2xl font-semibold leading-snug md:text-3xl">How secure is the new job? Ask why it is open.</h2>
    <p className="mb-5">A higher salary matters to some people. Others would happily take a little less for a job they could settle into. If that sounds like you, try asking one question at the interview.</p>
    <p className="mb-5">Was this role created because the business is growing, or would I be taking over from someone?</p>
    <p className="mb-5">For a new role, has the team budget been approved? For a replacement, how long did the last person stay, and what will be the hardest part of the handover? The answers can tell you more about your working day than the title on your offer.</p>
    <p className="mb-5">These examples illustrate the method. The individual charts and personal circumstances remain private.</p>
    <h2 className="mb-5 mt-12 font-serif text-2xl font-semibold leading-snug md:text-3xl">A message after the session</h2>
    <blockquote className="my-7 border-l-4 border-[#BA9655] bg-[#14251F] p-6 text-[#FAF6EA]">
     <p lang="en" className="font-serif text-2xl">“It was quite an insightful session.”</p>
     
     <footer className="mt-3 text-sm text-[#E2C48A]">Excerpt from one client’s WhatsApp message</footer>
    </blockquote>
    <p>Both clients later told me they had a clearer sense of direction and had noticed risks they had overlooked. Whether they ultimately changed jobs is a separate question.</p>
    <p className="mt-6">If you are weighing two jobs, imagine they paid exactly the same. A year from now, where would you rather spend an ordinary Monday?</p>
    <aside className="mt-12 border-t border-[#C8B893] pt-6">
     <p>If you would like to talk, tell me what you would miss most about your current job and what worries you most about the new one.</p>
     <div className="mt-5 flex flex-wrap items-center gap-5 text-base">
      <a className="bg-[#14251F] px-5 py-3 text-white" data-conversion="career_case_whatsapp" href="https://wa.me/6589418791?text=Hello%2C%20I%E2%80%99d%20like%20to%20make%20an%20enquiry.">Chat with Huang Qiming on WhatsApp</a>
      <Link className="underline underline-offset-4" href="/en/personal-advisory">Explore Qimen consultations</Link>
     </div>
    </aside>
   </article>
  </main>
  <Footer />
 </FixedLanguageProvider>;
}
