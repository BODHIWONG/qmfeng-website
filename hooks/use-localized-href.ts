"use client";

import { usePathname } from "next/navigation";

const LOCALIZED_PATHS = new Set([
  "/",
  "/personal-advisory",
  "/bazi-consultation",
  "/decision",
  "/relationship-clarity-reading-singapore",
  "/enterprise-strategic-advisory",
  "/commercial-feng-shui",
  "/feng-shui-planning",
  "/hdb-mop-home-selection-2027",
  "/chairman-founder-advisory",
  "/family-business-succession",
  "/academy/eight-gates",
  "/academy/nine-stars",
  "/academy/eight-deities",
  "/courses",
  "/courses/foundation",
  "/academy",
  "/case-studies","/case-studies/stay-or-change-jobs",
  "/insights",
  "/zodiac-2027",
  "/zodiac-2027/rabbit",
  "/zodiac-2027/rat",
  "/zodiac-2027/ox",
  "/zodiac-2027/tiger",
  "/zodiac-2027/dragon",
  "/zodiac-2027/snake",
  "/zodiac-2027/horse",
  "/zodiac-2027/goat",
  "/zodiac-2027/monkey",
  "/zodiac-2027/rooster",
  "/zodiac-2027/dog",
  "/zodiac-2027/pig",
  "/founder",
  "/contact",
  "/contact-success",
  "/feng-shui-lab",
]);

export function useLocalizedHref() {
  const pathname = usePathname();
  const locale = pathname.startsWith("/zh") ? "zh" : pathname.startsWith("/en") ? "en" : null;

  return (href: string) => {
    if (locale === "en" && href === "/study.html") return "/study.html?lang=en";
    if (!locale || !href.startsWith("/") || href.startsWith("/course-registration")) return href;

    const [pathPart, hashPart] = href.split("#");
    if (!LOCALIZED_PATHS.has(pathPart || "/")) return href;

    const localizedPath = pathPart === "/" ? `/${locale}` : `/${locale}${pathPart}`;
    return hashPart ? `${localizedPath}#${hashPart}` : localizedPath;
  };
}
