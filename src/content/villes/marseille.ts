import type { VilleData } from "./types.ts";

// Ville hors Île-de-France où GP Finances accompagne des clients, à distance.
// Prix : base DVF (DGFiP, data.gouv.fr), ventes 2024-2025 des 16 arrondissements (13201 à 13216),
// même méthode que le 92 (scripts/fetch-local-data-france.cjs). Population : API Géo (INSEE).
export const marseille: VilleData = {
  slug: "marseille",
  nom: "Marseille",
  type: "commune",
  codesPostaux: ["13001", "13002", "13003", "13004", "13005", "13006", "13007", "13008", "13009", "13010", "13011", "13012", "13013", "13014", "13015", "13016"],
  departement: "13",
  villesVoisines: [],
  quartiers: ["Vieux-Port", "Le Panier", "Castellane", "Endoume", "Le Prado", "Les Chartreux"],
  profilImmobilier:
    "La deuxième ville de France par sa population, sur 16 arrondissements. Les appartements dominent, mais les maisons pèsent bien plus qu’à Lyon ou à Paris : près de 2 500 ventes de maisons en deux ans.",
  prixM2: {
    appartements: { valeur: 3293, source: "DGFiP, base DVF (data.gouv.fr), ventes 2024-2025, 17 569 transactions", date: "2026-12-02" },
    maisons: { valeur: 4688, source: "DGFiP, base DVF (data.gouv.fr), ventes 2024-2025, 2 496 transactions", date: "2026-12-02" }
  },
  population: { valeur: 886040, source: "INSEE, via API Géo (geo.api.gouv.fr)", date: "2026-12-02" },
  profilEmprunteurs:
    "Des primo-accédants en appartement, mais aussi des familles qui achètent une maison, avec des capitaux plus élevés et des prêts sur 20 à 25 ans. Plus le capital et la durée sont importants, plus l’écart entre deux assurances compte.",
  accesBureau:
    "Le cabinet de GP Finances est à Issy-les-Moulineaux, et j’accompagne des emprunteurs marseillais à distance : téléphone, visio et signature électronique. Aucun déplacement n’est nécessaire.",
  angleEditorial: "Appartement ou maison : sur un gros capital, l’assurance de prêt pèse lourd.",
  faqLocales: [
    { q: "Je suis à Marseille : peut-on tout faire à distance ?", r: "Oui. Vous m’envoyez votre offre de prêt et votre contrat d’assurance actuel, nous en parlons par téléphone ou en visio, puis tout se signe en ligne. J’accompagne déjà des emprunteurs à Marseille ainsi." },
    { q: "J’ai acheté une maison il y a quelques années : est-il trop tard pour changer d’assurance ?", r: "Non. Depuis la loi Lemoine, vous pouvez changer d’assurance de prêt à tout moment, sans frais, si les garanties sont équivalentes. Plus il reste d’années de prêt, plus l’économie peut être importante." },
    { q: "Faut-il un nouveau questionnaire de santé pour changer d’assurance ?", r: "Non, si votre part de prêt est inférieure ou égale à 200 000 € par personne et que le prêt se termine avant vos 60 ans : depuis la loi Lemoine, le questionnaire de santé est supprimé dans ce cas." }
  ],
  faitsSources: [
    { fait: "Marseille compte 16 arrondissements", source: "INSEE, codes officiels géographiques (13201 à 13216)" },
    { fait: "Vieux-Port, Le Panier, Castellane, Endoume, Le Prado, Les Chartreux sont des quartiers de Marseille", source: "Wikipédia « Liste des quartiers de Marseille »" },
    { fait: "Suppression du questionnaire de santé sous 200 000 € par assuré et fin de prêt avant 60 ans", source: "Loi n° 2022-270 du 28 février 2022 (loi Lemoine), service-public.fr" },
    { fait: "GP Finances accompagne des clients à Marseille", source: "Déclaration du cabinet (décembre 2026)" }
  ],
  meta: {
    title: "Assurance de prêt à Marseille : courtier à distance | GP Finances",
    description: "Réduisez le coût de l’assurance de votre prêt à Marseille avec un courtier indépendant, à distance. Étude gratuite, garanties équivalentes, loi Lemoine."
  }
};
