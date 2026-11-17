import CtaButton from "./CtaButton";
import Reveal from "./Reveal";

export default function Services({ dict }) {
  const s = dict.services;
  return (
    <section id="services" className="scroll-mt-20 bg-white px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.4em] text-bordeaux">{s.eyebrow}</p>
          <h2 className="mt-4 font-display text-3xl md:text-5xl">{s.title}</h2>
          <p className="mt-4 max-w-xl text-ink/70">{s.intro}</p>
        </Reveal>

        {s.groups.map((group) => (
          <div key={group.id} data-station={group.title} className="mt-20">
            <Reveal>
              <h3 className="border-b border-champagne pb-3 font-display text-2xl text-bordeaux">{group.title}</h3>
            </Reveal>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((item, idx) => (
                <Reveal key={item.id} delay={(idx % 3) * 0.08} className="h-full">
                  <article className="group flex h-full flex-col overflow-hidden border border-champagne/60 bg-white transition-shadow duration-500 hover:shadow-xl">
                    {/* Image slot: remplacer par next/image quand /public/images/ sera rempli */}
                    <div className="flex aspect-[4/3] items-center justify-center overflow-hidden bg-gradient-to-br from-bordeaux-dark to-bordeaux">
                      <span className="font-display text-5xl tracking-widest text-champagne/40 transition-transform duration-700 group-hover:scale-125">
                        BH
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h4 className="font-display text-xl">{item.name}</h4>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">{item.text}</p>
                      {item.price ? <p className="mt-4 text-sm font-medium text-bordeaux">{item.price}</p> : null}
                      <CtaButton variant="dark" message={`${dict.contact.message} ${item.name}`} className="mt-5">
                        {s.ask}
                      </CtaButton>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
