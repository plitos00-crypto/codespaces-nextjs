export default function Footer({ dict }) {
  return (
    <footer className="border-t border-champagne/20 bg-ink px-6 py-10 text-center text-sm text-white/60">
      <p className="font-display text-lg text-champagne">BE HERITAGE</p>
      <p className="mt-1">{dict.footer.tagline}</p>
      <p className="mt-4 text-xs">© {new Date().getFullYear()} BE HERITAGE. {dict.footer.rights}</p>
    </footer>
  );
}
