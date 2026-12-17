// © 2026 Mario. Todos los derechos reservados. Prohibida su copia, modificación, distribución o uso sin autorización escrita del autor. Uso autorizado: KERUNTA INSTALACIONES S.L.
// Solo para que el móvil deje instalar el panel como app. No guarda nada: el panel siempre va por la red.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
