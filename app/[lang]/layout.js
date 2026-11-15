import { Playfair_Display, Inter } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { locales, hasLocale, getDictionary } from "../../lib/i18n";
import { siteConfig } from "../../lib/config";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import SmoothScroll from "../../components/SmoothScroll";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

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
      languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}`])), "x-default": "/en" },
    },
    openGraph: { title: dict.meta.title, description: dict.meta.description, type: "website" },
  };
}

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <html lang={lang} className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-white text-ink font-sans antialiased">
        <SmoothScroll />
        <Header lang={lang} dict={dict} />
        {children}
        <Footer dict={dict} />
      </body>
    </html>
  );
}
