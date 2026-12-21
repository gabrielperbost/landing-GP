"use client";
import { useEffect, useState } from "react";
import { Carte, PageHeader } from "@/components/gpf/PageHeader";
import { CABINET } from "@/lib/gpf/cabinet";

type MigrationStatus = {
  bootstrap: boolean;
  bootstrapError: string | null;
  applied: { name: string; applied_at: string }[];
  pending: { name: string; description: string }[];
};

export default function ParametresPage() {
  const [status, setStatus] = useState<MigrationStatus | null>(null);
  const [migrating, setMigrating] = useState(false);
  const [migrationMsg, setMigrationMsg] = useState<string | null>(null);
  const [backupMsg, setBackupMsg] = useState<string | null>(null);
  const [backingUp, setBackingUp] = useState(false);

  const loadStatus = async () => {
    const res = await fetch("/api/gpf/admin/migrations");
    const data = await res.json();
    if (data.ok) setStatus(data);
  };

  useEffect(() => {
    loadStatus();
  }, []);

  const migrate = async () => {
    setMigrating(true);
    setMigrationMsg(null);
    const res = await fetch("/api/gpf/admin/migrations", { method: "POST" });
    const data = await res.json().catch(() => ({}));
    setMigrating(false);
    setMigrationMsg(
      data.ok
        ? `Mises à jour appliquées : ${data.results.map((r: { name: string }) => r.name).join(", ") || "aucune"}.`
        : `Échec : ${data.error ?? data.results?.find((r: { ok: boolean }) => !r.ok)?.error ?? "erreur inconnue"}`
    );
    loadStatus();
  };

  const backup = async () => {
    setBackingUp(true);
    setBackupMsg(null);
    const res = await fetch("/api/gpf/admin/backup", { method: "POST" });
    const data = await res.json().catch(() => ({}));
    setBackingUp(false);
    setBackupMsg(data.ok ? `Sauvegarde envoyée à ${data.destinataire} (${Math.round(data.taille / 1024)} Ko).` : `Échec : ${data.error ?? "erreur inconnue"}`);
  };

  const ligne = (label: string, valeur: string) => (
    <div className="flex justify-between gap-4 px-4 py-2.5 border-b border-[var(--gpf-border-soft)] last:border-0 text-sm">
      <span className="text-[var(--gpf-muted)]">{label}</span>
      <span className="text-[var(--gpf-ink)] text-right">{valeur}</span>
    </div>
  );

  return (
    <div className="flex flex-col gap-5">
      <PageHeader titre="Paramètres" />

      <Carte titre="Cabinet">
        {ligne("Raison sociale", CABINET.nom)}
        {ligne("Dirigeant", CABINET.dirigeant)}
        {ligne("ORIAS", CABINET.orias)}
        {ligne("SIREN", CABINET.siren)}
        {ligne("RCS", CABINET.rcs)}
        {ligne("Siège social", `${CABINET.adresse}, ${CABINET.codePostal} ${CABINET.ville}`)}
        {ligne("Bureaux", `${CABINET.bureaux}, ${CABINET.codePostal} ${CABINET.ville}`)}
        {ligne("E-mail", CABINET.email)}
      </Carte>

      <Carte titre="Sécurité">
        {ligne("Double authentification", "Active et obligatoire")}
        {ligne("Durée de session", "24 heures")}
        {ligne("Suppressions", "Corbeille 30 jours, puis purge automatique")}
        {ligne("Données de santé", "Aucune catégorie prévue, aucun stockage")}
      </Carte>

      <AlertesTelephone />

      <NotificationsNavigateur />

      <Carte titre="Sauvegardes">
        <div className="px-4 py-3 text-sm text-[var(--gpf-muted)]">
          Chaque lundi, un export chiffré de toutes les données du CRM est envoyé à l&apos;adresse du cabinet. Il ne s&apos;ouvre qu&apos;avec la clé
          de sauvegarde rangée dans votre gestionnaire de mots de passe.
        </div>
        <div className="px-4 pb-4 flex items-center gap-3 flex-wrap">
          <button onClick={backup} disabled={backingUp} className="rounded-full bg-[#CDAA5A] text-[#071c2c] text-xs font-semibold px-4 py-2 disabled:opacity-50">
            {backingUp ? "Envoi…" : "Envoyer une sauvegarde maintenant"}
          </button>
          {backupMsg ? <span className="text-xs text-[var(--gpf-muted)]">{backupMsg}</span> : null}
        </div>
      </Carte>

      <Carte titre="Base de données">
        {!status ? (
          <div className="px-4 py-3 text-sm text-[var(--gpf-subtle)]">Lecture de l&apos;état…</div>
        ) : !status.bootstrap ? (
          <div className="px-4 py-3 text-sm text-[#b3463f]">
            Les mises à jour automatiques ne sont pas encore activées : le script SQL « migration 005 » doit être exécuté une fois dans Supabase.
          </div>
        ) : (
          <>
            <div className="px-4 py-3 text-sm text-[var(--gpf-muted)]">
              {status.pending.length === 0
                ? "La base est à jour."
                : `${status.pending.length} mise(s) à jour en attente : ${status.pending.map((p) => p.description).join(" ; ")}`}
            </div>
            <div className="px-4 pb-4 flex items-center gap-3 flex-wrap">
              <button
                onClick={migrate}
                disabled={migrating || status.pending.length === 0}
                className="rounded-full bg-[#CDAA5A] text-[#071c2c] text-xs font-semibold px-4 py-2 disabled:opacity-40"
              >
                {migrating ? "Application…" : "Appliquer les mises à jour"}
              </button>
              {migrationMsg ? <span className="text-xs text-[var(--gpf-muted)]">{migrationMsg}</span> : null}
            </div>
            <div className="px-4 pb-3 text-[11px] text-[var(--gpf-subtle)]">
              Déjà appliquées : {status.applied.map((a) => a.name).join(", ") || "—"}
            </div>
          </>
        )}
      </Carte>
    </div>
  );
}

function NotificationsNavigateur() {
  const [actif, setActif] = useState(false);
  const [info, setInfo] = useState<string | null>(null);

  useEffect(() => {
    try {
      setActif(localStorage.getItem("gpf-notif-navigateur") === "1" && "Notification" in window && window.Notification.permission === "granted");
    } catch {
      setActif(false);
    }
  }, []);

  const basculer = async () => {
    if (!("Notification" in window)) {
      setInfo("Ce navigateur ne gère pas les notifications.");
      return;
    }
    if (actif) {
      try {
        localStorage.setItem("gpf-notif-navigateur", "0");
      } catch {
        // stockage indisponible
      }
      setActif(false);
      return;
    }
    const permission = await window.Notification.requestPermission();
    if (permission !== "granted") {
      setInfo("Autorisation refusée par le navigateur.");
      return;
    }
    try {
      localStorage.setItem("gpf-notif-navigateur", "1");
    } catch {
      // stockage indisponible
    }
    setActif(true);
    setInfo(null);
  };

  return (
    <Carte titre="Notifications">
      <div className="px-4 py-3 flex items-center justify-between gap-4">
        <div>
          <div className="text-sm text-[var(--gpf-ink)]">Notifications du navigateur</div>
          <div className="text-xs text-[var(--gpf-muted)]">Nouveau lead, pièce reçue ou manquante, bordereau rapproché, échéance proche : une alerte s&apos;affiche même si l&apos;onglet est en arrière-plan.</div>
          {info ? <div className="text-xs text-[#b3463f] mt-1">{info}</div> : null}
        </div>
        <button
          onClick={basculer}
          className={`rounded-full px-4 py-2 text-xs font-semibold shrink-0 ${actif ? "bg-[#2f9e6e] text-white" : "border border-[var(--gpf-border)] text-[var(--gpf-ink)]"}`}
        >
          {actif ? "Activées" : "Activer"}
        </button>
      </div>
    </Carte>
  );
}

/** Clé publique VAPID (base64url) → octets attendus par PushManager.subscribe. */
function octetsCle(cle: string) {
  const b = atob((cle + "=".repeat((4 - (cle.length % 4)) % 4)).replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(b, (c) => c.charCodeAt(0));
}

/**
 * Alertes push sur le téléphone (Web Push) : une notification arrive à chaque nouveau prospect,
 * même quand GPF est fermé. Sur iPhone, GPF doit d'abord être ajouté à l'écran d'accueil.
 */
function AlertesTelephone() {
  const [etat, setEtat] = useState<"chargement" | "indisponible" | "iphone" | "inactif" | "actif">("chargement");
  const [occupe, setOccupe] = useState(false);
  const [info, setInfo] = useState<string | null>(null);
  const [appareils, setAppareils] = useState<number | null>(null);

  useEffect(() => {
    (async () => {
      const iphone = /iPhone|iPad|iPod/.test(navigator.userAgent);
      const installe = window.matchMedia?.("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
      if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
        setEtat(iphone && !installe ? "iphone" : "indisponible");
        return;
      }
      const r = await fetch("/api/gpf/push").then((x) => x.json()).catch(() => null);
      if (typeof r?.appareils === "number") setAppareils(r.appareils);
      const reg = await navigator.serviceWorker.getRegistration("/gpf/");
      const abo = await reg?.pushManager.getSubscription();
      setEtat(abo ? "actif" : "inactif");
    })().catch(() => setEtat("indisponible"));
  }, []);

  const tester = async (endpoint: string) => {
    const r = await fetch("/api/gpf/push", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ test: true, endpoint }) }).then((x) => x.json()).catch(() => null);
    setInfo(r?.ok ? "Alerte de test envoyée : elle doit apparaître dans quelques secondes." : "L'alerte de test n'est pas partie. Réessayez dans un instant.");
  };

  const activer = async () => {
    setOccupe(true);
    setInfo(null);
    try {
      const permission = await window.Notification.requestPermission();
      if (permission !== "granted") {
        setInfo("Autorisation refusée. Sur iPhone : Réglages > Notifications > GPF.");
        return;
      }
      const reg = await navigator.serviceWorker.register("/gpf/sw.js", { scope: "/gpf/" });
      await navigator.serviceWorker.ready;
      const cle = await fetch("/api/gpf/push").then((x) => x.json());
      if (!cle?.publicKey) throw new Error(cle?.error ?? "cle");
      const abo = (await reg.pushManager.getSubscription()) ?? (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: octetsCle(cle.publicKey) }));
      const appareil = /iPhone/.test(navigator.userAgent) ? "iPhone" : /iPad/.test(navigator.userAgent) ? "iPad" : /Android/.test(navigator.userAgent) ? "Android" : /Mac/.test(navigator.userAgent) ? "Mac" : "Ordinateur";
      const r = await fetch("/api/gpf/push", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ abonnement: abo.toJSON(), appareil }) });
      if (!r.ok) throw new Error("enregistrement");
      setEtat("actif");
      setAppareils((n) => (n ?? 0) + 1);
      await tester(abo.endpoint);
    } catch (e) {
      setInfo(`Activation impossible (${e instanceof Error ? e.message : "erreur"}).`);
    } finally {
      setOccupe(false);
    }
  };

  const desactiver = async () => {
    setOccupe(true);
    try {
      const reg = await navigator.serviceWorker.getRegistration("/gpf/");
      const abo = await reg?.pushManager.getSubscription();
      if (abo) {
        await fetch("/api/gpf/push", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ endpoint: abo.endpoint }) });
        await abo.unsubscribe();
      }
      setEtat("inactif");
      setInfo(null);
    } finally {
      setOccupe(false);
    }
  };

  const envoyerTest = async () => {
    const reg = await navigator.serviceWorker.getRegistration("/gpf/");
    const abo = await reg?.pushManager.getSubscription();
    if (abo) await tester(abo.endpoint);
  };

  return (
    <Carte titre="Alertes sur ce téléphone">
      <div className="px-4 py-3 flex items-center justify-between gap-4">
        <div>
          <div className="text-sm text-[var(--gpf-ink)]">Alerte à chaque nouveau prospect</div>
          <div className="text-xs text-[var(--gpf-muted)]">
            Simulation sur le comparateur, demande de rappel, nouveau lead : une notification arrive sur cet appareil, même quand GPF est fermé.
            {appareils ? ` ${appareils} appareil${appareils > 1 ? "s" : ""} abonné${appareils > 1 ? "s" : ""}.` : ""}
          </div>
          {etat === "iphone" ? (
            <div className="text-xs text-[var(--gpf-ink)] mt-2 leading-relaxed">
              Sur iPhone, ajoutez d&apos;abord GPF à l&apos;écran d&apos;accueil : dans Safari, touchez <strong>Partager</strong> puis <strong>« Sur l&apos;écran d&apos;accueil »</strong>.
              Ouvrez ensuite GPF depuis son icône, revenez dans Paramètres et touchez « Activer ».
            </div>
          ) : null}
          {etat === "indisponible" ? <div className="text-xs text-[#b3463f] mt-1">Ce navigateur ne gère pas les alertes push.</div> : null}
          {info ? <div className="text-xs text-[var(--gpf-ink)] mt-1">{info}</div> : null}
        </div>
        {etat === "inactif" || etat === "actif" ? (
          <div className="flex flex-col gap-2 shrink-0">
            <button
              onClick={etat === "actif" ? desactiver : activer}
              disabled={occupe}
              className={`rounded-full px-4 py-2 text-xs font-semibold disabled:opacity-50 ${etat === "actif" ? "bg-[#2f9e6e] text-white" : "bg-[#CDAA5A] text-[#071c2c]"}`}
            >
              {occupe ? "…" : etat === "actif" ? "Activées" : "Activer"}
            </button>
            {etat === "actif" ? (
              <button onClick={envoyerTest} className="rounded-full border border-[var(--gpf-border)] px-4 py-2 text-xs font-semibold text-[var(--gpf-ink)]">
                Tester
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    </Carte>
  );
}
