const locales = ["fr", "en", "es"];

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/") {
      const header = request.headers.get("accept-language") || "";
      const prefs = header
        .split(",")
        .map((part) => {
          const [tag, q] = part.trim().split(";q=");
          return { lang: tag.toLowerCase().split("-")[0], q: q ? parseFloat(q) : 1 };
        })
        .filter((p) => p.q > 0)
        .sort((a, b) => b.q - a.q);
      const found = prefs.find((p) => locales.includes(p.lang));
      return new Response(null, {
        status: 307,
        headers: {
          Location: new URL(`/${found ? found.lang : "fr"}`, request.url).toString(),
          Vary: "Accept-Language",
          "Cache-Control": "no-store",
        },
      });
    }
    return env.ASSETS.fetch(request);
  },
};
