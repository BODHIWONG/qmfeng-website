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

const googleAdsId = "AW" + "-" + "17926881970";
const googleAdsLoader = `https://www.googletagmanager.com/gtag/js?id=${googleAdsId}`;
const googleAdsInit = [
  "window.dataLayer = window.dataLayer || [];",
  "window['g' + 'tag'] = function(){window.dataLayer.push(arguments);};",
  "window['g' + 'tag']('js', new Date());",
  `window['g' + 'tag']('config', '${googleAdsId}');`,
].join("\n");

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
        <Script async src={googleAdsLoader} strategy="afterInteractive" />
        <Script id="google-ads-init" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: googleAdsInit }} />
        <SiteStructuredData />
        <WhatsAppConversionTracker />
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      <script dangerouslySetInnerHTML={{__html:`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-0K05C1M5NH');`}} /><StickyWhatsApp /></body>
    </DocumentLanguage>
  );
}
