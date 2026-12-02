import type { VilleData } from "./types.ts";

// Ville hors Île-de-France où GP Finances accompagne des clients (Bordeaux et sa métropole), à distance.
// Prix : base DVF (DGFiP, data.gouv.fr), ventes 2024-2025 (commune 33063), même méthode que le 92
// (scripts/fetch-local-data-france.cjs). Population : API Géo (INSEE).
export const bordeaux: VilleData = {
  slug: "bordeaux",
  nom: "Bordeaux",
  type: "commune",
  codesPostaux: ["33000", "33100", "33200", "33300", "33800"],
  departement: "33",
  villesVoisines: [],
  quartiers: ["Chartrons", "Saint-Pierre", "La Bastide", "Caudéran", "Saint-Michel", "Bassins à flot"],
  profilImmobilier:
    "Des appartements dans les immeubles en pierre du centre (Chartrons, Saint-Pierre, Saint-Michel), des programmes neufs sur la rive droite et aux Bassins à flot, et un marché de maisons, les échoppes bordelaises notamment, à Caudéran et dans les quartiers plus résidentiels. Beaucoup d’acheteurs se tournent aussi vers les communes de la métropole : Mérignac, Pessac, Talence, Bègles.",
  prixM2: {
    appartements: { valeur: 4167, source: "DGFiP, base DVF (data.gouv.fr), ventes 2024-2025, 6 197 transactions", date: "2026-12-02" },
    maisons: { valeur: 4903, source: "DGFiP, base DVF (data.gouv.fr), ventes 2024-2025, 1 904 transactions", date: "2026-12-02" }
  },
  population: { valeur: 267991, source: "INSEE, via API Géo (geo.api.gouv.fr)", date: "2026-12-02" },
  profilEmprunteurs:
    "Des couples et des familles qui achètent une maison dans Bordeaux ou en périphérie, avec un capital important. Le prix médian d’une maison vendue à Bordeaux dépasse 450 000 € : sur ce type de prêt, l’assurance représente plusieurs milliers d’euros d’écart entre deux contrats.",
  accesBureau:
    "Le cabinet de GP Finances est à Issy-les-Moulineaux ; j’accompagne des emprunteurs à Bordeaux et dans sa métropole, entièrement à distance (téléphone, visio, signature électronique).",
  angleEditorial: "Bordeaux et sa métropole : une maison, un gros capital, une assurance à comparer.",
  faqLocales: [
    { q: "J’habite en périphérie de Bordeaux (Mérignac, Pessac, Talence…) : pouvez-vous m’accompagner ?", r: "Oui, où que vous habitiez : l’étude et la souscription se font entièrement à distance. J’accompagne déjà des emprunteurs à Bordeaux et dans sa périphérie." },
    { q: "Je change d’assurance : ma banque peut-elle modifier mon taux de crédit ?", r: "Non. La banque ne peut pas modifier les conditions de votre prêt, ni facturer de frais, parce que vous changez d’assurance. Elle doit seulement vérifier l’équivalence des garanties." },
    { q: "À quel moment l’économie est-elle la plus importante ?", r: "En début de prêt, quand il reste beaucoup d’années à payer et un capital élevé. C’est pourquoi il vaut mieux comparer dès la signature, ou le plus tôt possible après." }
  ],
  faitsSources: [
    { fait: "Chartrons, Saint-Pierre, La Bastide, Caudéran, Saint-Michel, Bassins à flot sont des quartiers de Bordeaux", source: "Wikipédia « Quartiers de Bordeaux »" },
    { fait: "L’échoppe est une maison basse typique de Bordeaux", source: "Wikipédia « Échoppe bordelaise »" },
    { fait: "Mérignac, Pessac, Talence et Bègles font partie de Bordeaux Métropole", source: "Bordeaux Métropole, liste des 28 communes" },
    { fait: "Prix médian d’une maison vendue : 480 000 €", source: "DGFiP, base DVF 2024-2025, calcul GP Finances" },
    { fait: "GP Finances accompagne des clients à Bordeaux et en périphérie", source: "Déclaration du cabinet (décembre 2026)" }
  ],
  meta: {
    title: "Assurance de prêt à Bordeaux : courtier à distance | GP Finances",
    description: "Assurance de prêt à Bordeaux et dans sa métropole : un courtier indépendant compare pour vous, entièrement à distance. Étude gratuite, loi Lemoine."
  }
};
