const V='cf-v166';const F=['./','atividade.js','painel.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','icon-maskable-512.png','modohistoria/capa.jpg','modohistoria/letra.woff2'];
const TMO=6000; // se o jogo não chegar inteiro nesse tempo, abre a cópia guardada; a versão nova termina de baixar e entra na próxima vez
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(x=>new Request(x,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x.indexOf('cfsm-')!==0).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;
  if(u.search.indexOf('upd=')>=0)return; // conferência de versão nova: sempre da internet
  if(u.pathname.indexOf('/brawl/')>=0||u.pathname.indexOf('/storymode')>=0)return; // o mini jogo (brawl) e o Story Mode têm o próprio funcionamento
  if(/\.mp4$/.test(u.pathname))return; // o trailer vem direto da internet, não fica guardado
  const pag=r.mode==='navigate'&&/\/(index\.html)?$/.test(u.pathname),chave=pag?'./':r;
  const guardada=()=>caches.match(chave,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('./'):null));
  // a página só vale quando chega inteira: se a internet cair no meio, abre a cópia guardada
  const rede=fetch(r).then(async n=>{if(!n||!n.ok)return n;const t=await n.clone().blob();if(n.redirected)return n;const novo=()=>new Response(t,{status:200,headers:{'content-type':n.headers.get('content-type')||'text/html; charset=utf-8'}});await caches.open(V).then(x=>x.put(chave,novo())).catch(()=>{});return n;});
  e.waitUntil(rede.catch(()=>{}));
  e.respondWith((async()=>{
    const m=await guardada();
    if(!m)return rede;
    if(self.navigator&&navigator.onLine===false)return m;
    const lento=new Promise(res=>setTimeout(()=>res(m),TMO));
    return Promise.race([rede.then(n=>n&&n.status<500?n:m).catch(()=>m),lento]);
  })());
});

// Lembrete do Desafio do Dia (o aviso chega sem conteúdo; o texto é montado aqui)
self.addEventListener('push',e=>{const en=/^en/i.test(self.navigator&&navigator.language||'');e.waitUntil(self.registration.showNotification(en?'🧩 Daily Challenge':'🧩 Desafio do Dia',{body:en?"You haven't done today's challenge yet. Win and get 1 pack!":'Você ainda não fez o desafio de hoje. Vença e ganhe 1 pacote!',icon:'icon-192.png',badge:'icon-192.png',tag:'cf-desafio',data:{url:'./'}}));});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c)return c.focus();}return clients.openWindow('./');}));});
