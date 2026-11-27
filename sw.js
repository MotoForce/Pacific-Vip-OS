const CACHE="twosix-3.0-remote-real-v1";
const ASSETS=[
 "./","./index.html","./styles.css","./app.js","./manifest.webmanifest",
 "./icons/icon-192.svg","./icons/icon-512.svg",
 "./assets/wallpapers/01-classic-blue.svg",
 "./assets/wallpapers/02-light-minimal.svg",
 "./assets/wallpapers/03-neon-tech.svg",
 "./assets/wallpapers/04-executive-graphite.svg",
 "./assets/wallpapers/05-soft-abstract.svg"
];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET")return;
 e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match("./index.html"))));
});