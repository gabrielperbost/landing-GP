import crypto from "node:crypto";
import { egalConstant } from "@/lib/gpf/webhooks";

/**
 * Signature des appels de CompareTonAssuranceDePret.com : HMAC-SHA256 de
 * « horodatage.corps » avec CTAP_CRM_SECRET (même valeur dans les deux projets
 * Vercel), horodatage en millisecondes, valable 5 minutes.
 */
export function signatureCtapValide(request: Request, brut: string) {
  const cle = process.env.CTAP_CRM_SECRET?.trim();
  if (!cle) return false;
  const ts = request.headers.get("x-ctap-timestamp") ?? "";
  if (!/^\d{13}$/.test(ts) || Math.abs(Date.now() - Number(ts)) > 5 * 60_000) return false;
  const attendu = "sha256=" + crypto.createHmac("sha256", cle).update(`${ts}.${brut}`).digest("hex");
  return egalConstant(request.headers.get("x-ctap-signature") ?? "", attendu);
}

/** Source des prospects du comparateur dans le CRM (gpf_lead_events.source, gpf_clients.provenance). */
export const SOURCE_CTAP = "CompareTonAssuranceDePret";
const URL_CTAP = () => (process.env.CTAP_SITE_URL?.trim() || "https://comparetonassurancedepret.com").replace(/\/+$/, "");

/**
 * Relance d'un prospect du comparateur, envoyée PAR le comparateur (adresse contact@ du comparateur,
 * gabarit, téléphone et mentions légales ajoutés par lui). Même signature que les appels du comparateur
 * vers le CRM, dans l'autre sens. Lève une erreur si l'envoi n'a pas abouti.
 */
export async function relanceViaComparateur(r: { email: string; sujet: string; corps: string; desabonnement: string | null }) {
  const cle = process.env.CTAP_CRM_SECRET?.trim();
  if (!cle) throw new Error("ctap_non_configure");
  const corps = JSON.stringify({ type: "relance", ...r });
  const ts = String(Date.now());
  const signature = "sha256=" + crypto.createHmac("sha256", cle).update(`${ts}.${corps}`).digest("hex");
  const rep = await fetch(`${URL_CTAP()}/api/relance`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-ctap-timestamp": ts, "x-ctap-signature": signature },
    body: corps,
    signal: AbortSignal.timeout(20_000)
  });
  const j = (await rep.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
  if (!rep.ok || !j?.ok) throw new Error(`comparateur_${j?.error ?? rep.status}`);
}

/**
 * Étapes de l'entonnoir du comparateur, dans l'ordre du parcours (le rang sert au tri et au calcul des abandons).
 * « emp2 » n'existe que pour deux emprunteurs, « besoin » est sauté quand le visiteur arrive par un lien
 * « changer d'assurance » ; « resultats » et « etude » sont les deux réponses possibles après l'envoi.
 */
export const ETAPES_CTAP = [
  { etape: "formulaire", rang: 1, libelle: "Arrivée dans le formulaire", principale: true },
  { etape: "besoin", rang: 2, libelle: "Votre besoin", principale: false },
  { etape: "banque", rang: 3, libelle: "Banque", principale: true },
  { etape: "objet", rang: 4, libelle: "Objet du prêt", principale: true },
  { etape: "personnes", rang: 5, libelle: "Nombre d'emprunteurs", principale: true },
  { etape: "pret", rang: 6, libelle: "Le prêt (montant, taux, durée)", principale: true },
  { etape: "emp1", rang: 7, libelle: "Emprunteur", principale: true },
  { etape: "emp2", rang: 8, libelle: "Co-emprunteur", principale: false },
  { etape: "coordonnees", rang: 9, libelle: "Coordonnées", principale: true },
  { etape: "envoi", rang: 10, libelle: "Clic sur « Voir les offres »", principale: true },
  { etape: "resultats", rang: 11, libelle: "Offres affichées", principale: false },
  { etape: "etude", rang: 11, libelle: "Étude personnalisée affichée", principale: false },
  { etape: "pdf", rang: 12, libelle: "Estimation PDF téléchargée", principale: false },
  { etape: "choisir", rang: 13, libelle: "« Choisir cette offre »", principale: false },
  { etape: "rappel", rang: 14, libelle: "Demande de rappel", principale: false },
  { etape: "rdv", rang: 15, libelle: "Prise de rendez-vous", principale: false }
] as const;
