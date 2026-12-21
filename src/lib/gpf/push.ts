import "server-only";
import webpush from "web-push";
import { supabaseAdmin } from "@/lib/supabase";
import { cabinetEmail } from "@/lib/gpf/mailer";

/**
 * Alertes push du CRM (Web Push standard, gratuit, sans service tiers payant) :
 * une notification s'affiche sur le téléphone même quand GPF est fermé.
 * Sur iPhone, GPF doit être ajouté à l'écran d'accueil (iOS 16.4 ou plus).
 * Les clés VAPID sont générées une fois par le serveur et gardées en base (table gpf_cles_techniques).
 */
type Cles = { publicKey: string; privateKey: string };
let cache: Cles | null = null;

export async function clesVapid(): Promise<Cles | null> {
  if (cache) return cache;
  const { data, error } = await supabaseAdmin.from("gpf_cles_techniques").select("valeur").eq("nom", "vapid").maybeSingle();
  if (error) {
    console.error("[push] table gpf_cles_techniques absente (migration 018 ?)", error.message);
    return null;
  }
  if (data?.valeur) {
    cache = JSON.parse(data.valeur) as Cles;
    return cache;
  }
  const nouvelles = webpush.generateVAPIDKeys();
  // Deux premiers appels simultanés : la première clé enregistrée gagne, l'autre est relue.
  await supabaseAdmin.from("gpf_cles_techniques").insert({ nom: "vapid", valeur: JSON.stringify(nouvelles) });
  const { data: relue } = await supabaseAdmin.from("gpf_cles_techniques").select("valeur").eq("nom", "vapid").maybeSingle();
  cache = relue?.valeur ? (JSON.parse(relue.valeur) as Cles) : null;
  return cache;
}

export type AlertePush = { titre: string; message?: string | null; lien?: string | null };

/** Envoie l'alerte à tous les appareils abonnés. Ne fait jamais échouer l'action appelante. */
export async function envoyerPush(a: AlertePush, seulement?: string) {
  try {
    const cles = await clesVapid();
    if (!cles) return { envoyes: 0 };
    let q = supabaseAdmin.from("gpf_push_abonnements").select("id, endpoint, p256dh, auth, echecs");
    if (seulement) q = q.eq("endpoint", seulement);
    const { data: abonnements } = await q;
    if (!abonnements?.length) return { envoyes: 0 };
    const charge = JSON.stringify({ titre: a.titre.slice(0, 120), message: (a.message ?? "").slice(0, 240), lien: a.lien?.startsWith("/gpf") ? a.lien : "/gpf" });
    let envoyes = 0;
    await Promise.all(
      abonnements.map(async (s) => {
        try {
          await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, charge, {
            vapidDetails: { subject: `mailto:${cabinetEmail()}`, publicKey: cles.publicKey, privateKey: cles.privateKey },
            TTL: 4 * 3600,
            urgency: "high",
            timeout: 8000
          });
          envoyes++;
          await supabaseAdmin.from("gpf_push_abonnements").update({ dernier_envoi_at: new Date().toISOString(), echecs: 0 }).eq("id", s.id);
        } catch (e) {
          const code = (e as { statusCode?: number }).statusCode;
          // 404/410 : l'appareil a retiré l'autorisation ou GPF a été supprimé de l'écran d'accueil.
          if (code === 404 || code === 410 || (s.echecs ?? 0) >= 9) await supabaseAdmin.from("gpf_push_abonnements").delete().eq("id", s.id);
          else await supabaseAdmin.from("gpf_push_abonnements").update({ echecs: (s.echecs ?? 0) + 1 }).eq("id", s.id);
          console.error("[push] envoi refusé", code ?? (e instanceof Error ? e.message : e));
        }
      })
    );
    return { envoyes };
  } catch (e) {
    console.error("[push] alerte non envoyée", e instanceof Error ? e.message : e);
    return { envoyes: 0 };
  }
}
