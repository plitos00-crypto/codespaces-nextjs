import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "BE HERITAGE | Lifestyle Management & Luxury Travel in Marrakech",
  description:
    "Private jets, Sahara VIP trips, luxury car rental, chauffeurs, 5-star hotels, events and concierge services in Marrakech.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-white text-ink font-sans antialiased">{children}</body>
    </html>
  );
}
