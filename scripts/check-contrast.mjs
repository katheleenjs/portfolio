#!/usr/bin/env node
// Contraste WCAG 2.2 AA dos tokens semânticos nos dois temas.
const themes = {
  claro: {
    bg:'#F5F0E7', surface:'#FFFDF8', sunken:'#E8E0D2',
    text:'#202020', text2:'#45423D', text3:'#625D55', accentText:'#2949CE',
    err:'#A82922', ok:'#17653A', onAccent:'#FFFFFF', accent:'#2949CE',
    accentHover:'#1F3AA8', lineControl:'#625D55', focus:'#2949CE'
  },
  escuro: {
    bg:'#191919', surface:'#252525', sunken:'#121212',
    text:'#F5F0E7', text2:'#D0C9BD', text3:'#B8B0A5', accentText:'#A9BAFF',
    err:'#FF9A94', ok:'#8AD7A4', onAccent:'#FFFFFF', accent:'#2949CE',
    accentHover:'#3E5DE0', lineControl:'#A69D91', focus:'#E9A6B5'
  }
};
const rgb = (h) => [1,3,5].map((i)=>parseInt(h.slice(i,i+2),16)/255);
const lum = (h) => rgb(h).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4)
  .reduce((v,c,i)=>v+c*[.2126,.7152,.0722][i],0);
const ratio = (a,b) => { const x=lum(a),y=lum(b); return (Math.max(x,y)+.05)/(Math.min(x,y)+.05); };
let failures=0;
for (const [name,t] of Object.entries(themes)) {
  console.log(`Tema ${name}`);
  for (const fg of ['text','text2','text3','accentText','err','ok']) {
    for (const bg of ['bg','surface','sunken']) {
      const r=ratio(t[fg],t[bg]), ok=r>=4.5;
      if(!ok || process.argv.includes('-v')) console.log(`  ${ok?'OK':'FALHA'} ${r.toFixed(2)}:1 — ${fg} sobre ${bg}`);
      if(!ok) failures++;
    }
  }
  for (const [fg,bg,min] of [['onAccent','accent',4.5],['onAccent','accentHover',4.5],['lineControl','bg',3],['lineControl','surface',3],['focus','bg',3],['focus','sunken',3]]) {
    const r=ratio(t[fg],t[bg]), ok=r>=min;
    if(!ok || process.argv.includes('-v')) console.log(`  ${ok?'OK':'FALHA'} ${r.toFixed(2)}:1 — ${fg} sobre ${bg}`);
    if(!ok) failures++;
  }
}
const fixed = [
  ['#202020','#E9A6B5',4.5],['#202020','#D9CBB5',4.5],
  ['#202020','#F5F0E7',4.5],['#F5F0E7','#202020',4.5],['#FFFFFF','#2949CE',4.5],
  ['#A9BAFF','#191919',4.5],['#E9A6B5','#191919',4.5],['#B8B0A5','#121212',4.5],
  ['#1F3AA8','#E9A6B5',4.5],['#1F3AA8','#D9CBB5',4.5],
  ['#1F3AA8','#F5F0E7',4.5],['#202020','#E9A6B5',4.5]
];
for (const [fg,bg,min] of fixed) {
  const r=ratio(fg,bg),ok=r>=min;
  if(!ok || process.argv.includes('-v')) console.log(`  ${ok?'OK':'FALHA'} ${r.toFixed(2)}:1 — ${fg} sobre ${bg}`);
  if(!ok) failures++;
}
console.log(failures?`✖ ${failures} pares abaixo do mínimo`:'✔ Todos os pares avaliados atendem aos limites definidos');
process.exit(failures?1:0);
