const V='cf-v136';const F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','icon-maskable-512.png'];
const TMO=5000; // se a rede demorar mais que isso para responder, usa a cópia guardada (o jogo abre mesmo com internet ruim)
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;
  if(u.pathname.indexOf('/brawl/')>=0)return; // o mini jogo (pasta brawl) tem o próprio funcionamento
  const fromCache=()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):null));
  // rede primeiro (sempre a versão mais nova); sem rede ou rede lenta, usa a cópia guardada
  const net=fetch(r).then(n=>{if(n&&n.ok){const c=n.clone();caches.open(V).then(x=>x.put(r,c)).catch(()=>{});}return n;});
  const slow=new Promise(res=>{setTimeout(()=>{fromCache().then(m=>{if(m)res(m);});},TMO);});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(Promise.race([net.catch(()=>fromCache().then(m=>m||Response.error())),slow]));
});
