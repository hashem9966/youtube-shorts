/* Episode: كيف ينظّف الصابون الدهون؟ (soap molecule: water-loving head + grease-loving tail; tails dig into grease, form a ball (micelle); heads hold water, which carries it away). Design time 0..30. */
const HEAD='#3FA9F5',TAIL='#FFB020',GREASE='#C9A227',WATER='#7FC8FF',SKIN='#E9B48A',FOAM='#EAF4FF';
window.HIGHLIGHT=[['جزيء',HEAD],['الصابون',HEAD],['الدهون',GREASE],['الزيت',GREASE],['الماء',WATER],['بالماء',WATER],['رأس',HEAD],['الرؤوس',HEAD],['ذيل',TAIL],['الذيول',TAIL],['كرة',D],['الكرة',D],['جسر',SP],['يديك',SKIN],
 ['molecule',HEAD],['soap',HEAD],['Soap',HEAD],['grease',GREASE],['oil',GREASE],['water',WATER],['head',HEAD],['heads',HEAD],['tail',TAIL],['tails',TAIL],['ball',D],['bridges',SP],['hands',SKIN]];

function mol(x,y,s,ang,a=1,t=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(ang);X.scale(s,s);
  X.strokeStyle=TAIL;X.lineWidth=9;X.lineCap='round';X.beginPath();X.moveTo(20,0);for(let i=1;i<=8;i++)X.lineTo(20+i*13,(i%2?-9:9)+Math.sin(t*6+i)*2);X.stroke();
  X.beginPath();X.arc(0,0,24,0,7);X.fillStyle=HEAD;X.fill();X.lineWidth=4;X.strokeStyle='rgba(255,255,255,.6)';X.stroke();X.restore()}
function blob(x,y,r,t,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();for(let i=0;i<=40;i++){const an=i/40*Math.PI*2;const rr2=r*(1+.08*Math.sin(an*5+t*2)+.05*Math.sin(an*3-t));X.lineTo(x+Math.cos(an)*rr2,y+Math.sin(an)*rr2)}X.closePath();
  const g=X.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r);g.addColorStop(0,'#F2D36B');g.addColorStop(1,GREASE);X.fillStyle=g;X.fill();X.beginPath();X.ellipse(x-r*.35,y-r*.35,r*.15,r*.1,-.6,0,7);X.fillStyle='rgba(255,255,255,.55)';X.fill();X.restore()}
function hand(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.fillStyle=SKIN;rr(-110,-40,220,240,70);X.fill();
  for(let i=0;i<4;i++){rr(-104+i*54,-200,46,190,23);X.fill()}X.save();X.translate(110,40);X.rotate(-.6);rr(-20,-100,44,140,22);X.fill();X.restore();X.restore()}
function drop(x,y,s,col=WATER,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.beginPath();X.moveTo(0,-30);X.bezierCurveTo(14,-12,22,0,22,10);X.arc(0,10,22,0,Math.PI);X.bezierCurveTo(-22,0,-14,-12,0,-30);X.fillStyle=col;X.fill();X.restore()}
function glass(x,y,a=1,t=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.save();rr(-130,-200,260,400,24);X.clip();
  X.fillStyle=WATER;X.globalAlpha*=.75;X.fillRect(-130,-40,260,240);X.globalAlpha=a;X.fillStyle=GREASE;X.fillRect(-130,-110+Math.sin(t*2)*3,260,72);X.restore();
  X.lineWidth=7;X.strokeStyle='rgba(255,255,255,.8)';rr(-130,-200,260,400,24);X.stroke();X.restore()}
function micelle(x,y,R,t,a=1,n=14){if(a<=0)return;blob(x,y,R*.62,t,a);for(let i=0;i<n;i++){const an=i/n*Math.PI*2+t*.2;mol(x+Math.cos(an)*(R+20),y+Math.sin(an)*(R+20),.7,an+Math.PI,a,t)}}

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  hand(540,900,1.15,eo(seg(t,0,.5)));
  const B=[[470,780],[600,700],[520,980]];B.forEach(([x,y],i)=>{const pull=eo(seg(t,1.6+i*.15,2.6+i*.15));blob(x+pull*T(-320,320),y-pull*120,34,t,1)});
  for(let i=0;i<3;i++){const p=eo(seg(t,1.0+i*.15,1.6+i*.15)),pull=eo(seg(t,1.6+i*.15,2.6+i*.15));const [bx,by]=B[i];
    mol(lerp(T(980,100),bx+20,p)+pull*T(-320,320),lerp(300,by,p)-pull*120,1,T(Math.PI,0),seg(t,1.0,1.3),t)}
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(T(220,860),560);X.scale(q*(1+.06*Math.sin(t*8)),q);stroked('?',0,0,150,SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // water and oil don't mix; water slides over grease 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • لا يختلطان','1 • They don\'t mix'),GREASE,1);
  const g1=eo(seg(t,4.4,4.9))*(1-seg(t,6.2,6.5));glass(540,800,g1,t);
  if(g1>0){txt(T('زيت','Oil'),T(330,750),690,48,GREASE,900,'center',g1);txt(T('ماء','Water'),T(330,750),880,48,WATER,900,'center',g1)}
  const p2=eo(seg(t,6.4,6.9));if(p2>0){X.save();X.globalAlpha*=p2;rr(200,1040,680,40,20);X.fillStyle='#D8DEE8';X.fill();X.restore();blob(540,1000,80,t,p2);
    for(let i=0;i<6;i++){const ph=(t*.9+i/6)%1;const x=470+i*28,y=lerp(500,1000,Math.min(1,ph*1.6));const sl=Math.max(0,ph*1.6-1)/.6;drop(x+sl*T(-260,260)*(i%2?1:-1),y-60+sl*40,.9,WATER,p2*(1-sl*.6))}}
  const x=back(seg(t,8.4,8.8));if(x>0){X.save();X.globalAlpha*=a;X.translate(540,780);X.scale(x,x);X.strokeStyle=RED;X.lineWidth=18;X.lineCap='round';X.beginPath();X.moveTo(-70,-70);X.lineTo(70,70);X.moveTo(70,-70);X.lineTo(-70,70);X.stroke();X.restore()}
  X.restore()}
function S3(t){ // soap molecule: water-loving head, grease-loving tail 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • جزيء الصابون','2 • The soap molecule'),HEAD,1);
  const m=back(seg(t,10.6,11.3));X.save();X.translate(T(720,360),780);X.scale(m,m);mol(0,0,3.4,T(Math.PI,0),1,t);X.restore();
  const HX=T(720,360),TX=T(360,720);
  const h=seg(t,12.6,13.0);if(h>0){glow(HX,780,140,'rgba(63,169,245,.5)',h*(.6+.4*Math.sin(t*5)));drop(HX,600+Math.sin(t*4)*8,1.3,WATER,h);txt(T('يحب الماء','Loves water'),HX,1010,50,HEAD,900,'center',h)}
  const tl=seg(t,14.6,15.0);if(tl>0){blob(TX,600,52,t,tl);txt(T('يحب الدهون','Loves grease'),TX,1010,50,TAIL,900,'center',tl)}
  X.restore()}
function S4(t){ // tails dig in, surround, ball 17.0–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • الحصار','3 • Surrounded'),TAIL,1);
  const shrink=eio(seg(t,20.8,22.4));const R=lerp(170,110,shrink);
  blob(540,800,R*.95,t,1);
  const n=14;for(let i=0;i<n;i++){const st=17.0+i*.12+(i>4?1.6:0);const p=eo(seg(t,st,st+.6));const an=i/n*Math.PI*2+t*.15*shrink;
    const far=R+260,near=R+18;const d=lerp(far,near,p);mol(540+Math.cos(an)*d,800+Math.sin(an)*d,.8,an+Math.PI,seg(t,st,st+.2),t)}
  const b=seg(t,22.2,22.6);if(b>0)stroked(T('كرة!','A ball!'),540,1220,70,D,'center',b,10);
  X.restore()}
function S5(t){ // heads hold water; water carries it away 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • الماء يحملها','4 • Water carries it'),WATER,1);
  X.save();X.globalAlpha*=.35;X.fillStyle=WATER;X.fillRect(90,560,850,520);X.restore();
  const go=eio(seg(t,25.0,26.6));const mx=lerp(540,T(140,940),go);micelle(mx,820,95,t,1-go*.5);
  for(let i=0;i<5;i++){const ph=(t*1.1+i/5)%1;X.save();X.globalAlpha*=.6;X.strokeStyle='#fff';X.lineWidth=5;X.lineCap='round';const y=620+i*100;const x0=T(860,220)-ph*T(1,-1)*600;X.beginPath();X.moveTo(x0,y);X.lineTo(x0+T(-90,90),y);X.stroke();X.restore()}
  const s=seg(t,25.4,25.8);if(s>0)stroked(T('نظيف!','Clean!'),540,1210,72,D,'center',s,10);
  X.restore()}
function S6(t){ // payoff: soap is a bridge 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);
  drop(T(800,280),800,2.6,WATER,1);blob(T(280,800),800,90,t,1);
  const m=eo(seg(t,27.0,27.6));X.save();X.translate(T(650,430),800);X.scale(m,m);mol(0,0,2.4,T(Math.PI,0),1,t);X.restore();
  stroked(T('جسر بين الماء والدهون','A bridge: water ↔ grease'),540,520,T(70,66),SP,'center',seg(t,27.2,27.6),12);
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1130);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1132,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);micelle(540,820,140,1.5,1,16);stroked(T('فخّ صغير!','Tiny trap!'),540,340,T(116,96),TAIL,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
