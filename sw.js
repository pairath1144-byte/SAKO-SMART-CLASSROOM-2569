const C='sako-shell-v5.1';self.addEventListener('install',e=>e.waitUntil(self.skipWaiting().then(()=>caches.open(C).then(c=>c.addAll(['./','index.html','theme.css','app.js','config.js','manifest.json','logo.png','icon-192.png','icon-512.png'])))));self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});

self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('sako-shell-')&&k!==C).map(k=>caches.delete(k))))));
