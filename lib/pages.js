import fr from "./pages-fr";
import en from "./pages-en";
import es from "./pages-es";

// image : chemin de l'image du hero de chaque page, ex. "/images/sahara.jpg" (vide = scene dessinee)
export const PAGES = [
  { slug: "sahara-vip-trip", image: "/images/pages/sahara.webp", sahara: true },
  { slug: "hot-air-balloon-marrakech", image: "/images/pages/balloon-2.webp" },
  { slug: "car-rental-marrakech", image: "/images/fleet/range-rover-vogue.webp" },
];

const content = { fr, en, es };
export const getPageContent = (lang) => content[lang] || content.fr;
