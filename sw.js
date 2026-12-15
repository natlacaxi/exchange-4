/* Service worker — la liste SHELL et la version sont régénérées par `python3 tools/build.py` */
const V='tx-d2d369dd',SHELL=['./','css/auth.css','css/base.css','css/chat.css','css/community.css','css/list.css','css/motion.css','css/sheets.css','css/shell.css','favicon.ico','icons/badge-96.png','icons/icon-180.png','icons/icon-192.png','icons/icon-256.png','icons/icon-32.png','icons/icon-48.png','icons/icon-512.png','icons/icon-96.png','icons/icon-maskable-192.png','icons/icon-maskable-512.png','index.html','js/00-firebase.js','js/01-util.js','js/02-state.js','js/03-legal.js','js/04-auth.js','js/05-session.js','js/06-sync.js','js/07-notifs.js','js/08-list.js','js/09-chat.js','js/10-settings.js','js/11-install.js','js/12-groups.js','js/13-people.js','js/14-community.js','js/15-tabs.js','js/18-splash.js','js/19-start.js','manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
const put=(r,x)=>{if(x.ok){const c=x.clone();caches.open(V).then(ch=>ch.put(r,c))}};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.hostname==='www.gstatic.com'&&u.pathname.includes('/firebasejs/')){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(x=>{put(r,x);return x})));return}
 if(u.origin===location.origin)e.respondWith(fetch(r).then(x=>{put(r,x);return x}).catch(()=>caches.match(r).then(h=>h||caches.match('index.html'))))});
self.addEventListener('notificationclick',e=>{e.notification.close();const cid=(e.notification.data||{}).cid;
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{if(l[0]){l[0].focus();l[0].postMessage({cid})}else clients.openWindow('./#'+(cid||''))}))});
