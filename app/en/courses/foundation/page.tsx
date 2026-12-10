import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import FoundationOverview from "@/components/foundation-overview";
import { FixedLanguageProvider } from "@/contexts/language-context";

export const metadata: Metadata = {
  title: "Qi Men Dun Jia Foundation Course Singapore | Qiming Dunjia",
  description: "Two-day beginner Qi Men Dun Jia course with Huang Qiming in Singapore. Learn the Nine Palaces, Eight Doors, Nine Stars and Eight Deities with 21 days of follow-up practice.",
  alternates: { canonical: "https://www.qmfeng.com/en/courses/foundation", languages: { "zh-SG": "https://www.qmfeng.com/zh/courses/foundation", "en-SG": "https://www.qmfeng.com/en/courses/foundation" } },
};

export default function FoundationPage() {
  return <FixedLanguageProvider lang="en">
    <div className="min-h-screen bg-[#F5F2EC] text-[#202124]">
      <Navbar />
      <main id="main-content">
        <section className="bg-[#202124] px-6 pb-12 pt-28 text-[#F5F2EC] sm:px-12">
          <div className="mx-auto max-w-5xl">
            <p className="text-sm tracking-widest text-[#E0C89C]">QIMING DUNJIA · SINGAPORE</p>
            <h1 className="mt-5 font-serif text-4xl leading-tight md:text-6xl">Qi Men Dun Jia Foundation Course in Singapore</h1>
            <p className="mt-5 max-w-2xl leading-7">Two-day beginner Qi Men Dun Jia course with Huang Qiming in Singapore. Learn the Nine Palaces, Eight Doors, Nine Stars and Eight Deities with 21 days of follow-up practice.</p>
            <a href={"https://wa.me/6589418791?text="+encodeURIComponent("Hello, I would like to enquire about the Qi Men Dun Jia Foundation Course in Singapore. Could you share the next intake dates, teaching language and enrolment details?")} target="_blank" rel="noopener noreferrer" data-conversion="course_enquiry" data-course-level-id="foundation" data-course-placement="hero" className="mt-6 mr-3 inline-flex min-h-12 items-center bg-[#B9A37A] px-5 font-semibold text-[#202124]">Ask about the next intake on WhatsApp</a>
            <a href="#foundation-overview" className="mt-6 inline-flex min-h-12 items-center border border-[#B9A37A] px-5 font-semibold text-[#F5F2EC]">Course details and enquiries</a>
          </div>
        </section>
        <FoundationOverview onCoursePage />
        <section className="mx-auto max-w-5xl px-6 py-12">
          <h2 className="font-serif text-3xl">What you will study</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <article className="border-t border-[#B9A37A] pt-4"><h3 className="text-lg font-semibold">Yin-Yang, Five Elements and Nine Palaces</h3><p className="mt-2 leading-7">Understand the basic relationships of stems, branches and trigrams.</p></article>
<article className="border-t border-[#B9A37A] pt-4"><h3 className="text-lg font-semibold">Eight Doors, Nine Stars and Eight Deities</h3><p className="mt-2 leading-7">Explore traditional symbolic meanings and combinations.</p></article>
<article className="border-t border-[#B9A37A] pt-4"><h3 className="text-lg font-semibold">Chart construction and reading</h3><p className="mt-2 leading-7">Introduction to time-based chart construction and single-palace interpretation.</p></article>
<article className="border-t border-[#B9A37A] pt-4"><h3 className="text-lg font-semibold">Case practice</h3><p className="mt-2 leading-7">Practise interpreting work and partnership cases; predictive outcomes are not guaranteed.</p></article>
          </div>
          <Link href="/en/courses" className="mt-8 inline-flex border-b border-[#B9A37A] py-3 font-semibold">Explore the four-level course pathway</Link>
        </section>
      </main>
      <Footer />
    </div>
  </FixedLanguageProvider>;
}
