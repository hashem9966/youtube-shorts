/* Episode: الشمس اللي تشوفها من الماضي (light travels ~300,000 km/s; the Sun is ~150 million km away, so sunlight takes about 8 minutes 20 s to reach Earth; if the Sun vanished we would still see it for ~8 minutes; the nearest star's light takes about 4.2 years. NASA). Design time 0..30. */
const SUNC='#FFC93D',SUNH='#FF8A1F',EARTHB='#3FA9F5',EARTHG='#5BD37D',LIGHT='#FFF3B0',STAR='#E8F6FF',TIMER='#7FE3FF';
window.HIGHLIGHT=[['الشمس',SUNC],['ثمان',SP],['دقايق',SP],['الضوء',LIGHT],['سريع',LIGHT],['ثلاثمية',SP],['ألف',SP],['بعيدة',MU],['مية',SP],['وخمسين',SP],['مليون',SP],['لعيونك',EARTHB],['اختفت',RED],['ظلام',MU],['النجوم',STAR],['نجمة',STAR],['أربع',SP],['سنين',SP],['الماضي',SUNH],
 ['Sun',SUNC],['8',SP],['minutes',SP],['Light',LIGHT],['light',LIGHT],['fast',LIGHT],['300,000',SP],['far',MU],['150',SP],['million',SP],['eyes',EARTHB],['vanished',RED],['dark',MU],['stars',STAR],['4',SP],['years',SP],['past',SUNH]];

function sun(x,y,r,t,a=1){if(a<=0)return;glow(x,y,r*2.6,'rgba(255,170,40,.55)',a*(.8+.2*Math.sin(t*2)));X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,r,0,7);const g=X.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r);g.addColorStop(0,'#FFF6C8');g.addColorStop(.6,SUNC);g.addColorStop(1,SUNH);X.fillStyle=g;X.fill();X.restore()}
function earth(x,y,r,t,a=1,dark=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,r,0,7);rfill(EARTHB,x,y,r);X.save();X.clip();X.fillStyle=EARTHG;[[-.3,-.2,.35,.25],[.25,.15,.3,.35],[-.1,.45,.25,.15]].forEach(([u,v,w,h])=>{X.beginPath();X.ellipse(x+u*r+Math.sin(t*.3)*r*.1,y+v*r,w*r,h*r,0,0,7);X.fill()});
  X.fillStyle=`rgba(2,6,16,${.85*dark})`;X.fillRect(x-r,y-r,2*r,2*r);X.restore();X.restore()}
function stars(n,a=1,t=0){if(a<=0)return;for(let i=0;i<n;i++){const x=110+rnd(i+40)*860,y=330+rnd(i+90)*940;X.save();X.globalAlpha*=a*(.4+.6*Math.abs(Math.sin(t*2+i)));X.fillStyle=STAR;X.beginPath();X.arc(x,y,1.5+rnd(i)*3,0,7);X.fill();X.restore()}}
function photon(x,y,a=1){if(a<=0)return;glow(x,y,46,'rgba(255,243,176,.9)',a);X.save();X.globalAlpha*=a;X.fillStyle='#fff';X.beginPath();X.arc(x,y,10,0,7);X.fill();X.restore()}
function timer(x,y,sec,a=1,col=TIMER){if(a<=0)return;const m=Math.floor(sec/60),s=Math.floor(sec%60);const lab=T('\u2066'+`${AR(m)}:${AR(String(s).padStart(2,'0'))}`+'\u2069',`${m}:${String(s).padStart(2,'0')}`);X.save();X.globalAlpha*=a;rr(x-130,y-52,260,104,24);X.fillStyle='rgba(10,20,40,.85)';X.fill();X.strokeStyle=col;X.lineWidth=4;X.stroke();X.restore();txt(lab,x,y+4,64,col,900,'center',a)}
const SX=()=>T(850,230),EX=()=>T(230,850);

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  stars(40,.6,t);sun(SX(),560,120,t,1);earth(EX(),1060,90,t,eo(seg(t,.2,.6)));
  const k=(t*.45)%1;photon(lerp(SX(),EX(),k),lerp(560,1060,k),1);
  const c=seg(t,1.5,1.9);if(c>0)timer(540,820,lerp(0,480,eo(seg(t,1.5,2.8))),c,SP);
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(EX(),780);X.scale(q*(1+.06*Math.sin(t*8)),q);stroked('?',0,0,140,SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // light is super fast: ~300,000 km/s; but the Sun is very far 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • سرعة الضوء','1 • Speed of light'),LIGHT,1);stars(30,.5,t);
  for(let i=0;i<4;i++){const k=((t*1.6+i*.25)%1);X.save();X.globalAlpha*=.8;X.strokeStyle=LIGHT;X.lineWidth=6;X.beginPath();X.moveTo(lerp(T(980,100),T(100,980),k),700+i*30);X.lineTo(lerp(T(980,100),T(100,980),k)+T(120,-120),700+i*30);X.stroke();X.restore()}
  const s=back(seg(t,6.4,6.8));if(s>0){X.save();X.translate(540,560);X.scale(s,s);stroked(T('٣٠٠٬٠٠٠ كم/ثانية','300,000 km/s'),0,0,T(70,76),SP,'center',1,10);X.restore()}
  const f=seg(t,8.4,9.4);if(f>0){sun(lerp(540,SX(),f),lerp(1060,1000,f),lerp(110,40,f),t,f);txt(T('بعيدة مرّة!','So far away!'),540,1210,52,MU,900,'center',f)}
  X.restore()}
function S3(t){ // ~150 million km, light takes ~8 minutes 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • المسافة','2 • The distance'),SP,1);stars(30,.5,t);
  const sx=T(880,200),ex=T(200,880);sun(sx,760,80,t,1);earth(ex,760,50,t,1);
  const d=seg(t,10.6,11.2);if(d>0){X.save();X.globalAlpha*=d;X.strokeStyle=MU;X.lineWidth=4;X.setLineDash([14,10]);X.beginPath();X.moveTo(sx,880);X.lineTo(ex,880);X.stroke();X.restore();txt(T('١٥٠ مليون كم','150 million km'),540,940,56,SP,900,'center',d)}
  const k=seg(t,12.6,16.6);if(k>0){photon(lerp(sx,ex,k),760,1);timer(540,560,lerp(0,500,k),1)}
  X.restore()}
function S4(t){ // if the Sun vanished you'd see it for 8 minutes, then dark 17.0–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • لو اختفت','3 • If it vanished'),RED,1);stars(40,.6,t);
  const v=seg(t,17.2,17.8);sun(SX(),600,110,t,1-v);if(v>0&&v<1){burst(SX(),600,140*v,1-v)}
  const k=seg(t,17.6,20.8);const dark=seg(t,20.8,21.6);earth(EX(),1040,110,t,1,dark);
  if(k<1&&k>0){X.save();X.globalAlpha*=.6;X.strokeStyle=LIGHT;X.lineWidth=40;X.lineCap='round';X.beginPath();X.moveTo(lerp(SX(),EX(),k),lerp(600,1040,k));X.lineTo(EX(),1040);X.stroke();X.restore()}
  timer(540,820,lerp(0,480,k),seg(t,17.4,17.8),k<1?TIMER:RED);
  if(dark>0)stroked(T('ظلام!','Darkness!'),540,1250,70,MU,'center',dark,10);
  X.restore()}
function S5(t){ // stars are much farther: nearest star's light takes ~4 years 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • النجوم','4 • The stars'),STAR,1);stars(90,1,t);
  const h=seg(t,25.0,25.4);const sx=T(780,300);glow(sx,620,90,'rgba(232,246,255,.9)',.6+.4*Math.sin(t*4));
  if(h>0){X.save();X.globalAlpha*=h;X.strokeStyle=STAR;X.lineWidth=4;X.beginPath();X.arc(sx,620,60,0,7);X.stroke();X.restore();txt(T('أقرب نجمة','Nearest star'),sx,520,44,STAR,900,'center',h);stroked(T('٤ سنين!','4 years!'),540,1000,90,SP,'center',h,12)}
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);stars(40,.6,t);
  sun(SX(),640,110,t,1);earth(EX(),1000,90,t,1);const k=(t*.45)%1;photon(lerp(SX(),EX(),k),lerp(640,1000,k),1);
  stroked(T('ضوء من الماضي!','Light from the past!'),540,470,T(82,70),SUNH,'center',seg(t,27.1,27.5),12);
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1220);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1222,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);stars(60,.8,1);sun(SX(),700,130,1,1);earth(EX(),1120,95,1,1);timer(540,900,480,1,SP);stroked(T('ضوء قديم!','Old light!'),540,400,T(124,108),SUNC,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
