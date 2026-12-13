/* Episode: كيف تتنفس السمكة؟ (fish do not split water molecules; they take oxygen gas dissolved in water. Water enters the mouth and flows over the gills, thin red filaments full of tiny blood vessels; dissolved oxygen diffuses into the blood and the water leaves through the gill openings at the sides. Out of water the gill filaments collapse and stick together, so the fish suffocates. Britannica: gill; NOAA). Design time 0..30. */
const FISH='#FF9F43',FISH2='#FFC46B',GILL='#E8473B',O2C='#7FE3FF',BLOODC='#D9304A',WAT='#1F6FB2';
window.HIGHLIGHT=[['سمكتك',FISH],['السمكة',FISH],['الموية',O2C],['موية',O2C],['تتنفس',SP],['أكسجين',O2C],['الأكسجين',O2C],['ذايب',O2C],['الغاز',O2C],['الخياشيم',GILL],['أمشاط',GILL],['حمراء',GILL],['دم',BLOODC],['للدم',BLOODC],['رئة',MU],['تختنق',RED],
 ['fish',FISH],['water',O2C],['breathe',SP],['breathes',SP],['oxygen',O2C],['Oxygen',O2C],['dissolved',O2C],['gas',O2C],['gills',GILL],['Gills',GILL],['red',GILL],['blood',BLOODC],['lungs',MU],['suffocates',RED]];

function waterBg(a=1,t=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.shadowColor='transparent';const g=X.createLinearGradient(0,410,0,1300);g.addColorStop(0,'#2F8FD8');g.addColorStop(1,'#0A2E55');X.fillStyle=g;rr(90,410,900,880,30);X.fill();X.restore();X.save();rr(90,410,900,880,30);X.clip();particles('bubble',110,420,970,1280,16,t,.5*a);X.restore()}
function fish(x,y,s,t,a=1,mouth=0,gillOpen=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s*T(-1,1),s);const w=Math.sin(t*6)*.15;
  X.save();X.translate(-200,0);X.rotate(w);X.beginPath();X.moveTo(0,0);X.lineTo(-120,-90);X.lineTo(-100,0);X.lineTo(-120,90);X.closePath();vfill(FISH2,-90,90);X.restore();
  X.beginPath();X.ellipse(0,0,230,120,0,0,7);vfill(FISH,-120,120);X.beginPath();X.moveTo(-40,-110);X.quadraticCurveTo(20,-190,90,-110);X.fillStyle=FISH2;X.fill();
  X.strokeStyle=shade(FISH,-.25);X.lineWidth=4;for(let i=0;i<6;i++){X.beginPath();X.arc(-120+i*40,0,50,-1,1);X.stroke()}
  X.beginPath();X.moveTo(110,-80);X.quadraticCurveTo(70+gillOpen*-20,0,110,80);X.lineWidth=8;X.strokeStyle=GILL;X.stroke();
  X.fillStyle='#F4F7FB';X.beginPath();X.arc(160,-35,24,0,7);X.fill();X.fillStyle='#0B1020';X.beginPath();X.arc(166,-35,11,0,7);X.fill();
  X.beginPath();X.ellipse(222,20,12+mouth*10,6+mouth*16,0,0,7);X.fillStyle='#7A2E1E';X.fill();shine(40,-60,70,12,1);X.restore()}
function o2(x,y,a=1,col=O2C){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.arc(x-8,y,9,0,7);X.arc(x+8,y,9,0,7);X.fillStyle=col;X.fill();X.restore()}
function h2o(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.beginPath();X.arc(0,0,50,0,7);rfill('#E8473B',0,0,50);[[-60,45],[60,45]].forEach(([u,v])=>{X.beginPath();X.arc(u,v,32,0,7);rfill('#F4F7FB',u,v,32)});X.restore();txt('H₂O'.replace('₂','2'),x,y+110*s,40,WH,900,'center',a)}
function comb(x,y,s,t,a=1,flow=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.fillStyle=shade(GILL,-.2);X.fillRect(-12,-200,24,400);
  for(let i=0;i<9;i++){const yy=-180+i*45;X.beginPath();X.rect(0,yy-12,280,24);vfill(GILL,yy-12,yy+12);X.strokeStyle=BLOODC;X.lineWidth=4;X.beginPath();X.moveTo(10,yy);for(let u=10;u<=270;u+=20)X.lineTo(u,yy+Math.sin(u*.1+t*4)*3);X.stroke()}X.restore()}

function S1(t){ // hook: fish never splits water 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  waterBg(1,t);fish(540+Math.sin(t)*30,1000,1.0,t,eo(seg(t,.1,.5)));
  const m=back(seg(t,.4,.8));h2o(540,600,m,m>0?1:0);const x=back(seg(t,1.6,2.0));if(x>0){X.save();X.translate(540,640);X.scale(x,x);X.strokeStyle=RED;X.lineWidth=16;X.lineCap='round';X.beginPath();X.moveTo(-110,-110);X.lineTo(110,110);X.moveTo(110,-110);X.lineTo(-110,110);X.stroke();X.restore()}
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(T(220,860),460);X.scale(q*(1+.06*Math.sin(t*8)),q);stroked('?',0,0,140,SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // dissolved oxygen, tiny bits, like gas in soda 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • أكسجين ذايب','1 • Dissolved oxygen'),O2C,1);waterBg(1,t);
  const d=seg(t,4.4,5.2);for(let i=0;i<26;i++)o2(130+rnd(i+11)*820+Math.sin(t+i)*14,450+rnd(i+70)*800+Math.cos(t*.8+i)*12,d*(.6+.4*Math.sin(t*3+i)));
  const z=seg(t,6.4,6.8);if(z>0){X.save();X.translate(540,780);const r=back(z);X.scale(r,r);X.beginPath();X.arc(0,0,150,0,7);X.fillStyle='rgba(10,20,40,.7)';X.fill();X.strokeStyle=WH;X.lineWidth=6;X.stroke();X.restore();o2(540,780,z,O2C);txt('O₂'.replace('₂','2'),540,850,44,O2C,900,'center',z)}
  const s=seg(t,8.4,8.8);if(s>0){X.save();X.globalAlpha*=s;X.translate(T(820,260),1100);X.beginPath();X.rect(-70,-150,140,250);vfill('rgba(255,255,255,.55)',-150,100);X.beginPath();X.rect(-60,-110,120,200);vfill('#8C3A1E',-110,90);X.restore();for(let i=0;i<8;i++){const f=(t*.8+i/8)%1;o2(T(820,260)-40+(i%4)*25,lerp(1180,980,f),s*(1-f),'#fff')}}
  X.restore()}
function S3(t){ // fish takes water in its mouth and passes it over the gills (combs) 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • الخياشيم','2 • The gills'),GILL,1);waterBg(1,t);
  const m=.5+.5*Math.sin(t*5);fish(540,760,1.15,t,1,m,m);
  const w=seg(t,10.6,11.0);if(w>0){const mx=540+T(-260,260),gx=540+T(-110,110);for(let i=0;i<5;i++){const f=(t*.8+i/5)%1;o2(lerp(mx+T(-120,120),gx,f),760+Math.sin(f*6+i)*20,w)}arrow(mx+T(-200,200),760,mx+T(-60,60),760,O2C,10,w)}
  const z=seg(t,14.6,15.2);if(z>0){X.save();X.globalAlpha*=z;X.beginPath();X.arc(540,1110,150,0,7);X.fillStyle='rgba(10,20,40,.85)';X.fill();X.clip();comb(470,1110,.45,t,1);X.restore();X.save();X.globalAlpha*=z;X.strokeStyle=WH;X.lineWidth=6;X.beginPath();X.arc(540,1110,150,0,7);X.stroke();X.restore()}
  X.restore()}
function S4(t){ // packed with tiny blood vessels; oxygen into blood; water out the sides 17.0–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • للدم','3 • Into the blood'),BLOODC,1);waterBg(1,t);comb(T(380,420),850,1.2,t,1);
  const k=seg(t,18.8,20.8);for(let i=0;i<14;i++){const f=((t*.5+i/14)%1);const y=634+(i%9)*54;const x=lerp(T(140,940),T(560,520),f);o2(x,y,1,f>.8?BLOODC:O2C)}
  const o=seg(t,20.8,21.2);if(o>0){arrow(540,1200,T(150,930),1200,O2C,12,o);txt(T('الموية تطلع','Water exits'),540,1260,44,O2C,900,'center',o)}
  if(k>0)stroked(T('أكسجين ← دم','Oxygen → blood'),540,470,54,WH,'center',k,9);
  X.restore()}
function S5(t){ // no lungs; out of water gills collapse, it suffocates 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • برا الموية','4 • Out of water'),RED,1);
  const out=seg(t,25.0,25.4);if(out<1)waterBg(1-out,t);
  X.save();X.globalAlpha*=out;X.beginPath();X.rect(90,1100,900,180);vfill('#C9A27A',1100,1280);X.restore();
  fish(540,lerp(760,1040,eio(out)),1.0,t*(1+out*2),1,out,0);
  if(out>0){X.save();X.translate(540,1040);X.rotate(Math.sin(t*14)*.1*out);X.restore();stroked(T('تختنق!','Suffocates!'),540,600,76,RED,'center',seg(t,25.3,25.7),10)}
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);waterBg(1,t);fish(540,880,1.05,t,1,.5+.5*Math.sin(t*5),0);for(let i=0;i<12;i++)o2(130+rnd(i+5)*820,420+rnd(i+30)*800,.8);
  stroked(T('أكسجين ذايب!','Dissolved oxygen!'),540,520,T(84,72),O2C,'center',seg(t,27.1,27.5),12);
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1200);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1202,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);waterBg(1,1);fish(540,880,1.15,1,1,.6,0);for(let i=0;i<12;i++)o2(130+rnd(i+5)*820,420+rnd(i+30)*800,.8);stroked(T('بدون رئة!','No lungs!'),540,420,T(124,108),O2C,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
