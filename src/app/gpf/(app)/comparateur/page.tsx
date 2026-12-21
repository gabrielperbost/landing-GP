"use client";
import { useEffect, useState } from "react";
import { Carte, PageHeader } from "@/components/gpf/PageHeader";
import { SkeletonLines } from "@/components/gpf/Skeleton";
import { api, Vide } from "@/components/gpf/fiche/shared";
import { Onglets, Tableau, tdCls, tdNum, Tuile } from "@/components/gpf/commissions/commun";

type Etape = { etape: string; rang: number; libelle: string; principale: boolean; vues: number };
type Donnees = { disponible: boolean; jours: number; depuis: string | null; simulations: number; etapes: Etape[] };

const pct = (n: number, d: number) => (d > 0 ? `${Math.round((n / d) * 100)} %` : "—");

/**
 * Comparateur CompareTonAssuranceDePret.com : où les visiteurs s'arrêtent dans le formulaire.
 * Compteurs anonymes par jour et par étape (ni cookie ni identifiant), envoyés par le comparateur.
 */
export default function ComparateurPage() {
  const [jours, setJours] = useState<"7" | "30" | "90">("30");
  const [parcours, setParcours] = useState<"tous" | "changement" | "nouveau">("tous");
  const [d, setD] = useState<Donnees | null>(null);

  useEffect(() => {
    setD(null);
    api(`/api/gpf/comparateur?jours=${jours}${parcours === "tous" ? "" : `&parcours=${parcours}`}`, "GET").then((r) => setD(r.ok ? r.data : { disponible: false, jours: 0, depuis: null, simulations: 0, etapes: [] }));
  }, [jours, parcours]);

  const etapes = d?.etapes ?? [];
  const principales = etapes.filter((e) => e.principale);
  const depart = principales[0]?.vues ?? 0;
  const envoi = etapes.find((e) => e.etape === "envoi")?.vues ?? 0;
  const pertes = principales.map((e, i) => (i === 0 ? 0 : Math.max(0, principales[i - 1].vues - e.vues)));
  const pire = pertes.indexOf(Math.max(...pertes, 0));
  const apres = etapes.filter((e) => e.rang >= 11);
  const affichees = etapes.filter((e) => e.etape === "resultats" || e.etape === "etude").reduce((s, e) => s + e.vues, 0);

  return (
    <div className="flex flex-col gap-4">
      <PageHeader titre="Comparateur" sousTitre="CompareTonAssuranceDePret.com : où les visiteurs s'arrêtent dans le formulaire" />
      <div className="flex items-center gap-4 flex-wrap">
        <Onglets valeur={jours} onChange={setJours} items={[["7", "7 jours"], ["30", "30 jours"], ["90", "90 jours"]]} />
        <Onglets valeur={parcours} onChange={setParcours} items={[["tous", "Tous"], ["changement", "Changement d'assurance"], ["nouveau", "Nouveau prêt"]]} />
      </div>
      {!d ? (
        <Carte>
          <SkeletonLines />
        </Carte>
      ) : !d.disponible ? (
        <Carte>
          <Vide>Mesure pas encore disponible : la migration 018 doit être appliquée (Paramètres).</Vide>
        </Carte>
      ) : depart === 0 ? (
        <Carte>
          <Vide>Aucune visite du formulaire sur la période. Les compteurs démarrent à la mise en ligne de la mesure{d.depuis ? ` (premier jour : ${new Date(d.depuis).toLocaleDateString("fr-FR")})` : ""}.</Vide>
        </Carte>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Tuile label="Arrivées dans le formulaire" valeur={String(depart)} />
            <Tuile label="Clics « Voir les offres »" valeur={String(envoi)} aide={`${pct(envoi, depart)} des arrivées`} />
            <Tuile label="Réponses affichées" valeur={String(affichees)} aide="offres ou étude personnalisée" />
            <Tuile label="Simulations reçues dans le CRM" valeur={String(d.simulations)} />
          </div>
          <Carte titre="Le formulaire, étape par étape">
            <Tableau entetes={["Étape", "Visiteurs", "Part des arrivées", "Abandons à cette étape"]} alignDroite={[1, 2, 3]}>
              {principales.map((e, i) => (
                <tr key={e.etape} className={i === pire && pertes[i] > 0 ? "bg-[#fdf1ef]" : undefined}>
                  <td className={tdCls}>
                    {e.libelle}
                    {i === pire && pertes[i] > 0 ? <span className="ml-2 text-[11px] font-semibold text-[#b3463f]">plus forte perte</span> : null}
                  </td>
                  <td className={tdNum}>{e.vues}</td>
                  <td className={tdNum}>{pct(e.vues, depart)}</td>
                  <td className={tdNum}>{i === 0 ? "—" : `${pertes[i]} (${pct(pertes[i], principales[i - 1].vues)})`}</td>
                </tr>
              ))}
            </Tableau>
            <p className="px-4 py-3 text-xs text-[var(--gpf-muted)]">
              Un « abandon » est un visiteur arrivé à l&apos;étape précédente mais pas à celle-ci. Non comptées dans ce tableau : la question « Votre besoin »
              (sautée quand le visiteur arrive depuis un lien « changer d&apos;assurance ») et le co-emprunteur (seulement à deux).
              {etapes.find((e) => e.etape === "besoin")?.vues ? ` Votre besoin : ${etapes.find((e) => e.etape === "besoin")!.vues}.` : ""}
              {etapes.find((e) => e.etape === "emp2")?.vues ? ` Co-emprunteur : ${etapes.find((e) => e.etape === "emp2")!.vues}.` : ""}
            </p>
          </Carte>
          <Carte titre="Après l'envoi">
            <Tableau entetes={["Action", "Nombre", "Part des clics « Voir les offres »"]} alignDroite={[1, 2]}>
              {apres.map((e) => (
                <tr key={e.etape}>
                  <td className={tdCls}>{e.libelle}</td>
                  <td className={tdNum}>{e.vues}</td>
                  <td className={tdNum}>{pct(e.vues, envoi)}</td>
                </tr>
              ))}
            </Tableau>
          </Carte>
          <p className="text-xs text-[var(--gpf-muted)]">
            Comptage anonyme : une fois par visite et par étape, sans cookie ni identifiant (aucun bandeau de consentement nécessaire). Seuls des totaux par jour sont
            enregistrés.
          </p>
        </>
      )}
    </div>
  );
}
