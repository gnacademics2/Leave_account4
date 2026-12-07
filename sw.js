const C='leave-v2';
const A=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./jspdf.umd.min.js'].concat(['kannada','latin'].flatMap(s=>[400,600,700].map(w=>'./noto-sans-kannada-'+s+'-'+w+'-normal.woff2')));
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>{
 if(r){fetch(e.request).then(res=>{if(res&&res.ok)caches.open(C).then(c=>c.put(e.request,res))}).catch(()=>{});return r}
 return fetch(e.request).catch(()=>caches.match('./index.html'))}))});
