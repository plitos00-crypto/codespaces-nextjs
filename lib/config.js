// عدّل هذه القيم فقط. الواتساب: أرقام فقط بالصيغة الدولية، مثال: 2126XXXXXXXX
export const siteConfig = {
  name: "BE HERITAGE",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  whatsapp: "",
  email: "",
  // الخريطة: true = المغرب والصحراء الغربية كشكل واحد، false = كما في بيانات Natural Earth
  mergeWesternSahara: false,
};

export function whatsappLink(text) {
  if (!siteConfig.whatsapp) return "#contact";
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(text)}`;
}
