/* Episode: كيف الغيم يسوي مطر؟ الجزء ٢ (payoff). Collision–coalescence: cloud droplets collide and stick, making larger drops; a larger drop falls faster than small ones and collects them on the way, growing and speeding up until updrafts can no longer hold it, and it falls as rain. Raindrops are not teardrop-shaped: small ones (radius < 1 mm) are spheres, larger ones flatten like a hamburger bun. Sources: Penn State METEO 300 5.8 'Collision-coalescence'; USGS Water Science School 'Raindrops are different shapes'; UCAR SciEd 'The shape of raindrops'; NASA GPM. */
const SEA='#2F6FB5',VAP='rgba(200,230,255,.55)',DRP='#7CC8FF',CLD='#DCE5F0',DUST='#C9A16B',SALT='#F4F7FB',SUNC='#FFD23F';
window.HIGHLIGHT=[['تصادم',SP],['وتتصادم',SP],['تلتصق',DRP],['أكبر',DRP],['أسرع',SP],['الصغار',SP],['الدمعة',RED],['كورة',DRP],['البرجر',SP],['أزرق',SEA],['مطر',DRP],['مليون',SP],['سحاب',CLD],['الشمس',SUNC],['البحر',SEA],['بخار',VAP],['يبرد',DRP],['غبار',DUST],['ملح',SALT],['قطرة',DRP],['٠٫٠٢',SP],['ملم',SP],['تطفو',SP],['ثقيلة',RED],['اشترك',RED]];

function rdrop(x,y,r,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.moveTo(x,y-r*1.6);X.bezierCurveTo(x+r,y-r*.4,x+r,y+r,x,y+r);X.bezierCurveTo(x-r,y+r,x-r,y-r*.4,x,y-r*1.6);rfill(DRP,x-r*.3,y-r*.2,r*1.3);X.restore();shine(x-r*.3,y-r*.3,r*.2,r*.35,a)}
function sea(t,a=1,y0=1120){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.moveTo(90,y0);for(let x=90;x<=990;x+=20)X.lineTo(x,y0+Math.sin(x/60+t*2)*12);X.lineTo(990,1300);X.lineTo(90,1300);X.closePath();vfill(SEA,y0,1300);X.restore()}
function sun(x,y,r,t,a=1){if(a<=0)return;glow(x,y,r*2.4,'rgba(255,210,63,.5)',a);X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,r,0,7);rfill(SUNC,x-r*.3,y-r*.3,r);X.restore()}
function cloud(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);[[0,0,110],[-120,30,80],[120,30,86],[-60,-40,80],[70,-50,86]].forEach(c=>{X.beginPath();X.arc(c[0],c[1],c[2],0,7);rfill(CLD,c[0]-30,c[1]-30,c[2])});X.restore()}
function vapour(x0,y0,x1,y1,n,t,a=1,rise=0){if(a<=0)return;X.save();X.globalAlpha*=a;for(let i=0;i<n;i++){let x=x0+rnd(i)*(x1-x0)+Math.sin(t*2+i)*14;let y=y1-((rnd(i+7)*(y1-y0)+t*rise*120)%(y1-y0));X.beginPath();X.arc(x,y,5,0,7);X.fillStyle=VAP;X.fill()}X.restore()}

function ball(x,y,r,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,r,0,7);rfill(DRP,x-r*.3,y-r*.3,r);X.restore();shine(x-r*.35,y-r*.35,r*.22,r*.14,a)}
function bun(x,y,r,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.moveTo(x-r,y+r*.35);X.bezierCurveTo(x-r*1.05,y-r*.9,x+r*1.05,y-r*.9,x+r,y+r*.35);X.quadraticCurveTo(x,y+r*.15,x-r,y+r*.35);X.closePath();rfill(DRP,x-r*.3,y-r*.4,r*1.1);X.restore();shine(x-r*.4,y-r*.35,r*.22,r*.1,a)}

function S1(t){ // recap: tiny cloud droplets; how heavy rain? the secret: collisions 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  cloud(540,700,1.6,eo(seg(t,0,.4)));for(let i=0;i<50;i++){const x=330+rnd(i)*420,y=620+rnd(i+3)*170;X.save();X.globalAlpha*=.55;X.beginPath();X.arc(x+Math.sin(t*2+i)*4,y,4,0,7);X.fillStyle=DRP;X.fill();X.restore()}
  const q=seg(t,1.5,1.9);if(q>0)stroked(T('مطر ثقيل؟','Heavy rain?'),540,1230,70,SP,'center',q*(1-seg(t,2.8,3.0)),10);
  const c=seg(t,2.9,3.4);if(c>0){const k=eio(Math.min(1,c*1.4));ball(lerp(330,520,k),1150,40,1-seg(t,3.4,3.6));ball(lerp(750,560,k),1150,40,1-seg(t,3.4,3.6));if(c>.7){burst(540,1150,120,seg(t,3.3,3.6)*(1-seg(t,3.8,4.2)));ball(540,1150,52,seg(t,3.4,3.6))}
    const s=back(seg(t,2.9,3.3));X.save();X.translate(540,400);X.scale(s,s);stroked(T('تصادم!','Collisions!'),0,0,110,SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // droplets move and collide; when they touch they stick: a bigger drop 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('تكبير','Zoomed in'),DRP,1);
  for(let i=0;i<16;i++){const x=150+rnd(i)*780+Math.sin(t*1.3+i)*40,y=480+rnd(i+5)*700+Math.cos(t*1.1+i)*40;if(Math.hypot(x-540,y-820)<160)continue;ball(x,y,14+rnd(i+2)*8,seg(t,4.4,4.8))}
  const k=eio(seg(t,6.4,7.6));const m=seg(t,7.5,7.8);
  if(m<1){ball(lerp(380,505,k),820,48,1-m);ball(lerp(700,575,k),820,48,1-m)}
  if(m>0){ball(540,820,lerp(60,70,seg(t,7.6,8.4)),m);glow(540,820,140,'rgba(124,200,255,.4)',m*(1-seg(t,8.0,9.0)))}
  if(seg(t,6.6,7.0)>0&&t<8.4)txt(T('تلتصق!','They stick!'),540,1150,56,WH,900,'center',seg(t,6.6,7.0));
  if(seg(t,8.5,8.9)>0)stroked(T('قطرة أكبر','A bigger drop'),540,1150,64,DRP,'center',seg(t,8.5,8.9),10);
  X.restore()}
function S3(t){ // the big drop falls faster and eats the small ones; grows and speeds up 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  const y=lerp(380,1120,seg(t,10.6,16.6));const R=lerp(36,72,seg(t,12.6,16.4));
  for(let i=0;i<22;i++){const x=440+rnd(i)*200,yy=460+rnd(i+7)*700;if(yy<y-R)ball(x+Math.sin(t+i)*6,yy,10,1);else if(yy<y+40)ball(lerp(x,540,.6),yy,10*(1-seg(yy,y-R,y+40)),1)}
  for(let i=0;i<5;i++){X.save();X.globalAlpha*=.6;X.strokeStyle='rgba(255,255,255,.7)';X.lineWidth=4;X.beginPath();X.moveTo(540-R*.6+i*R*.3,y-R*1.6-20);X.lineTo(540-R*.6+i*R*.3,y-R*1.6-110-seg(t,14.6,16)*80);X.stroke();X.restore()}
  rdrop(540,y,R,1);
  for(let i=0;i<10;i++){const x=180+rnd(i+20)*720,yy=460+rnd(i+30)*700;if(Math.abs(x-540)>140)ball(x,yy,10,.7)}
  if(seg(t,10.7,11.1)>0&&t<12.6)txt(T('الكبيرة تطيح أسرع','Big drops fall faster'),540,400,50,WH,900,'center',seg(t,10.7,11.1));
  if(seg(t,12.7,13.1)>0&&t<14.6)stroked(T('تاكل الصغار!','Eats the small ones!'),540,400,64,SP,'center',seg(t,12.7,13.1),10);
  if(seg(t,14.7,15.1)>0)stroked(T('تكبر وتسرع!','Grows and speeds up!'),540,400,64,DRP,'center',seg(t,14.7,15.1),10);
  X.restore()}
function S4(t){ // air can't hold it: it falls as rain; and it's not a teardrop 16.8–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  const f=seg(t,18.8,19.2)*(1-seg(t,20.6,20.9));
  if(t<19.2){X.save();X.globalAlpha*=1-seg(t,18.8,19.2);for(let i=0;i<5;i++){const k=(t*.7+i/5)%1;arrow(260+i*140,1200-k*60,260+i*140,1080-k*260,'rgba(255,255,255,.7)',8,1-k)}
    const fall=eio(seg(t,17.9,18.9));rdrop(540,lerp(700,1150,fall)-Math.sin(t*6)*(1-seg(t,17.8,17.9))*12,80,1);
    if(seg(t,17.0,17.4)>0)txt(T('الهوا ما يقدر يشيلها','The air can\'t hold it'),540,420,52,WH,900,'center',seg(t,17.0,17.4));X.restore()}
  if(f>0){cloud(540,520,1.5,f);for(let i=0;i<40;i++){const k=(t*1.3+rnd(i))%1;rdrop(250+rnd(i+4)*580,600+k*620,10+rnd(i+9)*8,f*(1-k*.3))}stroked(T('مطر!','Rain!'),540,1240,96,DRP,'center',f,12)}
  const td=seg(t,20.8,21.2);if(td>0){rdrop(540,800,130,td);X.save();X.globalAlpha*=seg(t,21.4,21.7);X.strokeStyle=RED;X.lineWidth=22;X.lineCap='round';X.beginPath();X.moveTo(380,600);X.lineTo(700,1000);X.moveTo(700,600);X.lineTo(380,1000);X.stroke();X.restore();stroked(T('مو دمعة!','Not a teardrop!'),540,420,80,RED,'center',td,12)}
  X.restore()}
function S5(t){ // small = ball, big = burger bun 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  const s=back(seg(t,23.2,23.6));if(s>0){ball(320,800,70*s,1);txt(T('صغيرة: كورة','Small: a ball'),320,960,46,WH,900,'center',Math.min(1,s))}
  const b=back(seg(t,25.0,25.4));if(b>0){bun(760,800,130*b,1);txt(T('كبيرة: خبز برجر','Big: a burger bun'),760,960,46,SP,900,'center',Math.min(1,b))}
  X.restore()}
function S6(t){ // next series teaser + subscribe 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;sea(t,1,1160);endCard(t,27.0,DRP,T('بكرة: ليش البحر أزرق؟','Tomorrow: why is the sea blue?'));X.restore()}
function endCard(t,t0,col,headTxt){ // next series + subscribe
  const p=back(seg(t,t0,t0+.4));if(p>0){X.save();X.translate(540,560);X.scale(p,p);stroked(headTxt,0,0,72,col,'center',1,12);X.restore()}
  const s=back(seg(t,t0+.6,t0+1.0));if(s>0){X.save();X.translate(540,820);X.scale(s,s);const lab=T('اشترك','Subscribe');X.font='900 72px Cairo';const w=X.measureText(lab).width+200;
    rr(-w/2,-70,w,140,70);X.fillStyle='#FF0033';X.fill();X.restore();txt(lab,540+T(-40,40)*s,826,72,WH,900,'center',s);
    const bx=540+T(150,-170),by=820,sw=Math.sin(t*14)*.25*seg(t,t0+1.0,t0+1.3);X.save();X.globalAlpha*=s;X.translate(bx,by);X.rotate(sw);X.beginPath();X.moveTo(-26,18);X.quadraticCurveTo(-26,-30,0,-32);X.quadraticCurveTo(26,-30,26,18);X.closePath();X.fillStyle=WH;X.fill();X.beginPath();X.arc(0,24,8,0,7);X.fill();X.restore()}
  const h=seg(t,t0+1.3,t0+1.7);if(h>0)txt(T('سلسلة جديدة','A new series'),540,1010,48,WH,800,'center',h);
}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);ball(330,820,90,1);txt('+',540,850,90,WH,900,'center',1);ball(750,820,90,1);bun(540,1060,110,1);
  stroked(T('تصادم القطرات','Drops collide'),540,380,T(96,84),SP,'center',1,16);rr(390,1200,300,90,45);X.fillStyle=RED;X.fill();txt(T('الجزء ٢','Part 2'),540,1247,52,WH,900,'center',1)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
