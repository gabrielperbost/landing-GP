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
