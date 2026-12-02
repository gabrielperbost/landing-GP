import type { VilleData } from "./types.ts";

// Ville hors Île-de-France où GP Finances accompagne des clients, à distance.
// Prix : base DVF (DGFiP, data.gouv.fr), ventes 2024-2025 (commune 31555), même méthode que le 92
// (scripts/fetch-local-data-france.cjs). Population : API Géo (INSEE).
export const toulouse: VilleData = {
  slug: "toulouse",
  nom: "Toulouse",
  type: "commune",
  codesPostaux: ["31000", "31100", "31200", "31300", "31400", "31500"],
  departement: "31",
  villesVoisines: [],
  quartiers: ["Capitole", "Carmes", "Saint-Cyprien", "Minimes", "Compans-Caffarelli", "Côte Pavée"],
  profilImmobilier:
    "Un marché d’appartements dans le centre (Capitole, Carmes, Saint-Cyprien) et un tissu de maisons plus présent dans les quartiers résidentiels. Les appartements vendus sont un peu plus petits qu’à Lyon : 54 m² en médiane, contre 61 m².",
  prixM2: {
    appartements: { valeur: 3273, source: "DGFiP, base DVF (data.gouv.fr), ventes 2024-2025, 11 868 transactions", date: "2026-12-02" },
    maisons: { valeur: 3727, source: "DGFiP, base DVF (data.gouv.fr), ventes 2024-2025, 2 059 transactions", date: "2026-12-02" }
  },
  population: { valeur: 514819, source: "INSEE, via API Géo (geo.api.gouv.fr)", date: "2026-12-02" },
  profilEmprunteurs:
    "Beaucoup d’ingénieurs et de cadres, dans l’aéronautique et le spatial notamment, et de jeunes actifs. Ce sont souvent de bons profils pour l’assurance de prêt : jeunes, non-fumeurs, en bonne santé. Ils paient pourtant le tarif standard de la banque s’ils ne comparent pas.",
  accesBureau:
    "Le cabinet de GP Finances est à Issy-les-Moulineaux ; j’accompagne des emprunteurs toulousains entièrement à distance, par téléphone ou en visio, avec signature électronique.",
  angleEditorial: "Jeune et en bonne santé : un profil qui paie souvent trop cher l’assurance de la banque.",
  faqLocales: [
    { q: "J’ai moins de 35 ans et je ne fume pas : puis-je vraiment payer moins cher ?", r: "C’est souvent le cas : le contrat de groupe de la banque applique un tarif moyen à tous ses emprunteurs, alors qu’un contrat individuel tient compte de votre âge et de votre profil. L’écart se calcule sur votre offre de prêt." },
    { q: "Je pars souvent en déplacement à l’étranger pour mon travail : est-ce un problème ?", r: "Il faut le signaler. Certains contrats limitent les garanties pour les séjours longs ou dans certains pays. Je vérifie ce point dans les conditions du contrat proposé." },
    { q: "Je suis à Toulouse : comment se passe l’étude ?", r: "À distance : vous m’envoyez votre offre de prêt, nous échangeons par téléphone ou en visio, puis la souscription se signe en ligne. J’accompagne déjà des emprunteurs à Toulouse de cette façon." }
  ],
  faitsSources: [
    { fait: "Capitole, Carmes, Saint-Cyprien, Minimes, Compans-Caffarelli, Côte Pavée sont des quartiers de Toulouse", source: "Wikipédia « Quartiers de Toulouse »" },
    { fait: "Toulouse est un pôle de l’aéronautique et du spatial (siège d’Airbus à Blagnac, CNES)", source: "Wikipédia « Toulouse », section économie" },
    { fait: "Surface médiane des appartements vendus : 54 m² (Lyon : 61 m²)", source: "DGFiP, base DVF 2024-2025, calcul GP Finances" },
    { fait: "GP Finances accompagne des clients à Toulouse", source: "Déclaration du cabinet (décembre 2026)" }
  ],
  meta: {
    title: "Assurance de prêt à Toulouse : courtier à distance | GP Finances",
    description: "Assurance de prêt à Toulouse : comparez avec un courtier indépendant, à distance. Jeune et en bonne santé, vous payez peut-être trop cher l’assurance de la banque."
  }
};
