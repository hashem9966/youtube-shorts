/* Episode: كيف تعمل سماعات إلغاء الضوضاء؟ (active noise cancelling: a microphone on the earcup samples outside noise, circuitry generates an "anti-noise" wave of the same shape but 180° out of phase, and the two cancel by destructive interference; works best on low, steady sounds such as engine hum, less well on changing sounds like voices. Sources: HowStuffWorks, SoundGuys, BBC Science Focus, Explain That Stuff). Design time 0..30. */
const NOI='#FF6A3D',ANT='#5EC8FF',CUP='#2B3550',PAD='#3B4A66',SKIN='#D9A47A',QUI='#7CF0C8';
window.HIGHLIGHT=[['١٨٠',SP],['مقلوب',ANT],['مقلوبة',ANT],['هدوء',QUI],['موجة',NOI],['قمة',NOI],['وقاع',ANT],['قاع',ANT],['مايكروفون',G],['الضجة',NOI],['وشريحة',G],['يلغون',QUI],['الثابتة',D],['الطيارة',WH],['الكلام',RED],['بصوت',SP],
 ['180',SP],['flipped',ANT],['silence',QUI],['wave',NOI],['peaks',NOI],['troughs',ANT],['trough',ANT],['mic',G],['noise',NOI],['chip',G],['cancel',QUI],['steady',D],['Voices',RED],['sound',SP]];

function wave(x0,x1,y,amp,len,ph,col,w=8,a=1,jit=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.strokeStyle=col;X.lineWidth=w;X.lineCap='round';X.lineJoin='round';X.shadowColor=col;X.shadowBlur=14;X.beginPath();
  for(let x=x0;x<=x1;x+=4){const k=(x-x0)/len*6.283+ph;let v=Math.sin(k);if(jit)v=Math.sin(k)*.6+Math.sin(k*2.7+ph*1.3)*.3+Math.sin(k*5.1-ph)*.2;const yy=y-v*amp;x==x0?X.moveTo(x,yy):X.lineTo(x,yy)}X.stroke();X.restore()}
function head(x,y,s,a=1,phones=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);
  groundShadow(0,330,200,1);X.beginPath();X.ellipse(0,0,150,190,0,0,7);rfill(SKIN,0,0,190);X.beginPath();rr(-70,150,140,150,40);vfill(shade(SKIN,-.1),150,300);
  X.fillStyle='#2B1D14';X.beginPath();X.ellipse(0,-120,160,90,0,3.3,6.1);X.fill();
  if(phones>0){X.save();X.globalAlpha*=phones;X.strokeStyle=CUP;X.lineWidth=30;X.lineCap='round';X.beginPath();X.arc(0,-10,200,3.5,5.93);X.stroke();
    [[-1],[1]].forEach(([d])=>{X.beginPath();rr(d*170-50,-80,100,170,40);vfill(PAD,-80,90);shine(d*170-15,-40,12,40,1)});X.restore()}
  X.restore()}
function mic(x,y,a){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,26,0,7);rfill(G,x,y,26);X.fillStyle='rgba(0,0,0,.35)';for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){X.beginPath();X.arc(x+i*9,y+j*9,3,0,7);X.fill()}X.restore()}
function chipIC(x,y,t,a){if(a<=0)return;X.save();X.globalAlpha*=a;rr(x-70,y-50,140,100,14);vfill('#1E2A44',y-50,y+50);X.strokeStyle=G;X.lineWidth=4;X.stroke();X.fillStyle='#8E9BB0';for(let i=0;i<5;i++){X.fillRect(x-60+i*28,y-66,10,16);X.fillRect(x-60+i*28,y+50,10,16)}
  X.fillStyle=G;X.globalAlpha*=.5+.5*Math.sin(t*12);X.beginPath();X.arc(x+44,y-24,8,0,7);X.fill();X.restore();txt(T('شريحة','Chip'),x,y+6,30,G,900,'center',a)}
function plane(x,y,s,a){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.beginPath();X.ellipse(0,0,170,34,0,0,7);vfill('#DDE5F0',-34,34);
  X.beginPath();X.moveTo(-20,0);X.lineTo(-80,-120);X.lineTo(-30,-120);X.lineTo(60,0);X.closePath();vfill('#B9C4D6',-120,0);X.beginPath();X.moveTo(-20,10);X.lineTo(-80,110);X.lineTo(-40,110);X.lineTo(50,10);X.closePath();vfill('#AEB9CC',10,110);
  X.beginPath();X.moveTo(-150,-10);X.lineTo(-180,-80);X.lineTo(-150,-80);X.lineTo(-120,-10);X.closePath();X.fillStyle='#B9C4D6';X.fill();X.beginPath();rr(-30,40,70,30,14);vfill('#8E9BB0',40,70);X.restore()}

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  const p=eo(seg(t,1.4,1.9));head(540,820,1.05,1,p);
  wave(100,360,640,60,160,-t*8,NOI,8,1-seg(t,1.6,2.4)*.7);
  wave(720,980,640,60,160,-t*8+Math.PI,ANT,8,seg(t,.4,.9));
  const n=back(seg(t,.6,1.0));if(n>0){X.save();X.translate(850,520);X.scale(n,n);stroked('180°',0,0,70,SP,'center',1,10);X.restore()}
  const h=seg(t,1.6,2.0);if(h>0){glow(540,800,300,'rgba(124,240,200,.35)',h);stroked(T('هدوء','Silence'),540,1240,72,QUI,'center',h,10)}
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(540,440);X.scale(q,q);stroked(T('كيف؟','How?'),0,0,84,SP,'center',1,12);X.restore()}
  X.restore()}
function S2(t){ // sound is a wave: peaks and troughs; mic outside the cup 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الصوت موجة','Sound is a wave'),NOI,1);
  const w=seg(t,4.4,5.0)*(1-seg(t,8.3,8.7));
  wave(120,960,760,110,300,-t*5,NOI,10,w);
  particles('dust',120,600,960,920,18,t,w*.8);
  const pk=seg(t,6.4,6.8)*(1-seg(t,8.3,8.7));if(pk>0){const ph=-t*5;for(let k=0;k<4;k++){const xp=120+((Math.PI/2-ph)/6.283+k)*300%840;}
    stroked(T('قمّة ▲','Peak ▲'),300,580,48,NOI,'center',pk,8);stroked(T('قاع ▼','Trough ▼'),780,960,48,ANT,'center',seg(t,7.0,7.4)*(1-seg(t,8.3,8.7)),8)}
  const m=seg(t,8.5,9.0);if(m>0){X.save();X.globalAlpha*=m;X.beginPath();rr(410,640,260,420,110);vfill(PAD,640,1060);X.beginPath();rr(450,690,180,320,80);vfill('#1E2A44',690,1010);X.restore();
    mic(700,760,back(seg(t,9.0,9.4)));arrow(860,700,740,750,G,8,seg(t,9.2,9.6));txt(T('مايكروفون','Mic'),900,660,40,G,900,'center',seg(t,9.2,9.6))}
  X.restore()}
function S3(t){ // mic hears noise, chip builds the flipped wave 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • تسمع ٢ • تقلب','1 • Listen  2 • Flip'),G,1);
  wave(100,420,620,70,180,-t*7,NOI,8,1);mic(470,620,1);
  const c=seg(t,12.6,13.0);chipIC(620,620,t,c);if(c>0)arrow(500,620,540,620,G,6,c);
  const f=seg(t,13.0,14.4);
  wave(130,950,900,90,270,-t*4,NOI,8,seg(t,10.8,11.2));
  if(f>0){wave(130,lerp(130,950,f),1080,90,270,-t*4+Math.PI,ANT,8,1);arrow(620,680,620,980,ANT,6,c*(1-f*.5))}
  const pt=seg(t,14.6,15.0);if(pt>0){const ph=-t*4;const k=Math.ceil((ph-Math.PI/2)/6.283*-1);let xp=130+(((Math.PI/2-ph)/6.283)%1+1)%1*270;while(xp<300)xp+=270;
    X.save();X.globalAlpha*=pt;X.strokeStyle=WH;X.lineWidth=4;X.setLineDash([10,8]);X.beginPath();X.moveTo(xp,790);X.lineTo(xp,1190);X.stroke();X.restore();
    txt(T('قمّة','Peak'),xp+80,800,38,NOI,900,'center',pt);txt(T('قاع','Trough'),xp+80,1190,38,ANT,900,'center',pt)}
  X.restore()}
function S4(t){ // they meet and cancel: silence; best on steady hum 16.8–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('يلغون بعض','They cancel'),QUI,1);
  const m=eio(seg(t,17.0,18.6));const ph=-t*4;
  wave(130,950,lerp(620,800,m),90,270,ph,NOI,8,1-seg(t,18.8,19.4));wave(130,950,lerp(980,800,m),90,270,ph+Math.PI,ANT,8,1-seg(t,18.8,19.4));
  const s=seg(t,18.8,19.4);if(s>0){X.save();X.globalAlpha*=s;X.strokeStyle=QUI;X.lineWidth=10;X.shadowColor=QUI;X.shadowBlur=20;X.beginPath();X.moveTo(130,800);X.lineTo(950,800);X.stroke();X.restore();
    glow(540,800,360,'rgba(124,240,200,.3)',s);stroked(T('هدوء!','Silence!'),540,620,80,QUI,'center',s,10)}
  const st=seg(t,21.0,21.4);if(st>0){wave(200,880,1120,50,200,-t*4,D,7,st);txt(T('ضجة ثابتة ✓','Steady hum ✓'),540,1250,46,D,900,'center',st)}
  X.restore()}
function S5(t){ // plane engine (steady) vs voices (changing) 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('تنفع مع؟','Works on?'),D,1);
  plane(540,560,.9,seg(t,23.2,23.6));wave(200,880,760,40,200,-t*5,D,7,seg(t,23.4,23.8));stroked('✓',920,760,70,D,'center',seg(t,23.8,24.2),9);
  const v=seg(t,25.0,25.4);if(v>0){X.save();X.globalAlpha*=v;X.beginPath();rr(300,920,480,150,40);X.fillStyle='rgba(255,255,255,.1)';X.fill();X.strokeStyle=RED;X.lineWidth=4;X.stroke();X.restore();
    wave(340,740,995,45,110,-t*9,RED,6,v,1);stroked(T('كلام ✗','Voices ✗'),540,1180,56,RED,'center',v,9)}
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  head(540,820,.95,1,1);wave(80,330,640,50,140,-t*8,NOI,7,.8);wave(750,1000,640,50,140,-t*8+Math.PI,ANT,7,.8);glow(540,780,260,'rgba(124,240,200,.3)',1);
  stroked(T('صوت يسكّت صوت!','Sound vs sound!'),540,440,T(80,72),SP,'center',seg(t,27.1,27.5),12);
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1270);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1272,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);head(540,880,1.1,1,1);wave(80,340,700,60,160,0,NOI,9,1);wave(740,1000,700,60,160,Math.PI,ANT,9,1);stroked(T('ضجة ضد ضجة','Sound vs sound'),540,380,T(110,96),SP,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
