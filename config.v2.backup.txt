// عدّل هذه القيم فقط. الواتساب: أرقام فقط بالصيغة الدولية، مثال: 2126XXXXXXXX
export const siteConfig = {
  name: "BE HERITAGE",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  whatsapp: "212634314641",
  phone: "+212 634-314641",
  phoneHref: "+212634314641",
  address: "Lot Boukar 3, Appt. 14, Résidence, Rue Moslem",
  city: "Marrakech 40000",
  instagram: "https://www.instagram.com/be.heritage",
  facebook: "https://www.facebook.com/profile.php?id=100092699133597",
  owner: "SI MOHAMED BENNANE",
  email: "",
  // الخريطة: true = المغرب والصحراء الغربية كشكل واحد، false = كما في بيانات Natural Earth
  mergeWesternSahara: false,
  // Images du hero (3 arches, de gauche a droite). Placez les fichiers dans public/images, ex: ["/images/hero-1.jpg", "/images/hero-2.jpg", "/images/hero-3.jpg"].
  // Chemin vide = scene dessinee a la place.
  heroImages: ["/images/hero-1.jpg","/images/hero-2.jpg","/images/hero-3.webp"],
};

export function whatsappLink(text) {
  if (!siteConfig.whatsapp) return "#contact";
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(text)}`;
}
