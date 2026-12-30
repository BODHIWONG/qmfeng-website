import { NextRequest, NextResponse } from "next/server";

const SOURCES = new Set(["fb", "ig", "tt", "yt", "th", "xhs", "shop", "web", "bni", "google"]);

// A short-link visit is not an enquiry. Land on the full localized service
// page so its normal, user-initiated WhatsApp CTA can record contact intent.
export function campaignLanding(request: NextRequest, service: "commercial-feng-shui" | "feng-shui-planning" | "personal-advisory") {
  const params = request.nextUrl.searchParams;
  const source = params.get("src") || "";
  const lang = params.get("lang") === "en" ? "en" : "zh";
  const landing = request.nextUrl.clone();
  landing.pathname = `/${lang}/${service}`;
  // Preserve the complete query, including duplicate and custom parameters.
  if (SOURCES.has(source) && source !== "web" && !landing.searchParams.has("utm_source")) {
    landing.searchParams.set("utm_source", source);
  }
  const response = NextResponse.redirect(landing, 307);
  response.headers.set("Cache-Control", "no-store");
  return response;
}
