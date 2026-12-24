/* Episode: ليش الذرة تصير فشار؟ الجزء ٢ (payoff). Heat gelatinizes the kernel's starch into a hot gel with steam trapped inside; when the hull bursts (~180 °C) the sudden pressure drop lets the steam puff the gel into a foam that cools and sets in a moment into white crunchy popcorn. Unpopped kernels ('old maids') have a cracked/leaky hull or too little moisture, so not enough pressure builds. Sources: Wikipedia 'Popcorn', Purdue University (2020), Scientific American, NBC News (2005 Purdue study), Mental Floss. */
const GEL='#F7C35C',CORN='#F2B233',HULL='#C9831E',STARCH='#FFF1C9',PUFF='#FFF6DE',WAT='#5EC8FF',STEAM='#E8F1FA',PAN='#3A4352';
window.HIGHLIGHT=[['النشا',STARCH],['عجينة',GEL],['حارة',FL],['الرغوة',PUFF],['تبرد',WAT],['وتقسى',WAT],['الأبيض',PUFF],['الخفيف',PUFF],['مشقوقة',RED],['ناشفة',RED],['الباركود',SP],['٣٥',SP],['ثانية',SP],['السر',SP],['ماء',WAT],['١٤٪',WAT],['قشرة',HULL],['قوية',HULL],['تسخنها',FL],['بخار',STEAM],['الضغط',RED],['١٨٠',FL],['درجة',FL],['بوم',SP],['تنفجر',RED],['بيضا',PUFF],['ومنفوشة',PUFF],['اشترك',RED]];

function kernelBig(x,y,s,a=1,shake=0,t=0,hullW=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x+Math.sin(t*60)*shake*8,y);X.scale(s,s);groundShadow(0,190,150,.7);
  X.beginPath();X.moveTo(0,-170);X.bezierCurveTo(140,-160,150,60,60,160);X.quadraticCurveTo(0,200,-60,160);X.bezierCurveTo(-150,60,-140,-160,0,-170);X.closePath();rfill(CORN,-20,-40,190);
  X.lineWidth=10*hullW;X.strokeStyle=HULL;X.stroke();shine(-50,-90,20,50,1);
  X.beginPath();X.ellipse(0,140,40,22,0,0,7);X.fillStyle='#F7E3B0';X.fill();X.restore()}
function cutaway(x,y,s,t,a=1,water=1,steam=0,press=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x+Math.sin(t*70)*press*6,y);X.scale(s*(1+press*.06),s*(1+press*.06));
  const P=()=>{X.beginPath();X.moveTo(0,-170);X.bezierCurveTo(140,-160,150,60,60,160);X.quadraticCurveTo(0,200,-60,160);X.bezierCurveTo(-150,60,-140,-160,0,-170);X.closePath()};
  P();rfill(STARCH,-20,-40,190);X.save();P();X.clip();
  for(let i=0;i<14;i++){const px=(rnd(i)*2-1)*90,py=(rnd(i+7)*2-1)*130;const r=9+rnd(i+3)*7;
    if(water>0){X.save();X.globalAlpha*=water;X.beginPath();X.arc(px,py,r,0,7);rfill(WAT,px,py,r);X.restore()}
    if(steam>0){const dx=Math.sin(t*4+i)*24,dy=Math.cos(t*3+i)*24;X.save();X.globalAlpha*=steam*.8;X.beginPath();X.arc(px+dx,py+dy,r*1.8,0,7);X.fillStyle=STEAM;X.fill();X.restore()}}
  if(press>0)glow(0,0,180,'rgba(255,77,77,.45)',press);X.restore();
  P();X.lineWidth=16;X.strokeStyle=HULL;X.stroke();X.restore()}
function popped(x,y,s,a=1,rot=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(rot);X.scale(s,s);
  [[0,-40,62],[-56,-6,56],[56,0,58],[-26,40,52],[32,44,50],[0,4,60],[-6,-80,40]].forEach(c=>{X.beginPath();X.arc(c[0],c[1],c[2],0,7);rfill(PUFF,c[0]-10,c[1]-14,c[2])});
  X.beginPath();X.ellipse(10,70,26,14,.3,0,7);X.fillStyle=HULL;X.fill();X.restore()}
function panFire(t,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;flames(540,1250,420,t,.9);rr(150,1130,780,60,24);vfill(PAN,1130,1190);rr(930,1145,140,28,14);vfill('#22262E',1145,1173);shine(300,1145,80,6,1);X.restore()}
function gauge(x,y,r,v,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,r,0,7);rfill('#E9EEF5',x,y,r);X.lineWidth=10;X.strokeStyle='#8A97AE';X.stroke();
  for(let i=0;i<=10;i++){const an=Math.PI*.75+i/10*Math.PI*1.5;X.strokeStyle=i>7?RED:'#3B4A66';X.lineWidth=5;X.beginPath();X.moveTo(x+Math.cos(an)*r*.78,y+Math.sin(an)*r*.78);X.lineTo(x+Math.cos(an)*r*.92,y+Math.sin(an)*r*.92);X.stroke()}
  const an=Math.PI*.75+v*Math.PI*1.5;X.strokeStyle=RED;X.lineWidth=9;X.lineCap='round';X.beginPath();X.moveTo(x,y);X.lineTo(x+Math.cos(an)*r*.75,y+Math.sin(an)*r*.75);X.stroke();X.beginPath();X.arc(x,y,12,0,7);X.fillStyle='#22304A';X.fill();X.restore()}
function thermo(x,y,v,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;rr(x-26,y-260,52,300,26);vfill('#E9EEF5',y-260,y+40);X.beginPath();X.arc(x,y+60,46,0,7);rfill(RED,x,y+60,46);rr(x-12,y+20-v*270,24,v*270+30,12);X.fillStyle=RED;X.fill();X.restore()}

function starchIn(x,y,s,t,melt,steam,a=1,shake=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x+Math.sin(t*70)*shake*6,y);X.scale(s,s);
  const P=()=>{X.beginPath();X.moveTo(0,-170);X.bezierCurveTo(140,-160,150,60,60,160);X.quadraticCurveTo(0,200,-60,160);X.bezierCurveTo(-150,60,-140,-160,0,-170);X.closePath()};
  P();rfill(STARCH,-20,-40,190);X.save();P();X.clip();
  if(melt>0){X.save();X.globalAlpha*=melt;P();const g=X.createRadialGradient(-30,-50,10,0,0,200);g.addColorStop(0,'#FFE3A0');g.addColorStop(1,GEL);X.fillStyle=g;X.fill();X.restore()}
  for(let i=0;i<22;i++){const px=(rnd(i)*2-1)*95,py=(rnd(i+9)*2-1)*140;X.save();X.globalAlpha*=1-melt;hex(px,py,14);X.fillStyle='#FFF8E4';X.fill();X.strokeStyle='#E2CC94';X.lineWidth=3;X.stroke();X.restore()}
  if(steam>0)for(let i=0;i<10;i++){const px=(rnd(i+30)*2-1)*80+Math.sin(t*5+i)*10,py=(rnd(i+40)*2-1)*120;X.save();X.globalAlpha*=steam*.85;X.beginPath();X.arc(px,py,10+rnd(i)*10,0,7);X.fillStyle=STEAM;X.fill();X.restore()}
  X.restore();P();X.lineWidth=16;X.strokeStyle=HULL;X.stroke();X.restore()}
function hex(x,y,r){X.beginPath();for(let i=0;i<6;i++){const an=i/6*6.283;i?X.lineTo(x+Math.cos(an)*r,y+Math.sin(an)*r):X.moveTo(x+Math.cos(an)*r,y+Math.sin(an)*r)}X.closePath()}
function foam(x,y,k,t,a=1,cool=0){if(a<=0)return;X.save();X.globalAlpha*=a;
  for(let i=0;i<26;i++){const an=rnd(i)*6.283,rd=rnd(i+5)*220*k;const cx=x+Math.cos(an)*rd,cy=y+Math.sin(an)*rd*.9;const r=(26+rnd(i+2)*40)*k;
    X.beginPath();X.arc(cx,cy,r,0,7);rfill(cool>.5?PUFF:'#FFEFC4',cx-r*.3,cy-r*.3,r);X.save();X.globalAlpha*=.35*(1-cool);X.beginPath();X.arc(cx-r*.2,cy-r*.2,r*.45,0,7);X.fillStyle='#fff';X.fill();X.restore()}X.restore()}
function barcode(x,y,w,h,t,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;rr(x-w/2-30,y-h/2-30,w+60,h+90,16);X.fillStyle='#F4F7FB';X.fill();let px=x-w/2;for(let i=0;i<34;i++){const bw=3+Math.floor(rnd(i+3)*4)*3;if(i%2===0){X.fillStyle='#111';X.fillRect(px,y-h/2,bw,h)}px+=bw;if(px>x+w/2)break}
  const sy=y-h/2+((Math.sin(t*3)+1)/2)*h;X.strokeStyle=RED;X.lineWidth=5;X.shadowColor=RED;X.shadowBlur=14;X.beginPath();X.moveTo(x-w/2-40,sy);X.lineTo(x+w/2+40,sy);X.stroke();X.restore()}

function S1(t){ // recap: why white and fluffy? 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  kernelBig(330,860,.9,eo(seg(t,0,.4)),0,t);arrow(470,860,600,860,SP,10,seg(t,.3,.6));popped(780,840,1.4,eo(seg(t,.4,.9)),Math.sin(t)*.05);
  const q=back(seg(t,1.5,1.9));if(q>0){X.save();X.translate(540,1230);X.scale(q,q);stroked(T('بيضا ومنفوشة؟','White & fluffy?'),0,0,T(70,62),PUFF,'center',1,12);X.restore()}
  const s=back(seg(t,2.9,3.3));if(s>0){X.save();X.translate(540,440);X.scale(s,s);stroked(T('السر: النشا!','The secret: starch!'),0,0,T(88,72),SP,'center',1,12);X.restore()}
  X.restore()}
function S2(t){ // heat melts the starch into a hot gel; steam trapped with it 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('النشا داخل الحبة','Starch inside'),STARCH,1);panFire(t,1);
  const melt=seg(t,6.4,7.8);starchIn(540,770,1.5,t,melt,seg(t,8.4,9.2),eo(seg(t,4.4,4.9)));
  if(seg(t,6.6,7.0)>0)txt(T('يذوب ويصير عجينة','Melts into a gel'),540,455,52,GEL,900,'center',seg(t,6.6,7.0)*(1-seg(t,8.2,8.4)));
  if(seg(t,8.5,8.9)>0)txt(T('والبخار محبوس معها','Steam trapped inside'),540,455,52,STEAM,900,'center',seg(t,8.5,8.9));
  X.restore()}
function S3(t){ // hull bursts, pressure drops, steam puffs the gel into foam 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  const b=seg(t,10.9,11.1);if(b<1)starchIn(540,800,1.3,t,1,1,1,seg(t,10.4,10.9));
  if(b>0){burst(540,800,300,b*(1-seg(t,11.4,12.2)));for(let i=0;i<6;i++){const an=i/6*6.283+.3;const k=eo(seg(t,11.0,11.8));X.save();X.globalAlpha*=1-k;X.beginPath();X.ellipse(540+Math.cos(an)*k*380,800+Math.sin(an)*k*380,30,16,an,0,7);X.fillStyle=HULL;X.fill();X.restore()}}
  gauge(850,450,90,lerp(.95,.08,eio(seg(t,12.6,13.4))),seg(t,12.4,12.8));if(seg(t,12.7,13.1)>0)txt(T('الضغط ينزل!','Pressure drops!'),850,590,40,RED,900,'center',seg(t,12.7,13.1));
  const f=seg(t,11.0,16.6);if(f>0){foam(540,820,lerp(.35,1.25,eo(seg(t,14.6,15.8))*.7+f*.3),t,1,0)}
  if(seg(t,14.7,15.1)>0)stroked(T('مثل الرغوة!','Like foam!'),540,1240,64,PUFF,'center',seg(t,14.7,15.1),10);
  X.restore()}
function S4(t){ // it cools and sets in a moment: light white popcorn 16.8–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  const c=seg(t,17.0,18.6);if(t<21){foam(540,800,1.2,t,1-seg(t,20.6,21.0),c);for(let i=0;i<3;i++){const k=((t*.7+i/3)%1);X.save();X.globalAlpha*=c*(1-k)*.7*(1-seg(t,20.6,21.0));X.strokeStyle=WAT;X.lineWidth=6;X.beginPath();X.arc(540,800,200+k*220,0,7);X.stroke();X.restore()}
    if(seg(t,17.1,17.5)>0)stroked(T('تبرد وتقسى','Cools and sets'),540,420,64,WAT,'center',seg(t,17.1,17.5)*(1-seg(t,20.6,20.9)),10)}
  const p=seg(t,20.8,21.2);if(p>0){for(let i=0;i<5;i++){const x=230+i*155;const y=820-Math.sin(t*1.5+i)*30-seg(t,20.8,23)*60;popped(x,y,.7,p,i*.4)}stroked(T('خفيف وأبيض!','Light and white!'),540,420,70,PUFF,'center',p,12)}
  X.restore()}
function S5(t){ // the kernels that don't pop: cracked or dry, not enough pressure 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الحبات اللي ما تنفجر','Kernels that won\'t pop'),HULL,1);
  const k1=seg(t,23.2,23.6);if(k1>0){kernelBig(320,820,.85,k1,0,t);X.save();X.globalAlpha*=k1;X.strokeStyle='#3A2208';X.lineWidth=7;X.beginPath();X.moveTo(300,700);X.lineTo(330,760);X.lineTo(310,800);X.lineTo(340,850);X.stroke();X.restore();
    for(let i=0;i<4;i++){const f=(t*.9+i/4)%1;X.save();X.globalAlpha*=k1*(1-f)*.8;X.beginPath();X.arc(330+f*90,770-f*140,14+f*16,0,7);X.fillStyle=STEAM;X.fill();X.restore()}txt(T('مشقوقة','Cracked'),320,1050,48,WH,900,'center',k1)}
  const k2=seg(t,23.9,24.3);if(k2>0){kernelBig(760,820,.85,k2,0,t);rr(640,1020,240,30,15);X.save();X.globalAlpha*=k2;X.fillStyle='rgba(255,255,255,.15)';X.fill();rr(640,1020,240*.03,30,15);X.fillStyle=WAT;X.fill();X.restore();txt(T('ناشفة','Too dry'),760,1100,48,WH,900,'center',k2)}
  const q=back(seg(t,25.0,25.4));if(q>0){X.save();X.translate(540,1230);X.scale(q,q);stroked(T('ضغط ما يكفي!','Not enough pressure!'),0,0,T(64,56),RED,'center',1,12);X.restore()}
  X.restore()}
function S6(t){ // next series teaser + subscribe 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;barcode(540,1200,300,90,t,1);endCard(t,27.0,SP,T('بكرة: سر الباركود!','Tomorrow: barcodes!'));X.restore()}
function endCard(t,t0,col,headTxt){ // next series + subscribe
  const p=back(seg(t,t0,t0+.4));if(p>0){X.save();X.translate(540,560);X.scale(p,p);stroked(headTxt,0,0,80,col,'center',1,12);X.restore()}
  const s=back(seg(t,t0+.6,t0+1.0));if(s>0){X.save();X.translate(540,820);X.scale(s,s);const lab=T('اشترك','Subscribe');X.font='900 72px Cairo';const w=X.measureText(lab).width+200;
    rr(-w/2,-70,w,140,70);X.fillStyle='#FF0033';X.fill();X.restore();txt(lab,540+T(-40,40)*s,826,72,WH,900,'center',s);
    const bx=540+T(150,-170),by=820,sw=Math.sin(t*14)*.25*seg(t,t0+1.0,t0+1.3);X.save();X.globalAlpha*=s;X.translate(bx,by);X.rotate(sw);X.beginPath();X.moveTo(-26,18);X.quadraticCurveTo(-26,-30,0,-32);X.quadraticCurveTo(26,-30,26,18);X.closePath();X.fillStyle=WH;X.fill();X.beginPath();X.arc(0,24,8,0,7);X.fill();X.restore()}
  const h=seg(t,t0+1.3,t0+1.7);if(h>0)txt(T('سلسلة جديدة','A new series'),540,1010,48,WH,800,'center',h);
}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);starchIn(330,840,.95,1,.7,.6,1);arrow(480,840,590,840,SP,12,1);foam(790,820,.6,1,1,1);
  stroked(T('رغوة نشا','Starch foam'),540,380,T(110,96),SP,'center',1,16);rr(390,1160,300,90,45);X.fillStyle=RED;X.fill();txt(T('الجزء ٢','Part 2'),540,1207,52,WH,900,'center',1)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
