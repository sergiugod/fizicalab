/* ===== FizicaLab · conturi: administrator, profesor, elev =====
   Configurarea: lipiți aici obiectul firebaseConfig din consola Firebase (proiectul „fizicalab”).
   Cât timp FB_CONFIG este null, paginile lucrează în mod demonstrativ (datele rămân doar în acest browser). */
const FB_CONFIG={apiKey:"AIzaSyCuP-0pDXR0i_3S-ODGmxoYrBP5hlscehI",authDomain:"fizicalab-fa7b1.firebaseapp.com",projectId:"fizicalab-fa7b1",storageBucket:"fizicalab-fa7b1.firebasestorage.app",messagingSenderId:"631205531030",appId:"1:631205531030:web:8ab2bca7c266ae3601a1b7"};
/* Supabase: baza de date folosită acum (FB_CONFIG rămâne doar pentru mutarea datelor vechi) */
const SB_CONFIG={url:"https://wvpswjhiabziomnxfkah.supabase.co",key:"sb_publishable_aOTliMZn8IYrEqe2J_iLaw_D0TKGOiU"};
const ADMINS=['godser@gmail.com','godovaniucana@gmail.com'];
const MAX_TEACHERS=200;
/* lucrările care pot fi atribuite: codurile variantelor se calculează la fel ca în pagina lucrării */
const N34=[[0,1],[2,2],[4,3],[7,4],[11,5],[16,6],[21,7],[27,8],[30,9],[33,10]];
const LABS_ACC={A111:{url:'lucrari/cv11-ll1.html',sk:'fizlab11-a111',pre:'A111',salt:'fl-a111-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},
A112:{url:'lucrari/cv11-ll2.html',sk:'fizlab11-a112',pre:'A112',salt:'fl-a112-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},
A113:{url:'lucrari/cv11-ll3.html',sk:'fizlab11-a113',pre:'A113',salt:'fl-a113-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},
XI1:{url:'lucrari/cl11-ll1.html',sk:'fizlab11-xi1',pre:'XI1',salt:'fl-xi1-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},
XI2:{url:'lucrari/cl11-ll2.html',sk:'fizlab11-xi2',pre:'XI2',salt:'fl-xi2-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},
A118:{url:'lucrari/cv11-ll8.html',sk:'fizlab11-a118',pre:'A118',salt:'fl-a118-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},
A117:{url:'lucrari/cv11-ll7.html',sk:'fizlab11-a117',pre:'A117',salt:'fl-a117-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},
A106:{url:'lucrari/cv10-ll6.html',sk:'fizlab10-a106',pre:'A106',salt:'fl-a106-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},X4:{url:'lucrari/cl10-ll4.html',sk:'fizlab10-x4',pre:'X4',salt:'fl-x4-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},XU3:{url:'lucrari/clu10-ll3.html',sk:'fizlab10-xu3',pre:'XU3',salt:'fl-xu3-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},X5:{url:'lucrari/cl10-ll5.html',sk:'fizlab10-x5',pre:'X5',salt:'fl-x5-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},XU5:{url:'lucrari/clu10-ll5.html',sk:'fizlab10-xu5',pre:'XU5',salt:'fl-xu5-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},X3:{url:'lucrari/cl10-ll3.html',sk:'fizlab10-x3',pre:'X3',salt:'fl-x3-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},XU4:{url:'lucrari/clu10-ll4.html',sk:'fizlab10-xu4',pre:'XU4',salt:'fl-xu4-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},XII6:{url:'lucrari/cl12-ll6.html',sk:'fizlab12-r6',pre:'XII6',salt:'fl-xii6-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},A121:{url:'lucrari/cv12-ll1.html',sk:'fizlab12-a121',pre:'A121',salt:'fl-a121-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},XIIU11:{url:'lucrari/clu12-ll11.html',sk:'fizlab12-u11',pre:'XIIU11',salt:'fl-xiiu11-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},XII5:{url:'lucrari/cl12-ll5.html',sk:'fizlab12-r5',pre:'XII5',salt:'fl-xii5-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},XII4:{url:'lucrari/cl12-ll4.html',sk:'fizlab12-r4',pre:'XII4',salt:'fl-xii4-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},XIIU10:{url:'lucrari/clu12-ll10.html',sk:'fizlab12-u10',pre:'XIIU10',salt:'fl-xiiu10-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},XII3:{url:'lucrari/cl12-ll3.html',sk:'fizlab12-r3',pre:'XII3',salt:'fl-xii3-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},XII2:{url:'lucrari/cl12-ll2.html',sk:'fizlab12-r2',pre:'XII2',salt:'fl-xii2-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},XII1:{url:'lucrari/cl12-ll1.html',sk:'fizlab12-r1',pre:'XII1',salt:'fl-xii1-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},X2:{url:'lucrari/cl10-ll2.html',sk:'fizlab10-x2',pre:'X2',salt:'fl-x2-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},XU2:{url:'lucrari/clu10-ll2.html',sk:'fizlab10-xu2',pre:'XU2',salt:'fl-xu2-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},X1:{url:'lucrari/cl10-ll1.html',sk:'fizlab10-x1',pre:'X1',salt:'fl-x1-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},XU1:{url:'lucrari/clu10-ll1.html',sk:'fizlab10-xu1',pre:'XU1',salt:'fl-xu1-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},XIU7:{url:'lucrari/clu11-ll7.html',sk:'fizlab11-xiu7',pre:'XIU7',salt:'fl-xiu7-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},XIU8:{url:'lucrari/clu11-ll8.html',sk:'fizlab11-xiu8',pre:'XIU8',salt:'fl-xiu8-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},AU111:{url:'lucrari/cvu11-ll1.html',sk:'fizlab11-au111',pre:'AU111',salt:'fl-au111-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},AU112:{url:'lucrari/cvu11-ll2.html',sk:'fizlab11-au112',pre:'AU112',salt:'fl-au112-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},XIU6:{url:'lucrari/clu11-ll6.html',sk:'fizlab11-xiu6',pre:'XIU6',salt:'fl-xiu6-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},XIU9:{url:'lucrari/clu11-ll9.html',sk:'fizlab11-xiu9',pre:'XIU9',salt:'fl-xiu9-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},XI3:{url:'lucrari/cl11-ll3.html',sk:'fizlab11-xi3',pre:'XI3',salt:'fl-xi3-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},XI5:{url:'lucrari/cl11-ll5.html',sk:'fizlab11-xi5',pre:'XI5',salt:'fl-xi5-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},XI6:{url:'lucrari/cl11-ll6.html',sk:'fizlab11-xi6',pre:'XI6',salt:'fl-xi6-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},
A116:{url:'lucrari/cv11-ll6.html',sk:'fizlab11-a116',pre:'A116',salt:'fl-a116-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},A115:{url:'lucrari/cv11-ll5.html',sk:'fizlab11-a115',pre:'A115',salt:'fl-a115-',max:25,tot:34,lo:[[0,1],[2,2],[4,3],[7,4],[12,5],[17,6],[23,7],[26,8],[29,9],[33,10]]},XI4:{url:'lucrari/cl11-ll4.html',sk:'fizlab11-xi4',pre:'XI4',salt:'fl-xi4-',max:25,tot:34,lo:[[0,1],[2,2],[4,3],[7,4],[12,5],[17,6],[23,7],[26,8],[29,9],[33,10]]},A114:{url:'lucrari/cv11-ll4.html',sk:'fizlab11-a114',pre:'A114',salt:'fl-a114-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},A92:{url:'lucrari/cv9-ll2.html',sk:'fizlab9-a92',pre:'A92',salt:'fl-a92-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},A91:{url:'lucrari/cv9-ll1.html',sk:'fizlab9-a91',pre:'A91',salt:'fl-a91-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},A85:{url:'lucrari/cv8-ll5.html',sk:'fizlab8-a85',pre:'A85',salt:'fl-a85-',max:23,tot:32,lo:[[0,1],[2,2],[4,3],[7,4],[12,5],[16,6],[21,7],[24,8],[28,9],[31,10]]},A81:{url:'lucrari/cv8-ll1.html',sk:'fizlab8-a81',pre:'A81',salt:'fl-a81-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},A74:{url:'lucrari/cv7-ll4.html',sk:'fizlab7-a74',pre:'A74',salt:'fl-a74-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},A73:{url:'lucrari/cv7-ll3.html',sk:'fizlab7-a73',pre:'A73',salt:'fl-a73-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},A71:{url:'lucrari/cv7-ll1.html',sk:'fizlab7-a71',pre:'A71',salt:'fl-a71-',max:23,tot:32,lo:[[0,1],[2,2],[4,3],[7,4],[12,5],[16,6],[21,7],[24,8],[28,9],[31,10]]},A62:{url:'lucrari/cv6-ll2.html',sk:'fizlab6-a62',pre:'A62',salt:'fl-a62-',max:16,tot:25,lo:[[0,1],[2,2],[3,3],[5,4],[9,5],[13,6],[17,7],[19,8],[22,9],[24,10]]},A63:{url:'lucrari/cv6-ll3.html',sk:'fizlab6-a63',pre:'A63',salt:'fl-a63-',max:23,tot:32,lo:[[0,1],[2,2],[4,3],[7,4],[12,5],[16,6],[21,7],[24,8],[28,9],[31,10]]},A61:{url:'lucrari/cv6-ll1.html',sk:'fizlab6-a61',pre:'A61',salt:'fl-a61-',max:16,tot:25,lo:[[0,1],[2,2],[3,3],[5,4],[9,5],[13,6],[17,7],[19,8],[22,9],[24,10]]},A83:{url:'lucrari/cv8-ll3.html',sk:'fizlab8-a83',pre:'A83',salt:'fl-a83-',max:23,tot:32,lo:[[0,1],[2,2],[4,3],[7,4],[12,5],[16,6],[21,7],[24,8],[28,9],[31,10]]},A72:{url:'lucrari/cv7-ll2.html',sk:'fizlab7-a72',pre:'A72',salt:'fl-a72-',max:23,tot:32,lo:[[0,1],[2,2],[4,3],[7,4],[12,5],[16,6],[21,7],[24,8],[28,9],[31,10]]},A82:{url:'lucrari/cv8-ll2.html',sk:'fizlab8-a82',pre:'A82',salt:'fl-a82-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},IX3:{url:'lucrari/cl9-ll3.html',sk:'fizlab9-ix3',pre:'IX3',salt:'fl-ix3-',max:23,tot:32,lo:[[0,1],[2,2],[4,3],[7,4],[12,5],[16,6],[21,7],[24,8],[28,9],[31,10]]},IX2:{url:'lucrari/cl9-ll2.html',sk:'fizlab9-ix2',pre:'IX2',salt:'fl-ix2-',max:23,tot:32,lo:[[0,1],[2,2],[4,3],[7,4],[12,5],[16,6],[21,7],[24,8],[28,9],[31,10]]},IX1:{url:'lucrari/cl9-ll1.html',sk:'fizlab9-ix1',pre:'IX1',salt:'fl-ix1-',max:23,tot:32,lo:[[0,1],[2,2],[4,3],[7,4],[12,5],[16,6],[21,7],[24,8],[28,9],[31,10]]},VIII3:{url:'lucrari/cl8-ll3.html',sk:'fizlab8-viii3',pre:'VIII3',salt:'fl-viii3-',max:23,tot:32,lo:[[0,1],[2,2],[4,3],[7,4],[12,5],[16,6],[21,7],[24,8],[28,9],[31,10]]},VIII2:{url:'lucrari/cl8-ll2.html',sk:'fizlab8-viii2',pre:'VIII2',salt:'fl-viii2-',max:23,tot:32,lo:[[0,1],[2,2],[4,3],[7,4],[12,5],[16,6],[21,7],[24,8],[28,9],[31,10]]},VIII1:{url:'lucrari/cl8-ll1.html',sk:'fizlab8-viii1',pre:'VIII1',salt:'fl-viii1-',max:23,tot:32,lo:[[0,1],[2,2],[4,3],[7,4],[12,5],[16,6],[21,7],[24,8],[28,9],[31,10]]},VII4:{url:'lucrari/cl7-ll4.html',sk:'fizlab7-vii4',pre:'VII4',salt:'fl-vii4-',max:23,tot:32,lo:[[0,1],[2,2],[4,3],[7,4],[12,5],[16,6],[21,7],[24,8],[28,9],[31,10]]},VII3:{url:'lucrari/cl7-ll3.html',sk:'fizlab7-vii3',pre:'VII3',salt:'fl-vii3-',max:23,tot:32,lo:[[0,1],[2,2],[4,3],[7,4],[12,5],[16,6],[21,7],[24,8],[28,9],[31,10]]},VII1:{url:'lucrari/cl7-ll1.html',sk:'fizlab7-vii1',pre:'VII1',salt:'fl-vii1-',max:23,tot:32,lo:[[0,1],[2,2],[4,3],[7,4],[12,5],[16,6],[21,7],[24,8],[28,9],[31,10]]},A77:{url:'lucrari/cv7-ll7.html',sk:'fizlab-lc77',pre:'A77',salt:'fl-a77-',max:21,tot:28,lo:[[0, 1], [1, 2], [3, 3], [6, 4], [9, 5], [13, 6], [17, 7], [21, 8], [24, 9], [27, 10]]},A76:{url:'lucrari/cv7-ll6.html',sk:'fizlab7-a76',pre:'A76',salt:'fl-a76-',max:23,tot:32,lo:[[0,1],[2,2],[4,3],[7,4],[12,5],[16,6],[21,7],[24,8],[28,9],[31,10]]},VI1:{url:'lucrari/cl6-ll1.html',sk:'fizlab6-vi1',pre:'VI1',salt:'fl-vi1-',max:15,tot:24,lo:[[0,1],[2,2],[3,3],[5,4],[9,5],[12,6],[16,7],[18,8],[21,9],[23,10]]},VI2:{url:'lucrari/cl6-ll2.html',sk:'fizlab6-vi2',pre:'VI2',salt:'fl-vi2-',max:23,tot:32,lo:[[0,1],[2,2],[4,3],[7,4],[12,5],[16,6],[21,7],[24,8],[28,9],[31,10]]},VI3:{url:'lucrari/cl6-ll3.html',sk:'fizlab6-vi3',pre:'VI3',salt:'fl-vi3-',max:25,tot:34,lo:[[0,1],[2,2],[4,3],[7,4],[12,5],[17,6],[23,7],[26,8],[29,9],[33,10]]},A64:{url:'lucrari/cv6-ll4.html',sk:'fizlab6-a64',pre:'A64',salt:'fl-a64-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},VII2:{url:'lucrari/cl7-ll2.html',sk:'fizlab7-vii2',pre:'VII2',salt:'fl-vii2-',max:23,tot:32,lo:[[0,1],[2,2],[4,3],[7,4],[12,5],[16,6],[21,7],[24,8],[28,9],[31,10]]},A84:{url:'lucrari/cv8-ll4.html',sk:'fizlab8-a84',pre:'A84',salt:'fl-a84-',max:31,tot:40,lo:[[0,1],[2,2],[4,3],[8,4],[14,5],[20,6],[26,7],[30,8],[34,9],[38,10]]},VIII4:{url:'lucrari/cl8-ll4.html',sk:'fizlab8-viii4',pre:'VIII4',salt:'fl-viii4-',max:23,tot:32,lo:[[0,1],[2,2],[4,3],[7,4],[12,5],[16,6],[21,7],[24,8],[28,9],[31,10]]}};
const labNota=(lab,p)=>{const L=(LABS_ACC[lab]||{}).lo||N34;let n=1;for(const[a,b]of L)if(p>=a)n=b;return n};
const labTot=lab=>(LABS_ACC[lab]||{}).tot||34;
const FLC=(()=>{
  const hsh=s=>{let x=2166136261;for(const ch of s){x^=ch.charCodeAt(0);x=Math.imul(x,16777619)}return((x>>>0)%46656).toString(36).toUpperCase().padStart(3,'0')};
  const h8=s=>{let x=2166136261;for(const ch of s){x^=ch.charCodeAt(0);x=Math.imul(x,16777619)}let y=x>>>0;for(const ch of s+'#'){y^=ch.charCodeAt(0);y=Math.imul(y,16777619)}return (x>>>0).toString(16).padStart(8,'0')+(y>>>0).toString(16).padStart(8,'0')};
  const codesOf=lab=>{const L=LABS_ACC[lab],C=[],B={};for(let v=1;v<=50;v++){let k=0,c;do{c=`${L.pre}-${hsh(L.salt+v+'-'+k)}`;k++}while(B[c]);C.push(c);B[c]=1}return C};
  const norm=s=>String(s||'').trim().replace(/\s+/g,' ').toLowerCase();
  const stKey=(name,pin)=>'s'+h8(norm(name)+'|'+String(pin).trim());
  const rid=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4);
  const ccode=()=>{const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='';for(let i=0;i<6;i++)s+=A[Math.floor(Math.random()*A.length)];return s};
  const isAdminEmail=e=>!!e&&ADMINS.includes(String(e).toLowerCase());
  const E=(code)=>{const e=new Error(code);e.code=code;return e};
  const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  /* sesiunea elevului (nume + PIN) rămâne în acest browser */
  const SK='fl-student';
  const getSt=()=>{try{return JSON.parse(localStorage.getItem(SK)||'null')}catch(e){return null}};
  const setSt=s=>{try{s?localStorage.setItem(SK,JSON.stringify(s)):localStorage.removeItem(SK)}catch(e){}};

  /* ---------- backend demonstrativ: localStorage ---------- */
  function Local(){
    const K='fl-cloud-db',AK='fl-cloud-auth';
    const ld=()=>{try{const d=JSON.parse(localStorage.getItem(K)||'{}');for(const k of['users','teachers','classes','codes','stud','students','assign','subs'])d[k]=d[k]||{};return d}catch(e){return{users:{},teachers:{},classes:{},codes:{},stud:{},students:{},assign:{},subs:{}}}};
    const sv=d=>{try{localStorage.setItem(K,JSON.stringify(d))}catch(e){}};
    let user=null;try{user=JSON.parse(localStorage.getItem(AK)||'null')}catch(e){}
    const setU=u=>{user=u;try{u?localStorage.setItem(AK,JSON.stringify(u)):localStorage.removeItem(AK)}catch(e){}};
    return{mode:'local',
      async init(){return user},user:()=>user,
      async signInGoogle(email,name){email=norm(email);if(!email)throw E('fillT');const d=ld();let u=d.users[email];if(!u){u={uid:rid(),email,name:name||''};d.users[email]=u;sv(d)}setU({uid:u.uid,email:u.email,name:u.name||name||''});return user},
      async signInEmail(email,pw){const d=ld(),u=d.users[norm(email)];if(!u||u.pw!==h8('pw:'+pw))throw E('badLogin');setU({uid:u.uid,email:u.email,name:u.name||''});return user},
      async signUp(email,pw,name){const d=ld();if(d.users[norm(email)])throw E('exists');const u={uid:rid(),email:norm(email),pw:h8('pw:'+pw),name};d.users[norm(email)]=u;sv(d);setU({uid:u.uid,email:u.email,name});return user},
      async signOut(){setU(null)},
      async getTeacher(uid){return ld().teachers[uid]||null},
      async saveTeacher(uid,data){const d=ld();d.teachers[uid]={...(d.teachers[uid]||{}),...data};sv(d)},
      async listTeachers(){const d=ld();return Object.entries(d.teachers).map(([uid,t])=>({uid,...t}))},
      async setStatus(uid,st){const d=ld();if(d.teachers[uid])d.teachers[uid].status=st;sv(d)},
      async setSchool(uid,school){const d=ld();if(d.teachers[uid])d.teachers[uid].school=school;sv(d)},
      async removeTeacher(uid){const d=ld();delete d.teachers[uid];sv(d)},
      async setLvl(id,lvl){const d=ld();if(d.classes[id]){d.classes[id].lvl=lvl;sv(d)}},
      async createClass(c){const d=ld();let code;do code=ccode();while(d.codes[code]);const id=rid();d.classes[id]={...c,code,created:Date.now()};d.codes[code]={cid:id};sv(d);return{id,...d.classes[id]}},
      async classes(teacher){const d=ld();return Object.entries(d.classes).filter(([,c])=>!teacher||c.teacher===teacher).map(([id,c])=>({id,...c})).sort((a,b)=>a.created-b.created)},
      async getClass(id){const c=ld().classes[id];return c?{id,...c}:null},
      async deleteClass(id){const d=ld();const c=d.classes[id];if(c)delete d.codes[c.code];delete d.classes[id];for(const k of['students','assign','subs'])delete d[k][id];sv(d)},
      async classByCode(code){const d=ld(),x=d.codes[String(code).trim().toUpperCase()];return x?{id:x.cid,...d.classes[x.cid]}:null},
      async getStud(key){return ld().stud[key]||null},
      async addStudent(cid,key,name){const d=ld();d.stud[key]={cid,name};(d.students[cid]=d.students[cid]||{})[key]={name,joined:Date.now()};sv(d)},
      async students(cid){const d=ld();return Object.entries(d.students[cid]||{}).map(([key,s])=>({key,...s})).sort((a,b)=>a.name.localeCompare(b.name))},
      async removeStudent(cid,key){const d=ld();if(d.students[cid])delete d.students[cid][key];delete d.stud[key];sv(d)},
      async assigns(cid){const d=ld();return Object.values(d.assign[cid]||{})},
      async setAssign(cid,a){const d=ld();(d.assign[cid]=d.assign[cid]||{})[a.lab]=a;sv(d)},
      async delAssign(cid,lab){const d=ld();if(d.assign[cid])delete d.assign[cid][lab];sv(d)},
      async setCode(cid,lab,key,code){const d=ld();const a=d.assign[cid]&&d.assign[cid][lab];if(a){a.codes=a.codes||{};a.codes[key]=code;sv(d)}},
      async subs(cid){const d=ld();return Object.entries(d.subs[cid]||{}).map(([id,s])=>({id,...s}))},
      async getSub(cid,id){const d=ld();return(d.subs[cid]||{})[id]||null},
      async putSub(cid,id,s){const d=ld();(d.subs[cid]=d.subs[cid]||{})[id]=s;sv(d)},
      async setSub(cid,id,o){const d=ld();const s=(d.subs[cid]||{})[id];if(s){Object.assign(s,o);sv(d)}}}}

  /* ---------- backend Firebase (Firestore + Authentication) ---------- */
  function Fire(){
    let auth,db,user=null;
    const load=src=>new Promise((ok,ko)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=ko;document.head.appendChild(s)});
    const V='https://www.gstatic.com/firebasejs/10.12.2/';
    const C=p=>db.collection(p),D=p=>db.doc(p);
    const ensureAnon=async()=>{if(!auth.currentUser)await auth.signInAnonymously()};
    const all=async q=>(await q.get()).docs.map(x=>({id:x.id,...x.data()}));
    return{mode:'cloud',
      async init(){if(!auth){await load(V+'firebase-app-compat.js');await load(V+'firebase-auth-compat.js');await load(V+'firebase-firestore-compat.js');
        firebase.initializeApp(FB_CONFIG);auth=firebase.auth();db=firebase.firestore()}
        await new Promise(r=>{const un=auth.onAuthStateChanged(u=>{un();r()})});const u=auth.currentUser;user=u&&!u.isAnonymous?{uid:u.uid,email:u.email,name:u.displayName||''}:null;return user},
      user:()=>user,
      async signInGoogle(){const r=await auth.signInWithPopup(new firebase.auth.GoogleAuthProvider());user={uid:r.user.uid,email:r.user.email,name:r.user.displayName||''};return user},
      async signInEmail(e,p){try{const r=await auth.signInWithEmailAndPassword(e,p);user={uid:r.user.uid,email:r.user.email,name:r.user.displayName||''};return user}catch(x){throw E('badLogin')}},
      async signUp(e,p,name){try{const r=await auth.createUserWithEmailAndPassword(e,p);await r.user.updateProfile({displayName:name});user={uid:r.user.uid,email:r.user.email,name};return user}catch(x){throw E(x.code==='auth/email-already-in-use'?'exists':x.code==='auth/weak-password'?'passShort':'badLogin')}},
      async signOut(){await auth.signOut();user=null},
      async getTeacher(uid){const s=await D('teachers/'+uid).get();return s.exists?s.data():null},
      async saveTeacher(uid,data){await D('teachers/'+uid).set(data,{merge:true})},
      async listTeachers(){return(await all(C('teachers'))).map(t=>({uid:t.id,...t}))},
      async setStatus(uid,st){await D('teachers/'+uid).update({status:st})},
      async setSchool(uid,school){await D('teachers/'+uid).update({school})},
      async removeTeacher(uid){await D('teachers/'+uid).delete()},
      async setLvl(id,lvl){await D('classes/'+id).update({lvl})},
      async createClass(c){let code,tries=0;do{code=ccode();tries++}while((await D('codes/'+code).get()).exists&&tries<8);const ref=C('classes').doc();const data={...c,code,created:Date.now()};await ref.set(data);await D('codes/'+code).set({cid:ref.id});return{id:ref.id,...data}},
      async classes(teacher){const q=teacher?C('classes').where('teacher','==',teacher):C('classes');return(await all(q)).sort((a,b)=>a.created-b.created)},
      async getClass(id){await ensureAnon();const s=await D('classes/'+id).get();return s.exists?{id,...s.data()}:null},
      async deleteClass(id){const c=await this.getClass(id);if(c)await D('codes/'+c.code).delete().catch(()=>{});for(const sub of['students','assign','subs']){const ds=await C(`classes/${id}/${sub}`).get();for(const x of ds.docs)await x.ref.delete()}await D('classes/'+id).delete()},
      async classByCode(code){await ensureAnon();const s=await D('codes/'+String(code).trim().toUpperCase()).get();if(!s.exists)return null;return this.getClass(s.data().cid)},
      async getStud(key){await ensureAnon();const s=await D('stud/'+key).get();return s.exists?s.data():null},
      async addStudent(cid,key,name){await ensureAnon();await D('stud/'+key).set({cid,name});await D(`classes/${cid}/students/${key}`).set({name,joined:Date.now()})},
      async students(cid){return(await all(C(`classes/${cid}/students`))).map(s=>({key:s.id,...s})).sort((a,b)=>a.name.localeCompare(b.name))},
      async removeStudent(cid,key){await D(`classes/${cid}/students/${key}`).delete();await D('stud/'+key).delete().catch(()=>{})},
      async assigns(cid){await ensureAnon();return all(C(`classes/${cid}/assign`))},
      async setAssign(cid,a){await D(`classes/${cid}/assign/${a.lab}`).set(a)},
      async delAssign(cid,lab){await D(`classes/${cid}/assign/${lab}`).delete()},
      async setCode(cid,lab,key,code){await D(`classes/${cid}/assign/${lab}`).update({['codes.'+key]:code})},
      async subs(cid){return all(C(`classes/${cid}/subs`))},
      async getSub(cid,id){await ensureAnon();const s=await D(`classes/${cid}/subs/${id}`).get();return s.exists?s.data():null},
      async putSub(cid,id,s){await ensureAnon();await D(`classes/${cid}/subs/${id}`).set(s)},
      async setSub(cid,id,o){await D(`classes/${cid}/subs/${id}`).update(o)}}}

  /* ---------- backend Supabase (Auth + Postgres) ---------- */
  function Supa(){
    let sb,user=null;
    const load=src=>new Promise((ok,ko)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=ko;document.head.appendChild(s)});
    const ER={'42501':'permission-denied','PGRST301':'permission-denied','PGRST116':'not-found'};
    const fail=e=>{const m=String(e&&e.message||'');const c=['permission-denied','noClass','fill'].find(k=>m.includes(k))||ER[e&&e.code]||(e&&e.code)||'net';const x=E(c);x.raw=e;return x};
    const q=async p=>{const{data,error}=await p;if(error)throw fail(error);return data};
    const rpc=(f,a)=>q(sb.rpc(f,a));
    const map=u=>u?{uid:u.id,email:u.email,name:(u.user_metadata&&(u.user_metadata.full_name||u.user_metadata.name))||''}:null;
    return{mode:'cloud',
      async init(){if(!sb){if(!window.supabase)await load('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2');
          sb=window.supabase.createClient(SB_CONFIG.url,SB_CONFIG.key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}})}
        const{data}=await sb.auth.getSession();user=map(data&&data.session&&data.session.user);return user},
      user:()=>user,
      async signInGoogle(){const{error}=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.href.split('#')[0]}});if(error)throw fail(error);
        return new Promise(()=>{})},  /* pagina pleacă la Google și revine conectată */
      async signInEmail(e,p){const{data,error}=await sb.auth.signInWithPassword({email:e,password:p});if(error)throw E('badLogin');user=map(data.user);return user},
      async signUp(e,p,name){const{data,error}=await sb.auth.signUp({email:e,password:p,options:{data:{full_name:name},emailRedirectTo:location.href.split('#')[0]}});
        if(error){const m=String(error.message||'').toLowerCase();throw E(m.includes('already')?'exists':(m.includes('password')?'passShort':'badLogin'))}
        if(!data.session)throw E('checkEmail');user=map(data.user);return user},
      async signOut(){await sb.auth.signOut();user=null},
      async getTeacher(uid){const r=await q(sb.from('teachers').select('*').eq('uid',uid).maybeSingle());if(!r)return null;const{uid:_,...t}=r;return t},
      async saveTeacher(uid,data){await rpc('fl_save_teacher',{p:data})},
      async listTeachers(){return q(sb.from('teachers').select('*'))},
      async setStatus(uid,st){await q(sb.from('teachers').update({status:st}).eq('uid',uid))},
      async setSchool(uid,school){await q(sb.from('teachers').update({school}).eq('uid',uid))},
      async removeTeacher(uid){await q(sb.from('teachers').delete().eq('uid',uid))},
      async accounts(){return(await rpc('fl_accounts',{}))||[]},
      async addTeacher(uid,school){await rpc('fl_admin_add_teacher',{p_uid:uid,p_school:school||''})},
      async setLvl(id,lvl){await q(sb.from('classes').update({lvl}).eq('id',id))},
      async createClass(c){return rpc('fl_create_class',{p_name:c.name,p_lvl:c.lvl||'',p_tname:c.tname||'',p_school:c.school||''})},
      async classes(teacher){let r=sb.from('classes').select('*');if(teacher)r=r.eq('teacher',teacher);return(await q(r)).sort((a,b)=>a.created-b.created)},
      async getClass(id){return(await rpc('fl_get_class',{p_id:id}))||null},
      async deleteClass(id){await q(sb.from('classes').delete().eq('id',id))},
      async classByCode(code){return(await rpc('fl_class_by_code',{p_code:String(code).trim().toUpperCase()}))||null},
      async getStud(key){return(await rpc('fl_get_stud',{p_key:key}))||null},
      async addStudent(cid,key,name){await rpc('fl_add_student',{p_cid:cid,p_key:key,p_name:name})},
      async students(cid){return(await q(sb.from('students').select('key,name,joined').eq('cid',cid))).sort((a,b)=>a.name.localeCompare(b.name))},
      async removeStudent(cid,key){await rpc('fl_remove_student',{p_cid:cid,p_key:key})},
      async assigns(cid){return q(sb.from('assign').select('lab,due,created,codes').eq('cid',cid))},
      async setAssign(cid,a){await q(sb.from('assign').upsert({cid,lab:a.lab,due:a.due||'',created:a.created||Date.now(),codes:a.codes||{}},{onConflict:'cid,lab'}))},
      async delAssign(cid,lab){await q(sb.from('assign').delete().eq('cid',cid).eq('lab',lab))},
      async setCode(cid,lab,key,code){await rpc('fl_set_code',{p_cid:cid,p_lab:lab,p_key:key,p_code:code})},
      async subs(cid){return(await q(sb.from('subs').select('id,data').eq('cid',cid))).map(r=>({id:r.id,...r.data}))},
      async getSub(cid,id){return(await rpc('fl_get_sub',{p_cid:cid,p_id:id}))||null},
      async putSub(cid,id,s){await rpc('fl_put_sub',{p_cid:cid,p_id:id,p_data:s})},
      async setSub(cid,id,o){await rpc('fl_set_sub',{p_cid:cid,p_id:id,p_o:o})}}}

  const B=SB_CONFIG?Supa():FB_CONFIG?Fire():Local();
  let ready=null,role='none',tdoc=null;
  async function boot(){const u=await B.init();role='none';tdoc=null;
    if(u){if(isAdminEmail(u.email))role='admin';tdoc=await B.getTeacher(u.uid).catch(()=>null);if(role!=='admin')role=tdoc?(tdoc.status==='approved'?'teacher':tdoc.status==='rejected'?'rejected':'pending'):'new'}
    try{if(u&&(role==='teacher'||role==='admin'))localStorage.setItem('fl-acc-who',JSON.stringify({n:(tdoc&&tdoc.name)||u.name||u.email,r:role[0]}));else localStorage.removeItem('fl-acc-who')}catch(e){}
    if(FL.accBtn)FL.accBtn();
    return{user:u,role,tdoc}}
  const api={mode:B.mode,B,codesOf,stKey,isAdminEmail,LABS:LABS_ACC,MAX:MAX_TEACHERS,
    ready:()=>ready||(ready=boot()),
    async refresh(){ready=boot();return ready},
    role:()=>role,tdoc:()=>tdoc,user:()=>B.user(),
    async login(email,pw){await api.ready();await B.signInEmail(email,pw);return api.refresh()},
    async google(email,name){await api.ready();await B.signInGoogle(email,name);return api.refresh()},
    async register(email,pw,name,school){await api.ready();if(String(pw).length<6)throw E('passShort');const u=await B.signUp(email,pw,name);await B.saveTeacher(u.uid,{name,school,email:norm(email),status:isAdminEmail(email)?'approved':'pending',created:Date.now()});return api.refresh()},
    async completeProfile(name,school){const u=B.user();await B.saveTeacher(u.uid,{name,school,email:norm(u.email),status:isAdminEmail(u.email)?'approved':'pending',created:Date.now()});return api.refresh()},
    async logout(){await B.signOut();setSt(null);ready=null;role='none';tdoc=null;try{localStorage.removeItem('fl-acc-who')}catch(e){}if(FL.accBtn)FL.accBtn()},
    /* ---- elevul ---- */
    student:getSt,
    async studentLogin(name,pin,code){await api.ready();if(!norm(name)||!/^\d{4}$/.test(String(pin).trim()))throw E('fill');const key=stKey(name,pin);let s=await B.getStud(key);
      if(!s){if(!code)throw E('needCode');const c=await B.classByCode(code);if(!c)throw E('badCode');await B.addStudent(c.id,key,String(name).trim().replace(/\s+/g,' '));s={cid:c.id,name:String(name).trim()}}
      else if(code){const c=await B.classByCode(code);if(c&&c.id!==s.cid)throw E('pinTaken')}
      const c=await B.getClass(s.cid);if(!c)throw E('noClass');const st={key,cid:s.cid,name:s.name,cls:c.name,teacher:c.tname||''};setSt(st);if(FL.accBtn)FL.accBtn();return st},
    studentLogout(){setSt(null);if(FL.accBtn)FL.accBtn()},
    async myLabs(){const st=getSt();if(!st)return[];await api.ready();const A=await B.assigns(st.cid),out=[];
      for(const a of A){if(!LABS_ACC[a.lab])continue;let code=a.codes&&a.codes[st.key];
        if(!code){const used=new Set(Object.values(a.codes||{})),free=codesOf(a.lab).filter(c=>!used.has(c));code=shuffle(free.length?free:codesOf(a.lab))[0];await B.setCode(st.cid,a.lab,st.key,code).catch(()=>{})}
        const sub=await B.getSub(st.cid,st.key+'_'+a.lab).catch(()=>null);out.push({...a,code,sub})}
      return out.sort((x,y)=>(x.created||0)-(y.created||0))},
    async hand(lab,d,acc){const st=getSt();if(!st||(acc&&acc!==st.key)||!LABS_ACC[lab])throw E('noStudent');await api.ready();const id=st.key+'_'+lab;let s=await B.getSub(st.cid,id).catch(()=>null);const now=Date.now(),snap=d.snap?JSON.stringify(d.snap):null;
      if(s&&s.handed)return s;const Dj=JSON.stringify(d.D||[]);if(!s)s={key:st.key,name:st.name,lab,vcode:d.vcode||'',first:{rep:d.code,P:d.P,D:Dj,t:now,snap},n:1};s.handed={rep:d.code,P:d.P,D:Dj,t:now,snap};await B.putSub(st.cid,id,s);return s},
    async mySub(lab,acc){const st=getSt();if(!st||(acc&&acc!==st.key))return null;await api.ready();return B.getSub(st.cid,st.key+'_'+lab).catch(()=>null)},
    async submit(lab,rep,P,D,acc,snap,vcode){const st=getSt();if(!st||(acc&&acc!==st.key)||!LABS_ACC[lab])return;await api.ready();const id=st.key+'_'+lab;let s=await B.getSub(st.cid,id).catch(()=>null);if(s&&s.handed)return;const now=Date.now();
      snap=snap?JSON.stringify(snap):null;if(!s)s={key:st.key,name:st.name,lab,vcode:vcode||'',first:{rep,P,D:JSON.stringify(D||[]),t:now,snap},n:0};s.n=(s.n||0)+1;s.last={rep,P,t:now,snap};await B.putSub(st.cid,id,s)},
    /* ---- profesorul ---- */
    async setLvl(id,lvl){return B.setLvl(id,lvl)},
    async createClass(name,lvl){const u=B.user();return B.createClass({name,lvl:lvl||'',teacher:u.uid,tname:(tdoc&&tdoc.name)||u.name||u.email,school:(tdoc&&tdoc.school)||''})},
    async assign(cid,lab,due){const S=await B.students(cid),pool=shuffle(codesOf(lab)),codes={};S.forEach((s,i)=>codes[s.key]=pool[i%50]);await B.setAssign(cid,{lab,due:due||'',created:Date.now(),codes})}};
  return api})();

/* ---------- legătura cu paginile lucrărilor (după ce pagina și-a construit părțile) ---------- */
document.addEventListener('DOMContentLoaded',()=>{if(!document.getElementById('profIn'))return;
  const q=new URLSearchParams(location.search),el=q.get('elev')||'';
  if(el.startsWith('vz')){const V={ro:'Vizualizarea profesorului: lucrarea elevului',ru:'Просмотр учителя: работа ученика',en:'Teacher view: the student’s work'},W={ro:{f:'prima verificare',l:'ultima verificare',h:'lucrarea predată'},ru:{f:'первая проверка',l:'последняя проверка',h:'сданная работа'},en:{f:'first check',l:'latest check',h:'handed-in work'}};
    const d=document.createElement('div');d.className='vzb';const put=()=>{const L=FL.lang;d.innerHTML=`👁 <b>${V[L]||V.ro}</b> · ${FL.esc(q.get('nume')||'')} · ${(W[L]||W.ro)[{l:'l',h:'h'}[el[2]]||'f']}${q.get('t')?' · '+new Date(+q.get('t')).toLocaleString(L==='en'?'en-GB':L):''}`};put();addEventListener('lab-lang',put);
    const m=document.querySelector('main');m&&m.insertBefore(d,m.firstChild)}
  const L={ro:['🙈 Ascunde datele','👁 Arată datele'],ru:['🙈 Скрыть данные','👁 Показать данные'],en:['🙈 Hide data','👁 Show data']};
  const pi=document.getElementById('profIn'),b=document.createElement('button');b.className='btn alt';b.id='boardB';b.style.cssText='float:right;min-height:42px;margin-right:8px';
  const lbl=()=>{b.textContent=(L[FL.lang]||L.ro)[document.body.classList.contains('board')?1:0]};lbl();
  b.onclick=()=>{document.body.classList.toggle('board');lbl()};addEventListener('lab-lang',lbl);
  const po=document.getElementById('pOut');po.parentNode.insertBefore(b,po.nextSibling);
  /* elevul conectat: „Predă profesorului” la sfârșitul lucrării */
  const HX={ro:{h:'Predarea lucrării',p:'Când ai terminat, predă lucrarea profesorului. Profesorul o va verifica și îți va trimite nota în contul tău.',b:'📤 Predă profesorului',q:'Predai lucrarea profesorului? După predare nu o mai poți preda încă o dată.',m:n=>`Ai ${n} câmpuri necompletate (marcate cu roșu). Predai oricum?`,ok:t=>`✓ Lucrarea a fost predată: ${t}.`,w:'Profesorul o evaluează. Nota va apărea aici și în contul tău.',g:(n,p,t)=>`Nota: <b>${n}</b> (${p} din ${t} de puncte).`,after:'Modificările făcute după predare nu mai ajung la profesor.',err:'Nu s-a putut preda lucrarea. Verificați internetul și încercați din nou.',my:'← Lucrările mele'},
    ru:{h:'Сдача работы',p:'Когда закончишь, сдай работу учителю. Учитель проверит её и отправит оценку в твой аккаунт.',b:'📤 Сдать учителю',q:'Сдать работу учителю? Повторно сдать её будет нельзя.',m:n=>`Не заполнено полей: ${n} (отмечены красным). Всё равно сдать?`,ok:t=>`✓ Работа сдана: ${t}.`,w:'Учитель проверяет работу. Оценка появится здесь и в твоём аккаунте.',g:(n,p,t)=>`Оценка: <b>${n}</b> (${p} из ${t} баллов).`,after:'Изменения после сдачи учителю не передаются.',err:'Не удалось сдать работу. Проверьте интернет и попробуйте снова.',my:'← Мои работы'},
    en:{h:'Handing in',p:'When you have finished, hand the work in to your teacher. The teacher will check it and send the mark to your account.',b:'📤 Hand in to the teacher',q:'Hand the work in to your teacher? It cannot be handed in a second time.',m:n=>`${n} fields are empty (marked in red). Hand in anyway?`,ok:t=>`✓ The work was handed in: ${t}.`,w:'Your teacher is marking it. The mark will appear here and in your account.',g:(n,p,t)=>`Mark: <b>${n}</b> (${p} of ${t} points).`,after:'Changes made after handing in do not reach the teacher.',err:'The work could not be handed in. Check the internet connection and try again.',my:'← My labs'}};
  const st=FLC.student();
  if(st&&el&&el===st.key)addEventListener('load',()=>{if(!window.flLab)return;const chk=document.getElementById('chk'),card=chk&&chk.closest('.card');if(!card)return;
    const box=document.createElement('div');box.className='handb';card.appendChild(box);let sub=null,busy=false;
    const nota=p=>{const L=[[0,1],[2,2],[4,3],[7,4],[11,5],[16,6],[21,7],[27,8],[30,9],[33,10]];let n=1;for(const[a,b]of L)if(p>=a)n=b;return n};
    const draw=()=>{const X=HX[FL.lang]||HX.ro,h=sub&&sub.handed;
      box.innerHTML=`<h4>${X.h}</h4>`+(h?`<p class="okt">${X.ok(new Date(h.t).toLocaleString(FL.lang==='en'?'en-GB':FL.lang))}</p><p>${sub.gr?X.g(sub.gr.nota,sub.gr.total,labTot(window.flLab.lab)):X.w}</p><p class="note2">${X.after}</p>`:`<p class="note2">${X.p}</p><button class="btn warm" id="handB" ${busy?'disabled':''}>${X.b}</button><span class="pmsg" id="handM"></span>`)+`<p style="margin:8px 0 0"><a href="../cont.html">${X.my}</a></p>`;
      const b=document.getElementById('handB');if(b)b.onclick=async()=>{const X=HX[FL.lang]||HX.ro,m=window.flLab.miss();if(!confirm(m>0?X.m(m):X.q))return;busy=true;draw();
        try{sub=await FLC.hand(window.flLab.lab,window.flLab.get(),el)}catch(e){busy=false;draw();try{console.error('FizicaLab',e)}catch(x){}document.getElementById('handM').textContent=X.err+' ['+(e&&(e.code||e.message)||e)+']';return}busy=false;draw()}};
    draw();addEventListener('lab-lang',draw);FLC.mySub(window.flLab.lab,el).then(s=>{sub=s;draw()}).catch(()=>{})});
  let flag=null;try{flag=localStorage.getItem('fl-acc-t')}catch(e){}
  if(flag==='1')addEventListener('load',()=>FLC.ready().then(r=>{const ok=r.role==='teacher'||r.role==='admin';
    if(ok){if(pi.classList.contains('hide')&&window.flOpenProf)window.flOpenProf()}else{try{localStorage.removeItem('fl-acc-t')}catch(e){}}}).catch(()=>{}));
});
