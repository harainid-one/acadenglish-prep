/* Service worker: file aplikasi disimpan supaya cepat & bisa dibuka offline. Ganti VERSI setiap update. */
const VERSI="acadeng-2026-12-30a";
const SHELL=["./","index.html","manifest.webmanifest","firebase-config.js","fb.js","data-core.js","data-grammar.js","data-practice.js","data-ielts.js","data-toefl.js","data-toeic.js","pt-ielts-1.js","pt-ielts-2.js","tryout.js","materi.js","squad.js","sync.js","gamify.js","lesson-data.js","lesson-audio.js","lessons.js","icons/icon-192.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSI).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSI).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin||u.pathname.includes("/audio/"))return;
 const isPage=e.request.mode==="navigate";
 e.respondWith((async()=>{const c=await caches.open(VERSI);
  if(isPage){try{const r=await fetch(e.request);c.put("index.html",r.clone());return r}catch(x){return (await c.match("index.html"))||Response.error()}}
  const hit=await c.match(e.request,{ignoreSearch:true});
  const net=fetch(e.request).then(r=>{if(r.ok&&!e.request.headers.get("range"))c.put(e.request,r.clone());return r}).catch(()=>hit);
  return hit||net})())});
