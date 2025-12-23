const CACHE_NAME="sod-full-v13g";
const ASSETS=[
  "./","./index.html","./app.js","./manifest.json","./logo.png",
  "./sounds/dice.mp3","./sounds/steal.mp3","./sounds/impact.mp3","./sounds/banker.mp3","./sounds/timer.mp3",
  "./sounds/wheel-click.wav","./sounds/dice-roll.mp3"
  ,"./sounds/slow-clap.mp3"
];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE_NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));});
