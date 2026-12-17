// Garde l'appli en mémoire sur le téléphone pour qu'elle marche sans réseau.
// Change le numéro de version quand on met à jour l'appli.
const C='bloom-v5';
const F=['./','index.html','manifest.webmanifest','apple-touch-icon.png','icon-192.png','icon-512.png','assets/flower.svg','assets/wordmark.svg','fonts/manrope.woff2','fonts/fraunces.woff2','fonts/fraunces-italic.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(hit=>{
    const net=fetch(e.request).then(res=>{
      if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp))}
      return res;
    }).catch(()=>hit);
    return hit||net;
  }));
});
