const CACHE='physical-v02';
const ASSETS=["./", "./index.html", "./manifest.webmanifest", "./squat.jpg", "./icon192.png", "./icon512.png", "./images/cable-row-v02-1122.webp", "./images/cable-row-v02-240.webp", "./images/cable-row-v02-672.webp", "./images/chest-press-v02-1122.webp", "./images/chest-press-v02-240.webp", "./images/chest-press-v02-672.webp", "./images/leg-extension-v02-1122.webp", "./images/leg-extension-v02-240.webp", "./images/leg-extension-v02-672.webp", "./images/leg-press-v02-1122.webp", "./images/leg-press-v02-240.webp", "./images/leg-press-v02-672.webp", "./images/shoulder-press-v02-1122.webp", "./images/shoulder-press-v02-240.webp", "./images/shoulder-press-v02-672.webp"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE&&k.startsWith('physical-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
 e.respondWith(caches.open(CACHE).then(async cache=>{
  if(e.request.mode==='navigate'){
   try{const response=await fetch(e.request);if(response.ok)await cache.put('./index.html',response.clone());return response}
   catch{return await cache.match('./index.html')||Response.error()}
  }
  return await cache.match(e.request)||fetch(e.request);
 }));
});
