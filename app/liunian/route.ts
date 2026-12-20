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
  const message = english
    ? "Hi Master Huang, I'd like to book the S$168 2027 Annual BaZi Consultation. What times are available?"
    : "您好，黄启明老师，我想预约2027年S$168八字流年咨询，请问有哪些时间可以预约？";
  const destination = new URL("https://wa.me/6589418791");
  destination.searchParams.set("text", message + (label ? "\n来源 / Source: " + label : ""));
  const response = NextResponse.redirect(destination, 307);
  response.headers.set("Cache-Control", "no-store");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}
