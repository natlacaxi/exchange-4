const V='tx-v1',SH=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/icon-32.png','icons/icon-180.png','icons/badge-96.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SH)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
const put=(r,x)=>{const c=x.clone();caches.open(V).then(ch=>ch.put(r,c))};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.hostname==='www.gstatic.com'&&u.pathname.includes('/firebasejs/')){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(x=>{put(r,x);return x})));return}
 if(u.origin===location.origin)e.respondWith(fetch(r).then(x=>{put(r,x);return x}).catch(()=>caches.match(r).then(h=>h||caches.match('index.html'))))});
self.addEventListener('notificationclick',e=>{e.notification.close();const cid=(e.notification.data||{}).cid;
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{if(l[0]){l[0].focus();l[0].postMessage({cid})}else clients.openWindow('./#'+(cid||''))}))});
