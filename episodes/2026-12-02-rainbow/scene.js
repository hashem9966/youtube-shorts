/* Episode: كيف يتكوّن قوس قزح؟ (each drop refracts, disperses, reflects inside, exits; millions of drops form the arc; sun behind you). Design time 0..30. */
const SUN='#FFD23F',BEAM='#FFFFFF',WATER='#7FC8FF',RB=['#FF3B3B','#FF8A1F','#FFE14D','#3DDC84','#3FA9F5','#4C5BFF','#9B4DFF'];
window.HIGHLIGHT=[['الأبيض',WH],['أبيض',WH],['سبعة',SP],['ألوان',SP],['الألوان',SP],['قطرة',WATER],['القطرة',WATER],['القطرات',WATER],['منشور',WATER],['ينكسر',SP],['فينكسر',SP],['يرتد',D],['عينيك',G],['قوسًا',SP],['الشمس',SUN],['المطر',WATER],
 ['white',WH],['seven',SP],['colors',SP],['raindrop',WATER],['drop',WATER],['drops',WATER],['prism',WATER],['bends',SP],['bounce',D],['eyes',G],['arc',SP],['sun',SUN],['rain',WATER]];

function sun(x,y,s,t,a=1){if(a<=0)return;glow(x,y,160*s,'rgba(255,210,63,.55)',a);X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(t*.3);
  X.strokeStyle=SUN;X.lineWidth=9*s;X.lineCap='round';for(let i=0;i<10;i++){const an=i*Math.PI/5;X.beginPath();X.moveTo(Math.cos(an)*74*s,Math.sin(an)*74*s);X.lineTo(Math.cos(an)*100*s,Math.sin(an)*100*s);X.stroke()}
  X.beginPath();X.arc(0,0,58*s,0,7);X.fillStyle=SUN;X.fill();X.restore()}
function line(x1,y1,x2,y2,col,w,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.strokeStyle=col;X.lineWidth=w;X.lineCap='round';X.beginPath();X.moveTo(x1,y1);X.lineTo(x2,y2);X.stroke();X.restore()}
function part(x1,y1,x2,y2,f,col,w,a=1){if(f<=0)return;line(x1,y1,lerp(x1,x2,f),lerp(y1,y2,f),col,w,a)}
function fan(x,y,ang,len,f,w,a=1,spread=.05){for(let k=0;k<7;k++){const an=ang+(k-3)*spread;part(x,y,x+Math.cos(an)*len,y+Math.sin(an)*len,f,RB[k],w,a)}}
function bigDrop(cx,cy,R,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.arc(cx,cy,R,0,7);const g=X.createRadialGradient(cx-R*.3,cy-R*.3,R*.1,cx,cy,R);g.addColorStop(0,'rgba(190,230,255,.35)');g.addColorStop(1,'rgba(80,160,230,.25)');
  X.fillStyle=g;X.fill();X.lineWidth=6;X.strokeStyle=WATER;X.stroke();X.beginPath();X.ellipse(cx-R*.45,cy-R*.45,R*.12,R*.2,-.7,0,7);X.fillStyle='rgba(255,255,255,.5)';X.fill();X.restore()}
function prism(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.beginPath();X.moveTo(0,-120);X.lineTo(110,80);X.lineTo(-110,80);X.closePath();
  X.fillStyle='rgba(190,230,255,.25)';X.fill();X.lineWidth=6;X.strokeStyle=WATER;X.stroke();X.restore()}
function person(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.fillStyle='#E9B48A';X.beginPath();X.arc(0,-150,40,0,7);X.fill();
  X.fillStyle='#3FA9F5';rr(-50,-104,100,140,26);X.fill();X.fillStyle='#2B3550';rr(-44,30,36,90,14);X.fill();rr(8,30,36,90,14);X.fill();X.restore()}
function arcBow(cx,cy,R,f,w,a=1){if(a<=0||f<=0)return;X.save();X.globalAlpha*=a;X.lineCap='butt';for(let k=0;k<7;k++){X.beginPath();X.strokeStyle=RB[k];X.lineWidth=w;X.arc(cx,cy,R-k*w,Math.PI,Math.PI+Math.PI*f);X.stroke()}X.restore()}
function cloud(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.fillStyle='#8A97AD';[[-70,0,60],[0,-30,75],[75,0,58],[0,15,60]].forEach(([u,v,r])=>{X.beginPath();X.arc(u,v,r,0,7);X.fill()});X.restore()}
function rain(x0,x1,y0,y1,t,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.strokeStyle=WATER;X.lineWidth=4;X.lineCap='round';for(let i=0;i<22;i++){const x=lerp(x0,x1,rnd(i+1));const ph=(t*1.2+rnd(i+9))%1;const y=lerp(y0,y1,ph);X.beginPath();X.moveTo(x,y);X.lineTo(x-6,y+26);X.stroke()}X.restore()}

/* drop geometry (physics diagram, same in both languages) */
const DC=[560,820],DR=250;
const P=(deg,dr=0)=>[DC[0]+Math.cos(deg*Math.PI/180)*(DR+dr),DC[1]+Math.sin(deg*Math.PI/180)*(DR+dr)];

function S1(t){ // hook 0–4.2: white beam → prism → 7 colors
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  sun(170,520,.9,t,eo(seg(t,0,.4)));
  const b=eo(seg(t,.2,.9));part(250,580,500,740,b,BEAM,16,1);
  prism(540,780,1.2,eo(seg(t,.3,.8)));
  const f=eo(seg(t,1.5,2.3));fan(580,770,.42,380,f,14,1,.07);
  if(f>0){const ci=seg(t,2.0,2.4);for(let k=0;k<7;k++){const an=.42+(k-3)*.07;const x=580+Math.cos(an)*410,y=770+Math.sin(an)*410;X.save();X.globalAlpha*=ci;X.beginPath();X.arc(x,y,12,0,7);X.fillStyle=RB[k];X.fill();X.restore()}}
  stroked(T('٧ ألوان!','7 colors!'),T(780,780),560,84,SP,'center',seg(t,1.6,2.0),12);
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(300,1050);X.scale(q*(1+.06*Math.sin(t*8)),q);stroked('?',0,0,150,SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // a raindrop is a prism; light enters and bends 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • قطرة = منشور','1 • A drop = a prism'),WATER,1);
  const g=back(seg(t,4.4,5.2));X.save();X.translate(DC[0],DC[1]);X.scale(g,g);X.translate(-DC[0],-DC[1]);bigDrop(DC[0],DC[1],DR,1);X.restore();
  const pr=seg(t,5.8,6.3)*(1-seg(t,7.6,8.0));prism(860,500,.55,pr);arrow(780,560,700,620,WH,6,pr);
  const E=P(216);const inn=eo(seg(t,8.0,8.8));part(100,E[1],E[0],E[1],inn,BEAM,14,1);
  if(inn>=1){const back0=P(0);part(E[0],E[1],back0[0],back0[1],eo(seg(t,8.8,9.6)),BEAM,12,1);
    // bend marker
    X.save();X.globalAlpha*=seg(t,9.0,9.4);X.strokeStyle=SP;X.lineWidth=5;X.setLineDash([10,10]);X.beginPath();X.moveTo(E[0],E[1]);X.lineTo(E[0]+150,E[1]);X.stroke();X.setLineDash([]);X.restore();
    stroked(T('ينكسر!','Bends!'),E[0]-110,E[1]-80,60,SP,'center',seg(t,9.2,9.6),9)}
  X.restore()}
function S3(t){ // colors separate, reflect inside 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • تنفصل الألوان','2 • Colors split'),SP,1);
  bigDrop(DC[0],DC[1],DR,1);const E=P(216);line(100,E[1],E[0],E[1],BEAM,14,1);
  const f1=eo(seg(t,10.6,12.0));const f2=eo(seg(t,14.6,15.8));const f3=eo(seg(t,15.6,16.6));
  for(let k=0;k<7;k++){const B=P(-8+k*3),O=P(128+k*4);part(E[0],E[1],B[0],B[1],f1,RB[k],7,1);
    if(f2>0)part(B[0],B[1],O[0],O[1],f2,RB[k],7,1);
    if(f3>0){const an=(128+k*4)*Math.PI/180+.35;part(O[0],O[1],O[0]+Math.cos(an)*230,O[1]+Math.sin(an)*230,f3,RB[k],8,1)}}
  if(f2>0){const B=P(1);glow(B[0],B[1],70,'rgba(34,195,166,.7)',seg(t,14.6,15.0)*(1-seg(t,15.6,16.2)));stroked(T('يرتد','Bounces'),B[0]-40,B[1]-150,56,D,'center',seg(t,14.8,15.2),9)}
  X.restore()}
function S4(t){ // millions of drops → full arc 17.0–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • ملايين القطرات','3 • Millions of drops'),WATER,1);
  const pa=eo(seg(t,17.0,17.5));person(540,1180,1,pa);
  // single drop sending colour to the eye
  const d1=seg(t,17.2,17.6);if(d1>0){X.save();X.globalAlpha*=d1;X.beginPath();X.arc(300,560,16,0,7);X.fillStyle=WATER;X.fill();X.restore();fan(300,560,Math.atan2(1030-560,540-300),300,eo(seg(t,17.4,18.6)),6,d1,.02)}
  const many=seg(t,18.8,19.4);for(let i=0;i<60;i++){const an=Math.PI+Math.PI*rnd(i+3);const r=360+rnd(i+40)*80;const x=540+Math.cos(an)*r,y=1080+Math.sin(an)*r;if(y<430)continue;
    X.save();X.globalAlpha*=many*(.5+.5*Math.sin(t*4+i));X.beginPath();X.arc(x,y,7,0,7);X.fillStyle=WATER;X.fill();X.restore()}
  arcBow(540,1080,420,eio(seg(t,20.8,22.4)),16,1);
  X.restore()}
function S5(t){ // sun behind you, rain in front 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • السر في مكانك','4 • Where you stand'),SUN,1);
  const SX=T(820,240),RX=T(260,800);
  sun(SX,520,.8,t,eo(seg(t,23.2,23.6)));txt(T('خلفك','Behind you'),SX,660,44,SUN,900,'center',seg(t,23.3,23.7));
  person(540,1180,.95,1);arrow(T(470,610),980,T(360,720),980,WH,8,seg(t,23.4,23.8));
  const r=eo(seg(t,25.0,25.5));cloud(RX,560,1,r);rain(RX-120,RX+120,620,1000,t,r);txt(T('أمامك','In front'),RX,1080,44,WATER,900,'center',r);
  arcBow(RX,1000,220,eio(seg(t,25.3,26.4)),10,r);
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);
  line(160,760,500,760,BEAM,16,seg(t,27.0,27.3));prism(560,760,1,1);fan(600,760,0,330,eo(seg(t,27.2,28.0)),12,1,.06);
  stroked(T('٧ ألوان في كل شعاع','7 colors in every ray'),540,520,T(78,72),SP,'center',seg(t,27.3,27.7),12);
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1130);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1132,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);arcBow(540,1260,420,1,18,1);line(140,620,480,620,BEAM,16,1);prism(540,630,1.1,1);fan(585,625,.2,330,1,13,1,.06);
  stroked(T('سر القطرة','The raindrop secret'),540,340,T(110,86),SP,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
