import { whatsappLink } from "../lib/config";

const styles = {
  primary: "bg-champagne text-ink hover:bg-champagne-light",
  dark: "bg-bordeaux text-white hover:bg-bordeaux-dark",
  outline: "border border-champagne text-champagne hover:bg-champagne hover:text-ink",
};

export default function CtaButton({ message, children, variant = "primary", className = "", href: hrefOverride, onClick }) {
  const href = hrefOverride || whatsappLink(message);
  const external = !hrefOverride && href.startsWith("http");
  return (
    <a
      href={href}
      onClick={onClick}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex items-center justify-center px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] transition-colors ${styles[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
