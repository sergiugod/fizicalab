/* ===== „Părerea ta contează”: comentarii publice (după aprobare) și sugestii private, ca pe pagina de examen la matematică.
   Se salvează într-un tabel Google, prin Google Apps Script (ca pe pagina de examen pentru clasa a IX-a). Apare doar pe pagina de start. Cât timp FEEDBACK_URL e gol, secțiunea nu apare. ===== */
(function(){
const P=location.pathname,inLab=/\/lucrari\/[^/]+\.html$/.test(P),isHome=/\/(index\.html)?$/.test(P)&&!inLab;
if(!isHome)return;   /* doar pe pagina de start */
const PAGE=inLab?P.split('/').pop().replace(/\.html$/,''):'home';
/* ▼ AICI se pune adresa aplicației web (Apps Script) a tabelului Google „FizicaLab – păreri” ▼ */
const FEEDBACK_URL='https://script.google.com/macros/s/AKfycbyYyS6qGzsPvIZdmOwo_QDpTzcl9DQWaamzsu-rXSnLbe-grk8dE9CjI0cq7D2uT-hB/exec';
if(!FEEDBACK_URL)return;
const T={
 ro:{topT:'Părerea ta contează',topP:'Spune-ne ce ți-a folosit, ce nu a fost clar sau ce lucrare ar trebui adăugată.',topB:'Scrie-ne părerea',h:'Părerea ta contează',intro:'Spune-ne ce ți-a folosit, ce nu a fost clar sau ce ar trebui adăugat. Comentariile apar mai jos după o scurtă verificare; sugestiile private ajung direct la autori.',
  introL:'Spune-ne cum a mers această lucrare: ce ți-a folosit, ce nu a fost clar sau ce ar trebui adăugat. Comentariile apar mai jos după o scurtă verificare; sugestiile private ajung direct la autori.',
  tc:'Comentariu public',ts:'Sugestie privată',hc:'Apare pe pagină, cu numele tău (sau „Anonim”), după verificare.',hs:'Nu se afișează public. O văd doar autorii.',
  ls:'Nota ta (opțional)',ln:'Nume (opțional)',lr:'Ești…',roles:['— alege —','elev','profesor','părinte','altcineva'],lm:'Mesajul tău',send:'Trimite',
  ok1:'Mulțumim! Comentariul va apărea după verificare.',ok2:'Mulțumim! Sugestia a ajuns la autori.',short:'Scrie un mesaj de cel puțin 3 caractere.',wait:'Așteaptă puțin înainte de un nou mesaj.',err:'Nu s-a putut trimite. Încearcă mai târziu.',
  ch:'Comentarii',none:'Încă nu sunt comentarii. Fii primul!',anon:'Anonim',load:'Se încarcă…'},
 ru:{topT:'Ваше мнение важно',topP:'Расскажите, что было полезно, что непонятно и какую работу стоит добавить.',topB:'Оставить отзыв',h:'Ваше мнение важно',intro:'Расскажите, что было полезно, что непонятно и что стоит добавить. Комментарии появятся ниже после короткой проверки; личные предложения придут напрямую авторам.',
  introL:'Расскажите, как прошла эта работа: что было полезно, что непонятно и что стоит добавить. Комментарии появятся ниже после короткой проверки; личные предложения придут напрямую авторам.',
  tc:'Публичный комментарий',ts:'Личное предложение',hc:'Появится на странице с вашим именем (или «Аноним») после проверки.',hs:'Не публикуется. Видят только авторы.',
  ls:'Ваша оценка (необязательно)',ln:'Имя (необязательно)',lr:'Вы…',roles:['— выберите —','ученик','учитель','родитель','другое'],lm:'Ваше сообщение',send:'Отправить',
  ok1:'Спасибо! Комментарий появится после проверки.',ok2:'Спасибо! Предложение отправлено авторам.',short:'Напишите сообщение не короче 3 символов.',wait:'Подождите немного перед новым сообщением.',err:'Не удалось отправить. Попробуйте позже.',
  ch:'Комментарии',none:'Пока нет комментариев. Будьте первым!',anon:'Аноним',load:'Загрузка…'},
 en:{topT:'Your opinion matters',topP:'Tell us what helped, what was unclear or which lab should be added.',topB:'Share your opinion',h:'Your opinion matters',intro:'Tell us what helped, what was unclear or what should be added. Comments appear below after a quick check; private suggestions go straight to the authors.',
  introL:'Tell us how this lab went: what helped, what was unclear or what should be added. Comments appear below after a quick check; private suggestions go straight to the authors.',
  tc:'Public comment',ts:'Private suggestion',hc:'Shown on the page with your name (or “Anonymous”) after review.',hs:'Not shown publicly. Only the authors see it.',
  ls:'Your rating (optional)',ln:'Name (optional)',lr:'You are…',roles:['— choose —','student','teacher','parent','other'],lm:'Your message',send:'Send',
  ok1:'Thank you! Your comment will appear after review.',ok2:'Thank you! Your suggestion reached the authors.',short:'Please write at least 3 characters.',wait:'Please wait a little before another message.',err:'Could not send. Please try later.',
  ch:'Comments',none:'No comments yet. Be the first!',anon:'Anonymous',load:'Loading…'}};
const ROLES=['','elev','profesor','părinte','altcineva'];
const L=()=>T[(window.FL&&FL.lang)||'ro']||T.ro;
const css=`#feedback .fbgrid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:20px;align-items:start}@media(max-width:860px){#feedback .fbgrid{grid-template-columns:1fr}}
#feedback .fbintro{color:var(--mut);margin:8px 0 18px;max-width:75ch}
#feedback .fbtype{display:flex;gap:6px;margin-bottom:10px}#feedback .fbtype button{flex:1;border:1.5px solid var(--line);background:var(--field,transparent);color:var(--ink);border-radius:12px;padding:9px 10px;font:700 14px Inter,sans-serif;cursor:pointer}
#feedback .fbtype button.on{border-color:var(--teal);background:var(--teal);color:#fff}
#feedback .fbhint{font-size:13px;color:var(--mut);margin:0 0 8px}
#feedback .fbstars{display:flex;gap:4px;margin:2px 0 8px}#feedback .fbstars button{border:0;background:transparent;font-size:28px;line-height:1;color:var(--line);cursor:pointer;padding:0 2px}#feedback .fbstars button.on{color:#f59e0b}
#feedback label{display:block;font-size:13.5px;font-weight:700;margin:10px 0 4px;color:var(--mut)}
#feedback input,#feedback select,#feedback textarea{width:100%;box-sizing:border-box;border:1.5px solid var(--line);background:var(--field,transparent);color:var(--ink);border-radius:10px;padding:9px 11px;font:inherit;font-size:15px}
#feedback textarea{min-height:110px;resize:vertical}
#feedback .fbrow{display:grid;grid-template-columns:1fr 1fr;gap:10px}@media(max-width:520px){#feedback .fbrow{grid-template-columns:1fr}}
#feedback .fbcnt{font-size:12px;color:var(--mut);text-align:right}
#feedback .fbmsg{margin-top:10px;font-size:14.5px;min-height:1.3em}#feedback .fbmsg.ok{color:#16a34a;font-weight:700}#feedback .fbmsg.err{color:#dc2626;font-weight:700}
#feedback .fbhp{position:absolute!important;left:-9999px!important;width:1px;height:1px;opacity:0}
#feedback .fbcm{border-top:1px solid var(--line);padding:12px 0}#feedback .fbcm:first-child{border-top:0;padding-top:2px}
#feedback .fbcm .h{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 10px;margin-bottom:3px}#feedback .fbcm .st{color:#f59e0b;letter-spacing:1px}#feedback .fbcm small{color:var(--mut)}
#feedback .fbcm p{margin:0;white-space:pre-wrap;overflow-wrap:anywhere}#feedback .fbempty{color:var(--mut);margin:4px 0}
#fbTop{display:flex;align-items:center;justify-content:space-between;gap:14px 20px;flex-wrap:wrap;margin:18px 0 0;padding:16px 20px}#fbTop h3{margin:0 0 4px}#fbTop p{margin:0;color:var(--mut)}#fbTop .btn{white-space:nowrap;text-decoration:none}`;
const st={type:'comentariu',stars:0,list:null,msg:'',cls:''};let sec=null,started=false;
function build(){const foot=document.querySelector('footer.foot');if(!foot)return;
  const sty=document.createElement('style');sty.textContent=css;document.head.appendChild(sty);
  sec=document.createElement('section');sec.className='band';sec.id='feedback';
  sec.innerHTML=`<div class="wrap"><h2 id="fbH" style="margin:0"></h2><p class="fbintro" id="fbIntro"></p><div class="fbgrid">
   <form class="glass card" id="fbForm" novalidate><div class="fbtype" id="fbType" role="group"></div><p class="fbhint" id="fbHint"></p>
    <label id="fbLS"></label><div class="fbstars" id="fbStars" role="radiogroup"></div>
    <div class="fbrow"><div><label id="fbLN" for="fbName"></label><input id="fbName" maxlength="40" autocomplete="off"></div><div><label id="fbLR" for="fbRole"></label><select id="fbRole"></select></div></div>
    <label id="fbLM" for="fbMsg"></label><textarea id="fbMsg" maxlength="600"></textarea><div class="fbcnt" id="fbCnt">0/600</div>
    <input class="fbhp" id="fbHp" tabindex="-1" autocomplete="off" aria-hidden="true">
    <button class="btn primary" id="fbSend" type="submit" style="margin-top:10px"></button><div class="fbmsg" id="fbStatus" role="status"></div></form>
   <div class="glass card"><h3 id="fbCH" style="margin-top:0"></h3><div id="fbList"></div></div></div></div>`;
  foot.parentNode.insertBefore(sec,foot);
  const stt=document.querySelector('main .stats');if(stt){const tp=document.createElement('div');tp.className='glass card';tp.id='fbTop';tp.innerHTML='<div><h3 id="fbTT"></h3><p id="fbTP"></p></div><a class="btn primary" href="#feedback" id="fbTB"></a>';stt.parentNode.insertBefore(tp,stt.nextSibling);
    tp.querySelector('#fbTB').addEventListener('click',e=>{e.preventDefault();sec.scrollIntoView({behavior:'smooth',block:'start'});setTimeout(()=>{const m=sec.querySelector('#fbMsg');m&&m.focus({preventScroll:true})},600)})}
  const $=id=>sec.querySelector('#'+id);
  $('fbMsg').addEventListener('input',e=>{$('fbCnt').textContent=e.target.value.length+'/600'});
  $('fbForm').addEventListener('submit',async e=>{e.preventDefault();const t=L(),msg=$('fbMsg').value.trim();let last=0;try{last=+localStorage.getItem('fl-fb')||0}catch(x){}
    const say=(k,c)=>{st.msg=k;st.cls=c;draw()};
    if($('fbHp').value)return;if(msg.length<3){say('short','err');return}if(Date.now()-last<60000){say('wait','err');return}
    const btn=$('fbSend');btn.disabled=true;
    try{await fetch(FEEDBACK_URL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({pagina:PAGE,type:st.type,stars:st.stars,name:$('fbName').value.trim().slice(0,40),role:$('fbRole').value,message:msg.slice(0,600),lang:(window.FL&&FL.lang)||'ro',website:$('fbHp').value})});
      try{localStorage.setItem('fl-fb',String(Date.now()))}catch(x){}$('fbMsg').value='';$('fbCnt').textContent='0/600';st.stars=0;say(st.type==='comentariu'?'ok1':'ok2','ok')}
    catch(x){say('err','err')}finally{btn.disabled=false}});
  draw();
  const go=()=>{if(started)return;started=true;fetchList()};
  if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>{if(es.some(x=>x.isIntersecting)){io.disconnect();go()}},{rootMargin:'400px'});io.observe(sec)}else go();
  addEventListener('lab-lang',draw)}
async function fetchList(){try{const r=await fetch(FEEDBACK_URL+'?pagina='+encodeURIComponent(PAGE));const j=await r.json();st.list=(j&&j.comments)||[]}catch(x){st.list=[]}draw()}
function draw(){if(!sec)return;const t=L(),$=id=>sec.querySelector('#'+id);
  const tp=document.getElementById('fbTop');if(tp){tp.querySelector('#fbTT').textContent=t.topT;tp.querySelector('#fbTP').textContent=t.topP;tp.querySelector('#fbTB').textContent=t.topB}
  $('fbH').textContent=t.h;$('fbIntro').textContent=inLab?t.introL:t.intro;
  const ty=$('fbType');ty.innerHTML='';[['comentariu',t.tc],['sugestie',t.ts]].forEach(([k,v])=>{const b=document.createElement('button');b.type='button';b.textContent=v;b.className=st.type===k?'on':'';b.setAttribute('aria-pressed',String(st.type===k));b.onclick=()=>{st.type=k;draw()};ty.appendChild(b)});
  $('fbHint').textContent=st.type==='comentariu'?t.hc:t.hs;$('fbLS').textContent=t.ls;$('fbLN').textContent=t.ln;$('fbLR').textContent=t.lr;$('fbLM').textContent=t.lm;$('fbSend').textContent=t.send;$('fbCH').textContent=t.ch;
  const sb=$('fbStars');sb.innerHTML='';for(let i=1;i<=5;i++){const b=document.createElement('button');b.type='button';b.textContent='★';b.className=i<=st.stars?'on':'';b.setAttribute('aria-label',i+'/5');b.onclick=()=>{st.stars=st.stars===i?0:i;draw()};sb.appendChild(b)}
  const rs=$('fbRole'),cur=rs.value;rs.innerHTML='';ROLES.forEach((v,i)=>{const o=document.createElement('option');o.value=v;o.textContent=t.roles[i];rs.appendChild(o)});rs.value=cur;
  const s=$('fbStatus');s.textContent=st.msg?t[st.msg]:'';s.className='fbmsg '+st.cls;
  const Lb=$('fbList');Lb.innerHTML='';
  if(st.list===null||!st.list.length){const p=document.createElement('p');p.className='fbempty';p.textContent=st.list===null?t.load:t.none;Lb.appendChild(p);return}
  st.list.forEach(c=>{const d=document.createElement('div');d.className='fbcm';const h=document.createElement('div');h.className='h';const b=document.createElement('b');b.textContent=c.n||t.anon;h.appendChild(b);
    if(c.s){const x=document.createElement('span');x.className='st';x.textContent='★'.repeat(Math.max(0,Math.min(5,+c.s||0)));x.setAttribute('aria-label',c.s+'/5');h.appendChild(x)}
    const ri=ROLES.indexOf(c.r);const m=document.createElement('small');m.textContent=[ri>0?t.roles[ri]:(c.r||''),c.d].filter(Boolean).join(' · ');h.appendChild(m);d.appendChild(h);
    const p=document.createElement('p');p.textContent=c.m||'';d.appendChild(p);Lb.appendChild(d)})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
