const C='electrical-tools-gh-v3-24-1';
const F=['./','./index.html','./app.html','./manifest.json','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
/* Always check the server for the newest files (a quick "not modified" when nothing changed),
   so a new upload shows on the next open instead of after the host's 10-minute cache.
   The saved copy is used only when the phone is offline. */
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).catch(()=>{}));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const same=new URL(e.request.url).origin===self.location.origin;e.respondWith(fetch(e.request,same?{cache:'no-cache'}:undefined).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));});
