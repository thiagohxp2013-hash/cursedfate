// Cursed Fate 14.3: registro de atividade (para o painel) e aviso de versão nova.
// Guarda só o apelido, a parte do jogo e o tempo. Quem está em "Aparecer offline" entra sem nome.
(function(){
// pasta de onde este arquivo veio (no APK o jogo roda de dentro do aparelho, então precisa do endereço completo)
var BASE=((document.currentScript&&document.currentScript.src)||'').replace(/atividade\.js.*$/,'');
var DB=window.CF_DB||'https://cursedfate-b5f95-default-rtdb.firebaseio.com';
var BUILD=169, PASSO=30, PARADO=5*60000;
var historia=/\/storymode(\/|$)/.test(location.pathname);

// ---------- quem é
// No APK o Modo História abre em outro endereço, que não conhece a conta: o jogo manda o apelido junto
// (depois do #, que não vai para o servidor).
if(historia){try{var h=/#cfq=([^&]+)/.exec(location.hash);if(h){localStorage.setItem('cf_quem',decodeURIComponent(h[1]));history.replaceState(null,'',location.pathname+location.search);}}catch(e){}}
window.cfVai=function(fora){
  try{
    if(!fora){localStorage.removeItem('cf_quem');return '';} // mesmo endereço: a conta já está lá
    var j=JSON.parse(localStorage.getItem('cf_accs')||'null'),p=j&&j.accs&&j.accs[j.cur];
    var q=p&&p.id&&!p.guest?(p.hide?{h:1}:{i:p.id,n:p.name}):{};
    return '#cfq='+encodeURIComponent(JSON.stringify(q));
  }catch(e){return '';}
};
function eu(){
  var p=null;try{var j=JSON.parse(localStorage.getItem('cf_accs')||'null');p=j&&j.accs&&j.accs[j.cur];}catch(e){}
  if(historia){try{var q=JSON.parse(localStorage.getItem('cf_quem')||'null');if(q)p=q.h?{hide:true}:q.i?{id:q.i,name:q.n}:null;}catch(e){}}
  if(p&&p.id&&!p.guest&&!p.hide)return{id:String(p.id).replace(/[^A-Za-z0-9_-]/g,'').slice(0,40),n:String(p.name||'Jogador').slice(0,24)};
  var a='';try{a=localStorage.getItem('cf_anon')||'';if(!a){a='anon_'+Math.random().toString(36).slice(2,10);localStorage.setItem('cf_anon',a);}}catch(e){a='anon_semid';}
  return{id:a,n:p&&p.hide?'Oculto':'Visitante'};
}
// ---------- onde está
function modo(){
  if(historia)return 'historia';
  if(typeof ST==='undefined')return 'menu';
  var s=ST.screen,k=ST.kind;
  if(s==='battle'||s==='versus'||s==='draft'||s==='mdraft'||s==='custom'||s==='ffa'){
    if(ST.mode==='online')return 'online';
    var m={rogue:'dungeon',daily:'desafio',mission:'missoes',camp:'missoes',story:'historia',theme:'tematico',tutorial:'tutorial',custom:'custom'}[k];
    if(m)return m;
    return ST.mode==='local'?'local':'vs';
  }
  return {rogue:'dungeon',chal:'desafio',missions:'missoes',camp:'missoes',nat:'missoes',story:'historia',theme:'tematico',online:'online',friends:'amigos',lib:'cartas',perso:'cartas',shop:'loja',pack:'loja',rank:'ranking',profile:'perfil',track:'perfil',registro:'replay',replay:'replay'}[s]||'menu';
}
// ---------- envio
var toque=Date.now(),ultimo=0,antes=null,desde=0;
['pointerdown','keydown','touchstart'].forEach(function(t){addEventListener(t,function(){toque=Date.now();},{capture:true,passive:true});});
function brasilia(){var d=new Date(Date.now()-3*3600e3).toISOString();return{dia:d.slice(0,10),hora:d.slice(11,13)};}
function manda(seg){
  if(navigator.onLine===false)return;
  var q=eu(),m=modo(),t=brasilia(),agora={'.sv':'timestamp'};
  var b={n:q.n,u:agora,s:m};
  if(m!==antes||Date.now()-ultimo>3*60000){b.d=agora;antes=m;}
  if(seg){b['m/'+m]={'.sv':{increment:seg}};b['h/'+t.hora]={'.sv':{increment:seg}};}
  ultimo=Date.now();
  fetch(DB+'/atividade/'+t.dia+'/'+q.id+'.json',{method:'PATCH',body:JSON.stringify(b),keepalive:true}).catch(function(){});
}
function ativo(){return !document.hidden&&Date.now()-toque<PARADO;}
setTimeout(function(){if(!document.hidden)manda(0);},4000);
setInterval(function(){if(ativo())manda(PASSO);},PASSO*1000);
// troca de tela aparece logo no painel
setInterval(function(){if(ativo()&&antes&&modo()!==antes&&Date.now()-ultimo>5000)manda(0);},6000);

// ---------- painel: abre por cima do jogo, sem sair dele (assim vale no site e no APK)
window.cfPainel=function(){
  if(document.getElementById('cfPainel'))return;
  var cx=document.createElement('div');cx.id='cfPainel';
  cx.style.cssText='position:fixed;inset:0;z-index:100000;background:#0d0d0d;display:flex;flex-direction:column';
  cx.innerHTML='<button style="margin:8px;padding:12px;border-radius:8px;border:0;background:#ffe14a;color:#000;font:800 15px sans-serif">‹ Voltar ao jogo</button><p style="color:#fff;text-align:center;font:14px sans-serif">Carregando…</p>';
  cx.firstChild.onclick=function(){cx.remove();};document.body.appendChild(cx);
  fetch(BASE+'painel.html',{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.text();}).then(function(t){
    var q=document.createElement('iframe');q.style.cssText='flex:1;width:100%;border:0';q.srcdoc=t;cx.replaceChild(q,cx.lastChild);
  }).catch(function(){cx.lastChild.textContent='Sem internet. Volte e tente de novo.';});
};
// ---------- versão nova (o Story Mode já tem o próprio botão)
if(historia||window.__NEU)return;
var btn=null,nova=false;
function mostra(){
  var casa=typeof ST==='undefined'||ST.screen==='home';
  if(!nova||!casa||document.querySelector('#modal.on')){if(btn)btn.style.display='none';return;}
  if(!btn){
    btn=document.createElement('button');btn.id='cfAtualizar';
    btn.textContent=/^en/.test(document.documentElement.lang)?'🔄 Update available: reload':'🔄 Tem atualização: recarregar';
    btn.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:calc(14px + env(safe-area-inset-bottom));z-index:9000;background:#ffe14a;color:#000;border:3px solid #000;border-radius:999px;padding:12px 20px;font:800 15px sans-serif;box-shadow:0 4px 0 #000;white-space:nowrap';
    btn.onclick=atualiza;document.body.appendChild(btn);
  }
  btn.style.display='';
}
function atualiza(){
  btn.disabled=true;btn.textContent='Atualizando...';
  var vai=function(){location.reload();};
  if(!('serviceWorker' in navigator))return vai();
  setTimeout(vai,45000);
  navigator.serviceWorker.getRegistration().then(function(r){
    if(!r)return vai();
    return r.update().then(function(){
      var w=r.installing||r.waiting;
      if(!w)return vai();
      w.addEventListener('statechange',function(){if(w.state==='activated')vai();else if(w.state==='redundant'){btn.disabled=false;btn.textContent='Não deu. Toque para tentar de novo';}});
    });
  }).catch(vai);
}
function confere(){
  if(nova||navigator.onLine===false||document.hidden)return;
  fetch(BASE+'sw.js?upd='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.text():'';}).then(function(t){
    var v=/cf-v(\d+)/.exec(t);if(v&&+v[1]>(window.CF_BUILD||BUILD)){nova=true;mostra();}
  }).catch(function(){});
}
setTimeout(confere,5000);setInterval(confere,5*60000);setInterval(mostra,1000);
document.addEventListener('visibilitychange',confere);
})();
