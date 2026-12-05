/* Episode: لماذا تطير الطائرات على ارتفاع ١٠ كم تقريبًا؟ (air thins with height, ~4x less dense at 10 km; thick air = more drag = more fuel; thin air = less drag, less fuel; engines still need air so it doesn't climb much higher). Design time 0..30. */
const SKYL='#4FB3FF',AIRD='#BFE6FF',FUEL='#FFB020',DRAG='#FF4D4D',PLN='#E8EEF6',WATR='#3FA9F5';
window.HIGHLIGHT=[['طائرتك',PLN],['الطائرة',PLN],['١٠',SP],['خفي',SP],['السر',SP],['الهواء',AIRD],['أخف',AIRD],['الخفيف',AIRD],['الكثيف',DRAG],['يقاوم',DRAG],['مقاومة',DRAG],['الماء',WATR],['وقودًا',FUEL],['بوقود',FUEL],['الوقود',FUEL],['محركاتها',PLN],
 ['plane',PLN],['10',SP],['hidden',SP],['secret',SP],['air',AIRD],['thinner',AIRD],['Thin',AIRD],['Thick',DRAG],['drag',DRAG],['water',WATR],['fuel',FUEL],['engines',PLN]];

/* altitude column: y=1220 (ground) to y=420 (12 km) */
const yAlt=k=>lerp(1220,420,k/12);
function column(a=1,t=0){if(a<=0)return;X.save();X.globalAlpha*=a;const g=X.createLinearGradient(0,420,0,1220);g.addColorStop(0,'#0B1A3A');g.addColorStop(1,'#2F6FB0');X.fillStyle=g;rr(150,400,780,840,30);X.fill();
  X.beginPath();X.rect(150,400,780,840);X.clip();for(let i=0;i<220;i++){const k=Math.pow(rnd(i+3),2.2)*12;const y=yAlt(k);const x=170+rnd(i+11)*740+Math.sin(t+i)*4;X.beginPath();X.arc(x,y,4,0,7);X.fillStyle='rgba(191,230,255,.75)';X.fill()}X.restore();
  X.save();X.globalAlpha*=a;X.strokeStyle='rgba(255,255,255,.5)';X.lineWidth=3;for(let k=0;k<=12;k+=2){const y=yAlt(k);X.beginPath();X.moveTo(T(900,150),y);X.lineTo(T(930,180),y);X.stroke()}X.restore();
  for(let k=0;k<=12;k+=2)txt(T(AR(k)+' كم',k+' km'),T(860,230),yAlt(k),30,MU,800,'center',a)}
function plane(x,y,s,rot,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(rot);X.scale(s*T(-1,1),s);X.fillStyle=PLN;rr(-150,-20,300,40,20);X.fill();
  X.beginPath();X.moveTo(-10,0);X.lineTo(-70,-100);X.lineTo(-30,-100);X.lineTo(50,0);X.closePath();X.fill();X.beginPath();X.moveTo(-10,0);X.lineTo(-70,100);X.lineTo(-30,100);X.lineTo(50,0);X.closePath();X.fill();
  X.beginPath();X.moveTo(-150,0);X.lineTo(-180,-55);X.lineTo(-150,-55);X.lineTo(-110,0);X.closePath();X.fill();X.fillStyle=SKYL;for(let i=0;i<5;i++){X.beginPath();X.arc(70-i*30,-6,5,0,7);X.fill()}X.restore()}
function gauge(x,y,v,lab,col,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;rr(x-40,y-150,80,300,20);X.fillStyle='rgba(255,255,255,.12)';X.fill();const h=280*v;rr(x-30,y+140-h,60,h,14);X.fillStyle=col;X.fill();X.restore();txt(lab,x,y+190,40,col,900,'center',a)}
function runner(x,y,s,t,a=1,lean=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s*T(-1,1),s);X.rotate(lean);X.strokeStyle='#E9B48A';X.lineWidth=16;X.lineCap='round';
  X.beginPath();X.arc(0,-150,30,0,7);X.fillStyle='#E9B48A';X.fill();X.beginPath();X.moveTo(0,-115);X.lineTo(-10,-20);X.stroke();const sw=Math.sin(t*6)*.6;
  X.beginPath();X.moveTo(-10,-20);X.lineTo(-10+Math.sin(sw)*60,60);X.moveTo(-10,-20);X.lineTo(-10-Math.sin(sw)*60,60);X.moveTo(0,-95);X.lineTo(Math.sin(-sw)*55,-40);X.moveTo(0,-95);X.lineTo(Math.sin(sw)*55,-40);X.stroke();X.restore()}

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  column(eo(seg(t,0,.4)),t);const k=lerp(0,10,eio(seg(t,.3,2.2)));plane(540,yAlt(k),.8,T(.25,-.25)*(1-seg(t,2.0,2.4)),1);
  if(k>9){X.save();X.globalAlpha*=seg(t,2.0,2.3);X.setLineDash([12,10]);X.strokeStyle=SP;X.lineWidth=4;X.beginPath();X.moveTo(160,yAlt(10));X.lineTo(920,yAlt(10));X.stroke();X.restore()}
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(T(330,750),yAlt(10)+150);X.scale(q*(1+.06*Math.sin(t*8)),q);stroked('?',0,0,140,SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // air thins with height; ~4x thinner at 10 km 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • الهواء يخفّ','1 • Air thins out'),AIRD,1);
  column(1,t);
  const z=seg(t,4.6,5.0);if(z>0){X.save();X.globalAlpha*=z;X.strokeStyle=SP;X.lineWidth=5;rr(330,yAlt(1)-60,180,120,20);X.stroke();rr(330,yAlt(10)-60,180,120,20);X.stroke();X.restore()}
  const f=seg(t,8.4,8.8);if(f>0){stroked(T('أخف ×٤','4× thinner'),640,yAlt(10),64,SP,'center',f,10);stroked(T('كثيف','Dense'),640,yAlt(1),56,DRAG,'center',f,9)}
  X.restore()}
function S3(t){ // thick air resists, like running in water -> more fuel 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • الهواء الكثيف','2 • Thick air'),DRAG,1);
  const p1=seg(t,10.6,11.0)*(1-seg(t,12.4,12.7));if(p1>0){plane(540,760,1,0,p1);for(let i=0;i<6;i++){const ph=(t*1.2+i/6)%1;arrow(T(160,920)+T(1,-1)*ph*120,640+i*50,T(300,780)+T(1,-1)*ph*120,640+i*50,DRAG,7,p1*(1-ph))}}
  const r=seg(t,12.6,13.0)*(1-seg(t,14.4,14.7));if(r>0){X.save();X.globalAlpha*=r*.7;X.fillStyle=WATR;X.fillRect(150,820,780,300);X.restore();runner(540,900,1.1,t*.4,r,T(.25,-.25));
    for(let i=0;i<4;i++){const ph=(t+i/4)%1;arrow(T(180,900)+T(1,-1)*ph*100,860+i*50,T(300,780)+T(1,-1)*ph*100,860+i*50,WH,6,r*(1-ph))}}
  const fu=seg(t,14.6,15.0);if(fu>0){gauge(540,820,lerp(1,.2,eio(seg(t,14.8,16.4))),T('الوقود','Fuel'),FUEL,fu);stroked(T('يحترق بسرعة!','Burns fast!'),540,520,62,DRAG,'center',fu,10)}
  X.restore()}
function S4(t){ // thin air = less drag, less fuel 17.0–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • الهواء الخفيف','3 • Thin air'),AIRD,1);
  const L=T(760,320),R=T(320,760);
  X.save();X.globalAlpha*=.9;rr(L-180,470,360,560,30);X.fillStyle='#2F6FB0';X.fill();rr(R-180,470,360,560,30);X.fillStyle='#0B1A3A';X.fill();X.restore();
  for(let i=0;i<40;i++){X.save();X.globalAlpha*=.7;X.beginPath();X.arc(L-160+rnd(i)*320,490+rnd(i+5)*520,4,0,7);X.fillStyle=AIRD;X.fill();X.restore()}
  for(let i=0;i<10;i++){X.save();X.globalAlpha*=.7;X.beginPath();X.arc(R-160+rnd(i+40)*320,490+rnd(i+45)*520,4,0,7);X.fillStyle=AIRD;X.fill();X.restore()}
  plane(L,700,.6,0,1);plane(R,700,.6,0,1);txt(T('١ كم','1 km'),L,1000,44,MU,900,'center',1);txt(T('١٠ كم','10 km'),R,1000,44,SP,900,'center',1);
  const g=seg(t,18.8,19.2);if(g>0){gauge(L-60,1150,0,'',FUEL,0);txt(T('وقود أكثر','More fuel'),L,1090,44,DRAG,900,'center',g);txt(T('وقود أقل','Less fuel'),R,1090,44,D,900,'center',g);
    arrow(R-60,800,R+T(-140,140),800,D,10,g*(.6+.4*Math.sin(t*6)))}
  const s=back(seg(t,20.8,21.2));if(s>0){X.save();X.translate(540,1220);X.scale(s,s);stroked(T('هذا هو السر!','That\'s the secret!'),0,0,64,SP,'center',1,10);X.restore()}
  X.restore()}
function S5(t){ // engines still need air: not much higher 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • ليس أعلى بكثير','4 • Not much higher'),PLN,1);
  column(1,t);const up=eio(seg(t,23.2,24.6));const k=lerp(10,11.4,up)-eio(seg(t,25.0,26.2))*1.4;plane(540,yAlt(k),.7,0,1);
  const w=seg(t,24.4,24.8)*(1-seg(t,25.6,26.0));if(w>0){X.save();X.globalAlpha*=w*(.5+.5*Math.sin(t*12));stroked('!',T(380,700),yAlt(11.4),90,DRAG,'center',1,10);X.restore()}
  const e=seg(t,25.0,25.4);if(e>0)stroked(T('المحرك يحتاج هواء','Engines need air'),540,yAlt(6),56,PLN,'center',e,9);
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);
  column(1,t);plane(540,yAlt(10),.8,0,1);gauge(T(330,750),yAlt(4),.9,T('وقود','Fuel'),FUEL,seg(t,27.0,27.3));
  stroked(T('توفير الوقود!','Saving fuel!'),540,yAlt(7.5),T(80,76),SP,'center',seg(t,27.1,27.5),12);
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1270);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1272,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);column(1,1);plane(540,yAlt(10),.9,0,1);gauge(T(330,750),yAlt(4),.9,T('وقود','Fuel'),FUEL,1);stroked(T('السبب الخفي','The hidden reason'),540,300,T(110,90),SP,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
