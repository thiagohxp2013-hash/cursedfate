function gemaURI(c){return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8.4" fill="${c}" stroke="#160d28" stroke-width="2.4"/><path d="M5.2 9A5 5 0 0 1 10 4.6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>`)}")`;}
// mesma moldura de sempre (anel em degradê + brilho), com contorno e joias inteiras nos lugares das bolinhas
const GEMP={l:[-1,0],r:[1,0],t:[0,-1],b:[0,1],tl:[-.707,-.707],tr:[.707,-.707],bl:[-.707,.707],br:[.707,.707]};
function charFrameCSS(id){
 const f=CFR[id];const pl=PAL[id]||['#d9e2ee','#8e99b3'];
 let ring,glow,dots=[],an='';
 if(f){const q=f[0].split(' ');
  if(q[0]==='g')ring=`linear-gradient(135deg,${q[1]},${q[2]},${q[3]})`;
  else if(q[0]==='h')ring=`linear-gradient(90deg,${q[1]} 50%,${q[2]} 50%)`;
  else ring=`repeating-conic-gradient(${q[1]} 0 ${q[3]}deg,${q[2]} ${q[3]}deg ${q[3]*2}deg)`;
  glow=f[4]||`0 0 9px ${f[1]}aa,0 0 3px ${f[1]}`;
  dots=f[2].split(' ').filter(Boolean).map(d=>d.split(':'));
  an=f[3]==='p'?'animation:glowr 2.6s ease-in-out infinite;':(f[3]==='f'?'animation:glowr 1.3s ease-in-out infinite;':'');
 }else{ring=`linear-gradient(135deg,${pl[0]},${pl[1]},${pl[0]})`;glow=`0 0 9px ${pl[0]}aa`;}
 const s=`.avatar.f_c_${id}`;
 // posições calculadas sobre o anel: valem para qualquer tamanho de retrato
 const gemas=dots.map(([ps,c,sz])=>{const [x,y]=GEMP[ps],g=(+sz>=3.5?.2:.155),p=v=>`calc(var(--s)*${(.5+.5*v-g/2).toFixed(4)} + ${(4-2*v).toFixed(2)}px)`;
  return `${gemaURI(c)} ${p(x)} ${p(y)}/calc(var(--s)*${g}) calc(var(--s)*${g}) no-repeat`;});
 return `${s}{position:relative;overflow:visible;border:4px solid transparent;background:linear-gradient(#34205a,#34205a) padding-box,${ring} border-box;box-shadow:0 0 0 1.5px #160d28,${glow};${an}}`
  +`${s}>img,${s}>span{border-radius:50%}`
  +`${s}::before{content:'';position:absolute;inset:0;border-radius:50%;box-shadow:0 0 0 1.5px #160d28;pointer-events:none;z-index:1}`
  +(gemas.length?`${s}::after{content:'';position:absolute;inset:-8px;pointer-events:none;z-index:2;background:${gemas.join(',')}}`:'');
}
