"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function LanguageSwitcher({ lang, locales }) {
  const pathname = usePathname();
  const rest = pathname.split("/").slice(2).join("/");

  return (
    <nav aria-label="Language" className="flex items-center gap-3 text-xs tracking-widest">
      {locales.map((l) => (
        <Link
          key={l}
          href={`/${l}${rest ? `/${rest}` : ""}`}
          hrefLang={l}
          aria-current={l === lang ? "true" : undefined}
          className={l === lang ? "font-semibold text-bordeaux" : "text-ink/50 hover:text-bordeaux"}
        >
          {l.toUpperCase()}
        </Link>
      ))}
    </nav>
  );
}
