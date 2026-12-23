import type { Metadata } from "next";
import CaseStudiesPage from "@/app/case-studies/page";
import { FixedLanguageProvider } from "@/contexts/language-context";
export const metadata: Metadata = { title: "Qimen and Feng Shui Case Studies | Qimen Strategy Feng Shui", description: "Explore career decisions, business choices and corporate Feng Shui projects in Singapore with Huang Qiming.", alternates: { canonical: "https://www.qmfeng.com/en/case-studies", languages: { "en-SG": "https://www.qmfeng.com/en/case-studies", "zh-SG": "https://www.qmfeng.com/zh/case-studies" } } };
export default function LocalizedCaseStudies(){return <FixedLanguageProvider lang="en"><CaseStudiesPage /></FixedLanguageProvider>;}
