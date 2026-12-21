import { Playfair_Display, Inter } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { locales, hasLocale, getDictionary } from "../../lib/i18n";
import { siteConfig } from "../../lib/config";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import SmoothScroll from "../../components/SmoothScroll";
import JsonLd from "../../components/JsonLd";
import FaviconAnimator from "../../components/FaviconAnimator";
import BottomNav from "../../components/BottomNav";
import CookieConsent from "../../components/CookieConsent";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const viewport = { viewportFit: "cover", themeColor: "#0a0a0a" };

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    metadataBase: new URL(siteConfig.url),
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      canonical: `/${lang}`,
      languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}`])), "x-default": "/fr" },
    },
    icons: { icon: "/icon.png", apple: "/apple-touch-icon.png" },
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      type: "website",
      siteName: "BE HERITAGE",
      url: `/${lang}`,
      locale: { fr: "fr_FR", en: "en_US", es: "es_ES" }[lang],
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "BE HERITAGE - Marrakech" }],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: ["/og.jpg"],
    },
  };
}

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <html lang={lang} className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-white text-ink font-sans antialiased max-md:pb-16">
        <JsonLd />
        <FaviconAnimator />
        <SmoothScroll />
        <Header lang={lang} dict={dict} />
        {children}
        <Footer dict={dict} lang={lang} />
        <BottomNav lang={lang} nav={dict.nav} message={dict.contact.general} />
        <CookieConsent lang={lang} />
      </body>
    </html>
  );
}
