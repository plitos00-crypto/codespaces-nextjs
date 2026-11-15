import { notFound } from "next/navigation";
import { hasLocale, getDictionary } from "../../lib/i18n";
import Hero from "../../components/Hero";
import Services from "../../components/Services";
import Sahara from "../../components/Sahara";
import Contact from "../../components/Contact";

export default async function Home({ params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <main>
      <Hero dict={dict} />
      <Services dict={dict} />
      <Sahara dict={dict} />
      <Contact dict={dict} />
    </main>
  );
}
