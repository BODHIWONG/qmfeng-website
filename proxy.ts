import { NextRequest, NextResponse } from "next/server";

// Repair copied short URLs with trailing punctuation or copied Chinese annotations only. Never turn an
// unrelated invalid URL into a soft 404 or change its destination.
export function proxy(request: NextRequest) {
  let pathname: string;
  try { pathname = decodeURIComponent(request.nextUrl.pathname); }
  catch { return NextResponse.next(); }
  const match = /^\/(liunian|qiye|jujia|qimen)(?:[。．，、！？；：.!?,;:）)]+|[（，；][^/\\?#]{1,240})\/?$/.exec(pathname);
  if (!match) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = "/" + match[1];
  const response = NextResponse.redirect(url, 307);
  response.headers.set("Cache-Control", "no-store");
  return response;
}
export const config = { matcher: ["/((?:liunian|qiye|jujia|qimen).*)"] };
