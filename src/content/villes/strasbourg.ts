import type { VilleData } from "./types.ts";

// Ville hors Île-de-France où GP Finances accompagne des clients, à distance.
// Prix : non disponibles. L'Alsace et la Moselle relèvent du livre foncier et sont absentes de la
// base DVF : aucun prix n'est affiché plutôt qu'un chiffre non vérifié. Population : API Géo (INSEE).
export const strasbourg: VilleData = {
  slug: "strasbourg",
  nom: "Strasbourg",
  type: "commune",
  codesPostaux: ["67000", "67100", "67200"],
  departement: "67",
  villesVoisines: [],
  quartiers: ["Grande Île", "Neudorf", "Krutenau", "Robertsau", "Esplanade", "Conseil des XV"],
  profilImmobilier:
    "Un marché d’appartements dans le centre historique et les quartiers du XIXe et du XXe siècle (Neustadt, Conseil des XV), des quartiers plus familiaux comme la Robertsau ou Neudorf. Particularité locale : l’Alsace relève du livre foncier, un régime différent du reste de la France pour l’enregistrement des ventes.",
  prixM2: { appartements: null, maisons: null },
  population: { valeur: 293771, source: "INSEE, via API Géo (geo.api.gouv.fr)", date: "2026-12-02" },
  profilEmprunteurs:
    "Des fonctionnaires et des salariés des institutions européennes, et des frontaliers qui vivent à Strasbourg et travaillent en Allemagne. Pour un frontalier, l’assurance de prêt doit couvrir correctement une activité exercée à l’étranger : c’est un point à vérifier dans chaque contrat.",
  accesBureau:
    "Le cabinet de GP Finances est à Issy-les-Moulineaux ; j’accompagne des emprunteurs strasbourgeois à distance, par téléphone ou en visio, avec signature électronique.",
  angleEditorial: "Frontaliers et salariés d’institutions : vérifier que l’assurance suit votre situation.",
  faqLocales: [
    { q: "Je vis à Strasbourg et je travaille en Allemagne : puis-je souscrire une assurance de prêt française ?", r: "Oui, en général, mais toutes les garanties ne fonctionnent pas de la même façon pour une activité exercée à l’étranger, notamment l’incapacité de travail. Je vérifie ce point dans les conditions du contrat avant de vous le proposer." },
    { q: "Le livre foncier alsacien change-t-il quelque chose pour l’assurance de prêt ?", r: "Non. Le livre foncier concerne l’enregistrement de la propriété. L’assurance de prêt, elle, suit les mêmes règles que partout en France, loi Lemoine comprise." },
    { q: "Je suis à Strasbourg : faut-il venir au cabinet ?", r: "Non. Tout se fait à distance : échange par téléphone ou en visio, envoi des documents par e-mail, signature en ligne. J’accompagne déjà des emprunteurs à Strasbourg ainsi." }
  ],
  faitsSources: [
    { fait: "Grande Île, Neudorf, Krutenau, Robertsau, Esplanade, Conseil des XV sont des quartiers de Strasbourg", source: "Wikipédia « Quartiers de Strasbourg »" },
    { fait: "L’Alsace-Moselle relève du livre foncier ; ces départements sont absents de la base DVF", source: "data.gouv.fr, documentation de la base « Demandes de valeurs foncières »" },
    { fait: "Strasbourg accueille des institutions européennes (Parlement européen, Conseil de l’Europe)", source: "Wikipédia « Strasbourg »" },
    { fait: "GP Finances accompagne des clients à Strasbourg", source: "Déclaration du cabinet (décembre 2026)" }
  ],
  meta: {
    title: "Assurance de prêt à Strasbourg : courtier à distance | GP Finances",
    description: "Assurance de prêt à Strasbourg : un courtier indépendant compare pour vous, à distance. Frontaliers, salariés des institutions : garanties vérifiées, loi Lemoine."
  }
};
