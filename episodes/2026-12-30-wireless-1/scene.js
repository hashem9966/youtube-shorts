/* Episode: كيف يشحن الشاحن اللاسلكي؟ الجزء ١. A Qi pad turns mains power into alternating current in a copper transmitter coil, making a changing magnetic field (the same induction idea as an induction hob); a receiver coil inside the phone picks up the field, which drives a current that charges the battery. It only works over a few millimetres and with the coils aligned, so lifting or sliding the phone stops charging (Part 2). Sources: IEEE TechNav 'Inductive charging'; Belkin 'How does wireless charging work?'; Anker; Autodesk. Design time 0..30. */
const PAD='#2B3550',PHN='#1B2438',BAT='#3FD17A',CU='#E08A4A',MAG='#B98CFF',GL='#1A2233',IRON='#4A5260',AL='#C8D0DA',HOT='#FF6A1F',WAT='#5EC8FF';
window.HIGHLIGHT=[['يشحن',BAT],['سلك',CU],['الكهربا',SP],['الحثي',SP],['لفة',CU],['البطارية',BAT],['الشحن',BAT],['ليش',RED],['نار',FL],['يغلي',HOT],['مغناطيس',MAG],['مغناطيسي',MAG],['٢٠',SP],['ألف',SP],['نحاس',CU],['تيار',SP],['تيارات',SP],['الزجاج',WAT],['الحديد',MU],['وتسخنه',HOT],['بنفسه',HOT],['ألمنيوم',AL],['ليش',RED],['اشترك',RED]];

function glassTop(x,y,w,a=1,lit=0){if(a<=0)return;X.save();X.globalAlpha*=a;groundShadow(x,y+90,w*.55,.8);
  rr(x-w/2,y,w,70,14);vfill('#2A3346',y,y+70);rr(x-w/2,y-26,w,30,10);vfill(GL,y-26,y+4);shine(x-w*.3,y-14,w*.18,5,1);
  if(lit>0){X.save();X.globalAlpha*=lit;X.strokeStyle='rgba(255,90,60,.8)';X.lineWidth=5;X.beginPath();X.ellipse(x,y-11,w*.25,9,0,0,7);X.stroke();X.restore()}
  rr(x+w/2-170,y+18,130,34,10);X.fillStyle='#0B111C';X.fill();X.restore()}
function coil(x,y,w,t,a=1,cur=0,dir=1,RY=22){if(a<=0)return;X.save();X.globalAlpha*=a;const n=7;
  for(let i=0;i<n;i++){const rx=w/2*(1-i*.12),ry=RY*(1-i*.12);X.strokeStyle=shade(CU,-.15+i*.05);X.lineWidth=13;X.beginPath();X.ellipse(x,y,rx,ry,0,0,7);X.stroke()}
  X.strokeStyle=shade(CU,.4);X.lineWidth=3;X.beginPath();X.ellipse(x,y-4,w/2,RY*.9,0,3.4,6.0);X.stroke();
  if(cur>0){for(let i=0;i<10;i++){const k=((i/10+t*1.6*dir)%1+1)%1*6.283;const px=x+Math.cos(k)*w/2,py=y+Math.sin(k)*RY;X.save();X.globalAlpha*=cur;X.beginPath();X.arc(px,py,8,0,7);X.fillStyle=SP;X.shadowColor=SP;X.shadowBlur=12;X.fill();X.restore()}}
  X.restore()}
function fieldLines(x,y,t,a=1,h=1){if(a<=0)return;const flip=Math.sin(t*9)>0;X.save();X.globalAlpha*=a;X.lineWidth=6;X.setLineDash([16,12]);X.lineDashOffset=(flip?1:-1)*t*80;
  for(let i=1;i<=4;i++){X.strokeStyle=i%2?MAG:shade(MAG,.3);X.globalAlpha=a*(.35+.15*i);X.beginPath();X.ellipse(x,y-i*42*h,60+i*52,i*58*h,0,Math.PI,0);X.stroke()}
  X.setLineDash([]);X.restore()}
function pot(x,y,s,col,a=1,heat=0,t=0,water=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);
  rr(-200,-250,400,250,24);vfill(col,-250,0);
  if(heat>0){X.save();X.globalAlpha*=heat;rr(-200,-60,400,60,20);const g=X.createLinearGradient(0,-60,0,0);g.addColorStop(0,'rgba(255,106,31,0)');g.addColorStop(1,'rgba(255,90,20,.95)');X.fillStyle=g;X.fill();X.restore()}
  rr(-230,-275,460,40,18);vfill(shade(col,.15),-275,-235);rr(-300,-230,100,26,13);vfill(shade(col,-.2),-230,-204);rr(200,-230,100,26,13);vfill(shade(col,-.2),-230,-204);shine(-110,-170,30,70,1);
  if(water>0&&heat>.3){for(let i=0;i<5;i++){const f=(t*.7+i/5)%1;X.save();X.globalAlpha*=(heat-.3)*1.4*(1-f)*.7;X.strokeStyle='rgba(235,245,255,.8)';X.lineWidth=12;X.lineCap='round';X.beginPath();const sx=-120+i*60;X.moveTo(sx,-290-f*200);X.bezierCurveTo(sx+30,-330-f*200,sx-30,-370-f*200,sx,-410-f*200);X.stroke();X.restore()}}
  X.restore()}
function magnetBar(x,y,ang,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(ang);X.scale(s,s);
  rr(-130,-40,130,80,14);vfill(RED,-40,40);rr(0,-40,130,80,14);vfill('#3D7BFF',-40,40);txt('N',-65,10,56,WH,900,'center',1);txt('S',65,10,56,WH,900,'center',1);X.restore()}
function eddy(x,y,r,t,a=1,dir=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.strokeStyle=SP;X.lineWidth=7;X.lineCap='round';X.shadowColor=SP;X.shadowBlur=14;const k=t*5*dir;
  X.beginPath();X.ellipse(x,y,r,r*.35,0,k,k+4.4);X.stroke();const ex=x+Math.cos(k+4.4)*r,ey=y+Math.sin(k+4.4)*r*.35;X.beginPath();X.arc(ex,ey,9,0,7);X.fillStyle=SP;X.fill();X.restore()}

function padBase(x,y,s,a=1,lit=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);groundShadow(0,40,230,.8);X.beginPath();X.ellipse(0,20,220,50,0,0,7);vfill('#1E2638',-30,70);X.beginPath();X.ellipse(0,0,220,50,0,0,7);vfill(PAD,-50,50);shine(-80,-14,60,8,1);
  if(lit>0){X.save();X.globalAlpha*=lit;X.beginPath();X.ellipse(0,0,150,30,0,0,7);X.strokeStyle='rgba(94,200,255,.9)';X.lineWidth=5;X.stroke();X.restore()}X.restore()}
function phoneSide(x,y,s,a=1,charge=0,t=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);rr(-200,-24,400,40,14);vfill(PHN,-24,16);shine(-120,-16,60,5,1);X.restore();
  if(charge>0){X.save();X.globalAlpha*=a*charge;rr(x-40*s,y-120*s,80*s,44*s,8);X.strokeStyle=WH;X.lineWidth=4;X.stroke();rr(x-36*s,y-116*s,72*s*((t*.25)%1),36*s,6);X.fillStyle=BAT;X.fill();X.restore()}}
function phoneTop(x,y,s,a=1,charge=0,t=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);groundShadow(0,230,140,.6);rr(-110,-210,220,420,34);vfill('#2B3550',-210,210);rr(-96,-186,192,372,22);X.fillStyle='#0E1A30';X.fill();
  if(charge>0){X.save();X.globalAlpha*=charge;rr(-50,-40,100,170,14);X.strokeStyle=WH;X.lineWidth=6;X.stroke();rr(-30,-60,60,20,6);X.fillStyle=WH;X.fill();const f=(t*.3)%1;rr(-42,130-160*f,84,160*f-8,8);X.fillStyle=BAT;X.fill();txt('⚡',0,60,70,SP,900,'center',.7+.3*Math.sin(t*5));X.restore()}X.restore()}

function S1(t){ // hook 0–4.2: put your phone down and it charges, no cable. How did the power jump?
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  padBase(540,1060,1.2,1,seg(t,.6,1.0));const d=eo(seg(t,0,.6));phoneTop(540,lerp(600,820,d),1,1,seg(t,.6,1.0),t);
  const c=seg(t,1.5,1.9);if(c>0){X.save();X.globalAlpha*=c;X.strokeStyle=RED;X.lineWidth=12;X.lineCap='round';X.beginPath();X.moveTo(140,560);X.bezierCurveTo(200,640,160,720,230,780);X.stroke();X.strokeStyle=RED;X.lineWidth=14;X.beginPath();X.moveTo(120,600);X.lineTo(260,740);X.moveTo(260,600);X.lineTo(120,740);X.stroke();X.restore();txt(T('بلا سلك!','No cable!'),200,860,48,WH,900,'center',c)}
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(540,400);X.scale(q,q);stroked(T('كيف نطت الكهربا؟','How did power jump?'),0,0,T(72,62),SP,'center',1,12);X.restore()}
  X.restore()}
function S2(t){ // a copper coil under the charger; current flips fast; a magnetic field 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('داخل الشاحن','Inside the charger'),CU,1);
  coil(540,1000,520,t*3,eo(seg(t,4.4,4.9)),seg(t,6.4,6.8),Math.sin(t*14)>0?1:-1,60);
  if(seg(t,6.5,6.9)>0&&t<8.4)txt(T('تيار يتقلب بسرعة','Fast flipping current'),540,1240,48,SP,900,'center',seg(t,6.5,6.9));
  fieldLines(540,1000,t,seg(t,8.4,9.0),.9);if(seg(t,8.5,8.9)>0)txt(T('مجال مغناطيسي','Magnetic field'),540,1240,50,MAG,900,'center',seg(t,8.5,8.9));
  X.restore()}
function S3(t){ // same idea as the induction hob, but no pot here: a second coil inside the phone 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  const h=seg(t,10.6,11.0)*(1-seg(t,14.4,14.6));if(h>0){X.save();X.globalAlpha*=h;glassTop(540,1000,760,1,.4);pot(540,975,.9,IRON,1,.8,t);
    if(t<12.6)stroked(T('مثل الطباخ الحثي!','Like the induction hob!'),540,420,70,SP,'center',1,10);
    const x=seg(t,12.6,13.0);if(x>0){X.strokeStyle=RED;X.lineWidth=16;X.lineCap='round';X.globalAlpha*=x;X.beginPath();X.moveTo(340,620);X.lineTo(740,980);X.moveTo(740,620);X.lineTo(340,980);X.stroke();X.globalAlpha/=x;stroked(T('بس ما فيه قدر','But no pot'),540,420,70,RED,'center',x,10)}X.restore()}
  if(t>14.5){coil(540,1100,480,t*3,1,.6,Math.sin(t*14)>0?1:-1,50);phoneSide(540,820,1.4,seg(t,14.6,15.0),0,t);coil(540,800,360,t*3,seg(t,14.8,15.2),0,1,30);
    txt(T('لفة ثانية في الجوال','A second coil in the phone'),540,560,48,CU,900,'center',seg(t,14.8,15.2))}
  X.restore()}
function S4(t){ // the field passes through it, drives a current, and the current charges the battery 16.8–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  const c=1-seg(t,20.6,21.0);if(c>0){X.save();X.globalAlpha*=c;coil(540,1100,480,t*3,1,.6,Math.sin(t*14)>0?1:-1,50);phoneSide(540,820,1.4,1,0,t);
    X.save();X.globalAlpha*=seg(t,17.0,17.6);fieldLines(540,1100,t,1,.75);X.restore();coil(540,800,360,t*3,1,seg(t,18.8,19.2),Math.sin(t*14)>0?-1:1,30);
    if(seg(t,17.1,17.5)>0&&t<18.8)txt(T('المجال يمر فيها','The field passes through'),540,560,48,MAG,900,'center',seg(t,17.1,17.5));
    if(seg(t,18.9,19.3)>0)stroked(T('تيار كهربا!','Current!'),540,560,70,SP,'center',seg(t,18.9,19.3),10);X.restore()}
  const b=seg(t,20.8,21.2);if(b>0){X.save();X.globalAlpha*=b;padBase(540,1060,1.2,1,1);phoneTop(540,820,1.1,1,1,t*1.4);X.restore();stroked(T('يشحن البطارية!','Charges the battery!'),540,400,72,BAT,'center',b,12)}
  X.restore()}
function S5(t){ // lift it a little or slide it off-centre and charging stops. Why? 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  padBase(540,1060,1.2,1,0);const m=eo(seg(t,23.2,24.2));phoneTop(540+m*230,820-m*120,1.1,1,0,t);
  if(m>.5){X.save();X.globalAlpha*=seg(t,24.0,24.3);X.strokeStyle=RED;X.lineWidth=14;X.lineCap='round';X.beginPath();X.moveTo(720,560);X.lineTo(820,660);X.moveTo(820,560);X.lineTo(720,660);X.stroke();X.restore()}
  const q=back(seg(t,25.0,25.4));if(q>0){X.save();X.translate(540,400);X.scale(q,q);stroked(T('يوقف! ليش؟','It stops! Why?'),0,0,T(92,76),SP,'center',1,12);X.restore()}
  X.restore()}
function S6(t){ // part 2 tomorrow + subscribe 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;padBase(540,1230,.6,1,1);endCard(t,27.0,SP);X.restore()}
function endCard(t,t0,col){ // series end card: part 2 tomorrow + subscribe
  const p=back(seg(t,t0,t0+.4));if(p>0){X.save();X.translate(540,560);X.scale(p,p);stroked(T('الجزء ٢ بكرة','Part 2 tomorrow'),0,0,T(92,80),col,'center',1,12);X.restore()}
  const s=back(seg(t,t0+.6,t0+1.0));if(s>0){X.save();X.translate(540,820);X.scale(s,s);const lab=T('اشترك','Subscribe');X.font='900 72px Cairo';const w=X.measureText(lab).width+200;
    rr(-w/2,-70,w,140,70);X.fillStyle='#FF0033';X.fill();X.restore();txt(lab,540+T(-40,40)*s,826,72,WH,900,'center',s);
    const bx=540+T(150,-170),by=820,sw=Math.sin(t*14)*.25*seg(t,t0+1.0,t0+1.3);X.save();X.globalAlpha*=s;X.translate(bx,by);X.rotate(sw);X.beginPath();X.moveTo(-26,18);X.quadraticCurveTo(-26,-30,0,-32);X.quadraticCurveTo(26,-30,26,18);X.closePath();X.fillStyle=WH;X.fill();X.beginPath();X.arc(0,24,8,0,7);X.fill();X.restore()}
  const h=seg(t,t0+1.3,t0+1.7);if(h>0)txt(T('عشان ما يفوتك','So you don\'t miss it'),540,1010,48,WH,800,'center',h);
}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);padBase(540,1060,1.2,1,1);phoneTop(540,800,1.05,1,1,1.6);fieldLines(540,1060,1,.6,.6);
  stroked(T('كهربا تنط','Jumping power'),540,380,T(104,88),SP,'center',1,16);rr(390,1180,300,90,45);X.fillStyle=RED;X.fill();txt(T('الجزء ١','Part 1'),540,1227,52,WH,900,'center',1)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
