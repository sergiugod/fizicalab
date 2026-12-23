/* ===== comun pentru toate paginile: limbă, temă, săgeata „sus”, căutare ===== */
(function(){
const LANGS=['ro','ru','en'];
const CH={
 ro:{brand:'Fizica<span>Lab</span>',nav:['Acasă','Lucrarea model','Cu conturi','Manuale'],lic:'© 2026 · <a href="'+(location.pathname.includes('/lucrari/')?'../':'')+'LICENSE.md">Licență CC BY-NC-SA 4.0</a>',q:'Caută lucrarea (ex. Arhimede)…',qa:'Caută o lucrare de laborator',live:'SIMULARE ACTIVĂ',theme:'Zi / noapte',foot:'Fizică pentru fiecare · Autori: Godovaniuc Sergiu, Godovaniuc Ana',top:'Înapoi la început ↑',topA:'Înapoi la începutul paginii',lang:'Limba',acc:'Conectare',accT:'Contul meu'},
 ru:{brand:'Fizica<span>Lab</span>',nav:['Главная','Образец работы','С аккаунтами','Учебники'],lic:'© 2026 · <a href="'+(location.pathname.includes('/lucrari/')?'../':'')+'LICENSE.md">Лицензия CC BY-NC-SA 4.0</a>',q:'Поиск работы (напр. Архимед)…',qa:'Поиск лабораторной работы',live:'СИМУЛЯЦИЯ АКТИВНА',theme:'День / ночь',foot:'Физика для каждого · Авторы: Годованюк Сергей, Годованюк Анна',top:'Наверх ↑',topA:'Наверх страницы',lang:'Язык',acc:'Вход',accT:'Мой аккаунт'},
 en:{brand:'Fizica<span>Lab</span>',nav:['Home','Model lab','With accounts','Textbooks'],lic:'© 2026 · <a href="'+(location.pathname.includes('/lucrari/')?'../':'')+'LICENSE.md">License CC BY-NC-SA 4.0</a>',q:'Search labs (e.g. Archimedes)…',qa:'Search for a lab',live:'SIMULATION LIVE',theme:'Day / night',foot:'Physics for everyone · Authors: Sergiu Godovaniuc, Ana Godovaniuc',top:'Back to top ↑',topA:'Back to the top of the page',lang:'Language',acc:'Sign in',accT:'My account'}};
const root=document.documentElement,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let lang='ro';try{const u=new URLSearchParams(location.search).get('lang');const s=u||localStorage.getItem('lab-lang');if(LANGS.includes(s))lang=s}catch(e){}
try{const t=localStorage.getItem('lab-tema');if(t==='light'||t==='dark')root.dataset.theme=t}catch(e){}
const get=(o,k)=>k.split('.').reduce((a,p)=>a==null?a:a[p],o);
const FL=window.FL={
  get lang(){return lang},
  isDark:()=>root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches,
  num(v){const x=parseFloat(String(v==null?'':v).replace(',','.').replace(/\s/g,''));return Number.isFinite(x)?x:NaN},
  fmt(x,d){if(!Number.isFinite(x))return'–';const s=d==null?String(Math.round(x*1e6)/1e6):x.toFixed(d);return lang==='en'?s:s.replace('.',',')},
  esc:s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),
  setLang(l){if(!LANGS.includes(l))return;lang=l;try{localStorage.setItem('lab-lang',l)}catch(e){}chrome();dispatchEvent(new Event('lab-lang'))},
  tr:(dict,k)=>get(dict[lang],k)
};
function chrome(){
  root.lang=lang;
  $$('[data-c]').forEach(e=>{const v=get(CH[lang],e.dataset.c);if(v!=null)e.innerHTML=v});
  $$('[data-cph]').forEach(e=>{const v=get(CH[lang],e.dataset.cph);if(v!=null)e.placeholder=v});
  $$('[data-cal]').forEach(e=>{const v=get(CH[lang],e.dataset.cal);if(v!=null){e.setAttribute('aria-label',v);e.title=v}});
  $$('#langSw button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.l===lang)));
  accBtn();
}
/* butonul de conectare din antet: cerc cu inițialele când utilizatorul este conectat */
function accBtn(){const b=$('#accB');if(!b)return;let w=null;
  try{w=JSON.parse(localStorage.getItem('fl-acc-who')||'null');if(!w){const s=JSON.parse(localStorage.getItem('fl-student')||'null');if(s)w={n:s.name,r:'s'}}}catch(e){}
  if(w&&w.n){const ini=w.n.trim().split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase();b.classList.add('in');b.innerHTML=`<b>${FL.esc(ini)}</b>`;b.title=w.n+' · '+get(CH[lang],'accT');b.setAttribute('aria-label',b.title)}
  else{b.classList.remove('in');b.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3"/></svg><span>'+get(CH[lang],'acc')+'</span>';b.title='';b.removeAttribute('aria-label')}}
FL.accBtn=accBtn;addEventListener('storage',accBtn);
function init(){
  chrome();
  $$('#langSw button').forEach(b=>b.onclick=()=>FL.setLang(b.dataset.l));
  const tb=$('#themeBtn');if(tb)tb.onclick=()=>{root.dataset.theme=FL.isDark()?'light':'dark';try{localStorage.setItem('lab-tema',root.dataset.theme)}catch(e){}dispatchEvent(new Event('lab-theme'))};
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>dispatchEvent(new Event('lab-theme')));
  const tt=$('#toTop');if(tt){const u=()=>tt.classList.toggle('on',scrollY>400);addEventListener('scroll',u,{passive:true});u();tt.onclick=()=>scrollTo({top:0,behavior:'smooth'})}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* „Părerea ta contează” (comentarii și sugestii): pe pagina principală și pe lucrări */
(function(){var cs=document.currentScript,src=cs&&cs.src?cs.src.replace(/common\.js(\?.*)?$/,'feedback.js'):'feedback.js';var s=document.createElement('script');s.src=src;s.async=true;document.head.appendChild(s)})();

/* ===== statistici de vizite (GoatCounter, fără cookie): pagina de start și paginile lucrărilor; fiecare lucrare se numără separat ===== */
(function(){const p=location.pathname,start=/\/(index\.html)?$/.test(p),lab=p.includes('/lucrari/');if(!start&&!lab)return;if(/^(localhost|127\.|file:)/.test(location.hostname)||location.protocol==='file:')return;
  if(document.querySelector('script[data-goatcounter]'))return;const s=document.createElement('script');s.async=true;s.src='//gc.zgo.at/count.js';s.setAttribute('data-goatcounter','https://sergiugod.goatcounter.com/count');document.head.appendChild(s)})();
