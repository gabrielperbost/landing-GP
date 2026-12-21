import { NextRequest, NextResponse } from "next/server";
import { hasValidGpfSession } from "@/lib/gpf/auth";
import { supabaseAdmin } from "@/lib/supabase";
import { clesVapid, envoyerPush } from "@/lib/gpf/push";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const refus = (status: number, error: string) => NextResponse.json({ ok: false, error }, { status });
const endpointValide = (v: unknown): v is string => typeof v === "string" && v.length <= 1000 && /^https:\/\/[^\s]+$/.test(v);

/** Clé publique pour abonner un appareil, et nombre d'appareils déjà abonnés. */
export async function GET() {
  if (!(await hasValidGpfSession())) return refus(401, "unauthorized");
  const cles = await clesVapid();
  if (!cles) return refus(503, "migration_018");
  const { count } = await supabaseAdmin.from("gpf_push_abonnements").select("id", { count: "exact", head: true });
  return NextResponse.json({ ok: true, publicKey: cles.publicKey, appareils: count ?? 0 });
}

/** Abonne cet appareil (body.abonnement) ou lui envoie une alerte de test (body.test + body.endpoint). */
export async function POST(request: NextRequest) {
  if (!(await hasValidGpfSession())) return refus(401, "unauthorized");
  const body = await request.json().catch(() => null);
  if (body?.test) {
    if (!endpointValide(body.endpoint)) return refus(400, "endpoint");
    const r = await envoyerPush({ titre: "Alertes GPF activées", message: "Vous serez prévenu ici à chaque nouveau prospect.", lien: "/gpf" }, body.endpoint);
    return NextResponse.json({ ok: r.envoyes > 0, envoyes: r.envoyes });
  }
  const s = body?.abonnement;
  if (!endpointValide(s?.endpoint) || typeof s?.keys?.p256dh !== "string" || typeof s?.keys?.auth !== "string") return refus(400, "abonnement");
  const appareil = typeof body.appareil === "string" ? body.appareil.slice(0, 120) : null;
  const { error } = await supabaseAdmin
    .from("gpf_push_abonnements")
    .upsert({ endpoint: s.endpoint, p256dh: s.keys.p256dh.slice(0, 200), auth: s.keys.auth.slice(0, 100), appareil, echecs: 0 }, { onConflict: "endpoint" });
  if (error) return refus(500, error.message);
  return NextResponse.json({ ok: true });
}

/** Désabonne cet appareil. */
export async function DELETE(request: NextRequest) {
  if (!(await hasValidGpfSession())) return refus(401, "unauthorized");
  const body = await request.json().catch(() => null);
  if (!endpointValide(body?.endpoint)) return refus(400, "endpoint");
  await supabaseAdmin.from("gpf_push_abonnements").delete().eq("endpoint", body.endpoint);
  return NextResponse.json({ ok: true });
}
