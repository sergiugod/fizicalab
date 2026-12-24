/* ===== Schema circuitului, cu simboluri: buton sub experiment (elev și demonstrația profesorului).
   Se leagă în pagină prin <script src="schema.js" data-k="bec|rez|rez3|emag|cond"></script>; urmărește starea aparatelor din scenă. ===== */
(function(){
const K=document.currentScript.dataset.k;
const T={ro:{b:'Schema circuitului',h:'Ascunde schema',on:'circuit închis',off:'circuit deschis',s:'sursă',k:'întrerupător',r:'reostat',l:'bec',c:'electromagnet',tr:'spire',p1:'K în poziția 1: condensatorul se încarcă',p2:'K în poziția 2: condensatorul se descarcă prin microampermetru',nt:'Ampermetrul se leagă în serie, voltmetrul în paralel.',ne:'Ampermetrul se leagă în serie cu bobina.'},
ru:{b:'Схема цепи',h:'Скрыть схему',on:'цепь замкнута',off:'цепь разомкнута',s:'источник',k:'ключ',r:'реостат',l:'лампа',c:'электромагнит',tr:'витков',p1:'K в положении 1: конденсатор заряжается',p2:'K в положении 2: конденсатор разряжается через микроамперметр',nt:'Амперметр включают последовательно, вольтметр — параллельно.',ne:'Амперметр включают последовательно с катушкой.'},
en:{b:'Circuit diagram',h:'Hide the diagram',on:'circuit closed',off:'circuit open',s:'source',k:'switch',r:'rheostat',l:'bulb',c:'electromagnet',tr:'turns',p1:'K in position 1: the capacitor is charging',p2:'K in position 2: the capacitor discharges through the microammeter',nt:'The ammeter is connected in series, the voltmeter in parallel.',ne:'The ammeter is connected in series with the coil.'}};
const L=()=>(window.FL&&FL.lang)||'ro',t=k=>(T[L()]||T.ro)[k],ru=()=>L()==='ru';
const css=document.createElement('style');css.textContent=`.schw{margin:10px 0 2px}.schw .btn{min-height:38px;padding:0 14px;font-size:13.5px}.schp{margin-top:10px;border:1.5px solid var(--line);border-radius:16px;background:var(--card);color:var(--ink);padding:10px 12px;text-align:center}.schp svg{width:100%;max-width:560px;height:auto;display:block;margin:0 auto}.schp p{margin:2px 0 4px;font-size:13.5px;color:var(--mut)}`;document.head.append(css);
/* ---------- simboluri ---------- */
const w=d=>`<path d="${d}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>`,dot=(x,y)=>`<circle cx="${x}" cy="${y}" r="3.6" fill="currentColor"/>`,
tx=(x,y,s,o)=>`<text x="${x}" y="${y}" font-family="Inter,Arial,sans-serif" font-size="${(o&&o.s)||13}" font-weight="${(o&&o.w)||600}" ${o&&o.i?'font-style="italic"':''} text-anchor="${(o&&o.a)||'middle'}" fill="${(o&&o.c)||'currentColor'}">${s}</text>`,
met=(x,y,s)=>`<circle cx="${x}" cy="${y}" r="17" fill="var(--card)" stroke="currentColor" stroke-width="2.2"/>`+tx(x,y+5.5,s,{s:16,w:800}),
/* sursa pe firul din stânga: placa lungă „+” sus, placa scurtă „−” jos */
src=(x,y,n)=>w(`M${x-17} ${y-5}H${x+17}`)+`<path d="M${x-9} ${y+5}H${x+9}" stroke="currentColor" stroke-width="5"/>`+tx(x+25,y-6,'+',{s:15,w:800})+tx(x+23,y+17,'−',{s:15,w:800})+(n?tx(x-24,y+5,n,{a:'end',i:1,s:15}):''),
sw=(x,y,on)=>dot(x-20,y)+dot(x+20,y)+`<path d="M${x-20} ${y}L${on?x+20:x+17} ${on?y:y-20}" stroke="${on?'#15803d':'#b91c1c'}" stroke-width="3.2" stroke-linecap="round"/>`+tx(x,y+22,'K',{i:1,s:15}),
res=(x,y,v,s)=>v?`<rect x="${x-10}" y="${y-28}" width="20" height="56" fill="var(--card)" stroke="currentColor" stroke-width="2.2"/>`+tx(x-18,y+5,s,{a:'end',i:/^R/.test(s)?1:0,s:15,w:700}):`<rect x="${x-32}" y="${y-10}" width="64" height="20" fill="var(--card)" stroke="currentColor" stroke-width="2.2"/>`,
/* reostatul: cursorul e legat la capătul din dreapta */
rh=(x,y,q)=>{const k=x-26+52*q;return res(x,y)+w(`M${k} ${y-13}V${y-30}H${x+48}V${y}`)+`<path d="M${k} ${y-10.5}l-5 -10h10z" fill="currentColor"/>`+dot(x+48,y)},
bulb=(x,y)=>`<circle cx="${x}" cy="${y}" r="17" fill="var(--card)" stroke="currentColor" stroke-width="2.2"/>`+w(`M${x-12} ${y-12}L${x+12} ${y+12}M${x+12} ${y-12}L${x-12} ${y+12}`),
coil=(x,y)=>{let d=`M${x} ${y-48}`;for(let i=0;i<6;i++)d+=`a8 8 0 0 1 0 16`;return`<path d="M${x} ${y-48}V${y+48}" stroke="var(--card)" stroke-width="5"/>`+w(d)+`<path d="M${x+17} ${y-52}V${y+52}" stroke="currentColor" stroke-width="4"/>`};
const A=()=>ru()?'А':'A',V=()=>ru()?'В':'V',Om=()=>ru()?'Ом':'Ω';
/* ---------- circuitele ---------- */
const DR={
 circ(S,kind){const q=S.sx==null?0:S.sx,R=kind==='rez3'&&S.pos?FL.fmt(S.p.R[S.pos-1],0)+' '+Om():'R',e=kind==='rez3'&&!S.pos;
  return[`0 0 480 262`,w(`M70 127V50H193M227 50H330V98M330 ${e?98:98}V98M330 156V214H282M170 214H134M94 214H70V137M330 84H420V110M420 144V170H330`)+dot(330,84)+dot(330,170)+src(70,132)+met(210,50,A())+met(420,127,V())+sw(114,214,S.on)+rh(234,214,q)+w('M202 214H170M266 214H282')
   +(kind==='bec'?w('M330 98V110M330 144V156')+bulb(330,127)+tx(304,132,t('l'),{a:'end'}):e?dot(330,99)+dot(330,155)+tx(304,132,'R = ?',{a:'end',i:1}):res(330,127,1,R))+tx(70,240,'')+tx(234,248,t('r')),t('nt')]},
 emag(S){return[`0 0 480 262`,w('M70 127V44H140M180 44H350V74M350 170V214H307M273 214H198M118 214H70V137')+src(70,132)+sw(160,44,S.on)+met(290,214,A())+rh(150,214,S.x)+coil(350,122)+tx(380,118,t('c'),{a:'start'})+tx(380,136,`N = ${S.N} ${t('tr')}`,{a:'start',s:12.5,w:700})+tx(150,248,t('r')),t('ne')]},
 cond(S){const one=S.K===1;return[`0 0 480 252`,w('M90 121V52H186M294 52H390V110M390 144V214H90V131M240 88V136M240 148V214')+dot(240,214)+dot(190,52)+dot(290,52)+dot(240,84)+src(90,126,'U')+met(390,127,ru()?'мкА':'μA').replace('font-size="16"','font-size="12"')
   +w('M222 136H258M222 148H258')+tx(270,147,'C',{a:'start',i:1,s:16})+`<path d="M240 84L${one?192:288} 54" stroke="#15803d" stroke-width="3.2" stroke-linecap="round"/>`+tx(190,38,'1',{s:14,w:800})+tx(290,38,'2',{s:14,w:800})+tx(258,92,'K',{i:1,s:15}),t(one?'p1':'p2')]}};
const make=S=>K==='emag'?DR.emag(S):K==='cond'?DR.cond(S):DR.circ(S,K);
function scenes(){const o=[];for(const k of Object.keys(window)){let v;try{v=window[k]}catch(e){continue}if(v&&v.S&&v.S.cv&&v.S.cv.id==='cvS'){o[0]=v.S;break}}return o[0]}
document.querySelectorAll('#cvS,#cvD').forEach(cv=>{const box=document.createElement('div');box.className='schw';box.innerHTML='<button type="button" class="btn alt" aria-expanded="false"></button><div class="schp" hidden></div>';(cv.closest('.sim')||cv).after(box);
  const b=box.querySelector('button'),p=box.querySelector('.schp');let open=false,last='';
  const draw=()=>{const S=(cv.id==='cvS'&&scenes())||cv.scena;b.innerHTML='<svg width="18" height="14" viewBox="0 0 18 14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M0 7h4M14 7h4"/><rect x="4" y="3" width="10" height="8"/></svg> '+t(open?'h':'b');b.setAttribute('aria-expanded',open);p.hidden=!open;if(!open)return;
    const base={on:true,sx:.5,x:.5,pos:1,N:100,K:1,p:{R:[4,8,16]}},Z=S&&S.p?S:base,[vb,g,n]=make(Z),st=K==='cond'?'':(Z.on?t('on'):t('off'))+'. ',h=`<svg viewBox="${vb}" role="img" aria-label="${t('b')}">${g}</svg><p>${(st+n).replace(/^./,c=>c.toUpperCase())}</p>`;if(h!==last){p.innerHTML=h;last=h}};
  b.onclick=()=>{open=!open;last='';draw();if(open)p.scrollIntoView({behavior:'smooth',block:'nearest'})};draw();setInterval(()=>{if(cv.offsetParent)draw()},220);addEventListener('lab-lang',()=>{last='';draw()})});
})();
