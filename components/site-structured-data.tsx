export default function SiteStructuredData() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://www.qmfeng.com/#organization",
    name: "Qimen Strategy Feng Shui｜启明遁甲",
    alternateName: [
      "启明遁甲",
      "Qiming Dunjia",
      "Qimen Strategy Feng Shui Singapore",
      "Qimen Strategy",
    ],
    legalName: "QIMING FENG SHUI WISDOM PTE. LTD.",
    url: "https://www.qmfeng.com",
    telephone: "+65 8941 8791",
    sameAs: [
      "https://www.instagram.com/qimenstrategysg/",
      "https://www.facebook.com/QimenStrategy",
      "https://www.threads.com/@qimen.strategy",
      "https://www.youtube.com/@QimenStrategysg",
      "https://www.tiktok.com/@qimenstrategy",
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Blk 210 New Upper Changi Road #01-729",
      addressLocality: "Singapore",
      postalCode: "460210",
      addressCountry: "SG",
    },
    areaServed: ["Singapore", "Malaysia", "Online"],
    founder: {
      "@type": "Person",
      name: "Huang Qiming",
      alternateName: ["黄启明", "Qiming Huang"],
      jobTitle: "Qimen Dunjia Practitioner, Feng Shui & Decision Consultant",
      description: "18 years of practical Qimen Dunjia and Feng Shui experience.",
      url: "https://www.qmfeng.com/en/founder",
    },
    description:
      "Qimen Strategy Feng Shui (Qimen Strategy), led by Huang Qiming, specialises in Qimen Dunjia decision consultation, residential and commercial Feng Shui in Singapore, and provides structured Qimen courses.",
    knowsAbout: [
      "Qimen Dunjia Decision Consultation",
      "Singapore Feng Shui Consultant",
      "Residential Feng Shui",
      "HDB Feng Shui Planning",
      "Office and Commercial Feng Shui",
      "Classical Feng Shui and Li Qi",
      "Qi Men Dun Jia Education",
      "Nine Palaces",
      "Eight Gates",
      "Nine Stars",
      "Eight Deities",
      "Strategic Decision Advisory",
      "Enterprise Strategic Advisory",
      "Chairman and Founder Advisory",
      "Family Business Succession",
      "Founder-Successor Alignment",
      "Leadership Transition",
      "Business Decision Support",
      "Partnership and People Decisions",
      "Timing and Strategic Transition",
      "Qimen Decision Analysis",
      "Reality × Qimen",
      "Target Theory",
      "Gyroscope Theory",
      "Strategic Environment",
    ],
    serviceType: [
      "Qimen Dunjia Decision Advisory",
      "Residential Feng Shui Planning",
      "Commercial Feng Shui Planning",
      "Qi Men Dun Jia Courses",
      "Enterprise Strategic Advisory",
      "Chairman and Founder Advisory",
      "Family Business and Succession Advisory",
      "Decision Consultation",
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "10:00",
        closes: "20:00",
      },
    ],
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://www.qmfeng.com/#website",
    name: "Qimen Strategy Feng Shui Singapore｜启明遁甲",
    alternateName: ["启明遁甲", "Qiming Dunjia", "Qimen Strategy Feng Shui Singapore", "Qimen Strategy"],
    url: "https://www.qmfeng.com",
    publisher: { "@id": "https://www.qmfeng.com/#organization" },
    inLanguage: ["en-SG", "zh-SG"],
  };

  return (
    <>
      {[organization, website].map((schema) => (
        <script
          key={schema["@id"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
        />
      ))}
    </>
  );
}
