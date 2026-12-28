const C="duet-2",F=["./","manifest.webmanifest","icon-192.png","icon-512.png"];
addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request,e.request.mode==="navigate"?{cache:"no-cache"}:{}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request.mode==="navigate"?"./":e.request,k))}return r}).catch(()=>caches.match(e.request.mode==="navigate"?"./":e.request)))});
/* tapping a message notification brings Duet back, on Chat */
addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>{const c=l[0];if(!c)return clients.openWindow("./");c.postMessage("chat");return c.focus()}))});
