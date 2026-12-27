import { NextRequest, NextResponse } from "next/server";

const sources: Record<string, string> = {
  fb: "Facebook", ig: "Instagram", tt: "TikTok", yt: "YouTube",
  th: "Threads", xhs: "小红书", shop: "Store QR", web: "Website",
  bni: "BNI", google: "Google",
};

export function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const source = params.get("src") || "";
  const label = Object.prototype.hasOwnProperty.call(sources, source) ? sources[source] : "";
  const english = params.get("lang") === "en";
  if (label) console.info("WhatsApp referral 企业风水", label, english ? "en" : "zh");
  const message = english ? "Hello Master Qiming, I would like to enquire about corporate / office Feng Shui (from S$888). Could you confirm the fee and available appointments?" : "您好黄老师，我想咨询企业／办公室风水（S$888起），请问具体收费及可预约时间？";
  const destination = new URL("https://wa.me/6589418791");
  destination.searchParams.set("text", message);
  const response = NextResponse.redirect(destination, 307);
  response.headers.set("Cache-Control", "no-store");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}
