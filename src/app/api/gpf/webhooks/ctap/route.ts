import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { ingererLead } from "@/lib/gpf/leads";
import { notify } from "@/lib/gpf/notify";
import { addHours, createTask } from "@/lib/gpf/tasks";
import { ETAPES_CTAP, signatureCtapValide } from "@/lib/gpf/ctap";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Connecteur CompareTonAssuranceDePret.com (site distinct, projet Vercel séparé).
 * Le comparateur n'a aucun accès à la base : il envoie ici chaque simulation et
 * chaque suite donnée (devis, rappel, rendez-vous), signée HMAC-SHA256 de
 * « horodatage.corps » avec CTAP_CRM_SECRET (même valeur dans les deux projets).
 * Idempotent par identifiant de simulation (le comparateur réessaie une fois).
 */
const SOURCE = "CompareTonAssuranceDePret";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const DEMANDES = new Set(["devis", "courtier", "rdv"]);
const COLONNES = [
  "created_at", "parcours", "emprunteurs", "credit", "assurance_actuelle", "garanties_recherchees", "resultat_statut",
  "resultats", "cout_actuel", "cout_moyen_banque", "moteur", "consentements", "suivi", "ip_hash", "user_agent"
] as const;

const txt = (v: unknown, max: number) => (typeof v === "string" && v.trim() && v.length <= max ? v.trim() : null);
const refus = (status: number, error: string) => NextResponse.json({ ok: false, error }, { status });

export async function POST(request: NextRequest) {
  if (!process.env.CTAP_CRM_SECRET?.trim()) return refus(503, "non_configure");
  const brut = await request.text();
  if (Buffer.byteLength(brut) > 256_000) return refus(413, "taille");
  if (!signatureCtapValide(request, brut)) return refus(401, "signature");
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(brut);
  } catch {
    return refus(400, "format");
  }
  if (body.type === "simulation") return simulation(body);
  if (body.type === "demande") return demande(body);
  if (body.type === "etape") return etape(body);
  return refus(400, "type");
}

/* ---------- Nouvelle simulation : fiche CRM + détail complet ---------- */

async function simulation(body: Record<string, unknown>) {
  const id = typeof body.id === "string" && UUID.test(body.id) ? body.id : null;
  const lead = (body.lead ?? {}) as Record<string, unknown>;
  const sim = (body.simulation ?? {}) as Record<string, unknown>;
  const contact = {
    prenom: txt(lead.prenom, 80),
    nom: txt(lead.nom, 80),
    email: txt(lead.email, 200)?.toLowerCase() ?? null,
    telephone: txt(lead.telephone, 30),
    code_postal: txt(lead.codePostal, 10),
    ville: txt(lead.ville, 120)
  };
  const resume = txt(body.resume, 4000);
  const telephoneOk = body.telephoneOk === true;
  if (!id || !contact.prenom || !contact.nom || !contact.email || !contact.telephone || !resume || typeof sim !== "object") return refus(400, "champs");

  // Déjà reçue (nouvel essai du comparateur) : rien n'est créé deux fois.
  const { data: deja } = await supabaseAdmin.from("ctap_simulations").select("client_id").eq("id", id).maybeSingle();
  if (deja?.client_id) return NextResponse.json({ ok: true, client_id: deja.client_id });
  if (!deja) {
    const ligne: Record<string, unknown> = { id, ...contact };
    for (const c of COLONNES) if (c in sim) ligne[c] = sim[c];
    const { error } = await supabaseAdmin.from("ctap_simulations").insert(ligne);
    if (error && error.code !== "23505") {
      console.error("[ctap] simulation non enregistrée (migration 017 appliquée ?)", error.message);
      return refus(500, "enregistrement");
    }
  }

  // Sans accord pour le téléphone : pas de tâche « Appeler », mais une tâche e-mail.
  const r = await ingererLead(
    { source: SOURCE, sourceRef: id, prenom: contact.prenom, nom: contact.nom, email: contact.email, telephone: contact.telephone, code_postal: contact.code_postal, ville: contact.ville, produit: "assurance_emprunteur", message: resume },
    telephoneOk ? {} : { sansTache: true }
  );
  if (!r.ok || !r.client_id) return refus(500, r.error ?? "crm");
  await supabaseAdmin.from("ctap_simulations").update({ client_id: r.client_id }).eq("id", id);
  if (!telephoneOk && !r.doublon) {
    await createTask({ client_id: r.client_id, titre: `Répondre par e-mail à ${contact.prenom} ${contact.nom} (simulation, pas d’accord pour le téléphone)`, categorie: "email", echeance: addHours(new Date(), 2), auto: true, origine: "nouveau_lead" });
    await notify("nouveau_lead", `Nouvelle simulation : ${contact.prenom} ${contact.nom}`, "CompareTonAssuranceDePret — réponse par e-mail", `/gpf/contacts/${r.client_id}`);
  }
  return NextResponse.json({ ok: true, client_id: r.client_id });
}

/* ---------- Suite donnée : devis, rappel par un courtier, rendez-vous ---------- */

async function demande(body: Record<string, unknown>) {
  const simulationId = typeof body.simulationId === "string" && UUID.test(body.simulationId) ? body.simulationId : null;
  const d = (body.demande ?? {}) as Record<string, unknown>;
  const type = typeof d.type === "string" && DEMANDES.has(d.type) ? d.type : null;
  const label = txt(d.label, 120);
  const horodatage = txt(d.horodatage, 40);
  if (!simulationId || !type || !label || !horodatage || Number.isNaN(Date.parse(horodatage))) return refus(400, "champs");
  // Offre choisie sur la page de résultats (« offre-2 »), retrouvée dans les résultats enregistrés.
  const offre = typeof d.offre === "string" && /^offre-\d{1,3}$/.test(d.offre) ? d.offre : null;
  const preuve = { type, label, version: txt(d.version, 60), empreinte_texte: txt(d.empreinte_texte, 64), horodatage, ...(offre ? { offre } : {}) };

  const { data } = await supabaseAdmin.from("ctap_simulations").select("demandes, prenom, nom, client_id, resultats").eq("id", simulationId).maybeSingle();
  if (!data) return refus(404, "simulation_inconnue");
  const demandes = Array.isArray(data.demandes) ? (data.demandes as { type?: string; horodatage?: string }[]) : [];
  if (demandes.some((x) => x.type === type && x.horodatage === horodatage)) return NextResponse.json({ ok: true, client_id: data.client_id });
  const { error } = await supabaseAdmin.from("ctap_simulations").update({ demandes: [...demandes, preuve] }).eq("id", simulationId);
  if (error) return refus(500, "enregistrement");

  if (data.client_id) {
    const nom = `${data.prenom} ${data.nom}`;
    const o = offre && Array.isArray(data.resultats) ? (data.resultats as { id?: string; assureur?: string; contrat?: string; coutTotal?: number }[]).find((x) => x.id === offre) : null;
    const choix = o
      ? ` — offre choisie : ${o.assureur ?? ""} ${o.contrat ?? ""}${typeof o.coutTotal === "number" ? ` (coût total estimé ${Math.round(o.coutTotal).toLocaleString("fr-FR")} €)` : ""}`.replace(/\s+/g, " ")
      : "";
    await supabaseAdmin.from("gpf_notes").insert({ client_id: data.client_id, categorie: "suivi", contenu: `CompareTonAssuranceDePret : « ${label} » demandé le ${new Date(horodatage).toLocaleString("fr-FR", { timeZone: "Europe/Paris" })}${choix}.` });
    const titre = type === "rdv" ? `Confirmer le rendez-vous de ${nom}` : type === "devis" ? `Établir le devis personnalisé de ${nom}${o?.assureur ? ` (${o.assureur})` : ""}` : `Rappeler ${nom} (demande d’accompagnement)`;
    await createTask({ client_id: data.client_id, titre, categorie: type === "devis" ? "suivi" : "appel", echeance: addHours(new Date(), 1), auto: true, origine: `ctap_${type}` });
    await notify("nouveau_lead", `${label} : ${nom}`, SOURCE, `/gpf/contacts/${data.client_id}`);
  }
  return NextResponse.json({ ok: true, client_id: data.client_id });
}

/* ---------- Entonnoir anonyme : +1 au compteur du jour de l'étape atteinte ---------- */

async function etape(body: Record<string, unknown>) {
  const nom = typeof body.etape === "string" ? body.etape : "";
  const rang = ETAPES_CTAP.findIndex((e) => e.etape === nom);
  const jour = typeof body.jour === "string" && /^\d{4}-\d{2}-\d{2}$/.test(body.jour) ? body.jour : null;
  const parcours = typeof body.parcours === "string" && /^[a-z_]{1,20}$/.test(body.parcours) ? body.parcours : "inconnu";
  if (rang < 0 || !jour) return refus(400, "champs");
  const { error } = await supabaseAdmin.rpc("ctap_entonnoir_compter", { p_jour: jour, p_parcours: parcours, p_etape: nom, p_rang: ETAPES_CTAP[rang].rang });
  if (error) return refus(500, "enregistrement");
  return NextResponse.json({ ok: true });
}
