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
// símbolos de cada personagem: [cor, brasão, enfeite lateral]
const FSIM={"guerreiro":["#ffb199","espada","gema"],"arqueiro":["#b8f7a0","flecha","folha"],"mago":["#d9b8ff","estrela","gema"],"goblin":["#c8f58a","gema","gema"],"salamandra":["#fff0a0","fogo","fogo"],"guerreiroe":["#fffdf2","caveira","espada"],"arqueiroe":["#f2fff0","caveira","flecha"],"magoe":["#e79bff","caveira","estrela"],"gobe":["#f4efe0","caveira","gema"],"princesa":["#fff19a","coroa","casco"],"prime":["#e2f56a","casco","estrela"],"velho":["#d9e08a","casco","folha"],"novato":["#d8f7ff","casco","gota"],"curildo":["#fffbe0","estrela","estrela"],"hipo":["#f7d84a","pata","gema"],"vrar":["#8fa8ff","olho","gema"],"leo":["#ffffff","pata","espada"],"coelho":["#9a9ab4","olho","caveira"],"futuro":["#bfe2ff","engrenagem","raio"],"brobos":["#d2ff9a","olho","gota"],"atlas":["#ffffff","engrenagem","gema"],"gigantoave":["#fff4a8","pena","pena"],"fazendeiro":["#ffd66b","folha","folha"],"impacto":["#ffd96a","raio","fogo"],"edu":["#ffe4bd","pata","osso"],"slime":["#d8ffe4","gota","gota"],"morte":["#ee8aff","caveira","lua"],"anjo":["#ffffff","coroa","pena"],"minhoca":["#d8ffd0","coracao","gota"],"jane":["#f7c94a","pata","coracao"],"mineiro":["#ffd84a","gema","gema"],"guardi":["#ff5ad8","gema","pedra"],"alves":["#ff6ae0","coracao","gota"],"cresciboca":["#f7d84a","chifres","gema"],"ella":["#ffd24a","chifres","fogo"],"valentina":["#8fe8ff","coracao","estrela"],"tim":["#ffe14a","gota","gota"],"druida":["#cfa66a","folha","pata"],"bruxa":["#b9f5b9","pocao","lua"],"noel":["#ffffff","floco","floco"],"dracofago":["#d6ff5a","chifres","gota"],"luna":["#d8f2ff","lua","estrela"]};
function simURI(svg){return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;}
function ladoURI(n,c){return simURI(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-13 -13 26 26"><path d="${FI[n]}" fill="${c}" stroke="#160d28" stroke-width="5" stroke-linejoin="round" paint-order="stroke" fill-rule="evenodd"/></svg>`);}
function brasaoURI(n,c,aro){return simURI(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><circle cx="20" cy="20" r="17.5" fill="#34205a" stroke="${aro}" stroke-width="4"/><path transform="translate(20 20) scale(1.05)" d="${FI[n]}" fill="${c}" fill-rule="evenodd"/></svg>`);}
// moldura de sempre (anel em degradê + brilho), agora com o símbolo e os enfeites do personagem
function charFrameCSS(id){
 const f=CFR[id];const pl=PAL[id]||['#d9e2ee','#8e99b3'];
 let ring,glow,aro=pl[0],an='';
 if(f){const q=f[0].split(' ');
  if(q[0]==='g')ring=`linear-gradient(135deg,${q[1]},${q[2]},${q[3]})`;
  else if(q[0]==='h')ring=`linear-gradient(90deg,${q[1]} 50%,${q[2]} 50%)`;
  else ring=`repeating-conic-gradient(${q[1]} 0 ${q[3]}deg,${q[2]} ${q[3]}deg ${q[3]*2}deg)`;
  aro=f[1];glow=f[4]||`0 0 9px ${f[1]}aa,0 0 3px ${f[1]}`;
  an=f[3]==='p'?'animation:glowr 2.6s ease-in-out infinite;':(f[3]==='f'?'animation:glowr 1.3s ease-in-out infinite;':'');
 }else{ring=`linear-gradient(135deg,${pl[0]},${pl[1]},${pl[0]})`;glow=`0 0 9px ${pl[0]}aa`;}
 const s=`.avatar.f_c_${id}`;const sim=FSIM[id];let deco='';
 if(sim){const [c,b,l]=sim;
  // posições calculadas sobre o anel: valem para qualquer tamanho de retrato
  const p=(x,g,px)=>`calc(var(--s)*${(x-g/2+.2).toFixed(4)} + ${px-8}px)`;
  const item=(u,x,xp,y,yp,g)=>`${u} ${p(x,g,xp)} ${p(y,g,yp)}/calc(var(--s)*${g}) calc(var(--s)*${g}) no-repeat`;
  deco=`${s}::after{content:'';position:absolute;inset:calc(var(--s)*-.2);pointer-events:none;z-index:2;background:${[item(brasaoURI(b,c,aro),.5,4,1,2,.32),item(ladoURI(l,c),0,6,.5,4,.22),item(ladoURI(l,c),1,2,.5,4,.22)].join(',')}}`;}
 return `${s}{position:relative;overflow:visible;border:4px solid transparent;background:linear-gradient(#34205a,#34205a) padding-box,${ring} border-box;box-shadow:${glow};${an}}`
  +`${s}>img,${s}>span{border-radius:50%}`+deco;
}
