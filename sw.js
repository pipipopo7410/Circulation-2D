const SCOPE=new URL(self.registration.scope);
const CACHE='blood2d-unified-v2.8.0-control-b4:'+SCOPE.pathname;
const ASSETS=['./','./index.html','./style.css','./app.js','./route.js','./advanced.js','./advanced.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./home-button.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;if(!new URL(e.request.url).pathname.startsWith(SCOPE.pathname))return;e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(x=>x||fetch(e.request)));});