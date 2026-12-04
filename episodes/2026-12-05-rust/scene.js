/* Episode: لماذا يصدأ الحديد والذهب لا؟ (iron + oxygen + water -> red iron oxide; rust flakes off exposing fresh iron; gold is unreactive, oxygen doesn't bond; Tutankhamun's mask still shines after 3,000+ years). Design time 0..30. */
const IRON='#9AA6B8',RUST='#B5532B',GOLD='#FFC93C',OXY='#FF4D4D',WAT='#5FB8F5',CARB='#7FA7D8';
window.HIGHLIGHT=[['تصدأ',RUST],['يصدأ',RUST],['الصدأ',RUST],['الأحمر',RUST],['الحديد',IRON],['حديدًا',IRON],['الذهب',GOLD],['والذهب',GOLD],['الأكسجين',OXY],['والأكسجين',OXY],['والماء',WAT],['خامل',GOLD],['يتقشر',RUST],['يتآكل',RUST],['٣٠٠٠',SP],['قناع',GOLD],['لامعًا',GOLD],['يرفض',GOLD],['يتفاعل',RUST],
 ['rusts',RUST],['Rust',RUST],['red',RUST],['iron',IRON],['gold',GOLD],['Gold',GOLD],['oxygen',OXY],['water',WAT],['lazy',GOLD],['flaky',RUST],['3,000',SP],['mask',GOLD],['shines',GOLD],['refuses',GOLD],['reacts',RUST]];

function goldBar(x,y,s,t,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.beginPath();X.moveTo(-150,60);X.lineTo(150,60);X.lineTo(110,-60);X.lineTo(-110,-60);X.closePath();
  const g=X.createLinearGradient(-150,-60,150,60);g.addColorStop(0,'#FFE58A');g.addColorStop(.5,GOLD);g.addColorStop(1,'#C98A12');X.fillStyle=g;X.fill();
  X.beginPath();X.moveTo(-110,-60);X.lineTo(110,-60);X.lineTo(90,-35);X.lineTo(-90,-35);X.closePath();X.fillStyle='rgba(255,255,255,.35)';X.fill();X.restore();
  const sp=(t*.7)%1;glow(x-60*s+sp*120*s,y-30*s,40*s,'rgba(255,255,255,.9)',a*(1-Math.abs(sp-.5)*2))}
function ironPlate(x,y,w,h,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;rr(x-w/2,y-h/2,w,h,14);const g=X.createLinearGradient(0,y-h/2,0,y+h/2);g.addColorStop(0,'#B8C2D0');g.addColorStop(1,'#6B7689');X.fillStyle=g;X.fill();X.restore()}
function rustPatch(x,y,r,a=1,seed=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();for(let i=0;i<=16;i++){const an=i/16*Math.PI*2;const rr2=r*(.75+.35*rnd(i+seed));X.lineTo(x+Math.cos(an)*rr2,y+Math.sin(an)*rr2)}X.closePath();X.fillStyle=RUST;X.fill();X.restore()}
function o2(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.fillStyle=OXY;X.beginPath();X.arc(x-14*s,y,18*s,0,7);X.fill();X.beginPath();X.arc(x+14*s,y,18*s,0,7);X.fill();X.restore()}
function drop(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.beginPath();X.moveTo(0,-30);X.bezierCurveTo(14,-12,22,0,22,10);X.arc(0,10,22,0,Math.PI);X.bezierCurveTo(-22,0,-14,-12,0,-30);X.fillStyle=WAT;X.fill();X.restore()}
function car(x,y,s,a=1,rust=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.fillStyle=CARB;rr(-190,-70,380,90,30);X.fill();X.beginPath();X.moveTo(-110,-70);X.lineTo(-60,-140);X.lineTo(80,-140);X.lineTo(130,-70);X.closePath();X.fill();
  X.fillStyle='rgba(200,230,255,.6)';X.beginPath();X.moveTo(-90,-74);X.lineTo(-52,-128);X.lineTo(72,-128);X.lineTo(110,-74);X.closePath();X.fill();X.restore();
  [[-120,-20,30],[60,-10,26],[150,-40,20],[-40,-40,18]].forEach(([u,v,r],i)=>rustPatch(x+u*s,y+v*s,r*s*rust,a,i*5));
  X.save();X.globalAlpha*=a;[-110,110].forEach(v=>{X.beginPath();X.arc(x+v*s,y+22*s,40*s,0,7);X.fillStyle='#0b0e14';X.fill()});X.restore()}
function mask(x,y,s,t,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);
  X.beginPath();X.moveTo(-170,-160);X.quadraticCurveTo(0,-260,170,-160);X.lineTo(200,160);X.lineTo(-200,160);X.closePath();X.save();X.clip();for(let i=-10;i<10;i++){X.fillStyle=i%2?'#1E4FA8':GOLD;X.fillRect(-220,i*34,440,17)}X.restore();
  X.beginPath();X.ellipse(0,-20,105,140,0,0,7);const g=X.createLinearGradient(-100,-150,100,120);g.addColorStop(0,'#FFE58A');g.addColorStop(1,'#C98A12');X.fillStyle=g;X.fill();
  X.fillStyle='#0B1020';[[-42,-50],[42,-50]].forEach(([u,v])=>{X.beginPath();X.ellipse(u,v,26,11,0,0,7);X.fill()});X.fillStyle='#1E4FA8';X.fillRect(-80,-82,60,8);X.fillRect(20,-82,60,8);
  X.fillStyle='#C98A12';rr(-12,-30,24,50,10);X.fill();X.fillStyle='#8C2F1A';rr(-30,50,60,12,6);X.fill();X.fillStyle='#1E4FA8';rr(-20,115,40,80,10);X.fill();X.restore();
  const sp=(t*.6)%1;glow(x-60*s+sp*120*s,y-80*s,50*s,'rgba(255,255,255,.8)',a*(1-Math.abs(sp-.5)*2))}
function plus(x,y,a){txt('+',x,y,90,WH,900,'center',a)}

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  car(T(720,360),700,1.05,eo(seg(t,0,.5)),eio(seg(t,.4,1.5)));
  goldBar(T(360,720),1050,1.0,t,eo(seg(t,1.5,2.0)));
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(T(320,760),620);X.scale(q*(1+.06*Math.sin(t*8)),q);stroked('?',0,0,150,SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // iron + oxygen + water -> red iron oxide 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • ثلاثة مكونات','1 • Three ingredients'),RUST,1);
  const P=[T(820,260),540,T(260,820)];
  const i1=eo(seg(t,4.6,5.0)),i2=eo(seg(t,5.1,5.5)),i3=eo(seg(t,5.6,6.0));const hl=k=>1+.12*Math.max(0,Math.sin((t-6.4-k*.65)*Math.PI/.65))*(t>6.4+k*.65&&t<7.05+k*.65);
  ironPlate(P[0],650,180,120,i1);txt(T('حديد','Iron'),P[0],760,44,IRON,900,'center',i1);
  o2(P[1],650,1.6,i2);txt(T('أكسجين','Oxygen'),P[1],760,44,OXY,900,'center',i2);
  drop(P[2],660,1.8,i3);txt(T('ماء','Water'),P[2],760,44,WAT,900,'center',i3);
  plus((P[0]+P[1])/2,650,i2);plus((P[1]+P[2])/2,650,i3);
  const r=eo(seg(t,8.4,9.0));if(r>0){arrow(540,830,540,920,WH,9,r);rustPatch(540,1060,110*r,1,3);stroked(T('صدأ!','Rust!'),540,1060,64,WH,'center',r,9)}
  X.restore()}
function S3(t){ // flaky rust peels, exposing fresh iron 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • يتقشر ويأكل','2 • Peels and eats'),RUST,1);
  const cyc=seg(t,10.6,16.6);const thick=lerp(300,140,eio(cyc));
  ironPlate(540,1000-(300-thick)/2,640,thick,1);
  const ph=(t*.7)%1;const layer=Math.sin(ph*Math.PI);
  X.save();rr(220,1000-(300-thick)-thick/2-14,640,30,10);X.fillStyle=RUST;X.globalAlpha*=.4+.6*layer;X.fill();X.restore();
  const fl=seg(t,10.8,11.2);for(let i=0;i<8;i++){const f=(t*.5+i/8)%1;X.save();X.globalAlpha*=fl*(1-f);X.translate(250+i*80,lerp(800,520,f));X.rotate(f*4+i);X.fillStyle=RUST;X.fillRect(-18,-10,36,20);X.restore()}
  const nw=seg(t,12.6,13.0);if(nw>0){glow(540,960,140,'rgba(200,215,235,.5)',nw*(.5+.5*Math.sin(t*4)));txt(T('حديد جديد','Fresh iron'),540,1000-(300-thick)/2,48,'#0B1020',900,'center',nw)}
  const e=seg(t,14.6,15.0);if(e>0){arrow(T(860,220),600,T(860,220),760,RUST,10,e);stroked(T('يتآكل!','Eaten away!'),T(800,280),520,58,RUST,'center',e,9)}
  X.restore()}
function S4(t){ // gold is unreactive; oxygen bounces off 17.0–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • الذهب الخامل','3 • Lazy gold'),GOLD,1);
  goldBar(540,950,1.4,t,eo(seg(t,17.0,17.5)));
  const sh=seg(t,18.8,19.2);if(sh>0){X.save();X.globalAlpha*=sh*(.35+.25*Math.sin(t*5));X.strokeStyle=GOLD;X.lineWidth=8;X.beginPath();X.ellipse(540,950,280,170,0,0,7);X.stroke();X.restore()}
  const b=seg(t,20.8,21.2);for(let i=0;i<6;i++){const an=-Math.PI/2+(i-2.5)*.42;const ph=(t*.6+i/6)%1;const d=ph<.5?lerp(560,190,ph*2):lerp(190,560,(ph-.5)*2);
    o2(540+Math.cos(an)*d*1.3,950+Math.sin(an)*d,1.1,seg(t,18.8,19.0));if(ph>.47&&ph<.55)glow(540+Math.cos(an)*190*1.3,950+Math.sin(an)*190,40,'rgba(255,201,60,.9)',sh)}
  if(b>0)stroked(T('يرتد!','Bounces off!'),540,1220,66,GOLD,'center',b,9);
  X.restore()}
function S5(t){ // Tutankhamun's mask still shines 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • ذهب الفراعنة','4 • Pharaoh\'s gold'),GOLD,1);
  mask(540,820,1.15,t,eo(seg(t,23.2,23.8)));
  const n=Math.round(lerp(0,3000,eio(seg(t,25.0,26.4))));if(seg(t,25.0,25.2)>0)stroked(T('+'+AR(n)+' سنة','+'+n+' years'),540,1200,72,SP,'center',seg(t,25.0,25.3),10);
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);
  const IX=T(720,360),GX=T(360,720);
  ironPlate(IX,800,240,160,1);rustPatch(IX-40,780,60,1,2);rustPatch(IX+60,830,46,1,7);goldBar(GX,800,.9,t,1);
  txt(T('يتفاعل','Reacts'),IX,950,52,RUST,900,'center',seg(t,27.0,27.3));txt(T('يرفض','Refuses'),GX,950,52,GOLD,900,'center',seg(t,27.2,27.5));
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1130);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1132,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);const IX=T(720,360),GX=T(360,720);ironPlate(IX,820,260,170,1);rustPatch(IX-50,800,70,1,2);rustPatch(IX+60,850,50,1,7);goldBar(GX,820,1,1,1);stroked(T('لامع للأبد!','Shines forever!'),540,340,T(116,100),GOLD,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
