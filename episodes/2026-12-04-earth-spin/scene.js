/* Episode: لماذا لا نحسّ بدوران الأرض؟ (one turn a day, ~1600 km/h at the equator; we feel changes in speed, not speed; steady rotation; everything moves with us; cup on a plane). Design time 0..30. */
const OCEAN='#1F6FB2',LANDC='#2FA36B',AIRC='#BFE6FF',SPD='#FF6A1F',SEAT='#3FA9F5';
window.HIGHLIGHT=[['تدور',SPD],['يدور',SPD],['ألف',SP],['١٦٠٠',SP],['السرعة',SPD],['بالسرعة',SPD],['بتغيّر',RED],['فرملة',RED],['ثابتة',D],['الهواء',AIRC],['البيوت',G],['البحار',OCEAN],['كوب',AIRC],['طائرة',WH],['تسافر',SP],['جالس',D],['الاستواء',SP],
 ['spinning',SPD],['spins',SPD],['1,000',SP],['1,600',SP],['speed',SPD],['changes',RED],['braking',RED],['steady',D],['air',AIRC],['houses',G],['seas',OCEAN],['cup',AIRC],['plane',WH],['traveling',SP],['sitting',D],['equator',SP]];

function globe(cx,cy,R,t,a=1,eq=0){if(a<=0)return;glow(cx,cy,R*1.35,'rgba(80,160,255,.35)',a);X.save();X.globalAlpha*=a;X.beginPath();X.arc(cx,cy,R,0,7);X.fillStyle=OCEAN;X.fill();X.clip();
  X.fillStyle=LANDC;const off=(t*.12)%1;for(let k=-1;k<=1;k++){[[.1,-.35,.28,.18],[.45,.1,.2,.3],[.75,-.2,.25,.16],[.3,.45,.18,.12]].forEach(([u,v,w,h])=>{const x=cx-R+((u+off+k)*2*R);X.beginPath();X.ellipse(x,cy+v*R,w*R,h*R,.3,0,7);X.fill()})}
  const sh=X.createLinearGradient(cx-R,0,cx+R,0);sh.addColorStop(0,'rgba(0,0,0,.35)');sh.addColorStop(.5,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.45)');X.fillStyle=sh;X.fillRect(cx-R,cy-R,2*R,2*R);
  if(eq>0){X.globalAlpha=a*eq;X.strokeStyle=SP;X.lineWidth=6;X.setLineDash([18,12]);X.beginPath();X.ellipse(cx,cy,R,R*.12,0,0,7);X.stroke();X.setLineDash([])}X.restore()}
function spinArrow(cx,cy,R,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.strokeStyle=SPD;X.lineWidth=9;X.beginPath();X.ellipse(cx,cy,R*1.18,R*.3,0,.2,Math.PI-.2);X.stroke();X.restore();
  const an=.2,x=cx+Math.cos(an)*R*1.18,y=cy+Math.sin(an)*R*.3;arrow(x-30,y-14,x+4,y-30,SPD,9,a)}
function house(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.fillStyle='#F3E9D2';rr(-40,-60,80,60,4);X.fill();X.fillStyle='#C8693A';X.beginPath();X.moveTo(-50,-60);X.lineTo(0,-100);X.lineTo(50,-60);X.closePath();X.fill();X.restore()}
function person(x,y,s,a=1,tilt=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(tilt);X.scale(s,s);X.fillStyle='#E9B48A';X.beginPath();X.arc(0,-150,36,0,7);X.fill();X.fillStyle=SEAT;rr(-42,-110,84,120,24);X.fill();X.restore()}
function car(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.fillStyle='#C9D3E2';rr(-190,-70,380,90,30);X.fill();X.beginPath();X.moveTo(-110,-70);X.lineTo(-60,-140);X.lineTo(80,-140);X.lineTo(130,-70);X.closePath();X.fill();
  X.fillStyle='rgba(120,180,230,.6)';X.beginPath();X.moveTo(-90,-74);X.lineTo(-52,-128);X.lineTo(72,-128);X.lineTo(110,-74);X.closePath();X.fill();[-110,110].forEach(v=>{X.beginPath();X.arc(v,22,40,0,7);X.fillStyle='#0b0e14';X.fill()});X.restore()}
function meter(x,y,v,max,a=1,unit=''){if(a<=0)return;X.save();X.globalAlpha*=a;X.lineWidth=18;X.lineCap='round';X.strokeStyle='rgba(255,255,255,.15)';X.beginPath();X.arc(x,y,120,Math.PI*.8,Math.PI*2.2);X.stroke();
  X.strokeStyle=SPD;X.beginPath();X.arc(x,y,120,Math.PI*.8,Math.PI*.8+Math.PI*1.4*Math.min(1,v/max));X.stroke();X.restore();stroked(T(AR(Math.round(v)),String(Math.round(v))),x,y-6,60,WH,'center',a,8);txt(T('كم/س','km/h'),x,y+50,34,MU,800,'center',a)}
function streaks(t,a=1,y0=420,y1=1200){if(a<=0)return;X.save();X.globalAlpha*=a*.5;X.strokeStyle=AIRC;X.lineWidth=4;X.lineCap='round';for(let i=0;i<10;i++){const ph=(t*1.2+rnd(i))%1;const y=lerp(y0,y1,rnd(i+7));const x=lerp(1000,80,ph);X.beginPath();X.moveTo(x,y);X.lineTo(x+120,y);X.stroke()}X.restore()}

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  globe(540,960,320,t*3,eo(seg(t,0,.5)));spinArrow(540,960,320,seg(t,.3,.7));person(540,650,.8,eo(seg(t,.2,.6)));
  meter(T(820,260),450,lerp(0,1000,eo(seg(t,1.3,2.6))),1600,seg(t,1.2,1.5));
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(T(260,820),450);X.scale(q*(1+.06*Math.sin(t*8)),q);stroked('?',0,0,150,SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // one turn a day; ~1600 km/h at the equator 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • دورة كل يوم','1 • One turn a day'),SPD,1);
  globe(540,820,320,t*3,1,seg(t,6.4,6.9));spinArrow(540,820,320,1);
  const d=seg(t,4.6,5.0);if(d>0){stroked(T('٢٤ ساعة','24 hours'),540,1230,60,WH,'center',d,9)}
  const s=seg(t,8.2,8.6);if(s>0){stroked(T('حوالي ١٦٠٠ كم/س','~1,600 km/h'),540,820,T(72,80),SP,'center',s,12)}
  X.restore()}
function S3(t){ // we feel changes in speed, like braking 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • نحس بالتغيّر فقط','2 • We feel change only'),RED,1);
  const brake=seg(t,14.6,14.9);const lurch=Math.sin(Math.min(1,seg(t,14.6,15.4))*Math.PI)*.55;
  X.save();X.beginPath();X.rect(90,1060,900,14);X.fillStyle='#5B6B85';X.fill();X.restore();
  if(brake<1)streaks(t,1-brake,600,1040);
  const CX=540;person(CX+T(-30,30),930,.7,1,T(-lurch,lurch));car(CX,1000,1.2,1);
  if(brake<=0){txt(T('سرعة ثابتة = راحة','Steady speed = calm'),540,520,52,D,900,'center',seg(t,10.8,11.2))}
  if(brake>0){burst(T(330,750),900,30,brake*(1-seg(t,15.6,16.2)));stroked(T('فرملة!','Brake!'),540,520,84,RED,'center',brake,12)}
  X.restore()}
function S4(t){ // steady spin; everything moves with you 17.0–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • كل شيء معك','3 • Everything moves with you'),D,1);
  const air=seg(t,20.8,21.2);if(air>0){X.save();X.globalAlpha*=air*.45;X.lineWidth=40;X.strokeStyle=AIRC;X.beginPath();X.arc(540,900,340,0,7);X.stroke();X.restore()}
  globe(540,900,300,t*3,1);
  const ob=seg(t,18.8,19.2);const sp=t*.25;
  [[-1.9,0],[-1.4,1],[-1.15,2]].forEach(([an0,k],i)=>{const an=an0+Math.sin(t)*.02;const x=540+Math.cos(an)*300,y=900+Math.sin(an)*300;X.save();X.translate(x,y);X.rotate(an+Math.PI/2);
    if(k<2)house(0,0,.9,ob);else person(0,0,.6,ob);X.restore()});
  for(let i=0;i<3;i++){const an=-2.4+i*.55;arrow(540+Math.cos(an)*390,900+Math.sin(an)*390,540+Math.cos(an+.3)*390,900+Math.sin(an+.3)*390,SPD,8,ob)}
  stroked(T('سرعة ثابتة','Steady speed'),540,440,64,D,'center',seg(t,17.0,17.4),10);
  X.restore()}
function S5(t){ // cup of water on a plane 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • مثل الطائرة','4 • Like a plane'),WH,1);
  X.save();rr(140,440,800,820,60);X.fillStyle='#2B3550';X.fill();rr(T(560,200),520,320,240,120);X.fillStyle='#8FD3FF';X.fill();X.clip();
  for(let i=0;i<4;i++){const ph=(t*1.6+i/4)%1;X.fillStyle='rgba(255,255,255,.9)';X.beginPath();X.ellipse(lerp(T(940,580),T(520,160),ph),560+i*50,60,22,0,0,7);X.fill()}X.restore();
  rr(220,1000,640,40,12);X.fillStyle='#C9D3E2';X.fill();
  const c=eo(seg(t,23.2,23.6));X.save();X.globalAlpha*=c;X.translate(540,1000);X.beginPath();X.moveTo(-60,-170);X.lineTo(60,-170);X.lineTo(48,0);X.lineTo(-48,0);X.closePath();X.save();X.clip();X.fillStyle=AIRC;X.fillRect(-70,-120,140,130);X.restore();X.lineWidth=6;X.strokeStyle=WH;X.stroke();X.restore();
  const s=seg(t,25.0,25.4);if(s>0){stroked(T('حوالي ٩٠٠ كم/س','~900 km/h'),T(360,720),640,60,SP,'center',s,9);stroked(T('ساكن!','Still!'),540,1150,72,D,'center',s,10)}
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);
  globe(540,1000,280,t*3,1);spinArrow(540,1000,280,1);streaks(t,1,450,700);
  X.save();X.translate(540,720);rr(-60,-10,120,20,8);X.fillStyle='#8C6A4A';X.fill();X.fillRect(-55,0,12,40);X.fillRect(43,0,12,40);X.restore();person(540,710,.7,1);
  stroked(T('مسافر وأنت جالس!','Traveling while sitting!'),540,450,T(74,66),SP,'center',seg(t,27.1,27.5),12);
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1230);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1232,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);globe(540,1000,330,1,1);spinArrow(540,1000,330,1);person(540,680,.8,1);meter(T(820,260),470,1600,1600,1);stroked(T('سرعة خفية!','Hidden speed!'),540,300,T(110,84),SPD,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
