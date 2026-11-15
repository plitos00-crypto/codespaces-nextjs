import { NextResponse } from "next/server";

const locales = ["fr", "en", "es"];
const defaultLocale = "fr";
// true: لغة متصفح الزائر أولاً، والفرنسية إن لم تُدعم. false: الجميع يفتحون بالفرنسية.
const autoDetect = true;

function getLocale(request) {
  if (!autoDetect) return defaultLocale;
  const header = request.headers.get("accept-language") || "";
  const prefs = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.toLowerCase().split("-")[0], q: q ? parseFloat(q) : 1 };
    })
    .filter((p) => p.q > 0)
    .sort((a, b) => b.q - a.q);
  for (const p of prefs) {
    if (locales.includes(p.lang)) return p.lang;
  }
  return defaultLocale;
}

export function proxy(request) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`)
  );
  if (hasLocale) return;

  request.nextUrl.pathname = `/${getLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
