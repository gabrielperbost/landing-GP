import { NextResponse } from "next/server";
import { createAprilClient } from "@/lib/borrower-pricing/client.cjs";
import type { PricingClient } from "@/lib/borrower-pricing/quote.cjs";
import { signatureCtapValide } from "@/lib/gpf/ctap";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

/**
 * Passerelle de tarification April pour CompareTonAssuranceDePret.com.
 * Décision de Gabriel (21/12/2026) : le comparateur utilise les accès April de
 * GP FINANCES, dont le secret reste uniquement ici. Le comparateur envoie, signée
 * comme le connecteur CRM, une demande de tarif déjà construite par
 * build-request.cjs (fichier identique dans les deux projets) et reçoit la réponse
 * brute d'April. Seule l'opération de tarification est relayée : aucune donnée
 * n'est enregistrée ici et aucun e-mail n'est envoyé.
 */
const TAILLE_MAX = 32_000;
const entetes = { "Cache-Control": "no-store" };

let client: PricingClient | null | undefined;
function aprilClient(): PricingClient | null {
  if (client !== undefined) return client;
  const clientId = process.env.APRIL_CLIENT_ID;
  const clientSecret = process.env.APRIL_CLIENT_SECRET;
  if (!clientId || !clientSecret) return (client = null);
  const production = process.env.APRIL_ENVIRONMENT === "production";
  try {
    client = createAprilClient({
      clientId,
      clientSecret,
      environment: production ? "production" : "integration",
      allowProduction: production && process.env.APRIL_ALLOW_PRODUCTION === "true",
    });
  } catch {
    client = null;
  }
  return client;
}

const refus = (status: number, error: string) => NextResponse.json({ ok: false, error }, { status, headers: entetes });

export async function POST(request: Request) {
  if (!process.env.CTAP_CRM_SECRET?.trim()) return refus(503, "non_configure");
  const brut = await request.text();
  if (Buffer.byteLength(brut) > TAILLE_MAX) return refus(413, "taille");
  if (!signatureCtapValide(request, brut)) return refus(401, "signature");

  let projet: unknown;
  try {
    projet = (JSON.parse(brut) as { projet?: unknown }).projet;
  } catch {
    return refus(400, "format");
  }
  if (!projet || typeof projet !== "object" || Array.isArray(projet) || (projet as { $type?: unknown }).$type !== "Emprunteur")
    return refus(400, "projet");

  const pricing = aprilClient();
  if (!pricing) return refus(503, "april_non_configure");
  const environnement = (pricing as unknown as { environment?: string }).environment ?? "integration";
  try {
    const reponse = await pricing.price(projet);
    return NextResponse.json({ ok: true, environnement, reponse }, { headers: entetes });
  } catch (e) {
    // Code et statut HTTP d'April seulement (jamais de jeton ni de détail d'identifiants) :
    // un 412 signifie que le contrat refuse ce profil, ce que le comparateur doit distinguer d'une panne.
    const err = e as { code?: unknown; status?: unknown };
    console.warn("[ctap-april] tarif non obtenu", err.code, err.status);
    return NextResponse.json(
      { ok: false, error: typeof err.code === "string" ? err.code : "APRIL_ERREUR", statut: typeof err.status === "number" ? err.status : null },
      { status: 502, headers: entetes }
    );
  }
}
