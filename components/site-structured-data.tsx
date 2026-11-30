export default function SiteStructuredData() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://www.qmfeng.com/#organization",
    name: "Qiming Dunjia｜启明遁甲",
    alternateName: [
      "启明遁甲",
      "Qimen Strategy Singapore",
      "Qimen Strategy Strategic Decision Advisory",
      "Qi Men Dun Jia Decision Advisory",
    ],
    legalName: "QIMING FENG SHUI WISDOM PTE. LTD.",
    url: "https://www.qmfeng.com",
    telephone: "+65 8941 8791",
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
      jobTitle: "Founder, Qiming Dunjia · Strategic Decision Advisor",
      url: "https://www.qmfeng.com/founder",
    },
    description:
      "Singapore-based Qiming Dunjia offers Qimen Dunjia decision advisory for individuals and businesses, and residential and commercial Feng Shui planning.",
    knowsAbout: [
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
    name: "Qiming Dunjia Singapore｜启明遁甲",
    alternateName: ["启明遁甲", "Qimen Strategy", "Qimen Strategy Singapore"],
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
