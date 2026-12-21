import "server-only";
import { supabaseAdmin } from "@/lib/supabase";
import { envoyerPush } from "@/lib/gpf/push";

export type GpfNotificationType = "nouveau_lead" | "piece_recue" | "piece_manquante" | "bordereau" | "echeance" | "relance" | "conformite" | "info";

/** Types qui déclenchent aussi une alerte push sur le téléphone (les autres restent dans la cloche). */
const PUSH: ReadonlySet<GpfNotificationType> = new Set(["nouveau_lead"]);

/** Ajoute une notification au centre de notifications (cloche). Ne fait jamais échouer l'action appelante. */
export async function notify(type: GpfNotificationType, titre: string, message?: string, lien?: string) {
  const { error } = await supabaseAdmin.from("gpf_notifications").insert({ type, titre, message: message ?? null, lien: lien ?? null });
  if (error) console.error("gpf_notifications insert failed", error.message);
  if (PUSH.has(type)) await envoyerPush({ titre, message, lien });
}
