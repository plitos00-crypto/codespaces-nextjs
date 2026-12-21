"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

const GTM_ID = "GTM-59ZNX5W9";
const KEY = "be-cookie-consent";

const T = {
  fr: { text: "Nous utilisons des cookies de mesure d’audience pour améliorer le site. Vous pouvez accepter ou refuser.", accept: "Accepter", refuse: "Refuser" },
  en: { text: "We use analytics cookies to improve the site. You can accept or decline.", accept: "Accept", refuse: "Decline" },
  es: { text: "Usamos cookies de analítica para mejorar el sitio. Puede aceptar o rechazar.", accept: "Aceptar", refuse: "Rechazar" },
};

export default function CookieConsent({ lang }) {
  const [choice, setChoice] = useState(null);
  const [ready, setReady] = useState(false);
  const t = T[lang] || T.en;

  useEffect(() => {
    try {
      setChoice(localStorage.getItem(KEY));
    } catch (e) {}
    setReady(true);
  }, []);

  const save = (v) => {
    try {
      localStorage.setItem(KEY, v);
    } catch (e) {}
    setChoice(v);
  };

  return (
    <>
      {choice === "yes" ? (
        <Script id="gtm" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=document.getElementsByTagName('script')[0],j=document.createElement('script');j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';f.parentNode.insertBefore(j,f);`}
        </Script>
      ) : null}
      {ready && !choice ? (
        <div role="dialog" aria-live="polite" className="fixed inset-x-0 bottom-0 z-[60] border-t border-champagne/30 bg-ink/95 px-6 py-5 text-white backdrop-blur-md max-md:bottom-16">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="text-sm leading-relaxed text-white/80">{t.text}</p>
            <div className="flex shrink-0 gap-3">
              <button type="button" onClick={() => save("no")} className="min-h-11 border border-champagne/50 px-6 text-[11px] font-medium uppercase tracking-[0.2em] text-champagne transition-colors hover:bg-champagne hover:text-ink">{t.refuse}</button>
              <button type="button" onClick={() => save("yes")} className="min-h-11 bg-champagne px-6 text-[11px] font-medium uppercase tracking-[0.2em] text-ink transition-colors hover:bg-white">{t.accept}</button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}