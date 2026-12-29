/* Episode: المصعد الجزء ٢ (payoff). Floor magnets fixed in the hoistway at each landing are read by Hall-effect sensors on the car; as the car nears the floor the sensor detects the magnet and the drive slows; up and down leveling sensors stop the car when the magnet sits between them, so the floor is level; the controller corrects its encoder count at each floor so errors don't accumulate. Sources: MCI iControl manual (floor leveling magnets), US patents CA2139142C, 6435315, 9567188; Elevator World. */
const OKC='#3FD17A',SHAFT='#1A2438',CAB='#C8D0DA',ROPE='#8A97AE',MOT='#3A4560',ENC='#5EC8FF',GAP='#FF4D4D';
window.HIGHLIGHT=[['مغناطيسات',RED],['مغناطيس',RED],['المغناطيس',RED],['حساسات',SP],['الحساس',SP],['حساس',SP],['يبطئ',ENC],['يوقف',OKC],['المستوى',OKC],['يصحح',OKC],['شاحن',SP],['٧',SP],['بالضبط',SP],['رقم',SP],['ماتور',ENC],['بكرة',ENC],['حبال',ROPE],['عداد',ENC],['لفة',SP],['نزل',ENC],['طلع',ENC],['تتمدد',RED],['يغلط',RED],['سنتيمترات',RED],['أعلى',RED],['بتطيح',RED],['اشترك',RED]];

function panel(x,y,s,t,pressed,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);rr(-130,-260,260,520,24);vfill('#9AA8BC',-260,260);shine(-60,-180,20,120,1);
  for(let i=0;i<10;i++){const n=10-i,cx=(i%2?50:-50),cy=-200+Math.floor(i/2)*90;X.beginPath();X.arc(cx,cy,32,0,7);const on=n===7&&pressed>0;rfill(on?'#FFE45C':'#E9EEF5',cx-8,cy-8,32);if(on){glow(cx,cy,70,'rgba(255,228,92,.6)',pressed)}txt(T(AR(n),String(n)),cx,cy+12,32,'#22304A',900,'center',1)}X.restore()}
function shaft(x,y0,y1,w,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;rr(x-w/2,y0,w,y1-y0,8);vfill(SHAFT,y0,y1);X.strokeStyle='#2E3A55';X.lineWidth=4;for(let y=y0+60;y<y1;y+=90){X.beginPath();X.moveTo(x-w/2,y);X.lineTo(x-w/2+24,y);X.stroke();X.beginPath();X.moveTo(x+w/2,y);X.lineTo(x+w/2-24,y);X.stroke()}X.restore()}
function cab(x,y,w,h,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;rr(x-w/2,y-h/2,w,h,10);vfill(CAB,y-h/2,y+h/2);X.fillStyle='#8A97AE';X.fillRect(x-2,y-h/2+10,4,h-20);shine(x-w*.3,y-h*.25,w*.08,h*.25,1);X.restore()}
function sheave(x,y,r,t,a=1,spin=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,r,0,7);rfill('#9AA8BC',x-r*.3,y-r*.3,r);X.translate(x,y);X.rotate(t*spin);X.strokeStyle='#4A5A70';X.lineWidth=8;for(let i=0;i<4;i++){X.rotate(Math.PI/2);X.beginPath();X.moveTo(0,0);X.lineTo(r*.85,0);X.stroke()}X.restore();X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,r*.18,0,7);X.fillStyle='#22304A';X.fill();X.restore()}
function motor(x,y,s,t,a=1,spin=1){if(a<=0)return;X.save();X.globalAlpha*=a;rr(x-120*s,y-70*s,240*s,140*s,20*s);vfill(MOT,y-70*s,y+70*s);X.restore();sheave(x+150*s,y,60*s,t,a,spin)}
function counter(x,y,n,a=1,col=ENC){if(a<=0)return;X.save();X.globalAlpha*=a;rr(x-170,y-60,340,120,20);X.fillStyle='#0B111C';X.fill();X.strokeStyle=col;X.lineWidth=5;X.stroke();X.restore();txt(T(AR(String(n).padStart(5,'0')),String(n).padStart(5,'0')),x,y+20,64,col,900,'center',a)}

function magnetH(x,y,s,a=1,glowA=0){if(a<=0)return;if(glowA>0)glow(x,y,70*s,'rgba(255,228,92,.6)',glowA);X.save();X.globalAlpha*=a;rr(x-18*s,y-40*s,36*s,40*s,6);X.fillStyle=RED;X.fill();rr(x-18*s,y,36*s,40*s,6);X.fillStyle='#3D7BFF';X.fill();X.restore()}
function sensor(x,y,s,on,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;rr(x-26*s,y-20*s,52*s,40*s,8);X.fillStyle='#22304A';X.fill();X.beginPath();X.arc(x,y,9*s,0,7);X.fillStyle=on?SP:'#4A5A70';X.fill();if(on){glow(x,y,40*s,'rgba(255,228,92,.7)',1)}X.restore()}
function pad(x,y,s,t,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.beginPath();X.ellipse(0,40,150,40,0,0,7);vfill('#2B3550',0,80);rr(-60,-160,120,220,20);vfill('#22304A',-160,60);rr(-50,-148,100,190,12);X.fillStyle='#0E1A30';X.fill();txt('⚡',0,-40,60,SP,900,'center',.6+.4*Math.sin(t*4));X.restore()}

function S1(t){ // recap: the counter drifts; how does it stop to the millimetre? hidden magnets 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  X.save();rr(140,860,800,40,6);vfill('#6A5A44',860,900);X.restore();
  const off=60*(1-seg(t,3.2,4.0));X.save();rr(540,560-off,360,300,10);vfill(CAB,560-off,860-off);X.restore();
  counter(330,1100,1520,eo(seg(t,0,.4)),RED);
  if(seg(t,1.5,1.9)>0)stroked(T('بالمليمتر؟','To the millimetre?'),540,420,84,SP,'center',seg(t,1.5,1.9)*(1-seg(t,2.8,3.0)),12);
  const m=back(seg(t,2.9,3.3));if(m>0){magnetH(250,620,1.6*m,1,1);X.save();X.translate(540,420);X.scale(m,m);stroked(T('مغناطيسات مخفية!','Hidden magnets!'),0,0,T(80,66),SP,'center',1,12);X.restore()}
  X.restore()}
function S2(t){ // a small magnet fixed exactly at every floor; sensors on the car feel it 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('ممر المصعد','The shaft'),ENC,1);shaft(540,330,1280,300,1);
  for(let f=0;f<6;f++){const y=1220-f*170;X.fillStyle='rgba(255,255,255,.15)';X.fillRect(390,y,300,4);txt(T('دور '+AR(f+1),'Floor '+(f+1)),820,y+10,30,MU,800,'left',1);magnetH(410,y-20,.8,seg(t,4.6+f*.1,5.0+f*.1),seg(t,6.4,6.8)*(.5+.5*Math.sin(t*5+f)))}
  const cy=lerp(1100,800,seg(t,8.4,10.2));cab(560,cy,200,130,1);
  const s=seg(t,8.4,8.8);if(s>0){sensor(450,cy-30,1,false,s);sensor(450,cy+30,1,false,s);txt(T('حساسات','Sensors'),300,cy+12,40,SP,900,'center',s)}
  X.restore()}
function S3(t){ // as it nears the floor the sensor catches the magnet; motor slows down 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  shaft(540,330,1280,300,1);const fy=760;X.fillStyle='rgba(255,255,255,.25)';X.fillRect(390,fy,300,6);magnetH(410,fy-20,.9,1,seg(t,12.6,13.0));
  const k=seg(t,10.6,16.4);const v=k<.45?1:lerp(1,.15,(k-.45)/.55);const cy=lerp(1180,fy+5,1-Math.pow(1-k,1.6));cab(560,cy,200,130,1);
  const on=Math.abs(cy-30-(fy-20))<110;sensor(450,cy-30,1,on&&t>12.6,1);sensor(450,cy+30,1,false,1);
  gauge(850,520,90,v*.9,1);txt(T('السرعة','Speed'),850,660,40,WH,900,'center',1);
  if(seg(t,12.7,13.1)>0&&t<14.6)stroked(T('لقطه!','Caught it!'),300,520,64,SP,'center',seg(t,12.7,13.1),10);
  if(seg(t,14.7,15.1)>0)stroked(T('يبطئ…','Slowing…'),300,520,64,ENC,'center',seg(t,14.7,15.1),10);
  X.restore()}
function gauge(x,y,r,v,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,r,0,7);rfill('#E9EEF5',x,y,r);X.lineWidth=10;X.strokeStyle='#8A97AE';X.stroke();const an=Math.PI*.75+v*Math.PI*1.5;X.strokeStyle=RED;X.lineWidth=9;X.lineCap='round';X.beginPath();X.moveTo(x,y);X.lineTo(x+Math.cos(an)*r*.75,y+Math.sin(an)*r*.75);X.stroke();X.beginPath();X.arc(x,y,12,0,7);X.fillStyle='#22304A';X.fill();X.restore()}
function S4(t){ // a sensor above and below; when the magnet is exactly between them it stops level 16.8–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('حساس فوق وحساس تحت','Sensor up, sensor down'),SP,1);
  const my=lerp(1050,800,eio(seg(t,17.0,20.8)));
  X.save();rr(380,520,260,560,16);vfill(CAB,520,1080);X.restore();
  const up=Math.abs(my-680)<60,dn=Math.abs(my-920)<60;sensor(700,680,1.6,up||t>20.8,1);sensor(700,920,1.6,dn||t>20.8,1);
  magnetH(830,my,1.4,1,t>20.8?1:0);
  if(t>18.8&&seg(t,18.8,19.2)>0&&t<20.8)txt(T('لازم يكون بينهم','Must sit between'),540,1200,46,WH,800,'center',seg(t,18.8,19.2));
  const ok=seg(t,20.8,21.2);if(ok>0){X.save();X.globalAlpha*=ok;X.fillStyle='#6A5A44';X.fillRect(140,1080,800,30);X.restore();stroked(T('يوقف! ✓','Stop! ✓'),540,1220,80,OKC,'center',ok,12);txt(T('نفس المستوى','Perfectly level'),540,440,52,OKC,900,'center',ok)}
  X.restore()}
function S5(t){ // every stop it corrects the counter, so errors don't add up 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  const fix=seg(t,23.6,24.2);counter(540,700,fix<1?1520:1500,1,fix<1?RED:OKC);
  if(fix>0){X.save();X.globalAlpha*=fix;X.strokeStyle=OKC;X.lineWidth=16;X.lineCap='round';X.beginPath();X.moveTo(720,600);X.lineTo(760,640);X.lineTo(840,550);X.stroke();X.restore()}
  if(seg(t,23.3,23.7)>0&&t<25)stroked(T('يصحح العداد','Resets the counter'),540,420,72,OKC,'center',seg(t,23.3,23.7),12);
  const q=back(seg(t,25.0,25.4));if(q>0){X.save();X.translate(540,1000);X.scale(q,q);stroked(T('الغلط ما يتجمع!','Errors never pile up!'),0,0,T(72,60),SP,'center',1,12);X.restore()}
  X.restore()}
function S6(t){ // next series teaser + subscribe 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;pad(540,1180,.6,t,1);endCard(t,27.0,SP,T('بكرة: شاحن بلا سلك!','Tomorrow: wireless charging!'));X.restore()}
function endCard(t,t0,col,headTxt){ // next series + subscribe
  const p=back(seg(t,t0,t0+.4));if(p>0){X.save();X.translate(540,560);X.scale(p,p);stroked(headTxt,0,0,76,col,'center',1,12);X.restore()}
  const s=back(seg(t,t0+.6,t0+1.0));if(s>0){X.save();X.translate(540,820);X.scale(s,s);const lab=T('اشترك','Subscribe');X.font='900 72px Cairo';const w=X.measureText(lab).width+200;
    rr(-w/2,-70,w,140,70);X.fillStyle='#FF0033';X.fill();X.restore();txt(lab,540+T(-40,40)*s,826,72,WH,900,'center',s);
    const bx=540+T(150,-170),by=820,sw=Math.sin(t*14)*.25*seg(t,t0+1.0,t0+1.3);X.save();X.globalAlpha*=s;X.translate(bx,by);X.rotate(sw);X.beginPath();X.moveTo(-26,18);X.quadraticCurveTo(-26,-30,0,-32);X.quadraticCurveTo(26,-30,26,18);X.closePath();X.fillStyle=WH;X.fill();X.beginPath();X.arc(0,24,8,0,7);X.fill();X.restore()}
  const h=seg(t,t0+1.3,t0+1.7);if(h>0)txt(T('سلسلة جديدة','A new series'),540,1010,48,WH,800,'center',h);
}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);shaft(540,460,1130,300,1);cab(560,820,200,130,1);magnetH(410,800,1.2,1,1);sensor(450,790,1.2,true,1);
  stroked(T('مغناطيس الدور','Floor magnet'),540,380,T(100,84),SP,'center',1,16);rr(390,1180,300,90,45);X.fillStyle=RED;X.fill();txt(T('الجزء ٢','Part 2'),540,1227,52,WH,900,'center',1)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
