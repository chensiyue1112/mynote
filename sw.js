/* 仅用于满足 PWA 安装条件；不做缓存，避免页面内容变旧 */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));
