{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const L=()=>FL.lang;
const H=k=>{const o=HT[L()];return o&&o[k]!==undefined?o[k]:HT.ro[k]};
const getp=(o,k)=>k.split('.').reduce((a,p)=>a==null?a:a[p],o);
const tex=(el,s)=>{try{katex.render(s,el,{throwOnError:false,strict:'ignore'})}catch(e){el.textContent=s}};
/* culorile claselor (ca pe planșe) */
const CC={VI:['#1d5fd0','linear-gradient(150deg,#16b0d4,#1d5fd0)','#1d5fd0'],VII:['#0d9488','linear-gradient(150deg,#14b8a6,#0d9488)','#0d9488'],VIII:['#f06d1a','linear-gradient(150deg,#fb923c,#f06d1a)','#d9590f'],IX:['#6c4ad6','linear-gradient(150deg,#8b5cf6,#6c4ad6)','#6c4ad6'],X:['#13306b','linear-gradient(150deg,#1e3a8a,#0b1d4a)','#2c4fa3'],XI:['#0284c7','linear-gradient(150deg,#0ea5e9,#0369a1)','#0284c7'],XII:['#be123c','linear-gradient(150deg,#e11d48,#9f1239)','#be123c']};
const CLS=[['VI','Măsurări. Mișcare'],['VII','Interacțiuni. Oscilații'],['VIII','Căldură. Curent electric'],['IX','Electromagnetism. Optică'],['X','Mecanica'],['XI','Gaze. Electricitate'],['XII','Câmpuri. Unde. Nucleu']];
const clsOf=l=>l.old?l.c:l.g==='R'||l.g==='U'?l.f.split(' · ')[0]:l.g;
const LABK={};LABS.forEach(l=>LABK[l.g+l.n]=l);
let cur='new';try{cur=localStorage.getItem('lab-cur')==='old'?'old':'new'}catch(e){}
const ALLL=()=>cur==='old'?OLD:LABS;
/* numărul lucrării în cadrul clasei: la liceu fiecare clasă începe de la 1 */
const dnum=l=>{if(l.old||(l.g!=='R'&&l.g!=='U'))return l.n;const c=clsOf(l);return LABS.filter(x=>x.g===l.g&&clsOf(x)===c&&x.n<=l.n).length};
const fiOf=l=>FISA[l.g+l.n]||FISA.VII4;
const gname=g=>L()==='ro'?GNAME[g]:HT[L()].GN[g];
const fmapL=t=>{const i=L()==='ru'?0:1;const p=t.split(' · ');return p.length>1?p[0]+' · '+(FMAP[p[1]]?FMAP[p[1]][i]:p[1]):(FMAP[t]?FMAP[t][i]:t)};
const tl=l=>{if(L()==='ro')return l;const x=LT[L()][LABS.indexOf(l)];return x?{...l,t:x[0],d:x[1],f:fmapL(l.f)}:l};
const tf=l=>{const F=fiOf(l);if(L()==='ro')return F;const x=FT[L()][l.g+l.n]||FT[L()].VII4;return{...F,...x}};
const noteOf=l=>{const k=l.g+l.n;if(L()==='ro')return NRO[k]||nfix(fiOf(l).n);return nfix(tf(l).n)};
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
let grade='all',prof='all';

/* cifrele de pe prima pagină se calculează din catalog (data.js), ca să corespundă mereu cu lucrările disponibile */
const gataN=l=>!!(l.href&&l.ready!==false),gataO=l=>!!(l.href||l.rep);
const CIF={A:LABS.filter(gataN).length,B:LABS.length,C:OLD.filter(gataO).length,D:OLD.length,E:OLD.filter(l=>!l.href&&l.rep).length};CIF.T=CIF.A+OLD.filter(l=>l.href).length;
const cif=s=>s.replace(/\{([A-ET])\}/g,(m,k)=>CIF[k]);
function homeTx(){
  $$('[data-h]').forEach(e=>{if(e.dataset.ro==null)e.dataset.ro=e.innerHTML;const v=L()==='ro'?e.dataset.ro:getp(HT[L()],e.dataset.h);if(v!=null)e.innerHTML=cif(v)});
  $('#fX').setAttribute('aria-label',L()==='ro'?'Închide':HT[L()].close);
  document.title=(L()==='ru'?'Лабораторные работы по физике':L()==='en'?'Physics laboratory works':'Lucrări de laborator de fizică')+' · FizicaLab';
}
function gsel(){
  $('#gsel').innerHTML=CLS.map(([k,t])=>`<button class="gc" data-k="${k}" style="background:${CC[k][1]}" aria-pressed="${grade===k}"><small>${L()==='en'?'GRADE':L()==='ru'?'КЛАСС':'CLASA'}</small><strong>${L()==='en'?({VI:6,VII:7,VIII:8,IX:9,X:10,XI:11,XII:12})[k]:k}</strong><em>${L()==='ro'?t:HT[L()].CLS[k]}</em><span class="n">${ALLL().filter(l=>clsOf(l)===k&&(cur==='old'?gataO(l):gataN(l))).length}</span></button>`).join('');
  $$('#gsel .gc').forEach(b=>b.onclick=()=>{grade=grade===b.dataset.k?'all':b.dataset.k;prof='all';gsel();cards()});
  $('#prof').classList.toggle('hide',!['X','XI','XII'].includes(grade));
  $$('#prof button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.p===prof)));
  $('#gbadge').textContent=grade==='all'?H('all'):H('cls')(grade);
}
$$('#prof button').forEach(b=>b.onclick=()=>{prof=b.dataset.p;gsel();cards()});
/* lucrările din curriculumul actual: titlul tradus, ținta din curriculumul nou */
const olT=l=>L()==='ro'?l.t:OLDT[L()][OLD.indexOf(l)];
function oldCard(l){const t=l.rep?LABK[l.rep]:null,tt=t?tl(t):null;return{...l,t:olT(l),f:H('oldM'),d:t?H('rep')(gname(t.g)+(t.g==='R'||t.g==='U'?' · '+clsOf(t):''),dnum(t)):H('oldP'),ready:t?!!t.ready:!!l.href,href:t?t.href&&(t.href+(l.note?'?corp='+l.note:'')):l.href,tgt:t}}
function stats(){const A=ALLL(),ok=cur==='old'?gataO:gataN,tx={ro:(n,m)=>`Lucrări disponibile: ${n} din ${m}`,ru:(n,m)=>`Доступно работ: ${n} из ${m}`,en:(n,m)=>`Labs available: ${n} of ${m}`}[L()];
  [l=>['VI','VII','VIII','IX'].includes(l.g),l=>l.g==='R',l=>l.g==='U'].forEach((f,i)=>{const X=A.filter(f),n=X.filter(ok).length;$('#sn'+i).textContent=n;$('#sm'+i).textContent=tx(n,X.length)});$$('#curs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===cur))}
$$('#curs button').forEach(b=>b.onclick=()=>{cur=b.dataset.c;try{localStorage.setItem('lab-cur',cur)}catch(e){}grade='all';prof='all';stats();gsel();cards()});
/* lucrările cu laborator fotorealist: imagine și clip scurt, filmate din scena reală a lucrării (img/card/<pagina>.webp, .mp4) */
const CLIPS=['cv10-ll6','cl6-ll1','cl6-ll2','cl6-ll3','cv6-ll1','cv6-ll2','cv6-ll3','cv6-ll4','cv11-ll4','cv11-ll5','cv11-ll6','cl11-ll4','cl11-ll5','cl7-ll1','cl7-ll2','cl7-ll3','cl7-ll4','cv7-ll1','cv7-ll2','cv7-ll3','cv7-ll4','cv7-ll6','cv7-ll7','cl8-ll2','cv8-ll1','cl8-ll1','cl8-ll3','cl8-ll4','cv8-ll3','cv8-ll4','cv8-ll5','cl9-ll1','cl9-ll2','cl9-ll3','cv9-ll1','cv9-ll2','cl10-ll1','cl10-ll2','cl10-ll3','cl10-ll4','cl10-ll5','cl11-ll1','cl11-ll2','cl11-ll3','cl11-ll6','cv11-ll1','cv11-ll2','cv11-ll3','cv11-ll7','cv11-ll8','cl12-ll1','cl12-ll2','cl12-ll3','cl12-ll4','cl12-ll5','cl12-ll6','cv12-ll1','clu10-ll1','clu10-ll2','clu10-ll3','clu10-ll4','clu10-ll5','clu11-ll6','clu11-ll7','clu11-ll8','clu11-ll9','cvu11-ll1','cvu11-ll2','clu12-ll10','clu12-ll11'],CLV='?v=2';
/* lucrările încă în pregătire (CA, clasa a X-a) primesc imaginea unei scene apropiate */
const NEAR={speed:'cv7-ll1',spring:'cl7-ll1',incline:'cl7-ll3'};
const clipOf=l=>{const m=l.ready&&/lucrari\/([\w-]+)\.html/.exec(l.href||''),k=m?m[1]:!l.ready&&NEAR[l.art];return k&&CLIPS.includes(k)?'img/card/'+k:''};
const artOf=l=>{const f=clipOf(l);return f?`<img src="${f}.webp${CLV}" width="640" height="370" alt="" loading="lazy"><video data-src="${f}.mp4${CLV}" muted loop playsinline preload="none" aria-hidden="true"></video>`:'<canvas width="640" height="370" aria-hidden="true"></canvas>'};
const calm=matchMedia('(prefers-reduced-motion: reduce)'),mouse=matchMedia('(hover: hover)');
/* pe calculator clipul pornește la trecerea cu mouse-ul; pe telefon, când cartonașul e în mijlocul ecranului */
function play(a,on){const v=a.querySelector('video');if(!v)return;if(on&&!calm.matches){if(!v.src)v.src=v.dataset.src;v.currentTime=0;v.play().then(()=>a.classList.add('pl')).catch(()=>{})}else{a.classList.remove('pl');v.pause()}}
const eye='IntersectionObserver'in window?new IntersectionObserver(E=>E.forEach(e=>play(e.target,e.isIntersecting)),{rootMargin:'-30% 0px -30% 0px',threshold:.5}):null;
function clip(a){a.classList.add('foto');if(mouse.matches){a.addEventListener('mouseenter',()=>play(a,true));a.addEventListener('mouseleave',()=>play(a,false));a.addEventListener('focus',()=>play(a,true));a.addEventListener('blur',()=>play(a,false))}else if(eye)eye.observe(a)}
function cards(){if(eye)eye.disconnect();if(cur==='old')return cardsOld();
  const q=norm($('#hq').value.trim());
  const vis=LABS.filter(l=>{const F=fiOf(l),X=tl(l),Y=tf(l);return(grade==='all'||clsOf(l)===grade)&&(prof==='all'||l.g===prof)&&norm([l.t,l.f,l.d,GNAME[l.g],clsOf(l),F.s,...F.m,X.t,X.f,X.d,gname(l.g),Y.s,...Y.m].join(' ')).includes(q)});
  $('#count').textContent=H('count')(vis.length,LABS.length);
  const box=$('#cards');box.innerHTML='';
  if(!vis.length){box.innerHTML='<div class="empty">'+H('empty')+'</div>';$('#rst2').onclick=()=>$('#rstF').click();return}
  const dk=FL.isDark();
  vis.forEach(l0=>{const l=tl(l0),K=CC[clsOf(l)],lic=l.g==='R'||l.g==='U';
    const a=document.createElement('article');a.className='lc';a.style.setProperty('--k',K[0]);a.style.setProperty('--k2',K[2]);
    a.innerHTML=`<div class="art">${artOf(l)}<div class="no"><small>${L()==='ru'?'РАБОТА':L()==='en'?'LAB':'LUCRAREA'}</small><b>${dnum(l0)}</b></div><div class="hov"><span>${l.ready?H('go'):H('goP')}</span></div><span class="st${l.ready?' ok':''}">${l.ready?H('ready'):(lic?H('soon'):H('prep'))}</span></div>
      <div class="cb"><div class="meta"></div><h3></h3><p></p><div class="fx"></div></div>`;
    a.querySelector('.meta').textContent=`${gname(l.g)} · ${l.f}`;a.querySelector('h3').textContent=l.t;a.querySelector('p').textContent=l.d;
    tex(a.querySelector('.fx'),texOf(l0.g+l0.n,L()));
    if(clipOf(l))clip(a);else CardArt.draw(a.querySelector('canvas'),l.art,dk,L());
    if(l.ready){a.classList.add('go');a.tabIndex=0;a.setAttribute('role','link');a.title=H('go').replace('▶ ','');a.onclick=()=>location.href=l.href;a.onkeydown=e=>{if(e.key==='Enter')location.href=l.href}}
    box.append(a)});
}
function cardsOld(){
  const q=norm($('#hq').value.trim());
  const vis=OLD.filter(l=>(grade==='all'||clsOf(l)===grade)&&(prof==='all'||l.g===prof)&&norm([l.t,olT(l),gname(l.g),l.c].join(' ')).includes(q));
  $('#count').textContent=H('count')(vis.filter(gataO).length,OLD.length);
  const box=$('#cards');box.innerHTML='';
  if(!vis.length){box.innerHTML='<div class="empty">'+H('empty')+'</div>';$('#rst2').onclick=()=>$('#rstF').click();return}
  const dk=FL.isDark();
  vis.forEach(l0=>{const l=oldCard(l0),K=CC[l.c];
    const a=document.createElement('article');a.className='lc';a.style.setProperty('--k',K[0]);a.style.setProperty('--k2',K[2]);
    a.innerHTML=`<div class="art">${artOf(l)}<div class="no"><small>${L()==='ru'?'РАБОТА':L()==='en'?'LAB':'LUCRAREA'}</small><b>${l.n}</b></div><div class="hov"><span>${l.ready?H('go'):H('goP')}</span></div><span class="st${l.ready?' ok':''}">${l.ready?H('ready'):H('prep')}</span></div>
      <div class="cb"><div class="meta"></div><h3></h3>${l.tgt||l.ready?'':'<p></p>'}<div class="fx"></div></div>`;
    a.querySelector('.meta').textContent=`${gname(l.g)}${l.g==='R'||l.g==='U'?' · '+l.c:''} · ${l.f}`;a.querySelector('h3').textContent=l.t;if(a.querySelector('p'))a.querySelector('p').textContent=l.d;
    if(l.tgt)tex(a.querySelector('.fx'),texOf(l.rep,L()));else if(l.href){const ok=(l.g==='U'?'U':'')+l.c+l.n;tex(a.querySelector('.fx'),(OTEXL[L()]&&OTEXL[L()][ok])||OTEX[ok]||(OTEXL[L()]&&OTEXL[L()][l.c+l.n])||OTEX[l.c+l.n]||'')}else a.querySelector('.fx').remove();
    if(clipOf(l))clip(a);else CardArt.draw(a.querySelector('canvas'),l.art,dk,L());
    if(l.ready){a.classList.add('go');a.tabIndex=0;a.setAttribute('role','link');a.title=H('go').replace('▶ ','');a.onclick=()=>location.href=l.href;a.onkeydown=e=>{if(e.key==='Enter')location.href=l.href}}
    box.append(a)});
}
let curF=null;
function openFisa(l0){const l=tl(l0),F=tf(l0);curF={l,F,l0};
  $('#fM').textContent=`${gname(l.g)} · ${l.f} · ${H('min')}`;$('#fT').textContent=l.t;$('#fS').textContent=F.s;
  $('#fMat').innerHTML='';F.m.forEach(x=>{const li=document.createElement('li');li.textContent=x;$('#fMat').append(li)});
  tex($('#fF'),texOf(l0.g+l0.n,L()));$('#fN').innerHTML=noteOf(l0);
  $('#fP').innerHTML='';F.p.forEach(x=>{const li=document.createElement('li');li.textContent=x;$('#fP').append(li)});
  $('#fW').textContent=l.ready?H('wReady'):H('wPrep');
  const S=simOf(l0);$('#fSimW').classList.toggle('hide',!S);if(S){$('#fSim').href=S.url;$('#fSim').textContent=`▶ ${S.name} (PhET) ↗`;$('#fSimN').textContent=(S.exact?H('simEq'):H('simNear'))+S.note+H('simTail')}
  $('#fGo').classList.toggle('hide',!l.ready);if(l.href)$('#fGo').href=l.href;$('#fOk').style.opacity=0;$('#fisa').showModal()}
const closeF=()=>$('#fisa').close();
$('#fX').onclick=closeF;$('#fClose').onclick=closeF;
$('#fisa').addEventListener('click',e=>{if(e.target.id==='fisa')closeF()});
$('#fCp').onclick=async()=>{if(!curF)return;const{l,F,l0}=curF,c=H('cpT');const nt=document.createElement('div');nt.innerHTML=noteOf(l0);
  const txt=[`${c[0]} — ${l.t}`,`${gname(l.g)} | ${l.f} | ${c[1]}`,`\n1. ${c[2]}:\n${F.s}`,`\n2. ${c[3]}:\n- ${F.m.join('\n- ')}`,`\n3. ${c[4]}:\n${nt.textContent}`,`\n4. ${c[5]}:\n${F.p.map((x,i)=>`${i+1}. ${x}`).join('\n')}`,...(simOf(l0)?[`\n5. ${c[6]}: ${simOf(l0).name} — ${simOf(l0).url}`]:[])].join('\n');
  let ok=false;try{await navigator.clipboard.writeText(txt);ok=true}catch(e){}
  $('#fOk').textContent=ok?H('fOk'):H('noCopy');$('#fOk').style.opacity=1;setTimeout(()=>$('#fOk').style.opacity=0,2500)};
$('#rstF').onclick=()=>{grade='all';prof='all';$('#hq').value='';gsel();cards()};
let hqT;$('#hq').addEventListener('input',()=>{cards();clearTimeout(hqT);hqT=setTimeout(()=>$('#catalog').scrollIntoView({behavior:'smooth',block:'start'}),450)});
$('#goCat').onclick=()=>$('#catalog').scrollIntoView({behavior:'smooth'});
function statics(){$$('[data-tex]').forEach(e=>tex(e,e.dataset.tex));0}
addEventListener('lab-lang',()=>{homeTx();stats();gsel();cards();statics();if($('#fisa').open&&curF)openFisa(curF.l0)});
addEventListener('lab-theme',()=>{cards();statics()});
homeTx();stats();gsel();cards();statics();
$$('.links a').forEach(a=>a.classList.toggle('on',a.dataset.v==='acasa'));
try{const q0=sessionStorage.getItem('lab-q');if(q0){sessionStorage.removeItem('lab-q');$('#hq').value=q0;cards();setTimeout(()=>$('#catalog').scrollIntoView({behavior:'smooth'}),400)}}catch(e){}
}
