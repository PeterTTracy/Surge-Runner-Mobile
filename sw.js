// Service worker: lets the installed game start with no connection.
// The page itself is fetched from the network first, so a new build shows up as soon as the phone is online;
// the cached copy is only used when the network fails. Fonts and icons are served from the cache once fetched.
const CACHE='surge-runner-v1';
const SHELL=['./','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png'];
const FONT_HOSTS=['fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const url=new URL(req.url),font=FONT_HOSTS.includes(url.hostname);
  if(url.origin!==location.origin&&!font)return;
  const keep=res=>{if(res&&(res.ok||res.type==='opaque')){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy))}return res};
  if(font||url.pathname.includes('/icons/')){
    e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(keep)));
  }else{
    e.respondWith(fetch(req).then(keep).catch(()=>caches.match(req,{ignoreSearch:true}).then(hit=>hit||(req.mode==='navigate'?caches.match('./'):Response.error()))));
  }
});
