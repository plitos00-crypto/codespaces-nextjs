import { siteConfig } from "../lib/config";
import CtaButton from "./CtaButton";
import Reveal from "./Reveal";
import Icon from "./Icons";
import BookingForm from "./BookingForm";

const cell = "bg-ink p-8 text-left sm:p-10";
const label = "text-[11px] uppercase tracking-[0.35em] text-champagne/80";
const link = "transition-colors hover:text-champagne focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne";

export default function Contact({ dict }) {
  const c = dict.contact;
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${siteConfig.address}, ${siteConfig.city}`)}`;

  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden bg-ink px-6 py-28 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(122,31,61,0.45),transparent_65%)]"
      />
      <div className="relative mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div aria-hidden="true" className="mx-auto mb-8 h-px w-16 bg-champagne/60" />
          <h2 className="font-display text-4xl leading-[1.05] text-champagne md:text-6xl">{c.title}</h2>
          <p className="mt-5 text-white/70">{c.text}</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <CtaButton message={c.general} className="min-h-12 w-full sm:w-auto">
              {c.whatsapp}
            </CtaButton>
            <a
              href={`tel:${siteConfig.phoneHref}`}
              className="inline-flex min-h-12 w-full items-center justify-center gap-3 border border-champagne px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-champagne transition-colors hover:bg-champagne hover:text-ink sm:w-auto"
            >
              <Icon name="phone" className="h-4 w-4" />
              {siteConfig.phone}
            </a>
          </div>
        </Reveal>

        <Reveal>
          <BookingForm
            b={dict.booking}
            sahara={dict.sahara.title}
            groups={dict.services.groups.map((g) => ({ title: g.title, items: g.items.map((i) => i.name) }))}
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-20 grid gap-px border border-champagne/20 bg-champagne/20 md:grid-cols-3">
            <div className={cell}>
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-champagne/50 text-champagne">
                <Icon name="phone" />
              </span>
              <p className={`mt-6 ${label}`}>{c.call}</p>
              <a href={`tel:${siteConfig.phoneHref}`} className={`mt-3 block font-display text-2xl ${link}`}>
                {siteConfig.phone}
              </a>
            </div>

            <div className={cell}>
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-champagne/50 text-champagne">
                <Icon name="pin" />
              </span>
              <p className={`mt-6 ${label}`}>{c.address}</p>
              <address className="mt-3 text-base not-italic leading-relaxed text-white/85">
                {siteConfig.address}
                <br />
                {siteConfig.city}
              </address>
              <a
                href={maps}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-champagne ${link}`}
              >
                {c.directions}
                <Icon name="arrow" className="h-4 w-4" />
              </a>
            </div>

            <div className={cell}>
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-champagne/50 text-champagne">
                <Icon name="instagram" />
              </span>
              <p className={`mt-6 ${label}`}>{c.follow}</p>
              <ul className="mt-3 space-y-3 text-base text-white/85">
                <li>
                  <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-3 ${link}`}>
                    <Icon name="instagram" className="h-4 w-4" />
                    @be.heritage
                  </a>
                </li>
                <li>
                  <a href={siteConfig.facebook} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-3 ${link}`}>
                    <Icon name="facebook" className="h-4 w-4" />
                    Facebook
                  </a>
                </li>
                {siteConfig.email ? (
                  <li>
                    <a href={`mailto:${siteConfig.email}`} className={`inline-flex items-center gap-3 ${link}`}>
                      <Icon name="mail" className="h-4 w-4" />
                      {siteConfig.email}
                    </a>
                  </li>
                ) : null}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
