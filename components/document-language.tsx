"use client";

import { usePathname } from "next/navigation";

// Keep static rendering and set the language before hydration on localized routes.
export function DocumentLanguage({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const chinese = /^\/zh(?:\/|$)/.test(path);
  return <html lang={chinese ? "zh-SG" : "en-SG"} className="bg-background">{children}</html>;
}
