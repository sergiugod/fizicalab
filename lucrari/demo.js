/* ===== Demonstrația din regimul de profesor: pornește singură, se poate opri, relua și lua de la început.
   Fiecare lucrare are un mic scenariu (cadre de 1/20 s) care repetă pașii experimentului cu valorile alese pe cursoare.
   La clasa a VI-a, unde nu există cursoare, tot aici se construiește și scena demonstrației. ===== */
(function(){
const pg=(location.pathname.match(/(c[lv]u?\d{1,2}-ll\d{1,2})\.html/)||[])[1];if(!pg)return;
const T={ro:{go:'Pornește demonstrația',st:'Oprește',re:'De la început',alt:'Alt exemplu',hint:'Demonstrația se repetă. Mutați cursoarele: scena folosește valorile alese. Dacă trageți de aparate, demonstrația se oprește și lucrați manual.',hint6:'Demonstrația se repetă. Dacă trageți de aparate, se oprește și lucrați manual.',
  e:'Balanță electronică',p:'Balanță cu talere',r:'Laturile (rigla)',c:'Volumul (cilindrul)',t:['Clasa urmărește demonstrația și citește indicațiile','V₁ – volumul apei, V₂ – volumul apei cu corpul; V = V₂ – V₁.','Citiți t₁ la poarta 1 și t la poarta 2, apoi calculați 𝓋m = (d₁ + d₂) / t.','Citiți pe riglă lungimea, lățimea și înălțimea: V = a · b · c.','Urmăriți termometrul: apa se răcește repede la început, apoi tot mai încet.','ρ = m / V: masa se află cu balanța, volumul – cu rigla sau cu cilindrul gradat.'],lap:'t₁ = ',tot:'t = '},
 ru:{go:'Запустить демонстрацию',st:'Остановить',re:'С начала',alt:'Другой пример',hint:'Демонстрация повторяется. Передвигайте ползунки: сцена использует выбранные значения. Если взяться за приборы, демонстрация остановится и можно работать вручную.',hint6:'Демонстрация повторяется. Если взяться за приборы, она остановится и можно работать вручную.',
  e:'Электронные весы',p:'Рычажные весы',r:'Стороны (линейка)',c:'Объём (мензурка)',t:['','V₁ – объём воды, V₂ – объём воды с телом; V = V₂ – V₁.','Прочитайте t₁ у ворот 1 и t у ворот 2, затем вычислите 𝓋ср = (d₁ + d₂) / t.','Прочитайте по линейке длину, ширину и высоту: V = a · b · c.','Следите за термометром: вода сначала остывает быстро, затем всё медленнее.','ρ = m / V: массу находят на весах, объём – линейкой или мензуркой.'],lap:'t₁ = ',tot:'t = '},
 en:{go:'Start the demonstration',st:'Stop',re:'From the start',alt:'Another example',hint:'The demonstration repeats. Move the sliders: the scene uses the chosen values. If you drag the apparatus, the demonstration stops and you work by hand.',hint6:'The demonstration repeats. If you drag the apparatus, it stops and you work by hand.',
  e:'Electronic balance',p:'Two-pan balance',r:'Edges (ruler)',c:'Volume (cylinder)',t:['','V₁ – volume of water, V₂ – volume of water with the body; V = V₂ – V₁.','Read t₁ at gate 1 and t at gate 2, then calculate 𝓋m = (d₁ + d₂) / t.','Read the length, width and height on the ruler: V = a · b · c.','Watch the thermometer: the water cools quickly at first, then more and more slowly.','ρ = m / V: the mass is found with the balance, the volume with the ruler or the cylinder.'],lap:'t₁ = ',tot:'t = '}};
const t=k=>(T[(window.FL&&FL.lang)||'ro']||T.ro)[k],$=s=>document.querySelector(s);
const ez=q=>{q=Math.max(0,Math.min(1,q));return q*q*(3-2*q)},rp=(i,a,b)=>ez((i-a)/(b-a)),tri=(i,n)=>.5-.5*Math.cos(i/n*2*Math.PI);
let self=false;const setS=(id,v)=>{const e=$('#'+id);if(!e)return;self=true;e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));self=false};
const rg=(id,q)=>{const e=$('#'+id);if(e)setS(id,+e.min+(+e.max-+e.min)*q)};

/* ---------- scenariile: i(D) – starea de pornire, n – numărul de cadre, f(i,D) – pasul, sl – mută ea însăși cursoarele ---------- */
const circ={i:D=>{D.on=false;D.setPos(1)},n:210,f:(i,D)=>{if(i===10)D.toggle(true);if(i===70)D.setPos(2);if(i===130)D.setPos(3);if(i===195)D.toggle(false)}};
const gasV={sl:'dV',n:220,f:i=>{if(i>10&&i<=210)rg('dV',1-tri(i-10,200))}},gasT={sl:'dT',n:240,f:i=>{if(i>10&&i<=230)rg('dT',tri(i-10,220))}};
const cap={i:D=>{const s=D.speed;D.fresh();D.speed=s;D.setZ(.02)},n:190,f:(i,D)=>{if(i===12)D.setZ(-.004)}};
const ball={i:D=>{D.take&&D.take();D.man=null},n:210,f:(i,D)=>{const j=Math.floor(i/70),q=i%70;if(q===4){if(D.K!==1)D.sw();D.put(['1','2','p'][j])}if(q===28&&D.K===1)D.sw()}};
const incl={i:D=>{D.auto=D.mv=false;D.s=0},n:190,f:(i,D)=>{if(i===8)D.pull()}},pend={i:D=>{D._s=false;D._e=0},n:1400,f:(i,D)=>{if(i===30)D._s=D.start()==='ok';if(D._s&&D.st!=='run')D._e++},end:D=>D._e>70},spring={i:D=>{D.wd=true},n:230,f:(i,D)=>{if(i===4)D.start()}};
const ramp={n:330,f:(i,D)=>{const q=i%110;if(q===0)D.setR(Math.floor(i/110)+1);if(q===14)D.go()}};
const fric={i:D=>D.back(),n:140,f:(i,D)=>{if(i===10)D.pull(true)}};
const lever={i:D=>{D.hx=D.d2();D.F=0;D.ok=false;D.th=.12},n:140,f:(i,D)=>{if(i<66){D.hx=D.d2();D.F=D.F2()*rp(i,10,65)}if(i===66)D.balance()}};
const dyn={sl:'dB',n:190,f:i=>{if(i%45===5)setS('dB',Math.floor(i/45))}},arch={sl:'dH',n:200,f:i=>{if(i>10&&i<=190)rg('dH',tri(i-10,180))}};
const track=sp=>({sp,i:D=>D.reset(),n:110,f:(i,D)=>{if(i>=4&&i<32)D.q=D.tgt()*rp(i,4,30);if(i===38)D.start()}});
const refr={sl:'dI',n:240,f:i=>rg('dI',.1+.85*tri(i,240))},bench={i:D=>{D._x=D.img()},n:170,f:(i,D)=>{const a=Math.min(.97,D._x+.35);if(i<125)D.setS(a+(D._x-a)*rp(i,12,90))}};
const calo={i:D=>{D.setR(1);if(D.p.sub!=null&&D.M){D.C.w=true;D.M.where='H';D.M.T=99.9;D._m='cal'}},n:210,f:(i,D)=>{if(D._m==='cal'){if(i===30)D.body('C');if(i===70)D.thTo('C')}else{if(i===12)D.pour('B');if(i===55)D.pour('A');if(i===100)D.thTo('C')}}};
const trafo={i:D=>{D.on=false;D.core=0;D.drag=null},n:190,f:(i,D)=>{if(i>=15&&i<65){const g=D.geo(),q=rp(i,15,65);if(g.xt)D.drag={i:1,x:g.xt[1]+(g.xr-g.xt[1])*q,y:g.yt+(g.yb-g.yt)*q-60*Math.sin(Math.PI*q)}}if(i===65){D.drag=null;D.core=1}if(i===85)D.on=true}};
const grat={i:D=>{D.on=false;D._dL=D.L;D.nx=0},n:190,f:(i,D)=>{if(i===8)D.on=true;if(i>=18&&i<=70)D.L=D._dL*(.55+.45*rp(i,18,68));if(i>=75)D.nx=D.xk(2)*rp(i,75,130)}};
const F={'cl10-ll1':ramp,'clu10-ll1':ramp,'cl10-ll2':fric,'clu10-ll2':fric,'cl10-ll3':track(.55),'clu10-ll4':track(.7),'cl10-ll4':lever,'clu10-ll3':lever,'cl10-ll5':spring,'clu10-ll5':spring,
 'cv10-ll6':{i:D=>D.back(),n:120,f:(i,D)=>{if(i>=8&&i<30)D.pos=-D.p.x[0]*rp(i,8,29);if(i===30)D.hold();if(i===50)D.release()}},
 'cl11-ll1':{sl:1,n:400,f:i=>{if(i>10&&i<=190)rg('dT',tri(i-10,180));if(i>210&&i<=390)rg('dV',1-tri(i-210,180))}},'cl11-ll2':gasV,'cv11-ll2':gasV,'clu11-ll6':gasV,'cvu11-ll1':gasV,'cv11-ll3':gasT,
 'cv11-ll1':{sl:1,n:240,f:i=>{if(i<=10||i>230)return;rg('dT',tri(i-10,220));const e=$('#dT'),v=$('#dV');setS('dV',Math.min(+v.max,38*(+e.value+273)/293))}},
 'cl11-ll3':{i:D=>D.setK(1),n:190,f:(i,D)=>{if(i===12)D.place('C','cal');if(i===62)D.place('H','cal')}},'cl11-ll4':cap,'cv11-ll5':cap,'cl11-ll5':ball,'cv11-ll6':ball,'cl11-ll6':circ,'clu11-ll9':circ,'cv11-ll7':circ,'cvu11-ll2':circ,
 'cv11-ll4':{n:1e6,f(){},end:D=>D.V.boil>0&&D.t-D.V.boil>25},
 'cv11-ll8':circ,
 'clu11-ll7':{i:D=>D.setK(1),n:210,f:(i,D)=>{if(i===12)D.placeW('cal');if(i===55)D.placeB('pot');if(i===56)D.B.h=1;if(i===100)D.placeB('cal')}},
 'clu11-ll8':{i:D=>{D.man=null;if(D.K===1)D.sw();D.mx=0},n:120,f:(i,D)=>{if(i===12&&D.K===2)D.sw();if(i===45&&D.K===1)D.sw()}},
 'cl12-ll1':{i:D=>{D.on=false;D._x=D.x;D.x=.055},n:170,f:(i,D)=>{if(i===10)D.on=true;if(i>=20&&i<=110)D.x=.055+(D._x-.055)*rp(i,20,100)}},
 'cl12-ll2':{i:D=>{D._u=D.u;D.u=0;D.on=false},n:170,f:(i,D)=>{if(i===10)D.on=true;if(i>=20&&i<=110)D.u=D._u*rp(i,20,100)}},'cl12-ll3':trafo,'clu12-ll10':trafo,
 'cl12-ll4':{i:D=>{D._dL=D.L;D.on=false;D.L=.5;D.rz=-5*D.dx()},n:170,f:(i,D)=>{if(i===8)D.on=true;if(i>=18&&i<=110)D.L=.5+(D._dL-.5)*rp(i,18,103);D.rz=-5*D.dx()}},'cl12-ll5':grat,'clu12-ll11':grat,
 'cl12-ll6':{n:170,f:(i,D)=>{if(i<=125)D.th=.3+(D.thOf(D.p.l[2])-.3)*rp(i,8,110)}},
 'cv12-ll1':{i:D=>{D._u=D.u;D.u=0;D.on=false},n:170,f:(i,D)=>{if(i===12)D.on=true;if(i>=30&&i<=115)D.u=D._u*rp(i,30,110)}},
 'cl7-ll1':dyn,'cv7-ll3':dyn,'cv7-ll2':dyn,'cl7-ll2':arch,'cv7-ll4':arch,'cl7-ll3':incl,'cv7-ll6':incl,'cl7-ll4':pend,'cl8-ll2':pend,'cv8-ll1':pend,'cv8-ll2':pend,
 'cv7-ll1':{i:D=>{D.st='ready';D.reset()},n:140,f:(i,D)=>{if(i===12)D.start()}},'cv7-ll7':{n:200,f:(i,D)=>{if(i===8)D.start()}},
 'cl8-ll1':calo,'cv8-ll3':calo,'cl8-ll3':circ,'cl8-ll4':circ,'cv8-ll4':circ,'cv8-ll5':circ,
 'cl9-ll1':{i:D=>{D.on=false;D.att=false;D.ext=0;D.Fmax=0;D.fall=1},n:180,f:(i,D)=>{if(i===8)D.toggle();if(i===28)D.attach();if(i>=45&&D.att)D.pullTo((i-45)*.028)}},
 'cl9-ll2':refr,'cv9-ll1':refr,'cl9-ll3':bench,'cv9-ll2':bench};

/* ---------- clasa a VI-a: scenele se construiesc aici, din aceleași clase ca în laboratorul virtual ---------- */
const BOD=[{c:['#d9d3c7','#8f897d','#4f4b45']},{c:['#eef2f6','#9aa5b1','#4a5562']},{c:['#f2c7a6','#b8754f','#6e3b22']}];
const cylC=()=>{const c={cap:100,div:1,d:2.7,lab:10};c.A=Math.PI*(c.d/2)**2;c.H=c.cap/c.A;return c};
const lab=()=>({n:900,end:D=>D._dk0&&i>D._dk0+150,f:(i,D)=>{if(i===10)D.pour();if(D.poured&&!D._dk0)D._dk0=i;if(D._dk0)D.pos=(+($('#pos')||{}).max||1)*rp(i,D._dk0+30,D._dk0+80)}});
function six(){
  const L=(S,go)=>({k:'c',mk:cv=>new S.constructor(cv,{T:S.o.T}),i:D=>{D._dk0=0;go(D)},...lab()});
  if(pg==='cl6-ll1'||pg==='cv6-ll2'){const G=window[pg==='cl6-ll1'?'FL61':'FLA62'],S=G.S;return{tx:1,alt:1,sc:[L(S,D=>{const x=G.variant(1+v6%50);D.set(x.C,BOD[x.bi%3],x.Vb,x.Vp,x.seed,x.g.h/x.g.w)})]}}
  if(pg==='cl6-ll3'){const G=FL63;return{tx:2,alt:1,out:1,sc:[{mk:cv=>new G.Tr.constructor(cv,{auto:()=>true,straight:()=>false,onLaunch(){say('')},onGate:(n,x)=>say(n===1?t('lap')+FL.fmt(x,2)+' s':say.v+' ;  '+t('tot')+FL.fmt(x,2)+' s')}),i:D=>{D.set(G.variant(1+v6%50));say('')},n:1e6,f:(i,D)=>{if(i===16)D.launch();if(D.ph==='done')D._e=(D._e||0)+1;else D._e=0},end:D=>D._e>60}]}}
  if(pg==='cv6-ll1'){const G=FLA61;return{tx:3,alt:1,sc:[{mk:cv=>new G.R.constructor(cv,{T:G.R.o.T}),i:D=>{const x=G.variant(1+v6%50);D.set(x.d,DENS.SCOL[x.k],x.k,x.seed);D._o=[...D.off]},...rul}]}}
  if(pg==='cv6-ll4'){const G=FLA64;return{tx:4,alt:1,out:1,sc:[{mk:cv=>new G.S.constructor(cv,{onRec:j=>say(`${2*j} min:  ${FL.fmt(D0.rec[j],0)} °C`.replace('min',FL.lang==='ru'?'мин':'min'))}),i:D=>{D0=D;D.set(G.variant(1+v6%50));D.speed=1;say('')},n:1e6,f:(i,D)=>{if(i===10)D.pour();if(i===75){D.startClock();D.speed=60}if(D.rec&&D.rec[10]!=null)D._e=(D._e||0)+1;else D._e=0},end:D=>D._e>70}]}}
  if(pg==='cl6-ll2'||pg==='cv6-ll3'){const G=window[pg==='cl6-ll2'?'FL62':'FLA63'],B=G.B,W=[0,1,7,8,9,12];
    const item=()=>({...(B.items[0]||{}),kind:'blk',key:'cu',col:DENS.SCOL.cu,dims:[3.6,2.4,2.0],m:153.6});
    const bal=ty=>({k:ty,mk:cv=>new B.constructor(cv,{...B.o,onChange(){}}),i:D=>{D.set([item()]);D.setType(ty)},n:ty==='p'?190:120,f:(i,D)=>{const it=D.items[0],g=D.geo(),h=D.homePos(g,0),p=D.panTop(g,-1);
      if(i>=12&&i<42){const q=rp(i,12,40);D.drag={it,x:h.x+(p.x-h.x)*q,y:h.y+(p.y-h.y)*q-50*Math.sin(Math.PI*q),ox:0,oy:0}}if(i===42){D.drag=null;D.onPan=it;D.settle=.9}
      if(ty==='p'){const n=Math.floor((i-60)/9);if(i>=60&&n<W.length&&(i-60)%9===0&&!D.wOn.includes(W[n]))D.wOn.push(W[n])}}});
    return{tx:5,sc:[bal('e'),bal('p'),{k:'r',mk:cv=>new G.R.constructor(cv,{T:G.R.o.T}),i:D=>{D.set([36,24,20],DENS.SCOL.cu,'cu',77+v6);D._o=[...D.off]},...rul},L(G.S,D=>D.set(cylC(),BOD[2],7.5,46,977,1.2))]}}}
let D0=null,v6=6;
const rul={n:270,f:(i,D)=>{const j=Math.min(2,Math.floor(i/90)),q=i%90;D.e=j;D.off[j]=D._o[j]*(1-rp(q,14,48))}};
const say=x=>{say.v=x;const e=$('#dmOut');if(e)e.textContent=x};

/* ---------- pagina: scena, butoanele și textul ---------- */
const css=document.createElement('style');css.textContent='.dmbar{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:12px}@media(max-width:900px){#profIn>[id^="p-"]{clear:both;padding-top:12px}}.dmbar .btn{min-height:44px}.dmbar #dmGo{flex:1 1 210px}.dmtab{display:flex;flex-wrap:wrap;gap:8px}.dmtab button{flex:1 1 45%}#dmOut{font:800 20px "JetBrains Mono",monospace;min-height:28px}.dmcol>.schw{margin-top:10px}';document.head.append(css);
let sc=null,D=null,i=0,play=true,frozen=false,cur=0,X=null,insts=[];
const bar=document.createElement('div');bar.className='dmbar';bar.innerHTML='<button type="button" class="btn warm" id="dmGo"></button><button type="button" class="btn alt" id="dmRe"></button>';
const note=document.createElement('p');note.className='note2';note.style.margin='10px 0 0';
function txt(){$('#dmGo').textContent=(play?'❚❚ ':'▶ ')+t(play?'st':'go');$('#dmGo').setAttribute('aria-pressed',String(play));$('#dmRe').textContent='↻ '+t('re');note.textContent=t(X?'hint6':'hint');const a=$('#dmAlt');if(a)a.textContent=t('alt');const h=$('#dmTx');if(h)h.textContent=t('t')[X.tx];document.querySelectorAll('[data-dmk]').forEach((b,j)=>{b.textContent=t(b.dataset.dmk);b.setAttribute('aria-pressed',String(j===cur))})}
function wire(d){if(d._dm)return;d._dm=1;if(typeof d.step==='function'){const s=d.step;d.step=function(dt,...a){if(!frozen)return s.call(this,dt*((play&&sc&&sc.sp)||1),...a)}}
  d.cv.addEventListener('pointerdown',()=>{if(play&&!(d.o&&d.o.noDrag)){play=false;frozen=false;txt()}},true)}
function restart(){i=0;frozen=false;play=true;if(!X){const e=document.querySelector('#demoTpl')&&$('#p-demo input[type=range]');if(e){self=true;e.dispatchEvent(new Event('input',{bubbles:true}));self=false}}try{sc.i&&sc.i(D)}catch(e){console.warn('demo',e)}txt()}
function show(j){cur=j;sc=X.sc[j];insts.forEach((c,k)=>c.style.display=k===j?'':'none');const cv=insts[j];if(!cv.scena){cv.scena=sc.mk(cv)}D=cv.scena;D.size&&D.size();wire(D);restart()}
function build6(){X=six();if(!X)return false;const box=$('#p-demo');box.innerHTML='<div class="dmcol"><div class="sim"></div></div><div style="display:grid;gap:14px;align-content:start"><div class="glass card" style="display:grid;gap:12px"><div class="dmtab bsel"></div><p class="th" id="dmTx" style="margin:0"></p><output id="dmOut"></output></div></div>';
  const sim=box.querySelector('.sim');insts=X.sc.map((s,j)=>{const c=document.createElement('canvas');c.id='cvD'+(j||'');sim.append(c);return c});sim.before(bar);sim.after(note);
  const tb=box.querySelector('.dmtab');if(X.sc.length>1)X.sc.forEach((s,j)=>{const b=document.createElement('button');b.type='button';b.dataset.dmk=s.k;b.onclick=()=>show(j);tb.append(b)});else tb.remove();if(!X.out)$('#dmOut').remove();
  if(X.alt){const b=document.createElement('button');b.type='button';b.className='btn alt';b.id='dmAlt';b.onclick=()=>{v6=(v6+7)%50;restart()};bar.append(b)}show(0);return true}
function attach(){const cv=$('#cvD');if(!cv||!cv.scena||!F[pg])return false;const sim=cv.closest('.sim'),col=document.createElement('div'),sch=sim.nextElementSibling;col.className='dmcol';sim.before(col);col.append(bar,sim,note);if(sch&&sch.classList.contains('schw'))sim.after(sch);
  D=cv.scena;sc=F[pg];wire(D);let w;$('#p-demo').addEventListener('input',e=>{if(self||e.target.type!=='range')return;clearTimeout(w);if(sc.sl){if(e.target.id===sc.sl||sc.sl===1){play=false;frozen=false;txt()}}else{play=false;frozen=false;w=setTimeout(restart,450)}});
  const pb=$('#dPull');if(pb)pb.remove();restart();return true}
const six6=/^c[lv]6-/.test(pg);let ready=false;
setInterval(()=>{const vis=$('#p-demo')&&$('#p-demo').offsetParent;if(!vis)return;if(!ready){try{ready=six6?build6():attach()}catch(e){ready=true;console.error('demo',e)}if(ready&&sc){$('#dmGo').onclick=()=>{if(play){play=false;frozen=true}else{if(frozen){play=true;frozen=false}else restart()}txt()};$('#dmRe').onclick=restart}return}
  if(!sc||!play||!D||!D.cv.offsetParent)return;try{sc.f(i,D)}catch(e){if(!sc._w){sc._w=1;console.warn('demo',pg,i,e)}}i++;if(i>=sc.n||(sc.end&&sc.end(D)))restart()},50);
addEventListener('lab-lang',()=>{if(ready&&sc)setTimeout(txt,0)});
})();
