import type { VilleData } from "./types.ts";

// Ville hors Île-de-France où GP Finances accompagne des clients (Chamonix et d'autres stations de
// ski), à distance. Prix : base DVF (DGFiP, data.gouv.fr), ventes 2024-2025 (commune 74056), même
// méthode que le 92 (scripts/fetch-local-data-france.cjs). Population : API Géo (INSEE).
export const chamonixMontBlanc: VilleData = {
  slug: "chamonix-mont-blanc",
  nom: "Chamonix-Mont-Blanc",
  type: "commune",
  codesPostaux: ["74400"],
  departement: "74",
  villesVoisines: [],
  quartiers: ["Chamonix centre", "Les Praz", "Argentière", "Les Bossons", "Le Tour", "Les Pèlerins"],
  profilImmobilier:
    "Un marché de station de montagne : des appartements de petite surface, souvent achetés en résidence secondaire ou pour la location saisonnière, et des chalets à des prix très élevés. Le prix au m² dépasse largement celui des grandes villes de la région.",
  prixM2: {
    appartements: { valeur: 9556, source: "DGFiP, base DVF (data.gouv.fr), ventes 2024-2025, 500 transactions", date: "2026-12-02" },
    maisons: { valeur: 13810, source: "DGFiP, base DVF (data.gouv.fr), ventes 2024-2025, 86 transactions", date: "2026-12-02" }
  },
  population: { valeur: 8705, source: "INSEE, via API Géo (geo.api.gouv.fr)", date: "2026-12-02" },
  profilEmprunteurs:
    "Des habitants à l’année qui pratiquent la montagne, des professionnels de la montagne et des acheteurs de résidences secondaires. Pour eux, la question clé de l’assurance de prêt est celle des sports à risque : ski hors-piste, alpinisme, parapente, souvent exclus ou surtaxés par les contrats standards.",
  accesBureau:
    "Le cabinet de GP Finances est à Issy-les-Moulineaux ; j’accompagne des emprunteurs à Chamonix et dans d’autres stations de ski, entièrement à distance (téléphone, visio, signature électronique).",
  angleEditorial: "Sports de montagne : vérifier que l’assurance de prêt vous couvre vraiment.",
  faqLocales: [
    { q: "Je fais du ski hors-piste, de l’alpinisme ou du parapente : suis-je couvert par mon assurance de prêt ?", r: "Pas forcément. Beaucoup de contrats excluent ces sports ou ne les couvrent qu’avec une surprime. Il faut les déclarer et lire les exclusions. Certains assureurs les couvrent sans surprime selon la pratique : je compare ce point en priorité." },
    { q: "J’achète une résidence secondaire ou un appartement à louer en saison : l’assurance est-elle différente ?", r: "Les garanties restent liées à vous, l’emprunteur, pas au bien. En revanche, pour un investissement locatif, la banque n’exige pas toujours les mêmes garanties que pour une résidence principale : c’est à vérifier dans votre offre de prêt." },
    { q: "J’habite dans une autre station de ski : pouvez-vous m’accompagner ?", r: "Oui. Tout se fait à distance, où que vous soyez. J’accompagne des emprunteurs à Chamonix et dans d’autres stations." }
  ],
  faitsSources: [
    { fait: "Argentière, Les Praz, Les Bossons, Le Tour, Les Pèlerins sont des villages et hameaux de la commune de Chamonix-Mont-Blanc", source: "Wikipédia « Chamonix-Mont-Blanc »" },
    { fait: "Surface médiane des appartements vendus : 37 m²", source: "DGFiP, base DVF 2024-2025, calcul GP Finances" },
    { fait: "Exclusions ou surprimes fréquentes pour les sports à risque dans les contrats d’assurance emprunteur", source: "Validé — pratique de marché, à vérifier contrat par contrat" },
    { fait: "GP Finances accompagne des clients à Chamonix et dans d’autres stations de ski", source: "Déclaration du cabinet (décembre 2026)" }
  ],
  meta: {
    title: "Assurance de prêt à Chamonix et en station | GP Finances",
    description: "Assurance de prêt à Chamonix et en station de ski : ski hors-piste, alpinisme, parapente… un courtier indépendant vérifie que vous êtes vraiment couvert. À distance."
  }
};
