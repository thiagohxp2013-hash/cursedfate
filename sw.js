const V='cf-v161';const F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','icon-maskable-512.png','modohistoria/capa.jpg','modohistoria/letra.woff2'];
const TMO=5000; // se a rede demorar mais que isso para responder, usa a cópia guardada (o jogo abre mesmo com internet ruim)
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x.indexOf('cfsm-')!==0).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;
  if(u.pathname.indexOf('/brawl/')>=0||u.pathname.indexOf('/storymode')>=0)return; // o mini jogo (brawl) e o Story Mode têm o próprio funcionamento
  if(/\.mp4$/.test(u.pathname))return; // o trailer vem direto da internet, não fica guardado
  const fromCache=()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):null));
  // rede primeiro (sempre a versão mais nova); sem rede ou rede lenta, usa a cópia guardada
  const net=fetch(r).then(n=>{if(n&&n.ok){const c=n.clone();caches.open(V).then(x=>x.put(r,c)).catch(()=>{});}return n;});
  const slow=new Promise(res=>{setTimeout(()=>{fromCache().then(m=>{if(m)res(m);});},TMO);});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(Promise.race([net.catch(()=>fromCache().then(m=>m||Response.error())),slow]));
});

// Lembrete do Desafio do Dia (o aviso chega sem conteúdo; o texto é montado aqui)
self.addEventListener('push',e=>{const en=/^en/i.test(self.navigator&&navigator.language||'');e.waitUntil(self.registration.showNotification(en?'🧩 Daily Challenge':'🧩 Desafio do Dia',{body:en?"You haven't done today's challenge yet. Win and get 1 pack!":'Você ainda não fez o desafio de hoje. Vença e ganhe 1 pacote!',icon:'icon-192.png',badge:'icon-192.png',tag:'cf-desafio',data:{url:'./'}}));});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c)return c.focus();}return clients.openWindow('./');}));});
