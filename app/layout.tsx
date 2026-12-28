import StickyWhatsApp from '@/components/sticky-whatsapp';
import { DocumentLanguage } from "@/components/document-language";
import type { Metadata } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import SiteStructuredData from "@/components/site-structured-data";
import WhatsAppConversionTracker from "@/components/whatsapp-conversion-tracker";
import "./globals.css";

const openAiAdsPixelInit = [
  '(function(w,d,s,u){if(w.oaiq)return;var q=function(){q.q.push(arguments)};q.q=[];w.oaiq=q;var j=d.createElement(s);j.async=1;j.src=u;var f=d.getElementsByTagName(s)[0];f.parentNode.insertBefore(j,f)})(window,document,"script","https://bzrcdn.openai.com/sdk/oaiq.min.js");',
  'oaiq("init",{pixelId:"Etg829rh4oDyxewp7qa3gn"});',
].join("\n");

const googleTagInit = `(function () {
  // Prevent preview, staging and local environments from sending Google Analytics
  // or Google Ads events to the live site's measurement destinations.
  if (window.location.protocol !== "https:" ||
      !["www.qmfeng.com", "qmfeng.com"].includes(window.location.hostname)) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", "AW-17926881970");
  window.gtag("config", "G-D2Y8103TK2");
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=AW-17926881970";
  document.head.appendChild(script);
})();`;

const OG_IMAGE =
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/21801776239127_.pic_hd.jpg-EkcBpRqOTKcVaoZhsifm0L0hrfZ9uJ.png";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.qmfeng.com"),
  title: {
    default: "Commercial Feng Shui Singapore | Qimen Strategy Feng Shui — Feng Shui + Qimen + BaZi",
    template: "%s",
  },
  description:
    "Qimen Strategy Feng Shui offers commercial, office and residential Feng Shui in Singapore, using the Qimen Strategy Feng Shui approach, integrating Qimen Dunjia, on-site assessment and BaZi.",
  authors: [{ name: "Huang Qiming" }],
  openGraph: {
    title: "Commercial Feng Shui Singapore | Qimen Strategy Feng Shui — Feng Shui + Qimen + BaZi",
    description:
      "Qimen Strategy Feng Shui offers commercial, office and residential Feng Shui in Singapore, using the Qimen Strategy Feng Shui approach, integrating Qimen Dunjia, on-site assessment and BaZi.",
    siteName: "Qimen Strategy Feng Shui｜启明遁甲",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Qimen Strategy Feng Shui Singapore",
      },
    ],
    locale: "en_SG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Commercial Feng Shui Singapore | Qimen Strategy Feng Shui — Feng Shui + Qimen + BaZi",
    description:
      "Qimen Strategy Feng Shui offers commercial, office and residential Feng Shui in Singapore, using the Qimen Strategy Feng Shui approach, integrating Qimen Dunjia, on-site assessment and BaZi.",
    images: [OG_IMAGE],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/icon-light-32x32.png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark-32x32.png", media: "(prefers-color-scheme: dark)" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <DocumentLanguage>
      <body className="font-sans antialiased">
        <Script id="openai-ads-pixel" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: openAiAdsPixelInit }} />
        <Script id="google-tag-init" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: googleTagInit }} />
        <SiteStructuredData />
        <WhatsAppConversionTracker />
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
        <StickyWhatsApp />
      </body>
    </DocumentLanguage>
  );
}
