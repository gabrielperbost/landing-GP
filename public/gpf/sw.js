// Service worker de GPF : affiche les alertes push du CRM (nouveau prospect…) même quand GPF est fermé.
// Portée : /gpf/ uniquement. Aucune mise en cache de pages ni de données.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("push", (e) => {
  let d = {};
  try {
    d = e.data ? e.data.json() : {};
  } catch (_) {
    d = { titre: e.data ? e.data.text() : "" };
  }
  const titre = d.titre || "GPF — nouvelle alerte";
  e.waitUntil(
    self.registration.showNotification(titre, {
      body: d.message || "",
      icon: "/gpf/icon-192.png",
      badge: "/gpf/icon-192.png",
      tag: d.lien || "gpf",
      renotify: true,
      data: { lien: typeof d.lien === "string" && d.lien.startsWith("/gpf") ? d.lien : "/gpf" }
    })
  );
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const lien = (e.notification.data && e.notification.data.lien) || "/gpf";
  e.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((fenetres) => {
      for (const f of fenetres) {
        if (new URL(f.url).pathname.startsWith("/gpf") && "focus" in f) {
          f.navigate(lien).catch(() => {});
          return f.focus();
        }
      }
      return self.clients.openWindow(lien);
    })
  );
});
