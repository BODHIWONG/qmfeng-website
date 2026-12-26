import type { Metadata } from "next";
import { LanguageProvider } from "@/contexts/language-context";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import FloatingActions from "@/components/floating-actions";
import FounderProfileContent from "@/components/founder-profile-content";

export const metadata: Metadata = {
  title: "Huang Qiming | Qimen Dunjia Instructor, Feng Shui & Decision Consultant",
  description: "Huang Qiming, founder of Qimen Strategy Feng Shui, brings 18 years of Qimen Dunjia practice to his classes, decision consultations and Feng Shui work in Singapore.",
  alternates: {
    canonical: "https://www.qmfeng.com/founder",
  },
  openGraph: {
    title: "Huang Qiming | Qimen Dunjia Instructor, Feng Shui & Decision Consultant",
    description: "Huang Qiming, founder of Qimen Strategy Feng Shui, brings 18 years of Qimen Dunjia practice to his classes, decision consultations and Feng Shui work in Singapore.",
    url: "https://www.qmfeng.com/founder",
    type: "profile",
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: "Huang Qiming",
    alternateName: ["黄启明"],
    jobTitle: "Qimen Dunjia Instructor, Feng Shui & Decision Consultant",
    description: "Huang Qiming, founder of Qimen Strategy Feng Shui, brings 18 years of Qimen Dunjia practice to his classes, decision consultations and Feng Shui work in Singapore.",
    worksFor: {
      "@id": "https://www.qmfeng.com/#organization",
    },
    image: "https://www.qmfeng.com/images/master-study-luopan.jpg",
    url: "https://www.qmfeng.com/founder",
  },
};

export default function FounderPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, "\\u003c") }}
      />
      <LanguageProvider>
        <div className="min-h-screen bg-[#202124]">
          <Navbar />
          <FounderProfileContent />
          <Footer />
          <FloatingActions />
        </div>
      </LanguageProvider>
    </>
  );
}
