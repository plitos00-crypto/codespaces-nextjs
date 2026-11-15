import Image from "next/image";
import logo from "../lib/logo.json";

export default function Footer({ dict }) {
  return (
    <footer className="border-t border-champagne/20 bg-ink px-6 py-10 text-center text-sm text-white/60">
      <Image src={logo.src} alt="BE HERITAGE" width={logo.width} height={logo.height} sizes="160px" className="mx-auto h-20 w-auto" />
      <p className="mt-1">{dict.footer.tagline}</p>
      <p className="mt-4 text-xs">© {new Date().getFullYear()} BE HERITAGE. {dict.footer.rights}</p>
    </footer>
  );
}
