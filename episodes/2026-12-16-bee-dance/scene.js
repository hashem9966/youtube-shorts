/* Episode: كيف ترقص النحلة لتدل على الزهور؟ (a forager back in the hive performs the waggle dance, a figure-eight with a straight waggle run; the run's angle from vertical on the comb equals the food's direction relative to the sun; the duration of the waggle encodes distance; follower bees track the dancer with their antennae; Karl von Frisch decoded it and shared the 1973 Nobel Prize in Physiology or Medicine). Design time 0..30. */
const BEE='#FFC93D',BEEK='#2B2B2B',COMB='#E0A43A',COMB2='#B87A1E',FLW='#FF6FA8',SUNC='#FFD23F',GOLD='#FFD23F',PATH='#FFFFFF';
window.HIGHLIGHT=[['النحلة',BEE],['ترقص',SP],['أخواتها',BEE],['الأخوات',BEE],['الزهور',FLW],['الخلية',COMB],['ثمانية',SP],['تهز',SP],['الهزة',SP],['السر',SP],['الشمس',SUNC],['الزاوية',SP],['المسافة',SP],['أبعد',SP],['فون',GOLD],['فريش',GOLD],['نوبل',GOLD],['خريطة',D],
 ['bee',BEE],['dances',SP],['dance',SP],['sisters',BEE],['flowers',FLW],['hive',COMB],['eight',SP],['wiggling',SP],['wiggle',SP],['sun',SUNC],['angle',SP],['distance',SP],['farther',SP],['Frisch',GOLD],['Nobel',GOLD],['map',D]];

function combBg(a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.shadowColor='transparent';X.beginPath();rr(90,410,900,880,30);X.fillStyle=COMB2;X.fill();X.clip();X.strokeStyle='rgba(255,220,140,.55)';X.lineWidth=4;const r=46;for(let j=0;j<14;j++)for(let i=0;i<12;i++){const x=90+i*r*1.5,y=410+j*r*1.732+(i%2)*r*.866;X.beginPath();for(let k=0;k<6;k++){const an=k*Math.PI/3;X.lineTo(x+Math.cos(an)*r*.95,y+Math.sin(an)*r*.95)}X.closePath();X.fillStyle=(i+j)%5?COMB:'#F2C45A';X.fill();X.stroke()}X.restore()}
function bee(x,y,s,t,ang=0,a=1,wig=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(ang+Math.sin(t*40)*.25*wig);X.scale(s,s);
  X.fillStyle='rgba(220,240,255,.75)';[-1,1].forEach(k=>{X.beginPath();X.ellipse(-5,k*22,22,12+Math.sin(t*60)*3,k*.4,0,7);X.fill()});
  X.beginPath();X.ellipse(0,0,34,20,0,0,7);vfill(BEE,-20,20);X.fillStyle=BEEK;[-14,0,14].forEach(u=>X.fillRect(u-4,-19,8,38));X.beginPath();X.arc(34,0,13,0,7);X.fillStyle=BEEK;X.fill();
  X.strokeStyle=BEEK;X.lineWidth=3;X.beginPath();X.moveTo(42,-6);X.lineTo(56,-18);X.moveTo(42,6);X.lineTo(56,18);X.stroke();X.restore()}
function flower(x,y,s,a=1,col=FLW){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.strokeStyle='#3E9B4F';X.lineWidth=8;X.beginPath();X.moveTo(0,0);X.lineTo(0,90);X.stroke();for(let i=0;i<6;i++){const an=i/6*6.283;X.beginPath();X.ellipse(Math.cos(an)*26,Math.sin(an)*26,20,12,an,0,7);X.fillStyle=col;X.fill()}X.beginPath();X.arc(0,0,14,0,7);rfill(SUNC,0,0,14);X.restore()}
function sun(x,y,r,a=1){if(a<=0)return;glow(x,y,r*2.4,'rgba(255,210,63,.6)',a);X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,r,0,7);rfill(SUNC,x,y,r);X.restore()}
function fig8(cx,cy,w,h,k,ang=0,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(cx,cy);X.rotate(ang);X.strokeStyle=PATH;X.lineWidth=6;X.setLineDash([14,10]);X.beginPath();const N=120;for(let i=0;i<=N*k;i++){const u=i/N*6.283;const x=Math.sin(u)*w,y=Math.sin(u*2)*h*.5;i?X.lineTo(y,x):X.moveTo(y,x)}X.stroke();X.setLineDash([]);X.strokeStyle=RED;X.lineWidth=10;X.beginPath();X.moveTo(0,-w*.6);X.lineTo(0,w*.6);X.stroke();X.restore()}

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  combBg(1);const u=t*2.2;const bx=540+Math.sin(u*2)*90,by=800+Math.sin(u)*200;bee(bx,by,1.6,t,Math.PI/2+Math.cos(u)*.5,1,Math.abs(Math.cos(u))>.8?1:0);
  const f=seg(t,1.5,1.9);if(f>0){for(let i=0;i<3;i++)flower(220+i*300,1180,.9,f)}
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(T(840,240),500);X.scale(q*(1+.06*Math.sin(t*8)),q);stroked('?',0,0,150,SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // back at the hive she traces a figure eight and wiggles in the middle 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • رقصة الثمانية','1 • Figure-eight dance'),SP,1);combBg(1);
  const k=seg(t,6.4,8.4);fig8(540,820,260,300,k,0,seg(t,6.4,6.8));const u=k*6.283;bee(540+Math.sin(u*2)*150,820+Math.sin(u)*260,1.3,t,Math.PI/2*(Math.cos(u)>0?1:-1),1,seg(t,8.4,8.8));
  const w=seg(t,8.4,8.8);if(w>0)stroked(T('هزّة!','Wiggle!'),T(820,260),820,66,RED,'center',w,10);
  X.restore()}
function S3(t){ // wiggle direction: up = toward the sun; tilted = same angle off the sun 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • الاتجاه','2 • Direction'),SUNC,1);
  const L=T(760,320),R=T(320,760);X.save();X.beginPath();rr(L-200,470,400,560,24);X.fillStyle=COMB;X.fill();X.restore();txt(T('الخلية','Hive'),L,1080,40,COMB,900,'center',1);
  X.save();X.beginPath();rr(R-200,470,400,560,24);X.fillStyle='#3E7A3A';X.fill();X.restore();txt(T('الحقل','Field'),R,1080,40,'#7FD37D',900,'center',1);
  const tilt=eio(seg(t,14.6,15.4))*.7;sun(R,520,36,1);X.save();X.translate(L,760);X.rotate(T(-1,1)*tilt);X.strokeStyle=RED;X.lineWidth=12;X.beginPath();X.moveTo(0,120);X.lineTo(0,-150);X.stroke();X.restore();bee(L+Math.sin(T(-1,1)*tilt)*-150*-1,760-Math.cos(tilt)*150,1,t,-Math.PI/2+T(-1,1)*tilt,1,1);
  X.save();X.translate(R,920);X.rotate(T(-1,1)*tilt);arrow(0,0,0,-300,SUNC,10,seg(t,12.6,13.0));X.restore();flower(R+Math.sin(T(-1,1)*tilt)*300,920-Math.cos(tilt)*300+40,.6,seg(t,12.6,13.0));
  if(tilt>0)txt(T('نفس الزاوية','Same angle'),540,1160,48,SP,900,'center',seg(t,14.8,15.2));
  X.restore()}
function S4(t){ // wiggle length = distance; sisters touch her and learn 17.0–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • المسافة','3 • Distance'),SP,1);combBg(.5);
  const k=seg(t,17.2,19.6);[[600,T('قريبة','Near'),.4],[900,T('بعيدة','Far'),1]].forEach(([y,lab,len],i)=>{const w=lerp(0,600,Math.min(k/len,1)*len);X.save();X.beginPath();rr(T(840-w,240),y-30,w,60,30);X.fillStyle=RED;X.fill();X.restore();bee(T(840-w,240+w),y,.9,t,T(Math.PI,0),1,1);txt(lab,T(840,240),y-70,40,WH,900,'center',1);flower(T(180,900)+T(i?0:300,i?0:-300),y-10,.55,seg(t,19.4,19.8))});
  const s=seg(t,20.8,21.4);if(s>0){bee(540,1150,1.1,t,Math.PI/2,1,1);for(let i=0;i<4;i++){const an=i/4*6.283+.4;bee(540+Math.cos(an)*130,1150+Math.sin(an)*70,.8,t,an+Math.PI,s)}}
  X.restore()}
function S5(t){ // decoded by Karl von Frisch, Nobel Prize 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • نوبل','4 • Nobel'),GOLD,1);
  const m=back(seg(t,25.0,25.4));X.save();X.translate(540,800);X.scale(Math.max(m,.001),Math.max(m,.001));X.strokeStyle='#3B6EA5';X.lineWidth=40;X.beginPath();X.moveTo(-80,-320);X.lineTo(0,-160);X.lineTo(80,-320);X.stroke();X.beginPath();X.arc(0,0,170,0,7);rfill(GOLD,0,0,170);X.restore();
  if(m>0){txt(T('نوبل','Nobel'),540,790,64,'#7A5200',900,'center',m);txt(T('١٩٧٣','1973'),540,860,44,'#7A5200',900,'center',m)}
  txt(T('كارل فون فريش','Karl von Frisch'),540,1100,60,WH,900,'center',seg(t,23.2,23.6));bee(T(820,260),1200,1,t,0,seg(t,23.2,23.6),1);
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);combBg(.6);fig8(540,850,220,260,1,0,1);const u=t*2.2;bee(540+Math.sin(u*2)*130,850+Math.sin(u)*220,1.2,t,Math.PI/2*(Math.cos(u)>0?1:-1),1,1);
  stroked(T('الرقصة خريطة!','The dance is a map!'),540,500,T(84,74),D,'center',seg(t,27.1,27.5),12);
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1225);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1227,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);combBg(1);fig8(540,850,240,280,1,0,1);bee(540,850,1.6,0,Math.PI/2,1,0);stroked(T('رقصة سرية!','Secret dance!'),540,300+130,T(120,100),SP,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
