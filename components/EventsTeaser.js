import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import CtaButton from "./CtaButton";
import Icon from "./Icons";
import { getEventsContent } from "../lib/events-content";
import gallery from "../lib/events-gallery.json";

const all = (gallery && gallery.items) || [];
const pics = [{ t: "/images/events/teaser-left-t.webp" }, all[2], { t: "/images/events/teaser-right-t.webp" }].filter(Boolean);
const SIZES = ["aspect-[3/4]", "aspect-[3/4] md:mt-12", "aspect-[3/4]"];

export default function EventsTeaser({ dict, lang }) {
  const c = getEventsContent(lang);
  const message = `${dict.contact.message} ${c.eyebrow}`;

  return (
    <section id="events" data-station={dict.nav.events} className="scroll-mt-20 bg-white px-6 py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <Reveal>
          <p className="flex items-center gap-4 text-xs uppercase tracking-[0.4em] text-bordeaux">
            <span aria-hidden="true" className="h-px w-10 bg-bordeaux" />
            {c.eyebrow}
          </p>
          <h2 className="mt-5 font-display text-4xl leading-[1.05] tracking-[-0.01em] md:text-6xl">{c.homeTitle}</h2>
          <div className="mt-6 max-w-lg space-y-4 leading-relaxed text-ink/70">{c.homeIntro.map((t) => <p key={t}>{t}</p>)}</div>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Link
              href={`/${lang}/events`}
              className="inline-flex min-h-12 w-full items-center justify-center gap-3 bg-bordeaux px-8 py-3 text-xs font-medium uppercase tracking-[0.2em] text-white transition-colors hover:bg-bordeaux-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bordeaux sm:w-auto"
            >
              {c.ui.seeGallery}
              <Icon name="arrow" className="h-4 w-4" />
            </Link>
            <CtaButton
              message={message}
              variant="outline"
              className="min-h-12 w-full !border-bordeaux !text-bordeaux hover:!bg-bordeaux hover:!text-white sm:w-auto"
            >
              {c.cta}
            </CtaButton>
          </div>
        </Reveal>

        {pics.length ? (
          <Reveal delay={0.1}>
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              {pics.map((p, i) => (
                <Link
                  key={p.t}
                  href={`/${lang}/events`}
                  aria-label={c.ui.seeGallery}
                  className={`group relative block overflow-hidden rounded-t-full border border-champagne/60 bg-bordeaux-dark ${SIZES[i]}`}
                >
                  <Image
                    src={p.t}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 200px, 30vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>
              ))}
            </div>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
