/* Episode: كيف يتكوّن النفط؟ (marine plankton die, sink, mix with mud in low-oxygen water so they don't fully decay; buried under layers over millions of years; heat and pressure turn them into oil; oil is lighter than water and rises until trapped by rock). Design time 0..30. */
const SEAC='#1F6FB2',PLK='#7DDB8A',PLK2='#FFB020',MUD='#8C6A4A',OILC='#1A1A1A',HEAT='#FF6A1F',ROCKC='#5B6B85',FUELC='#FFD23F';
window.HIGHLIGHT=[['البنزين',FUELC],['سيارتك',RED],['كائنات',PLK],['حية',PLK],['البحار','#8FD3FF'],['العوالق',PLK],['القاع',MUD],['بالطين',MUD],['الأكسجين','#8FD3FF'],['طبقات',MUD],['الحرارة',HEAT],['والضغط',HEAT],['نفط',FUELC],['النفط',FUELC],['صخرة',ROCKC],['خزانك',FUELC],['ملايين',SP],
 ['fuel',FUELC],['car',RED],['alive',PLK],['creatures',PLK],['seas','#8FD3FF'],['plankton',PLK],['mud',MUD],['oxygen','#8FD3FF'],['layers',MUD],['heat',HEAT],['pressure',HEAT],['oil',FUELC],['rock',ROCKC],['tank',FUELC],['Millions',SP],['ancient',SP]];

function sea(a=1,top=420,bot=1280){if(a<=0)return;X.save();X.globalAlpha*=a;const g=X.createLinearGradient(0,top,0,bot);g.addColorStop(0,'#3FA6EC');g.addColorStop(.5,'#1F6FB2');g.addColorStop(1,'#08284A');X.fillStyle=g;rr(90,top,900,bot-top,30);X.fill();X.save();rr(90,top,900,bot-top,30);X.clip();X.shadowColor='transparent';const tt=performance.now()/1000;for(let i=0;i<5;i++){X.globalAlpha=.07;X.fillStyle='#fff';X.beginPath();const x=180+i*170;X.moveTo(x,top);X.lineTo(x+90,top);X.lineTo(x-60,bot);X.lineTo(x-170,bot);X.fill()}X.globalAlpha=.25;X.fillStyle='#fff';X.fillRect(90,top,900,6);X.restore();X.restore()}
function plankton(x,y,s,t,k,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(t*.6+k);X.scale(s,s);if(k%2){X.beginPath();X.ellipse(0,0,22,12,0,0,7);rfill(PLK,0,0,22);X.strokeStyle=PLK;X.lineWidth=3;for(let i=0;i<4;i++){X.beginPath();X.moveTo(-10+i*7,-10);X.lineTo(-14+i*9,-22);X.stroke()}}
  else{for(let i=0;i<6;i++){X.beginPath();const u=Math.cos(i)*12,v=Math.sin(i)*12;X.arc(u,v,7,0,7);rfill(PLK2,u,v,7)}}X.restore()}
const PL=Array.from({length:24},(_,i)=>({x:130+rnd(i+1)*820,y:470+rnd(i+20)*560}));
function layers(n,a=1,y0=1260,h=44){if(a<=0)return;const cols=['#8C6A4A','#A8835E','#6E5038','#B89470','#7A5C42','#9C7A56'];for(let i=0;i<n;i++){X.save();X.globalAlpha*=a;const yy=y0-(i+1)*h;X.shadowColor='transparent';X.beginPath();X.rect(90,yy,900,h);vfill(cols[i%6],yy,yy+h);X.fillStyle='rgba(0,0,0,.12)';for(let k=0;k<14;k++){X.beginPath();X.arc(110+rnd(i*20+k)*860,yy+8+rnd(i*7+k)*(h-16),3+rnd(k+i)*4,0,7);X.fill()}X.restore()}}
function drop(x,y,s,col,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.beginPath();X.moveTo(0,-30);X.bezierCurveTo(14,-12,22,0,22,10);X.arc(0,10,22,0,Math.PI);X.bezierCurveTo(-22,0,-14,-12,0,-30);X.fillStyle=col;X.fill();X.beginPath();X.ellipse(-7,6,4,7,-.4,0,7);X.fillStyle='rgba(255,255,255,.4)';X.fill();X.restore()}
function nozzle(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s*T(-1,1),s);X.fillStyle='#2B3550';rr(-60,-160,120,180,20);X.fill();X.fillStyle='#C9D3E2';rr(40,-120,160,36,12);X.fill();X.fillRect(180,-120,20,80);X.fillStyle=RED;rr(-40,-130,80,40,10);X.fill();X.restore()}
function tank(x,y,s,t,a=1,fill=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);groundShadow(0,175,260,1);rr(-220,-150,440,300,60);vfill('#26324A',-150,150);X.lineWidth=8;X.strokeStyle='#C9D3E2';X.stroke();X.save();rr(-212,-142,424,284,54);X.clip();
  const lv=150-280*fill;X.fillStyle=FUELC;X.beginPath();X.moveTo(-220,lv);for(let i=0;i<=22;i++)X.lineTo(-220+i*20,lv+Math.sin(i*.8+t*4)*8);X.lineTo(220,160);X.lineTo(-220,160);X.closePath();X.fill();X.restore();shine(-120,-90,90,22,1);X.restore()}

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  tank(540,1000,1,t,eo(seg(t,0,.5)),.7);nozzle(540+T(150,-150),720,1,eo(seg(t,.2,.6)));
  const d=seg(t,.6,1.2);drop(540,lerp(700,860,(t*1.2)%1),1.4,FUELC,d);
  const p=seg(t,1.5,1.9);if(p>0){for(let i=0;i<6;i++)plankton(400+i*56,1000+Math.sin(t*3+i)*20,1.3,t,i,p)}
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(T(260,820),520);X.scale(q*(1+.06*Math.sin(t*8)),q);stroked('?',0,0,150,SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // ancient seas full of plankton 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • بحار قديمة','1 • Ancient seas'),SEAC,1);
  sea(eo(seg(t,4.4,4.9)));
  particles('bubble',110,440,970,1260,22,t,1);const p=seg(t,6.4,6.8);PL.forEach((q,i)=>plankton(q.x+Math.sin(t+i)*20,q.y+Math.cos(t*.8+i)*14,1.1,t,i,p));
  const z=seg(t,8.4,8.8);if(z>0){X.save();X.globalAlpha*=z;X.beginPath();X.arc(540,820,150,0,7);X.fillStyle='rgba(255,255,255,.12)';X.fill();X.lineWidth=8;X.strokeStyle=WH;X.stroke();X.restore();plankton(540,820,4,t,1,z);txt(T('عوالق','Plankton'),540,1010,48,PLK,900,'center',z)}
  X.restore()}
function S3(t){ // die, sink, mix with mud; low oxygen, no decay 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • إلى القاع','2 • To the seafloor'),MUD,1);
  sea(1);X.save();X.globalAlpha*=1;X.fillStyle=MUD;X.fillRect(90,1150,900,130);X.restore();
  const sk=eio(seg(t,10.6,12.6));PL.forEach((q,i)=>plankton(q.x,lerp(q.y,1140-rnd(i+4)*20,sk),1.1,t*(1-sk),i,1-sk*.3));
  particles('dust',110,700,970,1150,30,t,.8);const m=seg(t,12.6,13.0);if(m>0){for(let i=0;i<30;i++){X.save();X.globalAlpha*=m*.8;X.beginPath();X.arc(110+rnd(i+60)*860,1160+rnd(i+90)*100,6,0,7);X.fillStyle='#B89470';X.fill();X.restore()}}
  const o=seg(t,14.6,15.0);if(o>0){txt(T('أكسجين قليل','Low oxygen'),540,560,52,WH,900,'center',o);X.save();X.globalAlpha*=o;X.strokeStyle=RED;X.lineWidth=10;X.lineCap='round';X.beginPath();X.moveTo(400,620);X.lineTo(680,620);X.stroke();X.restore();txt(T('لا تتحلل','No rotting'),540,680,44,WH,900,'center',o)}
  X.restore()}
function S4(t){ // buried under layers; heat + pressure; becomes oil 17.0–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • ملايين السنين','3 • Millions of years'),SP,1);
  const n=Math.round(lerp(1,14,eio(seg(t,17.0,19.6))));X.save();X.beginPath();X.rect(90,400,900,880);X.clip();X.fillStyle='#2B1E14';X.fillRect(90,1180,900,100);layers(n,1,1180,50);X.restore();
  const h=seg(t,18.8,19.2);if(h>0){glow(540,1230,260,'rgba(255,106,31,.7)',h*(.6+.4*Math.sin(t*4)));for(let i=0;i<4;i++)arrow(230+i*210,lerp(440,520,(t*.8+i*.2)%1),230+i*210,lerp(520,600,(t*.8+i*.2)%1),HEAT,10,h)}
  if(h>0)particles('spark',140,1000,940,1270,26,t,h);const o=seg(t,20.8,21.6);for(let i=0;i<10;i++){const x=150+i*88;if(o>0)drop(x,1230,.8,OILC,o);else plankton(x,1230,.9,0,i,1)}
  if(o>0)stroked(T('نفط!','Oil!'),T(820,260),1120,64,FUELC,'center',o,10);
  X.restore()}
function S5(t){ // lighter than water; rises until trapped by rock 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • الصعود','4 • Rising up'),ROCKC,1);
  X.save();X.fillStyle='#A8835E';X.fillRect(90,440,900,840);X.fillStyle=ROCKC;X.beginPath();X.moveTo(90,900);X.quadraticCurveTo(540,500,990,900);X.lineTo(990,980);X.quadraticCurveTo(540,600,90,980);X.closePath();X.fill();X.restore();
  txt(T('صخرة','Cap rock'),540,640,46,WH,900,'center',1);
  const up=seg(t,23.2,23.6);for(let i=0;i<10;i++){const f=(t*.3+i/10)%1;const x=300+i*48;const y=lerp(1240,780+Math.abs(x-540)*.35,Math.min(1,f*1.4));drop(x,y,.55,OILC,up)}
  const pool=eio(seg(t,25.0,26.4));if(pool>0){X.save();X.beginPath();X.moveTo(260,980);X.quadraticCurveTo(540,600,820,980);X.closePath();X.clip();X.fillStyle=OILC;X.globalAlpha*=pool;X.fillRect(90,700,900,300);X.restore();stroked(T('محبوس!','Trapped!'),540,1150,64,FUELC,'center',seg(t,25.4,25.8),10)}
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);
  tank(540,820,1.1,t,1,.75);for(let i=0;i<6;i++)plankton(400+i*56,880+Math.sin(t*3+i)*16,1.2,t,i,seg(t,27.0,27.4));
  stroked(T('بحر عمره ملايين السنين!','An ancient sea!'),540,530,T(66,74),SP,'center',seg(t,27.1,27.5),12);
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1130);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1132,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);tank(540,900,1.1,1,1,.75);for(let i=0;i<6;i++)plankton(400+i*56,960,1.3,1,i,1);nozzle(540+T(160,-160),640,1,1);stroked(T('كان حيًّا!','It was alive!'),540,330,T(116,100),PLK,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
