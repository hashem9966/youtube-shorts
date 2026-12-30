/* Episode: الشاحن اللاسلكي، الجزء ٢. Recap: a coil in the pad and a coil in the phone. The field weakens fast with distance and when the coils are not aligned most of it misses the phone; so the pad sends a small ping looking for a receiver, detects metal objects (keys, coins) and stops before they heat; newer phones have magnets that pull the phone to the centre so the coils line up exactly. Series end: tomorrow a new story, subscribe. */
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

window.HIGHLIGHT=[['الشحن',BAT],['ليش',RED],['اللفتين',CU],['لفة',CU],['المجال',MAG],['بسرعة',SP],['ذكي',SP],['إشارة',SP],['مفتاح',AL],['عملة',SP],['تحمى',HOT],['مغناطيس',MAG],['بالضبط',BAT],['اشترك',RED]];
function key(x,y,s,a=1,ang=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(ang);X.scale(s,s);groundShadow(10,26,70,.5);X.beginPath();X.arc(-40,0,30,0,7);X.arc(-40,0,12,0,7,true);vfill(AL,-30,30);rr(-14,-9,90,18,5);vfill(AL,-9,9);rr(50,0,10,22,3);vfill(AL,0,22);rr(66,0,10,16,3);vfill(AL,0,16);shine(-52,-16,14,5,1);X.restore()}
function coin(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);groundShadow(0,22,50,.5);X.beginPath();X.ellipse(0,6,44,16,0,0,7);vfill('#B8862A',-10,22);X.beginPath();X.ellipse(0,0,44,16,0,0,7);vfill('#F2C14E',-16,16);shine(-14,-5,12,3,1);X.restore()}
function magRing(x,y,r,a=1,t=0,pull=0){if(a<=0)return;X.save();X.globalAlpha*=a;for(let i=0;i<16;i++){const g=i/16*Math.PI*2;X.save();X.translate(x+Math.cos(g)*r,y+Math.sin(g)*r);X.rotate(g);rr(-9,-15,18,30,4);vfill(i%2?MAG:'#7A5CC8',-15,15);X.restore()}
  if(pull>0){X.strokeStyle=MAG;X.lineWidth=5;X.globalAlpha*=pull*.6;for(let i=0;i<4;i++){const f=(t*1.4+i/4)%1;X.beginPath();X.arc(x,y,r*(1.9-f*.9),0,7);X.stroke()}}X.restore()}
function ping(x,y,t,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.strokeStyle=SP;X.lineWidth=8;for(let i=0;i<3;i++){const f=(t*.9+i/3)%1;X.globalAlpha=a*(1-f);X.beginPath();X.ellipse(x,y,60+f*380,16+f*100,0,0,7);X.stroke()}X.restore()}
function meter(x,y,v,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;rr(x-30,y-160,60,320,20);X.fillStyle='rgba(255,255,255,.12)';X.fill();const h=300*Math.max(0,Math.min(1,v));rr(x-20,y+150-h,40,h,14);X.fillStyle=v>.5?BAT:v>.25?SP:RED;X.fill();X.restore();txt('⚡',x,y-190,48,SP,900,'center',a)}
function S1(t){ // hook 0–4.2: slide the phone a little and charging stops. Why? the two coils (recap)
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  const c=1-seg(t,2.8,3.1);if(c>0){X.save();X.globalAlpha*=c;padBase(540,1060,1.2,1,1-seg(t,.6,.9));const m=eo(seg(t,.2,.8));phoneTop(540+m*220,820,1.1,1,1-seg(t,.6,.9),t*1.4);
    if(m>.6){X.save();X.globalAlpha*=seg(t,.7,1.0);X.strokeStyle=RED;X.lineWidth=14;X.lineCap='round';X.beginPath();X.moveTo(160,560);X.lineTo(260,660);X.moveTo(260,560);X.lineTo(160,660);X.stroke();X.restore();txt(T('وقف الشحن!','Charging stopped!'),540,400,64,RED,900,'center',seg(t,.7,1.0))}
    const q=back(seg(t,1.5,1.9));if(q>0){X.save();X.translate(250,820);X.scale(q,q);stroked(T('ليش؟','Why?'),0,0,96,SP,'center',1,12);X.restore()}X.restore()}
  const b=seg(t,2.9,3.3);if(b>0){X.save();X.globalAlpha*=b;coil(540,1100,480,t*3,1,.6,Math.sin(t*14)>0?1:-1,50);phoneSide(540,820,1.4,1,0,t);coil(540,800,360,t*3,seg(t,3.3,3.7),.4,1,30);
    txt(T('لفة تحت','Coil below'),540,1240,48,CU,900,'center',1);txt(T('ولفة في الجوال','And one in the phone'),540,600,48,CU,900,'center',seg(t,3.3,3.7));X.restore()}
  X.restore()}
function S2(t){ // the field leaves the coil, weakens fast with distance; coils not on top of each other 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  coil(540,1120,480,t*3,1,.6,Math.sin(t*14)>0?1:-1,50);
  const up=eo(seg(t,6.5,7.6))*(1-eo(seg(t,8.3,8.8)));const sl=eo(seg(t,8.6,9.6));
  X.save();X.globalAlpha*=seg(t,4.4,4.9)*(1-.6*up-.55*sl);fieldLines(540,1120,t,1,.8);X.restore();
  const py=800-up*260,px=540+sl*260;phoneSide(px,py,1.3,1,0,t);coil(px,py-20,330,t*3,1,(1-up*.8)*(1-sl*.8)*.6,1,28);
  meter(150,820,1-.8*Math.max(up,sl*.85),seg(t,4.6,5.0));
  if(seg(t,4.5,4.9)>0&&t<6.4)txt(T('المجال يطلع من اللفة','The field leaves the coil'),540,400,52,MAG,900,'center',seg(t,4.5,4.9));
  if(seg(t,6.5,6.9)>0&&t<8.4){stroked(T('يخف بسرعة!','Fades fast!'),540,400,72,SP,'center',seg(t,6.5,6.9),10);arrow(880,1000,880,620,WH,8,seg(t,6.6,7.2))}
  if(seg(t,8.6,9.0)>0)stroked(T('مو فوق بعض','Not lined up'),540,400,72,RED,'center',seg(t,8.6,9.0),10);
  X.restore()}
function S3(t){ // most of the field misses the phone; so the charger is smart; it sends a small ping looking for a phone 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  const c=1-seg(t,12.4,12.7);if(c>0){X.save();X.globalAlpha*=c;coil(540,1120,480,t*3,1,.6,Math.sin(t*14)>0?1:-1,50);fieldLines(540,1120,t,.8,.8);phoneSide(800,800,1.3,1,0,t);
    X.save();X.globalAlpha*=seg(t,10.7,11.1);X.strokeStyle=RED;X.lineWidth=16;X.lineCap='round';X.beginPath();X.moveTo(380,700);X.lineTo(560,880);X.moveTo(560,700);X.lineTo(380,880);X.stroke();X.restore();
    stroked(T('ما يوصل الجوال!','Misses the phone!'),540,400,68,RED,'center',seg(t,10.7,11.1),10);X.restore()}
  const b=seg(t,12.6,13.0);if(b>0){X.save();X.globalAlpha*=b;padBase(540,1060,1.2,1,0);
    if(t<14.6){const q=back(seg(t,12.7,13.2));X.save();X.translate(540,760);X.scale(q,q);rr(-120,-90,240,180,26);vfill('#24324E',-90,90);X.strokeStyle=SP;X.lineWidth=5;for(let i=-2;i<=2;i++){X.beginPath();X.moveTo(i*40,-90);X.lineTo(i*40,-120);X.moveTo(i*40,90);X.lineTo(i*40,120);X.stroke()}txt(T('ذكي','Smart'),0,14,64,SP,900,'center',1);X.restore();
      stroked(T('الشاحن ذكي!','The pad is smart!'),540,400,72,SP,'center',seg(t,12.8,13.2),10)}
    else{ping(540,1040,t,seg(t,14.7,15.1));const n=Math.floor((t-14.7)/.7);txt(T('فيه جوال؟','Any phone?'),540,700,64,WH,900,'center',seg(t,14.8,15.2)*(n%2?1:.6));stroked(T('إشارة صغيرة','A tiny ping'),540,400,72,SP,'center',seg(t,14.7,15.1),10)}
    X.restore()}
  X.restore()}
function S4(t){ // a key or a coin: it senses it and stops before it heats; new phones have magnets 16.8–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  const c=1-seg(t,20.6,20.9);if(c>0){X.save();X.globalAlpha*=c;const stop=seg(t,18.9,19.2);padBase(540,1060,1.2,1,(1-stop)*.8);
    const k=eo(seg(t,17.0,17.5)),n=eo(seg(t,17.5,18.0));key(450,lerp(600,1010,k),1.8,k>0?1:0,-.2);coin(680,lerp(600,1030,n),1.7,n>0?1:0);
    const hot=seg(t,18.0,18.9)*(1-stop);if(hot>0){X.save();X.globalAlpha*=hot*.6;glow(560,1020,160,HOT);X.restore()}
    txt(T('مفتاح؟ عملة؟','A key? A coin?'),540,400,64,WH,900,'center',seg(t,17.1,17.5)*(1-stop));
    if(stop>0){const q=back(seg(t,18.9,19.3));X.save();X.translate(540,720);X.scale(q,q);X.beginPath();X.moveTo(0,-110);X.lineTo(110,80);X.lineTo(-110,80);X.closePath();X.fillStyle=RED;X.fill();txt('!',0,50,120,WH,900,'center',1);X.restore();stroked(T('يوقف قبل تحمى!','Stops before they heat!'),540,400,66,HOT,'center',stop,10)}
    X.restore()}
  const m=seg(t,20.8,21.2);if(m>0){X.save();X.globalAlpha*=m;const q=back(seg(t,20.8,21.3));X.translate(540,820);X.scale(q,q);rr(-200,-330,400,660,50);vfill('#2B3550',-330,330);coil(0,0,300,t*3,1,.2,1,90);magRing(0,0,190,1,t,0);X.restore();stroked(T('فيها مغناطيس!','Magnets inside!'),540,380,72,MAG,'center',m,10)}
  X.restore()}
function S5(t){ // the magnet pulls the phone to the centre: the coils line up exactly 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  const p=t<23.3?0:back(seg(t,23.3,24.0));const ok=seg(t,25.0,25.3);padBase(540,1060,1.2,1,ok);magRing(540,1040,150,.55,t,(1-p));
  phoneTop(lerp(800,540,p),lerp(700,820,p),1.1,1,ok,t*1.4);
  if(t<25)arrow(860,640,640,780,MAG,10,seg(t,23.2,23.6)*(1-p));
  if(ok>0){X.save();X.globalAlpha*=ok;X.strokeStyle=BAT;X.lineWidth=8;X.setLineDash([14,10]);X.beginPath();X.moveTo(540,560);X.lineTo(540,1150);X.stroke();X.restore();const q=back(seg(t,25.0,25.4));X.save();X.translate(540,420);X.scale(q,q);stroked(T('بالضبط!','Exactly!'),0,0,96,BAT,'center',1,12);X.restore()}
  X.restore()}
function S6(t){ // series end: a new story tomorrow + subscribe 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;padBase(540,1230,.6,1,1);endCard(t,27.0,SP);X.restore()}
function endCard(t,t0,col){
  const p=back(seg(t,t0,t0+.4));if(p>0){X.save();X.translate(540,560);X.scale(p,p);stroked(T('بكرة قصة جديدة','New story tomorrow'),0,0,T(86,76),col,'center',1,12);X.restore()}
  const s=back(seg(t,t0+.6,t0+1.0));if(s>0){X.save();X.translate(540,820);X.scale(s,s);const lab=T('اشترك','Subscribe');X.font='900 72px Cairo';const w=X.measureText(lab).width+200;
    rr(-w/2,-70,w,140,70);X.fillStyle='#FF0033';X.fill();X.restore();txt(lab,540+T(-40,40)*s,826,72,WH,900,'center',s);
    const bx=540+T(150,-170),by=820,sw=Math.sin(t*14)*.25*seg(t,t0+1.0,t0+1.3);X.save();X.globalAlpha*=s;X.translate(bx,by);X.rotate(sw);X.beginPath();X.moveTo(-26,18);X.quadraticCurveTo(-26,-30,0,-32);X.quadraticCurveTo(26,-30,26,18);X.closePath();X.fillStyle=WH;X.fill();X.beginPath();X.arc(0,24,8,0,7);X.fill();X.restore()}
  const h=seg(t,t0+1.3,t0+1.7);if(h>0)txt(T('عشان ما يفوتك','So you don\'t miss it'),540,1010,48,WH,800,'center',h);
}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);padBase(540,1060,1.2,1,1);magRing(540,1040,150,.6,0,0);phoneTop(540,820,1.05,1,1,1.6);
  stroked(T('ليش يوقف؟','Why it stops?'),540,380,T(104,88),SP,'center',1,16);rr(390,1180,300,90,45);X.fillStyle=RED;X.fill();txt(T('الجزء ٢','Part 2'),540,1227,52,WH,900,'center',1)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
