// molduras de personagem 2.0: anel desenhado em SVG (metal + textura + brasão), por cima do retrato
const FI={ // ícones numa caixa de -10 a 10
 fogo:'M0-10C2-5 8-3 7 3C6 8 2 10 0 10S-7 8-7 3C-7-1-4-2-3-6C-1-3 0-4 0-10Z',
 folha:'M0-10C8-6 8 4 0 10C-8 4-8-6 0-10Z',
 estrela:'M0-10L2.6-3.4 9.5-3 4.2 1.400 5.900 8.100 0 4.400-5.900 8.100-4.200 1.400-9.500-3-2.600-3.400Z',
 gota:'M0-10C4-3 7 0 7 4A7 7 0 0 1-7 4C-7 0-4-3 0-10Z',
 gema:'M0-10L8-2 0 10-8-2Z',
 coroa:'M-10 6L-9-7-4-1 0-9 4-1 9-7 10 6Z',
 espada:'M0-10L2.500-6 2.500 3 7 3 7 5.500 1.500 5.500 1.500 10-1.500 10-1.500 5.500-7 5.500-7 3-2.500 3-2.500-6Z',
 flecha:'M0-10L6-2 2-2 2 5 6 10 0 8-6 10-2 5-2-2-6-2Z',
 caveira:'M0-9C6-9 9-5 9-1C9 2 7 3 6 4L6 8-6 8-6 4C-7 3-9 2-9-1C-9-5-6-9 0-9ZM-4-3a2.200 2.200 0 1 0 .1 0ZM4-3a2.200 2.200 0 1 0 .1 0Z',
 osso:'M-7-5A3 3 0 0 1-3-3L3 3A3 3 0 1 1 6 7A3 3 0 1 1 3 6L-3 0A3 3 0 1 1-6-3A3 3 0 0 1-7-5Z',
 lua:'M3-10A10 10 0 1 0 10 5A8 8 0 0 1 3-10Z',
 raio:'M2-10L-7 2-1 2-3 10 7-3 1-3Z',
 coracao:'M0 9C-12 1-9-9-4-8C-1-8 0-5 0-4C0-5 1-8 4-8C9-9 12 1 0 9Z',
 olho:'M-10 0Q0-10 10 0Q0 10-10 0ZM0-4a4 4 0 1 0 .1 0Z',
 pata:'M0 0C4 0 7 4 6 7S2 8 0 8S-5 10-6 7S-4 0 0 0ZM-7-6a2.600 3 0 1 0 .1 0ZM-2.500-10a2.600 3 0 1 0 .1 0ZM2.500-10a2.600 3 0 1 0 .1 0ZM7-6a2.600 3 0 1 0 .1 0Z',
 pedra:'M-8 2L-5-7 3-9 9-2 6 8-4 8Z',
 pena:'M7-10C9 0 2 6-4 7L-7 10-8 9-5 6C-6-2-1-8 7-10Z',
 casco:'M-10 4C-10-4-5-9 0-9S10-4 10 4ZM-4-4L4-4 6 1-6 1Z',
 engrenagem:'M-2-10H2L3-7 6-8.500 8.500-6 7-3 10-2V2L7 3 8.500 6 6 8.500 3 7 2 10H-2L-3 7-6 8.500-8.500 6-7 3-10 2V-2L-7-3-8.500-6-6-8.500-3-7ZM0-3a3 3 0 1 0 .1 0Z',
 floco:'M-1.300-10H1.300V-5L5-8 6.500-6 2-2.500 6-1 9.500-3 10-.500 7 0 10 .500 9.500 3 6 1 2 2.500 6.500 6 5 8 1.300 5V10H-1.300V5L-5 8-6.500 6-2 2.500-6 1-9.500 3-10 .500-7 0-10-.500-9.500-3-6-1-2-2.500-6.500-6-5-8-1.300-5Z',
 chifres:'M-10-8C-9 2-4 4 0 2C4 4 9 2 10-8C7-3 3-2 0-3C-3-2-7-3-10-8ZM0 1L4 6 0 10-4 6Z',
 pocao:'M-3-10H3V-8H2V-3C6-1 8 2 8 5A8 6 0 0 1-8 5C-8 2-6-1-2-3V-8H-3Z'};
// [escuro, meio, claro, textura, brasão, enfeite lateral, brilho]
const FR={
 guerreiro:['#5c120a','#d8432a','#ffb199','gomos','espada','gema'],
 arqueiro:['#0e3d17','#2fb84a','#b8f7a0','corda','flecha','folha'],
 mago:['#2a0d5c','#8a3ae0','#d9b8ff','estrelas','estrela','gema',1],
 goblin:['#163d0f','#4fbf3a','#c8f58a','dentes','gema','gema'],
 salamandra:['#141019','#f2a81c','#fff0a0','escamas','fogo','fogo',1],
 guerreiroe:['#3d4252','#d8d2c0','#fffdf2','osso','caveira','espada'],
 arqueiroe:['#0f2414','#9fc7a0','#f2fff0','osso','caveira','flecha'],
 magoe:['#120a22','#7b2fc0','#e79bff','osso','caveira','estrela',1],
 gobe:['#14141c','#8fd97a','#f4efe0','osso','caveira','gema'],
 princesa:['#0f4a24','#3fbf58','#fff19a','escamas','coroa','casco'],
 prime:['#123d0a','#6fae28','#e2f56a','pedra','casco','estrela'],
 velho:['#2b260c','#7d8a2e','#d9e08a','escamas','casco','folha'],
 novato:['#0c4a63','#2fb4dc','#d8f7ff','gomos','casco','gota'],
 curildo:['#8a5a00','#f7c928','#fffbe0','estrelas','estrela','estrela',1],
 hipo:['#101018','#55556b','#f7d84a','pedra','pata','gema'],
 vrar:['#01020a','#18256e','#8fa8ff','estrelas','olho','gema',1],
 leo:['#56607a','#dfe6f2','#ffffff','corda','pata','espada'],
 coelho:['#030305','#3a3a4a','#9a9ab4','dentes','olho','caveira',2],
 futuro:['#0b2a63','#2f86e8','#bfe2ff','gomos','engrenagem','raio'],
 brobos:['#0f4a14','#38c944','#d2ff9a','onda','olho','gota'],
 atlas:['#14617a','#5fd6ee','#ffffff','liso','engrenagem','gema',1],
 gigantoave:['#8a4a00','#f7bd1f','#fff4a8','penas','pena','pena'],
 fazendeiro:['#5c0f20','#d93350','#ffd66b','corda','folha','folha'],
 impacto:['#6b1000','#ff5a14','#ffd96a','dentes','raio','fogo',1],
 edu:['#5a3410','#d99545','#ffe4bd','corda','pata','osso'],
 slime:['#8a2a6e','#ec7fd3','#d8ffe4','onda','gota','gota'],
 morte:['#1c0430','#7d1cb8','#ee8aff','dentes','caveira','lua',1],
 anjo:['#a8790a','#ffe680','#ffffff','penas','coroa','pena',1],
 minhoca:['#8a3a5a','#f08ab0','#d8ffd0','gomos','coracao','gota'],
 jane:['#1c1c24','#7c7c8c','#f7c94a','liso','pata','coracao'],
 mineiro:['#5a2e0c','#c9742a','#ffd84a','pedra','gema','gema'],
 guardi:['#26262e','#7d7d88','#ff5ad8','pedra','gema','pedra',1],
 alves:['#0d3f55','#25a9c9','#ff6ae0','onda','coracao','gota'],
 cresciboca:['#2c0c44','#8426b0','#f7d84a','dentes','chifres','gema'],
 ella:['#5c0a04','#e8482a','#ffd24a','escamas','chifres','fogo',1],
 valentina:['#7a4200','#eeb62c','#8fe8ff','estrelas','coracao','estrela',1],
 tim:['#0b4a3a','#3cf297','#ffe14a','onda','gota','gota',1,'#f2b81f'],
 druida:['#12360e','#3f8f2a','#cfa66a','vinha','folha','pata',1],
 brux:['#1c0c33','#6a3a9a','#b9f5b9','estrelas','pocao','lua',1],
 noel:['#5c0604','#d92a2a','#ffffff','corda','floco','floco',1],
 dracofago:['#0c240a','#46a81c','#d6ff5a','escamas','chifres','gota',1],
 luna:['#081a3a','#2f76c8','#d8f2ff','estrelas','lua','estrela',1]};
function frameSVG(id,pl){
 const f=FR[id]||['#2a2a3a',pl[0],'#ffffff','liso','gema','gema'];
 const [d,m,l,tex,brasao,lado]=f,m2=f[7]||m;
 const P=(n)=>{const a=n*Math.PI/180;return [(50+45.5*Math.sin(a)).toFixed(2),(50-45.5*Math.cos(a)).toFixed(2)];};
 const em=(n,shape,s,fill,rot)=>{const [x,y]=P(n);return `<path transform="translate(${x} ${y}) rotate(${rot===undefined?n:rot}) scale(${s})" d="${FI[shape]}" fill="${fill}" stroke="#08060c" stroke-width="${1.3/s}" stroke-linejoin="round" fill-rule="evenodd"/>`;};
 const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i*360/n+180/n,i)).join('');
 const C=(r,w,c,x)=>`<circle cx="50" cy="50" r="${r}" fill="none" stroke="${c}" stroke-width="${w}" ${x||''}/>`;
 const arco=(a)=>{const [x,y]=P(a);return x+' '+y;};
 const T={
  liso:()=>C(45.5,2,l,'opacity=".75"'),
  gomos:()=>rep(16,a=>`<path d="M50 3V13" transform="rotate(${a} 50 50)" stroke="${d}" stroke-width="1.8"/>`),
  corda:()=>rep(30,a=>`<path d="M48 4Q53 8 52 12" transform="rotate(${a} 50 50)" fill="none" stroke="${d}" stroke-width="1.7" stroke-linecap="round"/>`),
  escamas:()=>rep(22,a=>`<path d="M44 6Q50 16 56 6" transform="rotate(${a} 50 50)" fill="none" stroke="${d}" stroke-width="1.5"/>`),
  dentes:()=>rep(18,a=>`<path d="M46.5 4.5L50 12 53.5 4.5Z" transform="rotate(${a} 50 50)" fill="${l}" stroke="${d}" stroke-width=".9"/>`),
  pedra:()=>rep(11,(a,i)=>`<path d="M${50+(i%3)} 3L${47-(i%2)*2} 13" transform="rotate(${a} 50 50)" stroke="#0a0a10" stroke-width="1.6" opacity=".75"/>`),
  osso:()=>rep(14,a=>`<g transform="rotate(${a} 50 50)" fill="${l}" stroke="${d}" stroke-width=".9"><rect x="48.4" y="3.6" width="3.2" height="9" rx="1.6"/></g>`),
  onda:()=>`<path d="${Array.from({length:145},(_,i)=>{const a=i*2.5*Math.PI/180,r=45.5+2.3*Math.sin(a*14);return (i?'L':'M')+(50+r*Math.sin(a)).toFixed(2)+' '+(50-r*Math.cos(a)).toFixed(2);}).join('')}" fill="none" stroke="${l}" stroke-width="2"/>`,
  estrelas:()=>rep(12,(a,i)=>em(a,'estrela',i%2?.2:.32,l,0)),
  penas:()=>rep(20,a=>`<path d="M50 13C45 10 46 5 50 3C54 5 55 10 50 13Z" transform="rotate(${a} 50 50)" fill="${l}" stroke="${d}" stroke-width=".9"/>`),
  vinha:()=>`<path d="${Array.from({length:145},(_,i)=>{const a=i*2.5*Math.PI/180,r=45.5+2.6*Math.sin(a*7);return (i?'L':'M')+(50+r*Math.sin(a)).toFixed(2)+' '+(50-r*Math.cos(a)).toFixed(2);}).join('')}" fill="none" stroke="#8a5a2a" stroke-width="2.6"/>`+rep(12,(a,i)=>em(a,'folha',.36,i%2?'#8fd95a':l,a+(i%2?55:-55)))
 };
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-9 -9 118 118"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${l}"/><stop offset=".22" stop-color="${m}"/><stop offset=".52" stop-color="${d}"/><stop offset=".78" stop-color="${m2}"/><stop offset="1" stop-color="${d}"/></linearGradient></defs>`
  +C(45.5,12,'#08060c')+C(45.5,9.6,'url(#g)')+T[tex]()
  +C(41,1.4,l,'opacity=".8"')+C(40,1.2,'#08060c')
  +`<path d="M${arco(-70)}A45.5 45.5 0 0 1 ${arco(-5)}" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" opacity=".55"/>`
  +em(90,lado,.58,l,0)+em(270,lado,.58,l,0)
  +`<circle cx="50" cy="96" r="9.6" fill="${d}" stroke="#08060c" stroke-width="2.2"/><circle cx="50" cy="96" r="7.8" fill="none" stroke="${l}" stroke-width="1.2"/>`
  +`<path transform="translate(50 96) scale(.6)" d="${FI[brasao]}" fill="${l}" fill-rule="evenodd"/></svg>`;
}
function charFrameCSS(id){
 const pl=PAL[id]||['#d9e2ee','#8e99b3'];const f=FR[id];
 const m=f?f[1]:pl[0],fx=f&&f[6];
 const glow=fx===2?'0 0 0 2px #05050a,0 0 10px 4px #1c1c28,0 0 20px 7px #000':`0 0 ${fx?12:7}px ${m}${fx?'cc':'88'}`;
 const s=`.avatar.f_c_${id}`;
 return `${s}{position:relative;overflow:visible;border:0!important;padding:calc(var(--s)*.085);box-shadow:${glow}}`
  +`${s}>img,${s}>span{border-radius:50%}`
  +`${s}::after{content:'';position:absolute;inset:-9%;pointer-events:none;background:url("data:image/svg+xml,${encodeURIComponent(frameSVG(id,pl))}") center/100% 100% no-repeat}`
  +(fx===1?`${s}::after{animation:glowr 2.4s ease-in-out infinite}`:'');
}
