import { NextRequest, NextResponse } from "next/server";
import { hasValidGpfSession } from "@/lib/gpf/auth";
import { supabaseAdmin } from "@/lib/supabase";
import { ETAPES_CTAP } from "@/lib/gpf/ctap";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Entonnoir du comparateur sur N jours (compteurs anonymes) et simulations reçues dans le CRM. */
export async function GET(request: NextRequest) {
  if (!(await hasValidGpfSession())) return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  const jours = Math.max(1, Math.min(365, Number(request.nextUrl.searchParams.get("jours")) || 30));
  const parcours = request.nextUrl.searchParams.get("parcours");
  const depuis = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris" }).format(new Date(Date.now() - (jours - 1) * 86_400_000));
  let q = supabaseAdmin.from("ctap_entonnoir").select("jour, parcours, etape, vues").gte("jour", depuis);
  if (parcours && /^[a-z_]{1,20}$/.test(parcours)) q = q.eq("parcours", parcours);
  const [{ data, error }, { count: simulations }, premier] = await Promise.all([
    q,
    supabaseAdmin.from("ctap_simulations").select("id", { count: "exact", head: true }).gte("created_at", `${depuis}T00:00:00+01:00`),
    supabaseAdmin.from("ctap_entonnoir").select("jour").order("jour").limit(1)
  ]);
  if (error) return NextResponse.json({ ok: true, disponible: false, jours, etapes: [], simulations: 0, depuis: null });
  const total = new Map<string, number>();
  for (const l of data ?? []) total.set(l.etape, (total.get(l.etape) ?? 0) + l.vues);
  return NextResponse.json({
    ok: true,
    disponible: true,
    jours,
    depuis: premier.data?.[0]?.jour ?? null,
    simulations: simulations ?? 0,
    etapes: ETAPES_CTAP.map((e) => ({ ...e, vues: total.get(e.etape) ?? 0 }))
  });
}
