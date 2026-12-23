// Fiyat alarmı bildirimleri
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("push", (e) => {
  let msg = {};
  try { msg = e.data.json(); } catch {}
  e.waitUntil(self.registration.showNotification(msg.title || "Rota Avcısı", {
    body: msg.body || "Fiyat alarmında yenilik var.",
    icon: "icon-192.png",
    tag: msg.tag,
    data: { url: msg.url || self.registration.scope },
  }));
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil((async () => {
    const url = e.notification.data.url;
    const [open] = await self.clients.matchAll({ type: "window" });
    if (open) {
      try {
        await open.focus();
        return await open.navigate(url);
      } catch {}
    }
    return self.clients.openWindow(url);
  })());
});
