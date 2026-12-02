import type { VilleData } from "./types.ts";

// Ville hors Île-de-France où GP Finances accompagne des clients, à distance.
// Prix : base DVF (DGFiP, data.gouv.fr), ventes 2024-2025 des 9 arrondissements (69381 à 69389),
// même méthode que le 92 (scripts/fetch-local-data-france.cjs). Population : API Géo (INSEE).
export const lyon: VilleData = {
  slug: "lyon",
  nom: "Lyon",
  type: "commune",
  codesPostaux: ["69001", "69002", "69003", "69004", "69005", "69006", "69007", "69008", "69009"],
  departement: "69",
  villesVoisines: [],
  quartiers: ["Presqu’île", "Croix-Rousse", "Part-Dieu", "Confluence", "Vieux Lyon", "Monplaisir"],
  profilImmobilier:
    "Un marché presque entièrement composé d’appartements, réparti sur neuf arrondissements : immeubles anciens de la Presqu’île et de la Croix-Rousse, quartiers d’affaires autour de la Part-Dieu, programmes récents à Confluence. Les maisons sont rares à l’intérieur de la ville.",
  prixM2: {
    appartements: { valeur: 4483, source: "DGFiP, base DVF (data.gouv.fr), ventes 2024-2025, 12 297 transactions", date: "2026-12-02" },
    maisons: { valeur: 5563, source: "DGFiP, base DVF (data.gouv.fr), ventes 2024-2025, 294 transactions", date: "2026-12-02" }
  },
  population: { valeur: 519127, source: "INSEE, via API Géo (geo.api.gouv.fr)", date: "2026-12-02" },
  profilEmprunteurs:
    "Beaucoup de cadres et de jeunes couples qui achètent un premier ou un deuxième appartement, souvent à deux emprunteurs. L’assurance proposée par la banque au moment du prêt est rarement comparée : c’est là que se trouve l’économie.",
  accesBureau:
    "Le cabinet de GP Finances est à Issy-les-Moulineaux, mais j’accompagne déjà des emprunteurs lyonnais : tout se fait par téléphone ou en visio, et les documents se signent en ligne. Vous n’avez pas à vous déplacer.",
  angleEditorial: "À distance, la même étude qu’en cabinet : comparer l’assurance de la banque avant ou après la signature.",
  faqLocales: [
    { q: "Je suis à Lyon et le cabinet est en région parisienne : comment se passe l’accompagnement ?", r: "Entièrement à distance : un premier échange par téléphone ou en visio, l’envoi de votre offre de prêt et de votre contrat actuel par e-mail, puis la signature électronique. J’accompagne déjà des emprunteurs à Lyon de cette façon." },
    { q: "Ma banque lyonnaise peut-elle refuser une autre assurance ?", r: "Elle peut refuser seulement si les garanties du nouveau contrat ne sont pas équivalentes à celles qu’elle exige. Elle doit motiver un refus par écrit. Je vérifie cette équivalence avant de déposer la demande." },
    { q: "Nous achetons à deux un appartement à Lyon : comment répartir l’assurance ?", r: "Chaque emprunteur est assuré pour une part du prêt, la quotité. La somme doit atteindre au moins 100 % : 50/50, 100/100 ou une répartition liée aux revenus. Le bon choix dépend de ce que chacun apporte au foyer." }
  ],
  faitsSources: [
    { fait: "Lyon compte neuf arrondissements", source: "INSEE, codes officiels géographiques (69381 à 69389)" },
    { fait: "Presqu’île, Croix-Rousse, Part-Dieu, Confluence, Vieux Lyon, Monplaisir sont des quartiers de Lyon", source: "Wikipédia « Liste des quartiers de Lyon »" },
    { fait: "GP Finances accompagne des clients à Lyon", source: "Déclaration du cabinet (décembre 2026)" }
  ],
  meta: {
    title: "Assurance de prêt à Lyon : courtier à distance | GP Finances",
    description: "Changez d’assurance de prêt à Lyon avec un courtier indépendant, entièrement à distance. Étude gratuite, garanties équivalentes, loi Lemoine."
  }
};
