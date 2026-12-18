// Red primero: los cambios se ven al instante. Solo avisa cuando no hay internet.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response(
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width">' +
    '<h2 style="font-family:sans-serif;padding:24px">Sin conexión. Revisa tu internet y vuelve a abrir la app.</h2>',
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
