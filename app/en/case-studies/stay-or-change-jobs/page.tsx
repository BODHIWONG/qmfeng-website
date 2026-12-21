import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { FixedLanguageProvider } from "@/contexts/language-context";

const title = "After a decade with one employer, should I stay or move on?";
const description = "Two Singapore career consultations with Huang Qiming explore how to compare job security, growth and the risks of changing employers after more than ten years.";
export const metadata: Metadata = {
 title: "Should I Change Jobs? Qimen Dunjia Career Reading Singapore", description,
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
    <p className="mb-5">On 19 December, two clients came to my studio in Singapore for separate career consultations. Each had spent more than ten years with the same employer. Both had a new job opportunity to consider.</p>
    <p className="mb-5">Would the new job be better? How secure would it be? How much room was there to grow if they stayed? Eventually, both came back to the same question.</p>
    <p className="my-7 font-serif text-2xl leading-relaxed text-[#654920]">Is the job I have now still worth doing?</p>
    <p className="mb-5">I spent 18 years in business operations and management myself. I know how much it means to have colleagues you trust and a place you have earned over the years. It can be hard to walk away.</p>
    <p className="mb-5">I drew a separate Qimen Dunjia chart for each client. I read the Heaven, Earth, Human and Spirit Plates together, considering timing, circumstances, relationships and less obvious sources of support or resistance. We looked at where each person stood and how things might unfold if they stayed or changed jobs.</p>
    <h2 className="mb-5 mt-12 font-serif text-2xl font-semibold leading-snug md:text-3xl">The first client had been carrying a heavy workload</h2>
    <p className="mb-5">My reading of the first chart was that he was under considerable pressure at work. He had quietly taken on a great deal. I was concerned about what keeping up that pace might mean for his health over time.</p>
    <p className="mb-5">My assessment at the time was that the new role would be considerably less demanding.</p>
    <p className="mb-5">Alongside pay and seniority, I felt one question deserved his attention.</p>
    <p className="my-7 font-serif text-2xl leading-relaxed text-[#654920]">Would you want to work at this pace for another three years? Could you keep it up?</p>
    <p className="mb-5">Your payslip tells you what you earn each month. It leaves out the evenings and weekends you give up to earn it. Those count, too.</p>
    <h2 className="mb-5 mt-12 font-serif text-2xl font-semibold leading-snug md:text-3xl">The second client had a supportive manager and was unhappy at work</h2>
    <p className="mb-5">Two things stood out in the second chart. His work was demanding, and his manager looked out for him. Yet he took little pleasure in the job itself.</p>
    <p className="mb-5">You can be grateful to a manager and still want to leave the role. There is room for both feelings.</p>
    <p className="mb-5">A date also stood out in this reading.</p>
    <p className="my-7 font-serif text-2xl leading-relaxed text-[#654920]">My prediction was that he would leave his current employer after 6 April 2027.</p>
    <p className="mb-5">I made that prediction during the consultation on 19 December. It remains unverified at the time of writing.</p>
    <h2 className="mb-5 mt-12 font-serif text-2xl font-semibold leading-snug md:text-3xl">The same question, two different concerns</h2>
    <p className="mb-5">The first consultation made me think about the personal cost of holding on to a stable job. The second reminded me how easily gratitude to a good manager can become tangled up with the question of whether you still enjoy the work.</p>
    <p className="mb-5">Both clients told me the conversations had helped things fall into place. One later sent me this message on WhatsApp.</p>
    <blockquote className="my-7 border-l-4 border-[#BA9655] bg-[#14251F] p-6 text-[#FAF6EA]">
     <p lang="en" className="font-serif text-2xl">“It was quite an insightful session.”</p>
     
     <footer className="mt-3 text-sm text-[#E2C48A]">Excerpt from one client’s WhatsApp message</footer>
    </blockquote>
    <p>Both clients later told me they had a clearer sense of direction and had noticed risks they had previously overlooked.</p>
    <p className="mt-5">After 18 years of practising Qimen Dunjia, messages like this still mean a great deal to me.</p>
    <p className="mt-5">I often feel that a Qimen reading can do more than help someone see a way forward. At times, there is a kind of healing in that conversation.</p>
    <p className="mt-5">When you’re walking in the dark, the hardest part is wondering whether there’s still a path ahead. A single lamp, even one that lights only the next few steps, can steady you.</p>
    <p className="my-8 border-l-2 border-[#B28F52] pl-5 font-serif text-xl leading-9 text-[#123629]">When someone feels lost, I hope I can light that lamp for them. I want them to see a way forward, to feel hopeful about the future again and, in their darkest moments, even to find the courage to keep living.</p>
    <p className="mt-7 font-serif text-xl">Huang Qiming · Founder of Qimen Strategy</p>
    <p className="mt-2 text-base">Qimen Dunjia Instructor, Feng Shui & Decision Consultant</p>
    <aside className="mt-12 border-t border-[#C8B893] pt-6">
     <p>Have an offer but still unsure whether to take it? Bring the details of both roles to a one-to-one Qimen Dunjia consultation. We’ll compare your prospects if you stay with the workload, job security and less obvious risks of the new role.</p>
     <div className="mt-5 flex flex-wrap items-center gap-5 text-base">
      <a className="bg-[#14251F] px-5 py-3 text-white" data-conversion="career_case_whatsapp" href="https://wa.me/6589418791?text=Hello%2C%20I%E2%80%99d%20like%20to%20make%20an%20enquiry.">Book a career consultation</a>
      <Link className="underline underline-offset-4" href="/en/personal-advisory">Explore Qimen consultations</Link>
     </div>
    </aside>
   </article>
  </main>
  <Footer />
 </FixedLanguageProvider>;
}
