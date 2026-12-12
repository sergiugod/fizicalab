/* ===== comun pentru toate paginile: limbă, temă, săgeata „sus”, căutare ===== */
(function(){
const LANGS=['ro','ru','en'];
const CH={
 ro:{brand:'Fizica<span>Lab</span>',nav:['Acasă','Lucrarea model','Cu conturi'],lic:'© 2026 Godovaniuc Sergiu, Godovaniuc Ana · <a href="'+(location.pathname.includes('/lucrari/')?'../':'')+'LICENSE.md">Licență CC BY-NC-SA 4.0</a>',q:'Caută lucrarea (ex. Arhimede)…',qa:'Caută o lucrare de laborator',live:'SIMULARE ACTIVĂ',theme:'Zi / noapte',foot:'Fizică pentru fiecare · Autori: Godovaniuc Sergiu, Godovaniuc Ana',top:'Înapoi la început ↑',topA:'Înapoi la începutul paginii',lang:'Limba'},
 ru:{brand:'Fizica<span>Lab</span>',nav:['Главная','Образец работы','С аккаунтами'],lic:'© 2026 Годованюк Сергей, Годованюк Анна · <a href="'+(location.pathname.includes('/lucrari/')?'../':'')+'LICENSE.md">Лицензия CC BY-NC-SA 4.0</a>',q:'Поиск работы (напр. Архимед)…',qa:'Поиск лабораторной работы',live:'СИМУЛЯЦИЯ АКТИВНА',theme:'День / ночь',foot:'Физика для каждого · Авторы: Годованюк Сергей, Годованюк Анна',top:'Наверх ↑',topA:'Наверх страницы',lang:'Язык'},
 en:{brand:'Fizica<span>Lab</span>',nav:['Home','Model lab','With accounts'],lic:'© 2026 Sergiu Godovaniuc, Ana Godovaniuc · <a href="'+(location.pathname.includes('/lucrari/')?'../':'')+'LICENSE.md">License CC BY-NC-SA 4.0</a>',q:'Search labs (e.g. Archimedes)…',qa:'Search for a lab',live:'SIMULATION LIVE',theme:'Day / night',foot:'Physics for everyone · Authors: Sergiu Godovaniuc, Ana Godovaniuc',top:'Back to top ↑',topA:'Back to the top of the page',lang:'Language'}};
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
}
function init(){
  chrome();
  $$('#langSw button').forEach(b=>b.onclick=()=>FL.setLang(b.dataset.l));
  const tb=$('#themeBtn');if(tb)tb.onclick=()=>{root.dataset.theme=FL.isDark()?'light':'dark';try{localStorage.setItem('lab-tema',root.dataset.theme)}catch(e){}dispatchEvent(new Event('lab-theme'))};
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>dispatchEvent(new Event('lab-theme')));
  const tt=$('#toTop');if(tt){const u=()=>tt.classList.toggle('on',scrollY>400);addEventListener('scroll',u,{passive:true});u();tt.onclick=()=>scrollTo({top:0,behavior:'smooth'})}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
