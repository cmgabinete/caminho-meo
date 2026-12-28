// Notificações do Caminho MEO com o jogo fechado. Não guarda páginas: o jogo abre sempre na versão mais recente.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data.json(); } catch (x) { /* sem conteúdo: mostra o texto geral */ }
  e.waitUntil(self.registration.showNotification('Caminho MEO', {
    body: d.texto || 'Há novidades no jogo.',
    icon: 'imagens/icone-192.png',
    lang: 'pt-PT',
    data: { url: d.url || './' },
  }));
});

// tocar na notificação: volta ao jogo se já estiver aberto, senão abre-o
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil((async () => {
    const abertas = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const jogo = abertas.find((c) => c.url.startsWith(self.registration.scope));
    if (jogo) return jogo.focus();
    return self.clients.openWindow(new URL(e.notification.data.url, self.registration.scope).href);
  })());
});
