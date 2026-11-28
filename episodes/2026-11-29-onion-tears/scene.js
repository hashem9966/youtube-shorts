/* Episode: لماذا يُدمّع البصل العين؟ (cutting mixes sulfur compounds + enzyme -> volatile irritant gas -> tears). Scene functions take DESIGN time t (0..30). */
const ONI='#C77DFF',ONI2='#8E44AD',SKIN='#E8C07D',SUL='#FFE45C',ENZ='#22C3A6',GAS='rgba(190,140,255,.75)',TEAR='#6FC3FF',BOARD='#B07A4A',BLADE='#D8DEE8';
window.HIGHLIGHT=[['البصلة',ONI],['البصل',ONI],['عيناك',TEAR],['عينيك',TEAR],['العين',TEAR],['الدموع',TEAR],['بدموعك',TEAR],['كبريت',SUL],['إنزيمات',ENZ],['غاز',ONI],['السكين',BLADE],['دفاع',G],['أعصاب',RED],['يهيّج',RED],
 ['onion',ONI],['onions',ONI],['eyes',TEAR],['tears',TEAR],['sulfur',SUL],['enzymes',ENZ],['gas',ONI],['knife',BLADE],['defense',G],['nerves',RED],['irritates',RED]];

function onion(x,y,s,a=1,cut=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);
  X.beginPath();X.moveTo(0,-150);X.bezierCurveTo(30,-110,130,-80,130,10);X.bezierCurveTo(130,100,60,130,0,130);X.bezierCurveTo(-60,130,-130,100,-130,10);X.bezierCurveTo(-130,-80,-30,-110,0,-150);X.closePath();
  const g=X.createRadialGradient(-30,-20,10,0,0,150);g.addColorStop(0,ONI);g.addColorStop(1,ONI2);X.fillStyle=g;X.fill();
  X.strokeStyle='rgba(255,255,255,.25)';X.lineWidth=4;[-60,0,60].forEach(o=>{X.beginPath();X.moveTo(0,-140);X.quadraticCurveTo(o*1.6,0,o*.4,128);X.stroke()});
  X.strokeStyle=SKIN;X.lineWidth=6;X.lineCap='round';X.beginPath();X.moveTo(0,-150);X.lineTo(-8,-185);X.moveTo(0,-150);X.lineTo(10,-180);X.stroke();
  if(cut>0){X.fillStyle='#F3E6FF';rr(-4,-130,8,250*cut,4);X.fill()}X.restore()}
function eyeBig(x,y,s,a=1,red=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.beginPath();X.moveTo(-120,0);X.quadraticCurveTo(0,-95,120,0);X.quadraticCurveTo(0,95,-120,0);X.closePath();
  X.fillStyle=red>0?`rgb(255,${Math.round(255-60*red)},${Math.round(255-60*red)})`:'#fff';X.fill();X.lineWidth=6;X.strokeStyle='rgba(255,255,255,.8)';X.stroke();
  X.beginPath();X.arc(0,0,44,0,7);X.fillStyle='#3B7DD8';X.fill();X.beginPath();X.arc(0,0,20,0,7);X.fillStyle='#0b1020';X.fill();X.beginPath();X.arc(-12,-14,9,0,7);X.fillStyle='#fff';X.fill();X.restore()}
function knife(x,y,s,rot,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(rot);X.scale(s,s);X.beginPath();X.moveTo(0,0);X.lineTo(260,0);X.lineTo(260,-20);X.quadraticCurveTo(120,-70,0,-60);X.closePath();X.fillStyle=BLADE;X.fill();
  rr(-150,-50,150,46,14);X.fillStyle='#3A2A20';X.fill();X.restore()}
function sulfur(x,y,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,14,0,7);X.fillStyle=SUL;X.fill();X.restore()}
function enzyme(x,y,r,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(r);X.fillStyle=ENZ;X.beginPath();X.arc(0,0,22,.6,Math.PI*2-.6);X.lineTo(0,0);X.closePath();X.fill();X.restore()}
function gasPuff(x,y,r,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.fillStyle=GAS;[[0,0,1],[-.7,.2,.7],[.7,.25,.75],[0,-.5,.65]].forEach(c=>{X.beginPath();X.arc(x+c[0]*r,y+c[1]*r,r*c[2],0,7);X.fill()});X.restore()}
function tearDrop(x,y,s,a=1){drop(x,y,s,TEAR)}
function cellBox(x,y,w,h,a=1,broken=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.strokeStyle='rgba(255,255,255,.7)';X.lineWidth=6;X.setLineDash(broken>0?[30,30*broken]:[]);rr(x,y,w,h,26);X.stroke();X.setLineDash([]);X.restore()}

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  const ti=eo(seg(t,0,.5));X.save();X.translate(0,lerp(-60,0,ti));X.globalAlpha*=ti;stroked(T('البصل يهاجم!','The onion strikes!'),540,340,T(104,92),ONI,'center',1,12);X.restore();
  X.save();X.fillStyle=BOARD;rr(150,1110,780,70,20);X.fill();X.restore();
  onion(400,960,1,eo(seg(t,.1,.6)),seg(t,.6,1.2));knife(560,830+Math.sin(t*10)*10*seg(t,.4,1.2)*(1-seg(t,1.2,1.4)),.8,.15,seg(t,.3,.6)*(1-seg(t,1.6,2.0)));
  const g=seg(t,1.0,1.4);for(let i=0;i<4;i++){const ph=(t*.5+i/4)%1;gasPuff(lerp(420,760,ph),lerp(820,540,ph),30+ph*20,g*(1-ph*.6))}
  eyeBig(780,560,.8,seg(t,1.6,2.0),seg(t,1.8,2.8));
  const td=seg(t,2.2,2.5);if(td>0){const ph=(t*1.2)%1;tearDrop(860,620+ph*160,.4*td)}
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(250,560);X.scale(q*(1+.06*Math.sin(t*8)),q);stroked('?',0,0,170,SP,'center',1,14);X.restore()}
  X.restore();
}
function S2(t){ // two things kept apart, then the knife 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • داخل الخلية','1 • Inside a cell'),ENZ,1);
  const z=eo(seg(t,4.4,5.0));cellBox(150,480,780,620,z);
  X.save();X.globalAlpha*=z;X.strokeStyle='rgba(255,255,255,.45)';X.lineWidth=5;X.beginPath();X.moveTo(540,500);X.lineTo(540,1080);X.stroke();X.restore();
  const sa=seg(t,6.6,7.0);for(let i=0;i<12;i++)sulfur(200+rnd(i+1)*300+Math.sin(t*2+i)*8,540+rnd(i+11)*500+Math.cos(t*2+i)*8,Math.max(z*.4,sa));
  for(let i=0;i<8;i++)enzyme(600+rnd(i+21)*290+Math.sin(t*2+i)*8,560+rnd(i+31)*480,t+i,Math.max(z*.4,sa));
  txt(T('كبريت','Sulfur'),345,1150,44,SUL,900,'center',sa);txt(T('إنزيم','Enzyme'),735,1150,44,ENZ,900,'center',sa);
  const k=seg(t,8.4,8.8);if(k>0){const kx=lerp(980,560,eo(seg(t,8.4,9.6)));knife(kx,620,1,1.45,k)}
  X.restore();
}
function S3(t){ // cells break, mix, gas forms, floats to eyes 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • غاز يطير','2 • A gas takes off'),ONI,1);
  const br=seg(t,10.6,11.2);cellBox(150,700,780,480,1-br*.6,br);
  const mix=eio(seg(t,10.8,12.6));
  for(let i=0;i<12;i++){const x0=200+rnd(i+1)*300,x1=360+rnd(i+41)*360;sulfur(lerp(x0,x1,mix)+Math.sin(t*4+i)*10,760+rnd(i+11)*360,1-seg(t,13.0,14.0))}
  for(let i=0;i<8;i++){const x0=600+rnd(i+21)*290,x1=380+rnd(i+51)*340;enzyme(lerp(x0,x1,mix),780+rnd(i+31)*340,t*2+i,1-seg(t,13.0,14.0))}
  const gs=seg(t,12.8,13.4);for(let i=0;i<7;i++){const ph=(t*.35+i/7)%1;const rise=seg(t,14.6,15.0);
    gasPuff(lerp(380+i*50,lerp(540,760,rise),ph*rise)+Math.sin(t*2+i)*14,lerp(900,lerp(700,480,rise),ph),26+ph*14,gs*(1-ph*.5))}
  if(gs>0)txt(T('غاز','Gas'),540,640,48,ONI,900,'center',gs*(1-seg(t,14.6,15.0)));
  eyeBig(780,460,.6,seg(t,14.6,15.2),0);
  X.restore();
}
function S4(t){ // irritates nerves -> tears wash it away 16.8–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • العين تدافع','3 • Your eye fights back'),TEAR,1);
  const red=seg(t,17.4,19.0);eyeBig(540,760,1.6,1,red);
  for(let i=0;i<6;i++){const ph=(t*.4+i/6)%1;gasPuff(lerp(160,420,ph),lerp(560,700,ph)+i*20,24,(1-seg(t,21.6,22.6))*(1-ph*.5))}
  const nv=seg(t,17.2,17.6)*(1-seg(t,19.6,20.0));if(nv>0){bolt(330,560,1.2,RED,nv*(.6+.4*Math.sin(t*20)));bolt(760,560,1.0,RED,nv*(.6+.4*Math.cos(t*20)))}
  if(nv>0)txt(T('أعصاب منزعجة','Irritated nerves'),540,480,44,RED,900,'center',nv);
  const tr=seg(t,19.2,19.6);if(tr>0){for(let i=0;i<4;i++){const ph=(t*.9+i/4)%1;tearDrop(lerp(400,680,i/3),900+ph*260,.55*tr)}
    txt(T('دموع','Tears'),540,1240,48,TEAR,900,'center',tr)}
  const wa=seg(t,21.0,21.4);if(wa>0){X.save();X.globalAlpha*=wa*.5;X.fillStyle=TEAR;rr(170,700,740,110,55);X.fill();X.restore();arrow(300,755,160,755,WH,8,wa)}
  X.restore();
}
function S5(t){ // defense against animals 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • سلاح دفاع','4 • A defense weapon'),G,1);
  onion(540,900,1.1,1,0);
  const sh=back(seg(t,23.2,23.6));if(sh>0){X.save();X.globalAlpha*=sh*.8;X.strokeStyle=G;X.lineWidth=10;X.beginPath();X.arc(540,890,230*sh,Math.PI*1.1,Math.PI*1.9);X.stroke();X.restore()}
  // a small critter approaching, then retreating from the gas
  const app=eio(seg(t,25.0,25.8)),ret=eio(seg(t,26.0,26.7));const cx=lerp(180,300,app)-ret*140;
  X.save();X.translate(cx,1060);X.fillStyle='#B9A38A';X.beginPath();X.ellipse(0,0,70,44,0,0,7);X.fill();X.beginPath();X.arc(60,-30,30,0,7);X.fill();X.beginPath();X.ellipse(70,-72,10,28,.2,0,7);X.fill();
  X.fillStyle='#0b1020';X.beginPath();X.arc(72,-34,5,0,7);X.fill();X.restore();
  const gp=seg(t,25.6,26.0);for(let i=0;i<4;i++)gasPuff(420-i*40,960-i*40,34,gp*(1-i*.15));
  txt(T('غاز الدفاع','Defense gas'),810,640,44,ONI,900,'center',seg(t,23.6,24.0));
  X.restore();
}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);
  const r1=back(seg(t,26.9,27.4));if(r1>0){X.save();X.translate(300,820);X.scale(r1,r1);onion(0,0,.9,1,1);X.restore();txt(T('قطع = غاز','Cut = gas'),300,1020,46,ONI,900,'center',r1)}
  arrow(460,820,620,820,WH,10,seg(t,27.3,27.6));
  const r2=back(seg(t,27.5,28.0));if(r2>0){X.save();X.translate(790,800);X.scale(r2,r2);eyeBig(0,0,.9,1,.6);X.restore();tearDrop(850,880+((t*1.2)%1)*100,.45*r2);txt(T('غاز = دموع','Gas = tears'),790,1020,46,TEAR,900,'center',r2)}
  const f=back(seg(t,28.8,29.2));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1180);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1182,44,WH,900,'center',f)}
  X.restore();
}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);X.save();X.fillStyle=BOARD;rr(150,1130,780,70,20);X.fill();X.restore();onion(380,960,1.2,1,1);
  for(let i=0;i<4;i++)gasPuff(480+i*80,820-i*90,40,1-i*.1);eyeBig(780,560,.9,1,.6);tearDrop(870,690,.5);
  stroked(T('هجوم بالغاز!','Gas attack!'),540,340,T(116,110),ONI,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
