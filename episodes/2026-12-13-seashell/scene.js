/* Episode: وش الصوت اللي نسمعه في الصدفة؟ (it is not the sea and not your own blood flow; ambient room noise enters the shell (or a cup), bounces around the cavity and resonates, boosting some frequencies; a different shape boosts different tones, so each shell 'has its own sea'. Library of Congress, Everyday Mysteries). Design time 0..30. */
const SHC='#F2B48C',SHI='#FBD9C4',CUPC='#E8EEF6',SND='#8FD3FF',BLD='#E8473B',EAR='#E9B48A',BOOST='#FFD23F';
window.HIGHLIGHT=[['كوب',CUPC],['أذنك',EAR],['بحر',SND],['بحرها',SND],['البحر',SND],['الصدفة',SHC],['صدفة',SHC],['دمك',BLD],['غلط',RED],['الغرفة',MU],['غرفتك',BOOST],['هوا',SND],['ومكيف',SND],['وسيارات',SND],['خفيفة',MU],['ترتد',SND],['تتضخم',BOOST],['النغمات',BOOST],['مختلف',SP],
 ['cup',CUPC],['ear',EAR],['ocean',SND],['sea',SND],['shell',SHC],['blood',BLD],['wrong',RED],['room',BOOST],['Room',BOOST],['air',SND],['AC',SND],['cars',SND],['faint',MU],['bounce',SND],['louder',BOOST],['tones',BOOST],['shape',SP]];

function ear(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s*T(1,-1),s);X.beginPath();X.moveTo(0,-170);X.bezierCurveTo(140,-180,170,-30,90,40);X.bezierCurveTo(50,80,70,150,0,170);X.bezierCurveTo(-60,180,-80,120,-50,90);X.bezierCurveTo(-20,60,-10,-40,-70,-80);X.bezierCurveTo(-60,-150,-30,-170,0,-170);X.closePath();vfill(EAR,-180,180);
  X.strokeStyle=shade(EAR,-.3);X.lineWidth=10;X.lineCap='round';X.beginPath();X.moveTo(-20,-110);X.bezierCurveTo(80,-120,100,-20,40,30);X.stroke();X.beginPath();X.arc(10,40,22,0,7);X.fillStyle=shade(EAR,-.45);X.fill();X.restore()}
function cup(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.beginPath();X.moveTo(-90,-120);X.lineTo(90,-120);X.lineTo(70,120);X.lineTo(-70,120);X.closePath();vfill(CUPC,-120,120);X.beginPath();X.ellipse(0,-120,90,18,0,0,7);X.fillStyle='#C9D3E2';X.fill();shine(-40,-40,10,60,1);X.restore()}
function conch(x,y,s,t,a=1,cut=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.beginPath();X.moveTo(-200,40);X.quadraticCurveTo(-120,-150,60,-120);X.quadraticCurveTo(220,-90,230,20);X.quadraticCurveTo(160,130,-40,110);X.quadraticCurveTo(-150,100,-200,40);X.closePath();vfill(SHC,-150,130);
  X.strokeStyle=shade(SHC,-.25);X.lineWidth=5;for(let i=0;i<5;i++){X.beginPath();X.arc(60-i*10,-10,30+i*24,Math.PI*.9,Math.PI*1.9);X.stroke()}
  X.beginPath();X.ellipse(150,20,60,70,.3,0,7);X.fillStyle=SHI;X.fill();X.beginPath();X.ellipse(160,25,30,40,.3,0,7);X.fillStyle=shade(SHC,-.35);X.fill();
  if(cut>0){X.save();X.globalAlpha*=cut;X.strokeStyle=SND;X.lineWidth=5;X.setLineDash([12,8]);X.lineDashOffset=-t*80;X.beginPath();for(let i=0;i<90;i++){const an=i*.18,r=150-i*1.5;const px=40+Math.cos(an)*r,py=-5+Math.sin(an)*r*.55;i?X.lineTo(px,py):X.moveTo(px,py)}X.stroke();X.restore()}
  shine(-60,-80,60,12,1);X.restore()}
function waves(x,y,dir,t,a=1,col=SND,n=4,len=180){if(a<=0)return;for(let i=0;i<n;i++){const ph=(t*.9+i/n)%1;X.save();X.globalAlpha*=a*(1-ph);X.strokeStyle=col;X.lineWidth=6;X.beginPath();X.arc(x,y,20+ph*len,dir-.6,dir+.6);X.stroke();X.restore()}}
function bigX(x,y,s,a){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.strokeStyle=RED;X.lineWidth=18;X.lineCap='round';X.beginPath();X.moveTo(-90,-90);X.lineTo(90,90);X.moveTo(90,-90);X.lineTo(-90,90);X.stroke();X.restore()}
function heart(x,y,s,t,a=1){if(a<=0)return;const p=1+.08*Math.max(0,Math.sin(t*7));X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s*p,s*p);X.beginPath();X.moveTo(0,40);X.bezierCurveTo(-80,-20,-50,-90,0,-50);X.bezierCurveTo(50,-90,80,-20,0,40);vfill(BLD,-90,40);X.restore()}

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  ear(T(720,360),820,1.5,eo(seg(t,.1,.5)));const c=eio(seg(t,.3,1.2));cup(lerp(T(240,840),T(470,610),c),820,1.2,1);
  const w=seg(t,1.4,1.8);if(w>0){waves(T(700,380),820,T(Math.PI,0),t,w,SND,4,220);txt(T('〜 بحر 〜','~ ocean ~'),540,520,72,SND,900,'center',w)}
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(540,1170);X.scale(q*(1+.06*Math.sin(t*8)),q);stroked('?',0,0,150,SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // shell itself? your blood? both wrong 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • خرافتين','1 • Two myths'),RED,1);const L=T(760,320),R=T(320,760);
  conch(L,780,.8,t,eo(seg(t,4.4,4.9)));txt(T('الصدفة؟','The shell?'),L,1000,46,SHC,900,'center',seg(t,4.4,4.9));
  const b=seg(t,6.4,6.8);heart(R,770,1.3,t,b);if(b>0){txt(T('دمك؟','Your blood?'),R,1000,46,BLD,900,'center',b)}
  const x=back(seg(t,8.4,8.8));bigX(L,780,x,x>0?1:0);bigX(R,770,x,x>0?1:0);
  X.restore()}
function S3(t){ // the sound comes from the room: air, AC, faraway cars 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • صوت الغرفة','2 • Room noise'),MU,1);
  X.save();X.beginPath();X.rect(130,430,820,820);vfill('#22304D',430,1250);X.restore();
  X.save();X.beginPath();X.rect(T(640,190),480,250,240);vfill('#3B6EA5',480,720);X.strokeStyle='#C9D3E2';X.lineWidth=10;X.strokeRect(T(640,190),480,250,240);X.restore();
  const ac=seg(t,12.6,13.0);if(ac>0){X.save();X.globalAlpha*=ac;X.beginPath();X.rect(T(190,640),500,250,90);vfill('#E8EEF6',500,590);X.restore();txt(T('مكيف','AC'),T(315,765),625,38,SND,900,'center',ac)}
  const car=seg(t,12.6,13.2);if(car>0){const cx=T(640,190)+((t*80)%250);X.save();X.globalAlpha*=car;X.beginPath();X.rect(cx,660,70,30);vfill(RED,660,690);X.restore()}
  conch(540,1060,.75,t,1);
  [[T(765,315),560],[T(765,315),680],[T(315,765),560]].forEach(([sx,sy],i)=>{const f=(t*.5+i*.33)%1;X.save();X.globalAlpha*=ac*(1-f)*.9;X.strokeStyle=SND;X.lineWidth=4;X.beginPath();X.arc(lerp(sx,540,f),lerp(sy,1040,f),12+f*30,0,7);X.stroke();X.restore()});
  const f=seg(t,14.6,15.0);if(f>0)txt(T('أصوات خفيفة','Faint sounds'),540,1210,46,MU,900,'center',f);
  X.restore()}
function S4(t){ // sound bounces inside and some tones get louder 17.0–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • ترتد وتتضخم','3 • Bounce & boost'),BOOST,1);
  conch(540,700,1.35,t,1,seg(t,18.8,19.4));
  const g=eio(seg(t,20.8,22));const V=[.3,.35,.3,.32,.3,.34,.3];V.forEach((v,i)=>{const h=(v+(i===2||i===4?.55*g:0))*300;X.save();X.beginPath();X.rect(240+i*90,1230-h,60,h);vfill(i===2||i===4?BOOST:SND,1230-h,1230);X.restore()});
  if(g>0)stroked(T('تتضخم!','Louder!'),540,960,64,BOOST,'center',seg(t,20.8,21.2),9);
  X.restore()}
function S5(t){ // each shell shape has its own sea 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • لكل صدفة بحرها','4 • Each its own sea'),SP,1);
  [[300,700,.55,SND],[780,700,.75,BOOST],[540,1030,.95,SHC]].forEach(([x,y,s,c],i)=>{const k=seg(t,23.2+i*.6,23.6+i*.6);conch(x,y,s,t,k);waves(x,y-90*s,-Math.PI/2,t*(1+i*.4),k,c,3,120)});
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);
  ear(T(740,340),840,1.3,1);conch(T(420,660),860,.8,t,1);waves(T(700,380),840,T(Math.PI,0),t,1,SND,4,160);
  stroked(T('صوت غرفتك!','Your room!'),540,520,88,BOOST,'center',seg(t,27.1,27.5),12);
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1200);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1202,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);ear(T(740,340),880,1.4,1);conch(T(420,660),900,.85,1,1);waves(T(700,380),880,T(Math.PI,0),1.3,1,SND,4,160);stroked(T('مو بحر!','Not the sea!'),540,400,T(124,100),SND,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
