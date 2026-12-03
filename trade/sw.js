// ChartDesk service worker: only shows price-alert notifications. No offline caching, so
// a new deploy is never hidden behind a stale cached copy.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('push', (e) => {
  let d = {};
  try {
    d = e.data ? e.data.json() : {};
  } catch (err) {
    d = { title: e.data ? e.data.text() : 'ChartDesk' };
  }
  e.waitUntil(
    self.registration.showNotification(d.title || 'ChartDesk', {
      body: d.body || '',
      tag: d.tag || 'chartdesk',
      renotify: true,
      icon: 'icon-192.png',
      badge: 'icon-192.png',
      data: { url: d.url || './' },
    })
  );
});

// Tapping a notification opens the app on that ticker, reusing an open window if there is one.
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
  const symbol = new URL(url).searchParams.get('symbol');
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      const win = list.find((c) => c.url.startsWith(self.registration.scope));
      if (win) {
        if (symbol) win.postMessage({ type: 'open-symbol', symbol });
        return win.focus();
      }
      return self.clients.openWindow(url);
    })
  );
});
