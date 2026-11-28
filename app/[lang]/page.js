import { notFound } from "next/navigation";
import { hasLocale, getDictionary } from "../../lib/i18n";
import RoadTrip from "../../components/RoadTrip";
import Hero from "../../components/Hero";
import MoroccoMap from "../../components/MoroccoMap";
import Services from "../../components/Services";
import EventsTeaser from "../../components/EventsTeaser";
import Sahara from "../../components/Sahara";
import Reviews from "../../components/Reviews";
import HowItWorks from "../../components/HowItWorks";
import Partners from "../../components/Partners";
import Achievements from "../../components/Achievements";
import Contact from "../../components/Contact";

export default async function Home({ params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <main>
      <RoadTrip>
        <Hero dict={dict} lang={lang} />
        <MoroccoMap dict={dict} />
        <EventsTeaser dict={dict} lang={lang} />
        <Services dict={dict} lang={lang} />
        <Sahara dict={dict} lang={lang} />
        <Reviews dict={dict} />
        <HowItWorks dict={dict} />
        <Partners dict={dict} lang={lang} />
        <Achievements dict={dict} />
        <Contact dict={dict} />
      </RoadTrip>
    </main>
  );
}
