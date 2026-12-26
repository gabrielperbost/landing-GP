import type { MetadataRoute } from "next";
import { CITIES_92 } from "@/content/localSeo92";
import { VILLES } from "@/content/villes";
import { VILLES_EPARGNE } from "@/content/villesEpargne";
import siteRoutes from "../../public/site/routes.json";

const BASE_URL = "https://gp-finances.fr";

// Articles publiés après la date commune ci-dessous : leur vraie date de publication
// (les articles plus anciens gardent la date commune, inchangée).
const ARTICLES_DATES: Record<string, Date> = Object.fromEntries([
  ...[
    "quotite-assurance-de-pret-couple",
    "per-ou-assurance-vie-lequel-choisir",
    "assurance-vie-apres-70-ans",
    "prevoyance-ou-mutuelle-difference",
    "mutuelle-retraite-loi-evin",
    "taux-endettement-calcul-regle-35"
  ].map((slug) => [`/conseils/${slug}`, new Date("2026-10-22")]),
  ...["per-declarer-versements-impots-case-6ns", "assurance-vie-succession-fiscalite-avant-apres-70-ans"].map((slug) => [`/conseils/${slug}`, new Date("2026-10-29")]),
  ...["loi-lemoine-bilan-2026-changer-assurance-pret", "plafond-per-2027-pass-48900", "arret-de-travail-limite-un-mois-prevoyance", "surendettement-hausse-2026-signaux-alerte"].map((slug) => [`/conseils/${slug}`, new Date("2026-11-13")]),
  ...["transferer-per-perp-madelin-frais-delais", "retrait-assurance-vie-fiscalite-rachat-partiel", "droit-a-l-oubli-assurance-pret-cancer"].map((slug) => [`/conseils/${slug}`, new Date("2026-11-26")]),
  ...["verser-per-avant-31-decembre-reduire-impots", "per-dirigeant-gerant-sarl-president-sas"].map((slug) => [`/conseils/${slug}`, new Date("2026-12-01")]),
  ...["assurance-pret-sports-a-risque-ski-alpinisme-parapente", "garanties-assurance-pret-deces-ptia-itt-ipt-ipp", "assurance-pret-investissement-locatif-residence-secondaire"].map((slug) => [`/conseils/${slug}`, new Date("2026-12-02")]),
  ...["fonds-euros-ou-unites-de-compte-differences"].map((slug) => [`/conseils/${slug}`, new Date("2026-12-07")]),
  ...["fonds-euros-bonus-fin-annee-2026-vigilance-acpr"].map((slug) => [`/conseils/${slug}`, new Date("2026-12-09")]),
  // Dossier « Budget 2027 » (21 décembre 2026) et articles mis à jour le même jour (issue du vote définitif)
  ...["budget-2027-adopte-ce-qui-change-pour-vous", "abattement-10-retraites-1000-euros-adopte-budget-2027", "impot-2027-bareme-tranches-revenus-2026", "don-familial-2027-70000-euros-taux-6-pourcent", "assurance-vie-budget-2027-ce-qui-change", "indemnites-journalieres-ald-accident-travail-imposables-2027", "ptz-2027-moins-de-35-ans-ancien-naissance", "comptes-inactifs-assurance-vie-oubliee-prelevement-40-ciclade", "assurance-vie-abattement-152500-100000-senat-budget-2027", "abattement-10-retraites-plafond-1000-senat-budget-2027", "mutuelle-hausse-2027-comment-ne-pas-la-subir"].map((slug) => [`/conseils/${slug}`, new Date("2026-12-21")]),
  // Mises à jour du 26 décembre 2026 : hausse des taux de la BCE, premier taux 2026 des fonds en euros
  ...["hausse-taux-credit-immobilier-assurance-emprunteur", "fonds-euros-2026-hausse-taux-oat"].map((slug) => [`/conseils/${slug}`, new Date("2026-12-26")]),
  ["/actualites", new Date("2026-12-26")]
]);

export default function sitemap(): MetadataRoute.Sitemap {
  // Date de dernière mise à jour réelle du contenu (à modifier quand le contenu change), et non « maintenant ».
  const now = new Date("2026-09-24");

  // Conseils et Actualités : uniquement les pages réellement construites (articles publiés).
  const blog = Object.values(siteRoutes as Record<string, string>).filter((route) => route.startsWith("/conseils") || route === "/actualites");

  return [
    ...blog.map((route) => ({ url: `${BASE_URL}${route}`, lastModified: ARTICLES_DATES[route] ?? now, changeFrequency: "monthly" as const, priority: route === "/conseils" || route === "/actualites" ? 0.8 : 0.7 })),
    { url: BASE_URL, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${BASE_URL}/assurance-emprunteur`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${BASE_URL}/per-retraite`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/assurance-vie`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE_URL}/prevoyance`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/mutuelle`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/regroupement-credits`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/webinaire-per-8-novembre`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE_URL}/nous-trouver`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    // Page partenaires : seulement si elle a été construite (au moins un partenaire).
    ...(Object.values(siteRoutes as Record<string, string>).includes("/partenaires") ? [{ url: `${BASE_URL}/partenaires`, lastModified: new Date("2026-10-30"), changeFrequency: "monthly" as const, priority: 0.6 }] : []),
    { url: `${BASE_URL}/mentions-legales`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${BASE_URL}/politique-de-confidentialite`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    {
      // Ancienne adresse du hub : /assurance-de-pret/hauts-de-seine (301 vers la nouvelle,
      // voir next.config.mjs). Mise à jour le 2026-10-01 lors de la migration des pages villes.
      url: `${BASE_URL}/assurance-emprunteur/hauts-de-seine`,
      lastModified: new Date("2026-10-01"),
      changeFrequency: "weekly",
      priority: 0.9
    },
    {
      // Hub des 20 arrondissements de Paris, ajouté le 2026-10-02 (voir scripts/build-site.cjs).
      url: `${BASE_URL}/assurance-emprunteur/paris`,
      lastModified: new Date("2026-10-02"),
      changeFrequency: "weekly",
      priority: 0.9
    },
    ...CITIES_92.map((city) => ({
      url: `${BASE_URL}/assurance-emprunteur/${city.slug}`,
      lastModified: new Date("2026-10-01"),
      changeFrequency: "weekly" as const,
      priority: 0.8
    })),
    // Les 20 arrondissements de Paris (VILLES contient aussi les communes du 92, déjà listées
    // ci-dessus via CITIES_92 : on ne garde ici que departement === "75").
    { url: `${BASE_URL}/assurance-emprunteur/partout-en-france`, lastModified: new Date("2026-12-02"), changeFrequency: "monthly" as const, priority: 0.8 },
    ...VILLES.filter((v) => v.departement !== "92").map((v) => ({
      url: `${BASE_URL}/assurance-emprunteur/${v.slug}`,
      lastModified: new Date("2026-10-02"),
      changeFrequency: "weekly" as const,
      priority: 0.8
    })),
    // Pages locales « courtier en PER » et « courtier en assurance-vie », pilote de 10 villes (2026-10-26).
    ...VILLES_EPARGNE.flatMap((v) => [
      { url: `${BASE_URL}/per-retraite/${v.slug}`, lastModified: new Date("2026-10-26"), changeFrequency: "monthly" as const, priority: 0.7 },
      { url: `${BASE_URL}/assurance-vie/${v.slug}`, lastModified: new Date("2026-10-26"), changeFrequency: "monthly" as const, priority: 0.7 }
    ])
  ];
}
