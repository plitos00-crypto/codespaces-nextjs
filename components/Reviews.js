import { siteConfig as c } from "../lib/config";
import Reveal from "./Reveal";
import Icon from "./Icons";

function Star({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z" />
    </svg>
  );
}

export default function Reviews({ dict }) {
  const r = dict.reviews;
  const reviewUrl = c.googleReviewUrl || c.googleMapsUrl;
  const btn =
    "inline-flex min-h-12 w-full items-center justify-center gap-3 px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne sm:w-auto";

  return (
    <section className="relative overflow-hidden bg-ink px-6 py-24 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(122,31,61,0.35),transparent_65%)]"
      />
      <div className="relative mx-auto max-w-5xl">
        <Reveal className="text-center">
          <p className="flex items-center justify-center gap-4 text-xs uppercase tracking-[0.4em] text-champagne">
            <span aria-hidden="true" className="h-px w-10 bg-champagne/60" />
            {r.eyebrow}
            <span aria-hidden="true" className="h-px w-10 bg-champagne/60" />
          </p>
          <h2 className="mt-5 font-display text-4xl leading-[1.05] md:text-6xl">{r.title}</h2>
          <p className="mx-auto mt-5 max-w-xl text-white/65">{r.text}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-14 grid items-center gap-10 border border-champagne/25 bg-white/[0.03] p-8 sm:p-12 md:grid-cols-[auto_1fr] md:gap-16">
            <div className="text-center">
              <p className="font-display text-7xl leading-none text-champagne sm:text-8xl">{c.googleRating}</p>
              <div className="mt-4 flex justify-center gap-1 text-champagne" role="img" aria-label={`${c.googleRating} / 5`}>
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} />
                ))}
              </div>
              <p className="mt-4 text-xs uppercase tracking-[0.25em] text-white/70">
                {c.googleCount} {r.count}
              </p>
            </div>

            <div className="flex flex-col items-center gap-4 sm:flex-row md:justify-start">
              <a
                href={c.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btn} bg-champagne text-ink hover:bg-champagne-light`}
              >
                {r.read}
                <Icon name="arrow" className="h-4 w-4" />
              </a>
              <a
                href={reviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btn} border border-champagne text-champagne hover:bg-champagne hover:text-ink`}
              >
                <Star className="h-4 w-4" />
                {r.write}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
