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
  if (label) console.info("WhatsApp referral", label, english ? "en" : "zh");
  const service = params.get("service");
  const message = service === "detailed"
    ? (english
      ? "Hello Master Qiming, I would like to book the Detailed BaZi Consultation (S$488). Could you confirm the scope and available appointments?"
      : "您好黄老师，我想预约八字命理详批（S$488），请问服务范围及可预约时间？")
    : service === "combined"
      ? (english
        ? "Hello Master Qiming, I would like to book the Combined BaZi and Qimen Consultation (S$698). Could you confirm the scope and available appointments?"
        : "您好黄老师，我想预约八字与奇门合参咨询（S$698），请问服务范围及可预约时间？")
      : (english
        ? "Hello Master Qiming, I would like to book the 2027 Annual BaZi Consultation (S$288). Could you confirm the scope and available appointments?"
        : "您好黄老师，我想预约2027丁未年八字流年咨询（S$288），请问服务范围及可预约时间？");
  const destination = new URL("https://wa.me/6589418791");
  destination.searchParams.set("text", message);
  const response = NextResponse.redirect(destination, 307);
  response.headers.set("Cache-Control", "no-store");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}
