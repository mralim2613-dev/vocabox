
const CACHE="vocabox-early-access-v1",ASSETS=["/api/app-config","/assets/landing-analytics.js","/practice.html","/assets/guide.css","/assets/guide.js","/assets/driver.css","/assets/driver.js.mjs","/assets/practice-features.css","/assets/mobile-navigation.js","/assets/language-picker.css","/assets/language-picker.js","/manifest.webmanifest","/icons/vocabox-180.png","/icons/vocabox-192.png","/icons/vocabox-512.png","/assets/install-vocabox.js","/assets/vocabox-account.js","/assets/vocabox-account.css","/assets/index-episode-54bc8dd184.js","/assets/episode-decks.mjs","/assets/episode-discovery.mjs","/assets/index-CpLzPiXy.css","/assets/index-DRiVQKR0.js","/assets/index-DeKd95xU.js","/assets/web-B5ruZqYW.js","/assets/web-CDy8fqWE.js","/catalog/de.json","/catalog/en.json","/catalog/meta.json","/catalog/ru.json","/delete-account.html","/favicon.svg","/index.html","/privacy.html","/support.html","/terms.html","/"];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);await cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})));await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith('vocabox-')&&name!==CACHE)await caches.delete(name);
 await self.clients.claim();
 for(const client of await self.clients.matchAll())client.postMessage({type:'vocabox-offline-ready'});
})()));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET'||url.origin!==self.location.origin)return;
 event.respondWith((async()=>{
  // Only public build assets are precached. Dev/preview servers can attach
  // Vary: Origin, while module requests send a different Origin header.
  const cache=await caches.open(CACHE);
  const landing=event.request.mode==='navigate'&&(url.pathname==='/'||url.pathname==='/index.html');
  if(landing){
   try{return await fetch(event.request)}catch{return cache.match('/index.html')}
  }
  const cached=await cache.match(event.request,{ignoreVary:true});
  if(cached)return cached;
  try{return await fetch(event.request)}catch(error){
   if(event.request.mode==='navigate'&&url.pathname==='/practice.html')return cache.match('/practice.html');
   throw error;
  }
 })());
});
