/* ===== imaginile cardurilor: experimentele desenate în stilul laboratorului virtual ===== */
const CardArt=(()=>{
const TAU=Math.PI*2;
const lg=(c,x0,y0,x1,y1,st)=>{const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach(([o,col])=>g.addColorStop(o,col));return g};
const rg=(c,x,y,r0,r,st)=>{const g=c.createRadialGradient(x,y,r0,x,y,r);st.forEach(([o,col])=>g.addColorStop(o,col));return g};
const rr=(c,x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r)};
const line=(c,pts,col,w=1)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.strokeStyle=col;c.lineWidth=w;c.stroke()};
const TY=138; // nivelul mesei
let LG='ro';const RU={'0,5 m':'0,5 м','1 m':'1 м','100 g':'100 г','200 g':'200 г','50 g':'50 г','4,5 V':'4,5 В','kPa':'кПа','47 pF':'47 пФ','A':'А','V':'В'};const u=t=>LG==='ru'&&RU[t]?RU[t]:t;
function bench(c,W,H,dk){
  c.fillStyle=lg(c,0,0,0,TY,dk?[[0,'#173540'],[1,'#0d222b']]:[[0,'#e2efee'],[1,'#c6dcdb']]);c.fillRect(0,0,W,TY);
  c.strokeStyle=dk?'rgba(150,220,230,.07)':'rgba(30,80,90,.07)';c.lineWidth=.5;
  for(let x=0;x<W;x+=18){line(c,[[x,0],[x,TY]],c.strokeStyle,.5)}for(let y=0;y<TY;y+=18){line(c,[[0,y],[W,y]],c.strokeStyle,.5)}
  c.fillStyle=lg(c,0,TY,0,H,dk?[[0,'#7b5634'],[1,'#4d3119']]:[[0,'#c18c58'],[1,'#8a5a31']]);c.fillRect(0,TY,W,H-TY);
  c.fillStyle='rgba(255,255,255,.28)';c.fillRect(0,TY,W,1.2);
  c.strokeStyle='rgba(70,35,10,.18)';c.lineWidth=.6;for(let i=0;i<5;i++){c.beginPath();c.moveTo(0,TY+6+i*9);c.bezierCurveTo(W*.3,TY+3+i*9,W*.6,TY+10+i*9,W,TY+5+i*9);c.stroke()}
}
const shadow=(c,x,w)=>{c.fillStyle='rgba(0,0,0,.2)';c.beginPath();c.ellipse(x,TY+2,w,3.5,0,0,TAU);c.fill()};
function glassTube(c,x,y,w,h,r=4){
  c.fillStyle='rgba(225,242,248,.45)';rr(c,x,y,w,h,[0,0,r,r]);c.fill();
  c.fillStyle=lg(c,x,0,x+w,0,[[0,'rgba(255,255,255,.75)'],[.12,'rgba(255,255,255,.12)'],[.85,'rgba(255,255,255,.08)'],[1,'rgba(60,110,130,.4)']]);rr(c,x,y,w,h,[0,0,r,r]);c.fill();
  c.strokeStyle='rgba(40,90,110,.6)';c.lineWidth=.8;rr(c,x,y,w,h,[0,0,r,r]);c.stroke();
  c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=1.2;line(c,[[x+2.5,y+4],[x+2.5,y+h-5]],c.strokeStyle,1.2);
}
function water(c,x,y,w,h,col='rgba(40,160,195,.55)'){c.fillStyle=lg(c,x,0,x+w,0,[[0,'rgba(20,140,170,.6)'],[.5,'rgba(110,210,228,.45)'],[1,'rgba(20,120,160,.65)']]);c.beginPath();c.moveTo(x,y+h);c.lineTo(x,y);c.quadraticCurveTo(x+w/2,y+3,x+w,y);c.lineTo(x+w,y+h);c.closePath();c.fill();c.strokeStyle='rgba(10,80,110,.85)';c.lineWidth=.8;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+w/2,y+3,x+w,y);c.stroke()}
const metalG=(c,x0,y0,x1,y1)=>lg(c,x0,y0,x1,y1,[[0,'#8d99a8'],[.35,'#f4f7fa'],[.6,'#b9c3cf'],[1,'#5c6774']]);
function stand(c,x,h,arm){ // stativ: bază, tijă, braț
  c.fillStyle=lg(c,0,TY-6,0,TY,[[0,'#3b4452'],[1,'#1c222b']]);rr(c,x-26,TY-6,52,6,2);c.fill();shadow(c,x,30);
  c.fillStyle=metalG(c,x-2,0,x+2,0);c.fillRect(x-2,TY-6-h,4,h);
  if(arm){c.fillStyle=metalG(c,0,TY-h-4,0,TY-h+1);c.fillRect(Math.min(x,x+arm),TY-h-3,Math.abs(arm),4);c.fillStyle='#2c3440';rr(c,x-5,TY-h-6,10,10,2);c.fill()}
}
function ball(c,x,y,r,cols=['#fff7d6','#f2b929','#8a5a00']){c.fillStyle=rg(c,x-r*.35,y-r*.4,r*.1,r,[[0,cols[0]],[.55,cols[1]],[1,cols[2]]]);c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
function box(c,x,y,w,h,d,cols){ // paralelipiped cu umbre
  c.fillStyle=cols[0];c.beginPath();c.moveTo(x,y);c.lineTo(x+d,y-d*.6);c.lineTo(x+w+d,y-d*.6);c.lineTo(x+w,y);c.closePath();c.fill();
  c.fillStyle=cols[2];c.beginPath();c.moveTo(x+w,y);c.lineTo(x+w+d,y-d*.6);c.lineTo(x+w+d,y+h-d*.6);c.lineTo(x+w,y+h);c.closePath();c.fill();
  c.fillStyle=cols[1];c.fillRect(x,y,w,h);c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=.6;c.strokeRect(x,y,w,h)}
const WOOD=['#e8c79a','#c99459','#9a6a36'],STEEL=['#f1f4f7','#aeb8c4','#6f7a88'],COPPER=['#f6c6a2','#d0834f','#8e4f26'];
function spring(c,x,y0,y1,n,w,col='#4b5563'){const g=lg(c,x-w,0,x+w,0,[[0,'#6b7280'],[.5,'#e5e7eb'],[1,'#4b5563']]);c.strokeStyle=g;c.lineWidth=1.6;c.beginPath();c.moveTo(x,y0);const st=(y1-y0)/n;for(let i=0;i<n;i++){c.lineTo(x+w,y0+st*(i+.25));c.lineTo(x-w,y0+st*(i+.75))}c.lineTo(x,y1);c.stroke()}
function dial(c,x,y,r,lbl,ang=-.4){c.fillStyle=lg(c,x-r,y-r,x+r,y+r,[[0,'#3b4452'],[1,'#151a22']]);rr(c,x-r,y-r,2*r,2*r*.95,4);c.fill();
  c.fillStyle='#f8fafc';c.beginPath();c.arc(x,y+r*.25,r*.82,Math.PI,0);c.fill();c.strokeStyle='#111';c.lineWidth=.5;for(let i=0;i<=10;i++){const a=Math.PI+i*Math.PI/10;line(c,[[x+Math.cos(a)*r*.62,y+r*.25+Math.sin(a)*r*.62],[x+Math.cos(a)*r*.76,y+r*.25+Math.sin(a)*r*.76]],'#111',.5)}
  c.strokeStyle='#dc2626';c.lineWidth=1;line(c,[[x,y+r*.25],[x+Math.cos(-Math.PI/2+ang)*r*.7,y+r*.25+Math.sin(-Math.PI/2+ang)*r*.7]],'#dc2626',1);
  c.fillStyle='#e5e7eb';c.font=`800 ${r*.5}px Inter`;c.textAlign='center';c.fillText(u(lbl),x,y+r*.82);c.textAlign='left';
  [[x-r*.55,'#dc2626'],[x+r*.55,'#111827']].forEach(([px,col])=>{c.fillStyle=col;c.beginPath();c.arc(px,y+r*.95,2,0,TAU);c.fill()})}
function wire(c,pts,col='#dc2626'){c.strokeStyle=col;c.lineWidth=1.6;c.lineCap='round';c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();c.lineCap='butt'}
function battery(c,x,y){c.fillStyle=lg(c,0,y,0,y+18,[[0,'#1f2937'],[1,'#0b0f16']]);rr(c,x,y,46,18,3);c.fill();c.fillStyle='#f59e0b';c.fillRect(x+30,y,16,18);c.fillStyle='#e5e7eb';c.font='800 7px Inter';c.fillText(u('4,5 V'),x+4,y+12);c.fillStyle='#9ca3af';c.fillRect(x+46,y+6,3,6)}
function bulb(c,x,y,on){if(on){c.fillStyle=rg(c,x,y,1,26,[[0,'rgba(255,240,170,.9)'],[1,'rgba(255,220,120,0)']]);c.beginPath();c.arc(x,y,26,0,TAU);c.fill()}
  c.fillStyle=rg(c,x-3,y-4,1,10,[[0,'#fffbe8'],[1,on?'#fde68a':'#e5edf3']]);c.beginPath();c.arc(x,y,9,0,TAU);c.fill();c.strokeStyle='rgba(120,90,20,.6)';c.lineWidth=.6;c.stroke();
  c.strokeStyle='#b45309';c.lineWidth=.8;c.beginPath();c.moveTo(x-3,y+3);c.lineTo(x-1,y-2);c.lineTo(x+1,y+1);c.lineTo(x+3,y-3);c.stroke();
  c.fillStyle=metalG(c,x-5,0,x+5,0);c.fillRect(x-5,y+8,10,7);c.fillStyle='#374151';c.fillRect(x-7,y+15,14,6)}
function scaleTicks(c,x,y0,y1,n,lab){c.strokeStyle='#103446';c.lineWidth=.6;c.fillStyle='#103446';c.font='700 5.5px Inter';for(let i=0;i<=n;i++){const y=y1-(y1-y0)*i/n,maj=i%5===0;line(c,[[x,y],[x+(maj?7:4),y]],'#103446',maj?.8:.5);if(maj&&i&&lab)c.fillText(String(i*lab/5),x+8,y+2)}}
/* ---------- scenele ---------- */
const S={
cyl(c){ // cilindru gradat cu apă și corp
  const x=150,w=30,y=28,h=106;c.fillStyle='#164e63';c.beginPath();c.moveTo(x-12,TY);c.lineTo(x+w+12,TY);c.lineTo(x+w+6,TY-4);c.lineTo(x-6,TY-4);c.fill();shadow(c,x+w/2,30);
  c.fillStyle='rgba(225,242,248,.45)';rr(c,x,y,w,h,[0,0,4,4]);c.fill();
  c.strokeStyle='#6b5a3e';c.lineWidth=.8;line(c,[[x+w/2,0],[x+w/2,104]],'#6b5a3e',.8);
  c.fillStyle=rg(c,x+w/2-4,108,1,13,[[0,'#d9d3c7'],[.6,'#8f897d'],[1,'#4f4b45']]);c.beginPath();c.moveTo(x+6,117);c.lineTo(x+5,108);c.lineTo(x+11,102);c.lineTo(x+22,103);c.lineTo(x+26,111);c.lineTo(x+22,120);c.lineTo(x+12,122);c.closePath();c.fill();
  water(c,x+1,66,w-2,h-66+y-1);scaleTicks(c,x+5,y+8,y+h-3,20,50);glassTube(c,x,y,w,h);
  c.fillStyle='rgba(230,245,250,.95)';c.beginPath();c.ellipse(x+w/2,y,w/2+2,3,0,0,TAU);c.fill();c.strokeStyle='rgba(40,90,110,.5)';c.lineWidth=.6;c.stroke();
  // pahar
  const bx=74,bw=34,bh=40;shadow(c,bx+bw/2,22);c.fillStyle='rgba(225,242,248,.35)';rr(c,bx,TY-bh,bw,bh,[0,0,5,5]);c.fill();water(c,bx+1,TY-22,bw-2,21);glassTube(c,bx,TY-bh,bw,bh,5);
  // lupa
  const lx=262,ly=62,R=38;c.save();c.beginPath();c.arc(lx,ly,R,0,TAU);c.clip();c.fillStyle='#e7f1f0';c.fillRect(lx-R,ly-R,2*R,2*R);c.fillStyle='rgba(110,210,228,.6)';c.fillRect(lx-R,ly+4,2*R,R);c.strokeStyle='#0e6f8f';c.lineWidth=1.4;c.beginPath();c.moveTo(lx-R,ly);c.quadraticCurveTo(lx,ly+12,lx+R,ly);c.stroke();
  c.strokeStyle='#103446';c.lineWidth=1;for(let i=-3;i<=3;i++){line(c,[[lx-R+8,ly+i*12],[lx-R+(i%2?20:30),ly+i*12]],'#103446',i%2?.7:1.2)}c.fillStyle='#103446';c.font='800 12px Inter';c.fillText('30',lx-R+34,ly+16);c.restore();
  c.strokeStyle='#0b3b4f';c.lineWidth=4;c.beginPath();c.arc(lx,ly,R+1.5,0,TAU);c.stroke();c.strokeStyle='#5eead4';c.lineWidth=1;c.beginPath();c.arc(lx,ly,R+4.5,0,TAU);c.stroke();c.strokeStyle='#0b3b4f';c.lineWidth=6;c.lineCap='round';line(c,[[lx-R*.72,ly+R*.72],[lx-R*1.05,ly+R*1.05]],'#0b3b4f',6);c.lineCap='butt';
},
dens(c){ // balanță cu corpuri
  const x=150;c.fillStyle=lg(c,0,TY-7,0,TY,[[0,'#374151'],[1,'#111827']]);rr(c,x-50,TY-7,100,7,2);c.fill();shadow(c,x,52);
  c.fillStyle=metalG(c,x-3,0,x+3,0);c.fillRect(x-3,58,6,TY-65);
  c.save();c.translate(x,58);c.rotate(-.04);c.fillStyle=metalG(c,0,-2,0,2);c.fillRect(-62,-2,124,4);c.restore();
  [[x-60,64],[x+60,54]].forEach(([px,py])=>{line(c,[[px,py-4],[px-14,py+26]],'#9ca3af',.6);line(c,[[px,py-4],[px+14,py+26]],'#9ca3af',.6);c.fillStyle=metalG(c,px-16,0,px+16,0);c.beginPath();c.ellipse(px,py+27,17,3,0,0,TAU);c.fill()});
  box(c,x-71,73,20,16,7,COPPER);ball(c,x+60,73,7,['#ffffff','#b8c2cc','#5c6774']);
  c.fillStyle='#0b1d4a';c.beginPath();c.moveTo(x-4,52);c.lineTo(x,44);c.lineTo(x+4,52);c.fill();
  // cilindru cu apă alături
  const cx=246;glassTube(c,cx,64,22,74);water(c,cx+1,96,20,41);glassTube(c,cx,64,22,74);scaleTicks(c,cx+4,70,134,14,0);
  // set de mase
  [[54,8],[66,6],[76,5]].forEach(([px,r])=>{c.fillStyle=lg(c,px-r,0,px+r,0,[[0,'#8a6d1f'],[.5,'#f2d27a'],[1,'#7a5c12']]);rr(c,px-r,TY-r*2.6,r*2,r*2.6,1.5);c.fill();c.fillStyle='#5b4510';c.fillRect(px-r*.4,TY-r*2.6-2,r*.8,2)});
},
speed(c){ // jgheab înclinat, bilă, cronometru
  c.fillStyle=lg(c,0,0,0,10,[[0,'#d8b07a'],[1,'#9a6a36']]);c.beginPath();c.moveTo(20,TY-48);c.lineTo(300,TY-6);c.lineTo(300,TY);c.lineTo(20,TY-40);c.closePath();c.fill();
  c.fillStyle=metalG(c,0,0,0,4);c.fillRect(12,TY-60,8,60);c.fillStyle='#111827';c.fillRect(6,TY-6,20,6);shadow(c,160,140);
  [[60,'0'],[150,'0,5 m'],[240,'1 m']].forEach(([px,t])=>{const py=TY-48+(px-20)*42/280;line(c,[[px,py-12],[px,py+4]],'#dc2626',1);c.fillStyle='#7f1d1d';c.font='700 7px Inter';c.fillText(u(t),px+2,py-6)});
  ball(c,118,TY-48+(98)*42/280-7,7,['#ffffff','#9ca3af','#374151']);
  [[104,.15],[96,.25],[88,.35]].forEach(([px,a])=>{c.fillStyle=`rgba(80,90,100,${a*.5})`;c.beginPath();c.arc(px,TY-48+(px-20)*42/280-7,7,0,TAU);c.fill()});
  // cronometru
  const sx=278,sy=46;c.fillStyle=lg(c,sx-22,sy-22,sx+22,sy+22,[[0,'#e5e7eb'],[1,'#6b7280']]);c.beginPath();c.arc(sx,sy,22,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(sx,sy,18,0,TAU);c.fill();
  for(let i=0;i<60;i+=5){const a=i/60*TAU;line(c,[[sx+Math.sin(a)*14,sy-Math.cos(a)*14],[sx+Math.sin(a)*17,sy-Math.cos(a)*17]],'#111',i%15?.6:1.2)}
  line(c,[[sx,sy],[sx+Math.sin(1.1)*15,sy-Math.cos(1.1)*15]],'#dc2626',1.2);c.fillStyle='#374151';rr(c,sx-4,sy-30,8,6,1.5);c.fill();
},
spring(c){ // resort pe stativ cu masă și riglă
  stand(c,110,120,70);const x=176;line(c,[[x,TY-122],[x,TY-118]],'#4b5563',1.2);spring(c,x,TY-118,TY-58,12,7);
  line(c,[[x,TY-58],[x,TY-52]],'#4b5563',1);c.fillStyle=lg(c,x-14,0,x+14,0,[[0,'#6b7280'],[.4,'#e5e7eb'],[1,'#374151']]);rr(c,x-12,TY-52,24,26,3);c.fill();c.fillStyle='#111827';c.font='800 9px Inter';c.textAlign='center';c.fillText(u('100 g'),x,TY-35);c.textAlign='left';
  // riglă verticală
  const rx=212;c.fillStyle=lg(c,rx,0,rx+18,0,[[0,'#fff7e0'],[1,'#f2e2b5']]);c.fillRect(rx,TY-128,18,124);c.strokeStyle='#8a6d1f';c.strokeRect(rx,TY-128,18,124);
  for(let i=0;i<=24;i++){const y=TY-124+i*5;line(c,[[rx,y],[rx+(i%2?5:9),y]],'#3b2f0f',.6)}
  line(c,[[x+8,TY-58],[rx,TY-58]],'#dc2626',.7);line(c,[[x+14,TY-118],[rx,TY-118]],'#0d9488',.7);
  c.fillStyle='#f06d1a';c.font='italic 800 11px KaTeX_Math,serif';c.fillText('Δl',rx+24,TY-84);line(c,[[rx+22,TY-116],[rx+22,TY-60]],'#f06d1a',1.2);
  [[60,10,'200 g'],[78,8,'50 g']].forEach(([px,r,t])=>{c.fillStyle=lg(c,px-r,0,px+r,0,[[0,'#6b7280'],[.5,'#e5e7eb'],[1,'#374151']]);rr(c,px-r,TY-r*2.4,r*2,r*2.4,2);c.fill()});
},
arch(c){ // dinamometru, corp în vas cu apă
  stand(c,96,124,64);const x=158;c.fillStyle=lg(c,x-7,0,x+7,0,[[0,'#cbd5e1'],[.5,'#ffffff'],[1,'#94a3b8']]);rr(c,x-7,TY-126,14,46,3);c.fill();c.strokeStyle='#475569';c.lineWidth=.6;c.stroke();
  for(let i=0;i<9;i++)line(c,[[x-4,TY-120+i*5],[x+(i%2?0:3),TY-120+i*5]],'#1e293b',.5);c.fillStyle='#dc2626';c.fillRect(x-5,TY-96,10,1.4);
  line(c,[[x,TY-80],[x,TY-58]],'#6b5a3e',.8);
  const vx=118,vw=82,vh=56;shadow(c,vx+vw/2,46);c.fillStyle='rgba(225,242,248,.35)';rr(c,vx,TY-vh,vw,vh,[0,0,5,5]);c.fill();
  water(c,vx+1,TY-44,vw-2,43);box(c,x-11,TY-58,22,20,0,COPPER);glassTube(c,vx,TY-vh,vw,vh,5);
  c.strokeStyle='#1d5fd0';c.lineWidth=1.6;line(c,[[x+18,TY-22],[x+18,TY-40]],'#1d5fd0',1.6);c.fillStyle='#1d5fd0';c.beginPath();c.moveTo(x+14,TY-38);c.lineTo(x+18,TY-45);c.lineTo(x+22,TY-38);c.fill();
  c.font='italic 800 10px KaTeX_Math,serif';c.fillText('F',x+24,TY-30);c.font='800 7px Inter';c.fillText('A',x+30,TY-27);
},
incline(c){ // plan înclinat, cărucior, dinamometru
  c.fillStyle=lg(c,0,0,0,30,[[0,'#d8b07a'],[1,'#9a6a36']]);c.beginPath();c.moveTo(40,TY);c.lineTo(290,TY);c.lineTo(290,TY-70);c.closePath();c.fill();c.strokeStyle='rgba(0,0,0,.25)';c.stroke();shadow(c,165,130);
  const a=Math.atan2(70,250);c.save();c.translate(170,TY-(170-40)*70/250);c.rotate(-a);
  box(c,-22,-20,40,14,8,['#bfdbfe','#3b82f6','#1e40af']);[[-14,-4],[10,-4]].forEach(([px,py])=>{c.fillStyle='#111827';c.beginPath();c.arc(px,py,4,0,TAU);c.fill();c.fillStyle='#9ca3af';c.beginPath();c.arc(px,py,1.5,0,TAU);c.fill()});
  line(c,[[18,-12],[60,-12]],'#6b5a3e',.8);c.fillStyle=lg(c,0,-18,0,-6,[[0,'#e5e7eb'],[1,'#94a3b8']]);rr(c,60,-17,40,10,2);c.fill();for(let i=0;i<7;i++)line(c,[[64+i*5,-17],[64+i*5,-13]],'#1e293b',.5);c.restore();
  c.strokeStyle='#f06d1a';c.setLineDash([3,3]);line(c,[[290,TY],[290,TY-70]],'#f06d1a',1);c.setLineDash([]);c.fillStyle='#f06d1a';c.font='italic 800 11px KaTeX_Math,serif';c.fillText('h',296,TY-32);
  c.beginPath();c.arc(40,TY,30,-a,0);c.strokeStyle='#0d9488';c.lineWidth=1;c.stroke();
},
pend(c){ // pendul pe stativ
  stand(c,92,124,110);const px=196,py=TY-124,L=88,th=.32;
  line(c,[[px,py],[px+Math.sin(th)*L,py+Math.cos(th)*L]],'#334155',.8);c.setLineDash([3,3]);line(c,[[px,py],[px,py+L+8]],'rgba(80,90,110,.5)',.6);c.setLineDash([]);
  [-th,-th/3,th/3].forEach((t,k)=>{c.globalAlpha=.12+.1*k;ball(c,px+Math.sin(t)*L,py+Math.cos(t)*L,8,['#fff','#b8c2cc','#5c6774']);c.globalAlpha=1});
  ball(c,px+Math.sin(th)*L,py+Math.cos(th)*L,9,['#ffffff','#c7cfd8','#4b5563']);
  c.beginPath();c.arc(px,py,30,Math.PI/2-th,Math.PI/2);c.strokeStyle='#f06d1a';c.lineWidth=1.2;c.stroke();c.fillStyle='#f06d1a';c.font='italic 800 11px KaTeX_Math,serif';c.fillText('α',px+6,py+42);
  c.beginPath();c.arc(px,py,L+12,Math.PI/2-th-.05,Math.PI/2+th+.05);c.strokeStyle='rgba(13,148,136,.7)';c.setLineDash([4,3]);c.stroke();c.setLineDash([]);
  // cronometru mic
  const sx=276,sy=TY-14;c.fillStyle='#111827';rr(c,sx-18,sy-12,36,24,5);c.fill();c.fillStyle='#86efac';c.font='800 9px JetBrains Mono,monospace';c.fillText('12,48',sx-14,sy+3);
},
heat(c){ // calorimetru, termometru, apă caldă și rece
  const x=110;shadow(c,x+40,48);c.fillStyle=metalG(c,x,0,x+80,0);rr(c,x,TY-70,80,70,[0,0,8,8]);c.fill();c.fillStyle='#e5e7eb';c.beginPath();c.ellipse(x+40,TY-70,40,6,0,0,TAU);c.fill();c.fillStyle='#9ca3af';c.beginPath();c.ellipse(x+40,TY-70,34,4.5,0,0,TAU);c.fill();
  // termometru
  const tx=x+48;c.fillStyle='rgba(255,255,255,.9)';rr(c,tx,TY-128,8,66,4);c.fill();c.strokeStyle='#94a3b8';c.lineWidth=.6;c.stroke();c.fillStyle='#dc2626';c.fillRect(tx+3,TY-100,2,38);c.beginPath();c.arc(tx+4,TY-62,5,0,TAU);c.fill();for(let i=0;i<10;i++)line(c,[[tx+1,TY-124+i*6],[tx+4,TY-124+i*6]],'#334155',.5);
  // pahare
  [[214,'rgba(220,60,40,.35)','#ef4444','60 °C'],[262,'rgba(40,130,220,.4)','#3b82f6','20 °C']].forEach(([bx,col,cc,t])=>{shadow(c,bx+16,20);c.fillStyle='rgba(225,242,248,.35)';rr(c,bx,TY-42,32,42,[0,0,5,5]);c.fill();c.fillStyle=col;c.fillRect(bx+1,TY-28,30,27);glassTube(c,bx,TY-42,32,42,5);c.fillStyle=cc;c.font='800 8px Inter';c.fillText(t,bx+3,TY-48);
    if(cc==='#ef4444'){c.strokeStyle='rgba(200,200,210,.7)';c.lineWidth=1;for(let i=0;i<3;i++){c.beginPath();c.moveTo(bx+8+i*8,TY-46);c.bezierCurveTo(bx+4+i*8,TY-56,bx+12+i*8,TY-62,bx+8+i*8,TY-72);c.stroke()}}});
},
circuit(c){ // sursă, reostat, ampermetru, voltmetru
  battery(c,40,TY-22);shadow(c,63,28);
  c.fillStyle=lg(c,0,TY-30,0,TY,[[0,'#d1d5db'],[1,'#6b7280']]);rr(c,120,TY-16,70,10,3);c.fill();spring(c,155,TY-16,TY-6,1,0);c.strokeStyle='#b45309';c.lineWidth=1;for(let i=0;i<22;i++)line(c,[[124+i*3,TY-16],[124+i*3,TY-6]],'#b45309',.8);
  c.fillStyle='#111827';rr(c,148,TY-26,12,10,2);c.fill();
  dial(c,236,TY-30,22,'A',.35);dial(c,170,TY-82,22,'V',-.25);
  wire(c,[[90,TY-16],[120,TY-11]]);wire(c,[[190,TY-11],[214,TY-12]],'#111827');wire(c,[[258,TY-12],[280,TY-12],[280,TY-110],[40,TY-110],[40,TY-22]],'#dc2626');
  wire(c,[[158,TY-60],[140,TY-40],[132,TY-16]],'#111827');wire(c,[[182,TY-60],[200,TY-40],[186,TY-16]],'#dc2626');
},
bulb(c){
  battery(c,40,TY-22);shadow(c,63,28);bulb(c,170,TY-62,true);c.fillStyle='#374151';rr(c,156,TY-20,28,20,3);c.fill();line(c,[[170,TY-41],[170,TY-20]],'#374151',3);
  dial(c,250,TY-30,22,'A',.2);dial(c,170,TY-108,18,'V',-.1);
  wire(c,[[90,TY-16],[156,TY-12]]);wire(c,[[184,TY-12],[228,TY-12]],'#111827');wire(c,[[272,TY-12],[290,TY-12],[290,TY-132],[30,TY-132],[30,TY-16],[40,TY-16]],'#dc2626');
  wire(c,[[155,TY-90],[150,TY-46]],'#111827');wire(c,[[185,TY-90],[190,TY-46]],'#dc2626');
},
magnet(c){ // electromagnet și agrafe
  stand(c,78,110,70);const x=130,y=TY-110;c.fillStyle=metalG(c,x,0,x+20,0);c.fillRect(x+2,y,16,70);
  c.fillStyle=lg(c,x-6,0,x+26,0,[[0,'#7c2d12'],[.5,'#f59e0b'],[1,'#7c2d12']]);rr(c,x-6,y+10,32,48,4);c.fill();c.strokeStyle='rgba(80,30,5,.6)';c.lineWidth=.6;for(let i=0;i<14;i++)line(c,[[x-6,y+13+i*3.3],[x+26,y+13+i*3.3]],'rgba(80,30,5,.6)',.6);
  // agrafe
  c.strokeStyle='#9ca3af';c.lineWidth=1.2;[[0,0],[-6,10],[5,12],[-2,22],[8,26]].forEach(([dx,dy],i)=>{c.save();c.translate(x+10+dx,y+76+dy);c.rotate((i%2?.3:-.2));rr(c,-3,0,6,12,3);c.stroke();c.restore()});
  c.strokeStyle='#9ca3af';for(let i=0;i<8;i++){c.save();c.translate(x-20+i*9,TY-6);c.rotate(1.4+i*.3);rr(c,-3,0,6,12,3);c.stroke();c.restore()}
  battery(c,214,TY-22);dial(c,262,TY-70,20,'A',.25);
  wire(c,[[x-6,y+20],[x-30,y+20],[x-30,TY-30],[214,TY-16]],'#dc2626');wire(c,[[x+26,y+50],[262,y+50],[262,TY-90]],'#111827');wire(c,[[262,TY-50],[262,TY-18],[260,TY-18]],'#111827');
},
refr(c){ // lamă de sticlă și rază laser
  c.fillStyle='#fff';c.save();c.translate(160,TY-30);c.transform(1,0,-.5,.35,0,0);c.fillRect(-120,-130,240,260);c.restore();
  c.fillStyle='rgba(180,225,240,.55)';c.beginPath();c.moveTo(110,TY-60);c.lineTo(230,TY-60);c.lineTo(250,TY-20);c.lineTo(130,TY-20);c.closePath();c.fill();c.strokeStyle='rgba(40,110,140,.8)';c.lineWidth=1;c.stroke();
  c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.moveTo(110,TY-60);c.lineTo(230,TY-60);c.lineTo(234,TY-56);c.lineTo(114,TY-56);c.fill();
  const glow=(pts,w)=>{[[8,.12],[3,.35],[1.2,1]].forEach(([lw,a])=>line(c,pts,`rgba(239,68,68,${a})`,lw*w))};
  glow([[40,TY-110],[150,TY-60]],1);glow([[150,TY-60],[176,TY-20]],1);glow([[176,TY-20],[296,TY+30]],1);
  c.setLineDash([3,3]);line(c,[[150,TY-100],[150,TY-30]],'#475569',.7);c.setLineDash([]);
  c.fillStyle='#1f2937';c.save();c.translate(40,TY-110);c.rotate(Math.atan2(50,110));rr(c,-28,-5,30,10,3);c.fill();c.restore();
  c.fillStyle='#0d9488';c.font='italic 800 11px KaTeX_Math,serif';c.fillText('α',134,TY-78);c.fillStyle='#6c4ad6';c.fillText('β',156,TY-36);
},
lens(c){ // banc optic: lumânare, lentilă, ecran
  c.fillStyle=lg(c,0,TY-8,0,TY,[[0,'#cbd5e1'],[1,'#64748b']]);c.fillRect(20,TY-8,280,6);for(let i=0;i<28;i++)line(c,[[24+i*10,TY-8],[24+i*10,TY-5]],'#1e293b',.5);shadow(c,160,140);
  // lumânare
  c.fillStyle=lg(c,52,0,64,0,[[0,'#fef3c7'],[1,'#e7cf8c']]);rr(c,52,TY-48,12,40,2);c.fill();c.fillStyle=rg(c,58,TY-58,1,14,[[0,'rgba(255,240,180,.95)'],[1,'rgba(255,200,80,0)']]);c.beginPath();c.arc(58,TY-58,14,0,TAU);c.fill();
  c.fillStyle='#fb923c';c.beginPath();c.moveTo(58,TY-66);c.quadraticCurveTo(63,TY-56,58,TY-50);c.quadraticCurveTo(53,TY-56,58,TY-66);c.fill();
  // lentilă
  const lx=150;c.fillStyle='#374151';c.fillRect(lx-2,TY-30,4,22);c.fillStyle='rgba(170,220,240,.55)';c.beginPath();c.ellipse(lx,TY-62,7,32,0,0,TAU);c.fill();c.strokeStyle='rgba(30,90,120,.8)';c.lineWidth=1;c.stroke();c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.ellipse(lx-2,TY-70,2,14,0,0,TAU);c.fill();
  // ecran cu imagine răsturnată
  const sx=262;c.fillStyle='#374151';c.fillRect(sx-2,TY-30,4,22);c.fillStyle='#f8fafc';rr(c,sx-3,TY-104,10,76,1);c.fill();c.strokeStyle='#94a3b8';c.stroke();
  c.fillStyle='#fdba74';c.beginPath();c.moveTo(sx+2,TY-44);c.quadraticCurveTo(sx+4,TY-52,sx+2,TY-58);c.quadraticCurveTo(sx,TY-52,sx+2,TY-44);c.fill();
  [[58,TY-60,sx,TY-48],[58,TY-60,lx,TY-62]].forEach(()=>{});line(c,[[58,TY-62],[lx,TY-90],[sx+2,TY-48]],'rgba(250,180,60,.7)',.8);line(c,[[58,TY-62],[lx,TY-36],[sx+2,TY-48]],'rgba(250,180,60,.7)',.8);line(c,[[58,TY-62],[sx+2,TY-48]],'rgba(250,180,60,.5)',.6);
  c.fillStyle='#0b1d4a';c.font='italic 800 10px KaTeX_Math,serif';c.fillText('d',100,TY-14);c.fillText('f',204,TY-14);
},
lever(c){ // pârghie cu mase
  const x=160,y=TY-80;c.fillStyle=lg(c,0,TY-6,0,TY,[[0,'#374151'],[1,'#111827']]);rr(c,x-40,TY-6,80,6,2);c.fill();shadow(c,x,44);c.fillStyle=metalG(c,x-3,0,x+3,0);c.fillRect(x-3,y,6,TY-6-y);
  c.fillStyle=lg(c,0,y-4,0,y+4,[[0,'#f8fafc'],[1,'#94a3b8']]);c.fillRect(x-120,y-3,240,6);for(let i=-10;i<=10;i++){c.fillStyle='#1e293b';c.beginPath();c.arc(x+i*11,y,1,0,TAU);c.fill()}
  c.fillStyle='#111827';c.beginPath();c.arc(x,y,4,0,TAU);c.fill();
  [[x-88,3],[x+66,4]].forEach(([px,n])=>{line(c,[[px,y],[px,y+12]],'#6b7280',.6);for(let k=0;k<n;k++){c.fillStyle=lg(c,px-7,0,px+7,0,[[0,'#8a6d1f'],[.5,'#f2d27a'],[1,'#7a5c12']]);rr(c,px-7,y+12+k*9,14,8,1.5);c.fill()}});
  c.fillStyle='#f06d1a';c.font='italic 800 11px KaTeX_Math,serif';c.fillText('d',x-50,y-10);c.fillStyle='#1d5fd0';c.fillText('d',x+30,y-10);c.font='800 7px Inter';c.fillStyle='#f06d1a';c.fillText('1',x-44,y-7);c.fillStyle='#1d5fd0';c.fillText('2',x+36,y-7);
},
gas(c){ // seringă cu manometru, termometru, vas
  shadow(c,180,90);c.save();c.translate(80,TY-40);c.fillStyle='rgba(225,242,248,.5)';rr(c,0,-12,140,24,4);c.fill();c.fillStyle='rgba(200,230,255,.35)';c.fillRect(2,-10,80,20);glassTube(c,0,-12,140,24);
  c.fillStyle='#1f2937';c.fillRect(82,-11,6,22);c.fillStyle=metalG(c,0,-3,0,3);c.fillRect(88,-2,74,4);c.fillStyle='#1f2937';rr(c,162,-12,6,24,2);c.fill();for(let i=0;i<12;i++)line(c,[[10+i*10,-12],[10+i*10,-6]],'#1e293b',.6);c.restore();
  line(c,[[80,TY-40],[64,TY-40],[64,TY-70]],'#475569',2);
  const mx=64,my=TY-92,R=22;c.fillStyle=metalG(c,mx-R,my-R,mx+R,my+R);c.beginPath();c.arc(mx,my,R,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(mx,my,R-4,0,TAU);c.fill();
  for(let i=0;i<=10;i++){const a=Math.PI*.75+i*Math.PI*1.5/10;line(c,[[mx+Math.cos(a)*(R-8),my+Math.sin(a)*(R-8)],[mx+Math.cos(a)*(R-5),my+Math.sin(a)*(R-5)]],'#111',.6)}line(c,[[mx,my],[mx+Math.cos(-.6)*(R-7),my+Math.sin(-.6)*(R-7)]],'#dc2626',1.2);c.fillStyle='#111';c.font='800 5px Inter';c.fillText(u('kPa'),mx-5,my+10);
  const tx=262;c.fillStyle='rgba(255,255,255,.9)';rr(c,tx,TY-110,8,80,4);c.fill();c.fillStyle='#dc2626';c.fillRect(tx+3,TY-74,2,44);c.beginPath();c.arc(tx+4,TY-30,5,0,TAU);c.fill();
},
cap(c){ // condensator plan, capacimetru
  const x=120;c.fillStyle='#374151';rr(c,x-20,TY-8,120,8,2);c.fill();shadow(c,x+40,64);
  [[x,COPPER],[x+70,COPPER]].forEach(([px])=>{c.fillStyle=metalG(c,px,0,px+8,0);rr(c,px,TY-96,8,88,2);c.fill();c.fillStyle='rgba(0,0,0,.2)';c.fillRect(px+8,TY-94,2,86)});
  c.strokeStyle='rgba(29,95,208,.5)';c.lineWidth=.7;for(let i=0;i<8;i++)line(c,[[x+10,TY-90+i*11],[x+70,TY-90+i*11]],'rgba(29,95,208,.45)',.7);
  c.fillStyle='#dc2626';c.font='800 12px Inter';c.fillText('+',x-12,TY-88);c.fillStyle='#1d4ed8';c.fillText('−',x+82,TY-88);
  c.fillStyle='#f06d1a';c.font='italic 800 11px KaTeX_Math,serif';c.fillText('d',x+36,TY-100);line(c,[[x+10,TY-104],[x+70,TY-104]],'#f06d1a',1);
  c.fillStyle=lg(c,0,TY-60,0,TY,[[0,'#facc15'],[1,'#a16207']]);rr(c,232,TY-58,52,58,6);c.fill();c.fillStyle='#0f172a';rr(c,238,TY-52,40,16,2);c.fill();c.fillStyle='#86efac';c.font='800 9px JetBrains Mono,monospace';c.fillText(u('47 pF'),240,TY-40);
  wire(c,[[x+4,TY-96],[x+4,TY-110],[256,TY-110],[256,TY-58]],'#dc2626');wire(c,[[x+74,TY-30],[220,TY-30],[240,TY-20]],'#111827');
},
wave(c){ // laser, rețea de difracție, ecran cu maxime
  c.fillStyle='#1f2937';rr(c,26,TY-58,46,16,3);c.fill();c.fillStyle='#ef4444';c.beginPath();c.arc(72,TY-50,2.5,0,TAU);c.fill();shadow(c,50,26);c.fillStyle='#374151';c.fillRect(46,TY-42,4,42);
  c.fillStyle='#374151';c.fillRect(128,TY-36,4,36);c.fillStyle='rgba(200,230,255,.6)';rr(c,122,TY-74,16,40,2);c.fill();c.strokeStyle='#64748b';c.stroke();for(let i=0;i<10;i++)line(c,[[124,TY-72+i*4],[136,TY-72+i*4]],'#334155',.4);
  [[0,1],[1,.6],[-1,.6],[2,.3],[-2,.3]].forEach(([k,a])=>{[[6,.1],[2.2,.35],[1,1]].forEach(([lw,al])=>line(c,[[130,TY-54],[276,TY-54+k*26]],`rgba(239,68,68,${a*al})`,lw))});
  line(c,[[72,TY-50],[122,TY-54]],'rgba(239,68,68,1)',1.2);
  c.fillStyle='#0f172a';rr(c,276,TY-120,14,120,2);c.fill();[[0,1],[1,.7],[-1,.7],[2,.4],[-2,.4]].forEach(([k,a])=>{c.fillStyle=rg(c,283,TY-54+k*26,1,7,[[0,`rgba(255,80,80,${a})`],[1,'rgba(255,80,80,0)']]);c.beginPath();c.arc(283,TY-54+k*26,7,0,TAU);c.fill()});
},
tracks(c){ // fotografie cu urme în cameră
  c.fillStyle='#0b1220';rr(c,60,12,200,120,6);c.fill();c.strokeStyle='#94a3b8';c.lineWidth=3;c.stroke();
  const g=c.createRadialGradient(160,72,10,160,72,120);g.addColorStop(0,'rgba(60,80,110,.5)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(60,12,200,120);
  c.lineWidth=1.2;c.strokeStyle='rgba(230,240,255,.9)';[[80,120,160,40,40],[90,125,200,70,60],[100,128,130,20,90]].forEach(([x0,y0,cx,cy,r])=>{c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(cx,cy,x0+r*2,y0-r*.5);c.stroke()});
  c.beginPath();c.arc(190,80,24,.5,4.2);c.stroke();c.beginPath();c.arc(196,78,14,.5,4.4);c.stroke();
  c.fillStyle='rgba(255,255,255,.08)';c.fillRect(62,14,40,116);
  // riglă și raportor
  c.fillStyle='rgba(255,250,230,.92)';c.save();c.translate(196,TY-4);c.rotate(-.08);c.fillRect(0,-10,110,10);for(let i=0;i<22;i++)line(c,[[i*5,-10],[i*5,-6]],'#3b2f0f',.5);c.restore();
},
capil(c){ // tuburi capilare
  const vx=92,vw=136;shadow(c,vx+vw/2,72);c.fillStyle='rgba(225,242,248,.35)';rr(c,vx,TY-40,vw,40,[0,0,5,5]);c.fill();c.fillStyle='rgba(56,140,220,.55)';c.fillRect(vx+1,TY-28,vw-2,27);
  [[116,6,40],[146,4,62],[172,3,84],[196,2,104]].forEach(([x,w,h])=>{c.fillStyle='rgba(40,110,220,.75)';c.fillRect(x+1,TY-28-h,w,h+20);glassTube(c,x,TY-128,w+2,120,1)});
  glassTube(c,vx,TY-40,vw,40,5);
  const rx=242;c.fillStyle=lg(c,rx,0,rx+16,0,[[0,'#fff7e0'],[1,'#f2e2b5']]);c.fillRect(rx,TY-130,16,122);c.strokeStyle='#8a6d1f';c.strokeRect(rx,TY-130,16,122);for(let i=0;i<=24;i++)line(c,[[rx,TY-126+i*5],[rx+(i%2?4:8),TY-126+i*5]],'#3b2f0f',.6);
  c.fillStyle='#f06d1a';c.font='italic 800 11px KaTeX_Math,serif';c.fillText('h',270,TY-80);
}};
function draw(cv,key,dk,lang){LG=lang||'ro';const c=cv.getContext('2d'),W=cv.width,H=cv.height,k=W/320;c.setTransform(k,0,0,k,0,0);const Wl=320,Hl=H/k;c.clearRect(0,0,Wl,Hl);bench(c,Wl,Hl,dk);(S[key]||S.pend)(c);c.setTransform(1,0,0,1,0,0)}
return{draw,keys:Object.keys(S)};
})();
