/* Episode: ليش الذرة تصير فشار؟ الجزء ١. A popcorn kernel holds about 13.5–14% water inside a hard, nearly non-porous hull (pericarp). Heated, the water turns to steam that cannot escape, so pressure builds until, at about 180 °C, the hull bursts; the kernel puffs to at least 35 times its volume in a fraction of a second. Cliffhanger: why does it come out white and fluffy (starch foam) — Part 2. Sources: USDA National Agricultural Library, Scientific American/Science Buddies, Society for Science (180 °C), Live Science (35×), PopSci. Design time 0..30. */
const CORN='#F2B233',HULL='#C9831E',STARCH='#FFF1C9',PUFF='#FFF6DE',WAT='#5EC8FF',STEAM='#E8F1FA',PAN='#3A4352';
window.HIGHLIGHT=[['٣٥',SP],['ثانية',SP],['السر',SP],['ماء',WAT],['١٤٪',WAT],['قشرة',HULL],['قوية',HULL],['تسخنها',FL],['بخار',STEAM],['الضغط',RED],['١٨٠',FL],['درجة',FL],['بوم',SP],['تنفجر',RED],['بيضا',PUFF],['ومنفوشة',PUFF],['اشترك',RED]];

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

function S1(t){ // hook 0–4.2: a corn kernel grows 35× in under a second
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  const p=seg(t,.35,.55);kernelBig(540,800,1.2*(1-p),1-p,0,t);
  if(p>0){glow(540,800,400,'rgba(255,228,92,.5)',p*(1-seg(t,.6,1.2)));popped(540,800,lerp(.4,2.2,back(p)),1,Math.sin(t)*.05)}
  const k=back(seg(t,.6,1.0));if(k>0){X.save();X.translate(540,1230);X.scale(k,k);stroked(T('٣٥ مرة!','35×!'),0,0,96,SP,'center',1,12);X.restore()}
  const c=seg(t,1.5,1.9)*(1-seg(t,2.8,3.0));if(c>0){X.save();X.globalAlpha*=c;X.beginPath();X.arc(820,420,80,0,7);rfill('#E9EEF5',820,420,80);X.lineWidth=8;X.strokeStyle='#8A97AE';X.stroke();X.strokeStyle=RED;X.lineWidth=8;X.lineCap='round';X.beginPath();X.moveTo(820,420);X.lineTo(820+Math.sin(t*20)*60,420-Math.cos(t*20)*60);X.stroke();X.restore();txt(T('أقل من ثانية','Under 1 sec'),820,540,40,WH,800,'center',c)}
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(540,420);X.scale(q,q);stroked(T('وش السر؟','The secret?'),0,0,100,SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // inside: ~14% water locked behind a tough hull 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('داخل الحبة','Inside the kernel'),CORN,1);
  cutaway(540,790,1.6,t,eo(seg(t,4.4,4.9)),eo(seg(t,4.6,5.2)),0,0);
  const w=seg(t,6.4,6.8);if(w>0){rr(190,1150,700,44,22);X.fillStyle='rgba(255,255,255,.12)';X.fill();rr(190,1150,700*.14*seg(t,6.5,7.3),44,22);vfill(WAT,1150,1194);stroked(T('١٤٪ ماء','14% water'),540,1250,56,WAT,'center',w,8)}
  const h=seg(t,8.4,8.8);if(h>0){X.save();X.globalAlpha*=h*(.6+.4*Math.sin(t*6));X.lineWidth=14;X.strokeStyle=SP;X.shadowColor=SP;X.shadowBlur=24;X.translate(540,790);X.scale(1.6,1.6);X.beginPath();X.moveTo(0,-170);X.bezierCurveTo(140,-160,150,60,60,160);X.quadraticCurveTo(0,200,-60,160);X.bezierCurveTo(-150,60,-140,-160,0,-170);X.closePath();X.stroke();X.restore();
    txt(T('قشرة قوية','A tough hull'),820,470,48,HULL,900,'center',h)}
  X.restore()}
function S3(t){ // heat turns the water into steam that can't escape 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  panFire(t,seg(t,10.5,10.9));
  const st=seg(t,10.8,12.0);cutaway(540,760,1.4,t,1,1-st,st,0);
  const o=seg(t,12.6,13.0);if(o>0){for(let i=0;i<8;i++){const an=i/8*6.283;const k=((t*1.2+i*.13)%1);const r0=90,r1=lerp(150,215,(t>14.6?Math.min(k,.55):k));X.save();X.globalAlpha*=o*(1-k*.4);arrow(540+Math.cos(an)*r0,760+Math.sin(an)*r0*1.3,540+Math.cos(an)*r1,760+Math.sin(an)*r1*1.3,STEAM,7,1);X.restore()}
    txt(T('البخار يبي يطلع','Steam wants out'),540,420,52,STEAM,900,'center',o*(1-seg(t,14.4,14.6)))}
  const b=seg(t,14.6,15.0);if(b>0){stroked(T('القشرة: لا!','The hull: No!'),540,420,64,HULL,'center',b,10)}
  X.restore()}
function S4(t){ // pressure climbs, up to about 180 °C 16.8–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  panFire(t,1);const pr=seg(t,17.0,22.8);
  cutaway(420,790,1.15,t,1,0,1,pr);
  gauge(800,560,120,pr*.95,1);txt(T('الضغط','Pressure'),800,720,44,RED,900,'center',1);
  const th=seg(t,20.8,21.2);if(th>0){thermo(820,1000,lerp(.4,.95,seg(t,20.9,22.4)),th);stroked(T('١٨٠ درجة','180 °C'),620,1085,56,FL,'center',seg(t,21.4,21.8),10)}
  X.restore()}
function S5(t){ // BOOM: the hull bursts. Why white and fluffy? 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  const b=seg(t,23.3,23.5);if(b<1)cutaway(540,790,1.2,t,1,0,1,1);
  if(b>0){burst(540,790,320,b*(1-seg(t,23.8,24.6)));popped(540,790,lerp(.3,2.0,back(seg(t,23.35,23.8))),1,Math.sin(t*1.5)*.06);
    for(let i=0;i<6;i++){const an=i/6*6.283+.3;const k=eo(seg(t,23.4,24.2));X.save();X.globalAlpha*=1-k;X.beginPath();X.ellipse(540+Math.cos(an)*k*380,790+Math.sin(an)*k*380,30,16,an,0,7);X.fillStyle=HULL;X.fill();X.restore()}}
  const s=back(seg(t,23.4,23.7));if(s>0){X.save();X.translate(540,400);X.scale(s,s);stroked(T('بوم!','POP!'),0,0,130,SP,'center',1,14);X.restore()}
  const q=back(seg(t,25.0,25.4));if(q>0){X.save();X.translate(540,1230);X.scale(q,q);stroked(T('ليش بيضا ومنفوشة؟','Why white & fluffy?'),0,0,T(64,58),PUFF,'center',1,12);X.restore()}
  X.restore()}
function S6(t){ // part 2 tomorrow + subscribe 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;popped(440,1220,.75,1,.2);kernelBig(640,1225,.42,1,0,t);endCard(t,27.0,SP);X.restore()}
function endCard(t,t0,col){ // series end card: part 2 tomorrow + subscribe
  const p=back(seg(t,t0,t0+.4));if(p>0){X.save();X.translate(540,560);X.scale(p,p);stroked(T('الجزء ٢ بكرة','Part 2 tomorrow'),0,0,T(92,80),col,'center',1,12);X.restore()}
  const s=back(seg(t,t0+.6,t0+1.0));if(s>0){X.save();X.translate(540,820);X.scale(s,s);const lab=T('اشترك','Subscribe');X.font='900 72px Cairo';const w=X.measureText(lab).width+200;
    rr(-w/2,-70,w,140,70);X.fillStyle='#FF0033';X.fill();X.restore();txt(lab,540+T(-40,40)*s,826,72,WH,900,'center',s);
    const bx=540+T(150,-170),by=820,sw=Math.sin(t*14)*.25*seg(t,t0+1.0,t0+1.3);X.save();X.globalAlpha*=s;X.translate(bx,by);X.rotate(sw);X.beginPath();X.moveTo(-26,18);X.quadraticCurveTo(-26,-30,0,-32);X.quadraticCurveTo(26,-30,26,18);X.closePath();X.fillStyle=WH;X.fill();X.beginPath();X.arc(0,24,8,0,7);X.fill();X.restore()}
  const h=seg(t,t0+1.3,t0+1.7);if(h>0)txt(T('عشان ما يفوتك','So you don\'t miss it'),540,1010,48,WH,800,'center',h);
}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);cutaway(360,820,1.0,1,1,0,1,.6);popped(760,800,1.5,1,.15);arrow(500,820,600,820,SP,12,1);
  stroked(T('قنبلة بخار','Steam bomb'),540,380,T(110,96),SP,'center',1,16);rr(390,1160,300,90,45);X.fillStyle=RED;X.fill();txt(T('الجزء ١','Part 1'),540,1207,52,WH,900,'center',1)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
