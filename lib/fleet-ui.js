const ui = {
  fr: { title: "Notre flotte", text: "Des voitures neuves et entretenues, avec ou sans chauffeur. Tarifs par jour.", all: "Toutes", city: "Citadines", suv: "SUV", premium: "Premium", perDay: "/ jour", auto: "Automatique", ask: "Réserver sur WhatsApp", cur: "after", count: "véhicules" },
  en: { title: "Our fleet", text: "New, well-maintained cars, with or without a driver. Prices per day.", all: "All", city: "City cars", suv: "SUVs", premium: "Premium", perDay: "/ day", auto: "Automatic", ask: "Book on WhatsApp", cur: "before", count: "vehicles" },
  es: { title: "Nuestra flota", text: "Coches nuevos y bien cuidados, con o sin chófer. Precios por día.", all: "Todos", city: "Urbanos", suv: "SUV", premium: "Premium", perDay: "/ día", auto: "Automático", ask: "Reservar por WhatsApp", cur: "after", count: "vehículos" },
};
export const getFleetUi = (lang) => ui[lang] || ui.fr;
