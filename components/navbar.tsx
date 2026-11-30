"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useLanguage } from "@/contexts/language-context";

const LOCALIZED_PATHS = new Set([
  "/",
  "/enterprise-strategic-advisory",
  "/commercial-feng-shui",
  "/feng-shui-planning",
  "/family-business-succession",
  "/chairman-founder-advisory",
  "/personal-advisory",
  "/case-studies",
  "/insights",
  "/founder",
]);

const links = [
  { href: "/personal-advisory", zh: "奇门决策", en: "Qimen Decisions" },
  { href: "/feng-shui-planning", zh: "风水布局", en: "Feng Shui Planning" },
  { href: "/case-studies", zh: "企业案例", en: "Case Studies" },
  { href: "/insights", zh: "洞察", en: "Insights" },
  { href: "/founder", zh: "关于启明", en: "About" },
];

function stripLocale(pathname: string) {
  const stripped = pathname.replace(/^\/(en|zh)(?=\/|$)/, "");
  return stripped || "/";
}

function BrandMark({ light }: { light: boolean }) {
  return (
    <div className={`grid h-9 w-9 shrink-0 sm:h-10 sm:w-10 grid-cols-3 gap-[2px] border p-[5px] ${light ? "border-[#B9A37A]/55" : "border-[#6B5A40]/55"}`} aria-hidden="true">
      {Array.from({ length: 9 }).map((_, index) => (
        <span key={index} className={index === 4 ? "bg-[#B9A37A]" : light ? "bg-white/18" : "bg-[#202124]/16"} />
      ))}
    </div>
  );
}

export default function Navbar() {
  const { lang, setLang } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const routeLocale = pathname.startsWith("/zh") ? "zh" : pathname.startsWith("/en") ? "en" : null;
  const currentBasePath = stripLocale(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const localizeHref = (href: string) => {
    if (!routeLocale || !LOCALIZED_PATHS.has(href)) return href;
    return href === "/" ? `/${routeLocale}` : `/${routeLocale}${href}`;
  };

  const toggleLanguage = () => {
    const next = lang === "zh" ? "en" : "zh";
    if (LOCALIZED_PATHS.has(currentBasePath)) {
      router.push(currentBasePath === "/" ? `/${next}` : `/${next}${currentBasePath}`);
    } else {
      setLang(next);
    }
  };

  return (
    <nav className={`fixed top-0 z-50 w-full border-b transition-all ${scrolled ? "border-[#B9A37A]/25 bg-[#202124]/95 backdrop-blur-md" : "border-[#DAD6CE] bg-[#F5F2EC]/95 backdrop-blur-md"}`}>
      <div className="container flex items-center justify-between py-3 md:py-4">
        <Link href={localizeHref("/")} className="flex min-w-0 items-center gap-2 sm:gap-3" aria-label="Qimen Strategy home">
          <BrandMark light={scrolled} />
          <div>
            <div className={`text-xs sm:text-sm font-semibold tracking-[0.08em] ${scrolled ? "text-white" : "text-[#202124]"}`}>启明遁甲 · QIMING DUNJIA</div>
            <div className={`mt-1 hidden text-[0.62rem] tracking-[0.1em] sm:block ${scrolled ? "text-[#C9B58D]" : "text-[#6B5A40]"}`}>{lang === "zh" ? "奇门决策 · 风水空间规划" : "DECISION ADVISORY · FENG SHUI PLANNING"}</div>
          </div>
        </Link>

        <div className="hidden items-center gap-5 xl:flex">
          <Link href={localizeHref("/")} className={`text-sm ${scrolled ? "text-[#F5F2EC] hover:text-[#C9B58D]" : "text-[#202124] hover:text-[#6B5A40]"}`}>{lang === "zh" ? "首页" : "Home"}</Link>
          {links.map((item) => (
            <Link key={item.href} href={localizeHref(item.href)} className={`text-sm ${scrolled ? "text-white/78 hover:text-[#DAD6CE]" : "text-[#202124]/75 hover:text-[#6B5A40]"}`}>
              {lang === "zh" ? item.zh : item.en}
            </Link>
          ))}

          <button onClick={toggleLanguage} className={`border px-3 py-2 text-xs font-semibold tracking-[0.14em] ${scrolled ? "border-white/20 text-white/75" : "border-[#9B9180]/60 text-[#55534F]"}`}>{lang === "zh" ? "EN" : "中文"}</button>
          <a href="https://wa.me/6589418791" target="_blank" rel="noopener noreferrer" className={`px-5 py-3 text-xs font-semibold tracking-[0.06em] transition-colors ${scrolled ? "bg-[#B9A37A] text-[#202124] hover:bg-[#DAD6CE]" : "bg-[#202124] text-[#F5F2EC] hover:bg-[#34483F]"}`}>
            {lang === "zh" ? "预约初步沟通" : "Arrange a Conversation"}
          </a>
        </div>

        <div className="flex items-center gap-3 xl:hidden">
          <button onClick={toggleLanguage} className={`border px-2.5 py-1.5 text-xs ${scrolled ? "border-white/20 text-white" : "border-[#9B9180]/60 text-[#55534F]"}`}>{lang === "zh" ? "EN" : "中"}</button>
          <button onClick={() => setIsOpen(!isOpen)} className={scrolled ? "text-white" : "text-[#202124]"} aria-expanded={isOpen} aria-label={isOpen ? "Close menu" : "Open menu"}>{isOpen ? <X size={24} /> : <Menu size={24} />}</button>
        </div>
      </div>

      {isOpen && (
        <div className="max-h-[75vh] overflow-y-auto border-t border-[#B9A37A]/25 bg-[#202124] px-6 pb-6 xl:hidden">
          {[{ href: "/", zh: "首页", en: "Home" }, ...links].map((item) => (
            <Link key={item.href} href={localizeHref(item.href)} onClick={() => setIsOpen(false)} className="block border-b border-white/10 py-4 text-sm text-white/85">
              {lang === "zh" ? item.zh : item.en}
            </Link>
          ))}
          <a href="https://wa.me/6589418791" target="_blank" rel="noopener noreferrer" onClick={() => setIsOpen(false)} className="mt-5 block bg-[#B9A37A] px-5 py-4 text-center text-sm font-semibold text-[#202124]">
            {lang === "zh" ? "预约初步沟通" : "Arrange a Conversation"}
          </a>
        </div>
      )}
    </nav>
  );
}
