/* Episode: كيف يعرف المصعد إنه وصل الدور الصح؟ الجزء ١. A traction elevator hangs from steel ropes over a sheave turned by a motor at the top. An encoder on the motor counts shaft rotations; the number and direction of rotations give the car's direction, speed and position. But ropes stretch and slip over time, so the count drifts by centimetres: stopping even a few cm off the floor makes people trip. Cliffhanger: how it corrects itself (magnets and leveling sensors in the shaft, Part 2). Sources: Elevator World 'Rotary Encoder System'; US patents 5798490, 6435315, CA2139142C (embedded magnets); MCI iControl manual (floor leveling magnets). Design time 0..30. */
const SHAFT='#1A2438',CAB='#C8D0DA',ROPE='#8A97AE',MOT='#3A4560',ENC='#5EC8FF',GAP='#FF4D4D';
window.HIGHLIGHT=[['٧',SP],['بالضبط',SP],['رقم',SP],['ماتور',ENC],['بكرة',ENC],['حبال',ROPE],['عداد',ENC],['لفة',SP],['نزل',ENC],['طلع',ENC],['تتمدد',RED],['يغلط',RED],['سنتيمترات',RED],['أعلى',RED],['بتطيح',RED],['اشترك',RED]];

function panel(x,y,s,t,pressed,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);rr(-130,-260,260,520,24);vfill('#9AA8BC',-260,260);shine(-60,-180,20,120,1);
  for(let i=0;i<10;i++){const n=10-i,cx=(i%2?50:-50),cy=-200+Math.floor(i/2)*90;X.beginPath();X.arc(cx,cy,32,0,7);const on=n===7&&pressed>0;rfill(on?'#FFE45C':'#E9EEF5',cx-8,cy-8,32);if(on){glow(cx,cy,70,'rgba(255,228,92,.6)',pressed)}txt(T(AR(n),String(n)),cx,cy+12,32,'#22304A',900,'center',1)}X.restore()}
function shaft(x,y0,y1,w,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;rr(x-w/2,y0,w,y1-y0,8);vfill(SHAFT,y0,y1);X.strokeStyle='#2E3A55';X.lineWidth=4;for(let y=y0+60;y<y1;y+=90){X.beginPath();X.moveTo(x-w/2,y);X.lineTo(x-w/2+24,y);X.stroke();X.beginPath();X.moveTo(x+w/2,y);X.lineTo(x+w/2-24,y);X.stroke()}X.restore()}
function cab(x,y,w,h,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;rr(x-w/2,y-h/2,w,h,10);vfill(CAB,y-h/2,y+h/2);X.fillStyle='#8A97AE';X.fillRect(x-2,y-h/2+10,4,h-20);shine(x-w*.3,y-h*.25,w*.08,h*.25,1);X.restore()}
function sheave(x,y,r,t,a=1,spin=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,r,0,7);rfill('#9AA8BC',x-r*.3,y-r*.3,r);X.translate(x,y);X.rotate(t*spin);X.strokeStyle='#4A5A70';X.lineWidth=8;for(let i=0;i<4;i++){X.rotate(Math.PI/2);X.beginPath();X.moveTo(0,0);X.lineTo(r*.85,0);X.stroke()}X.restore();X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,r*.18,0,7);X.fillStyle='#22304A';X.fill();X.restore()}
function motor(x,y,s,t,a=1,spin=1){if(a<=0)return;X.save();X.globalAlpha*=a;rr(x-120*s,y-70*s,240*s,140*s,20*s);vfill(MOT,y-70*s,y+70*s);X.restore();sheave(x+150*s,y,60*s,t,a,spin)}
function counter(x,y,n,a=1,col=ENC){if(a<=0)return;X.save();X.globalAlpha*=a;rr(x-170,y-60,340,120,20);X.fillStyle='#0B111C';X.fill();X.strokeStyle=col;X.lineWidth=5;X.stroke();X.restore();txt(T(AR(String(n).padStart(5,'0')),String(n).padStart(5,'0')),x,y+20,64,col,900,'center',a)}

function S1(t){ // hook 0–4.2: press 7 and it stops exactly, without seeing a number. How?
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  panel(250,800,1,t,seg(t,.2,.5),eo(seg(t,0,.4)));
  shaft(730,330,1270,260,1);for(let f=1;f<=9;f++){const y=1230-(f-1)*110;X.fillStyle='rgba(255,255,255,.12)';X.fillRect(600,y,260,4);txt(T(AR(f),String(f)),900,y-10,30,f===7?SP:MU,800,'left',1)}
  const k=eio(seg(t,.4,1.7));const cy=lerp(1180,1180-6*110,k);cab(730,cy,200,100,1);
  if(k>=1){glow(730,cy,140,'rgba(255,228,92,.4)',seg(t,1.7,2.0)*(1-seg(t,2.6,2.9)))}
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(540,330);X.scale(q,q);stroked(T('كيف يعرف؟','How does it know?'),0,0,T(96,80),SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // a big motor on top turns a sheave with steel ropes that carry the car 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('فوق المصعد','Above the car'),ENC,1);
  rr(240,380,600,200,16);X.fillStyle='rgba(255,255,255,.06)';X.fill();
  const spin=t>6.4?1:0;motor(430,480,1,t*2*spin,eo(seg(t,4.4,4.9)),1);
  const r=seg(t,6.4,7.0);const sx=580;if(r>0){X.save();X.globalAlpha*=r;X.strokeStyle=ROPE;X.lineWidth=7;const cy=lerp(1050,900,seg(t,8.4,10.2));[-12,0,12].forEach(d=>{X.beginPath();X.moveTo(sx-60+d,480);X.lineTo(sx-60+d,cy-60);X.stroke();X.beginPath();X.moveTo(sx+60+d*.5,480);X.lineTo(sx+60+d*.5,1260-(cy-900));X.stroke()});X.restore();
    cab(sx-60,cy,180,120,r);rr(sx+30,1200-(cy-900),60,140,8);X.save();X.globalAlpha*=r;vfill('#5A6478',1200,1340);X.restore();txt(T('ثقل موازن','Counterweight'),sx+200,1180-(cy-900),36,MU,800,'center',seg(t,8.6,9.0))}
  if(seg(t,8.5,8.9)>0)txt(T('الحبال تشيله','Ropes carry it'),300,1200,46,WH,900,'center',seg(t,8.5,8.9));
  X.restore()}
function S3(t){ // a smart counter on the motor counts every turn → knows how far up or down 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('العداد','The encoder'),ENC,1);
  motor(380,620,1.3,t*3,1,1);
  const e=seg(t,10.6,11.0);if(e>0){X.save();X.globalAlpha*=e;X.beginPath();X.arc(575,620,50,0,7);X.fillStyle='#0E1A30';X.fill();for(let i=0;i<12;i++){const an=i/12*6.283+t*3;X.fillStyle=i%2?ENC:'#0E1A30';X.beginPath();X.moveTo(575,620);X.arc(575,620,46,an,an+.26);X.closePath();X.fill()}X.restore();glow(575,620,90,'rgba(94,200,255,.5)',e*(.5+.5*Math.sin(t*12)))}
  const n=Math.floor(Math.max(0,t-12.6)*14);counter(540,920,n,seg(t,12.6,13.0));
  if(seg(t,12.7,13.1)>0){const k=(t*3)%1;txt('+1',700,800-k*60,48,SP,900,'center',seg(t,12.7,13.1)*(1-k))}
  const f=seg(t,14.6,15.0);if(f>0){arrow(540,1000,540,1090,ENC,8,f);txt(T('كم نزل؟ كم طلع؟','How far down? Up?'),540,1160,52,WH,900,'center',f)}
  X.restore()}
function S4(t){ // but ropes stretch a little over time → the count is off by centimetres 16.8–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  const st=seg(t,18.8,20.4);
  X.save();X.strokeStyle=ROPE;X.lineWidth=8;X.beginPath();let y=380;X.moveTo(540,y);const L=lerp(420,500,st);for(let i=0;i<=24;i++){const yy=380+i*L/24;X.lineTo(540+(st>0?Math.sin(i*1.6)*16*st:0),yy)}X.stroke();X.restore();
  sheave(540,350,60,t,1,0);cab(540,380+L+70,220,140,1);
  if(st>0){arrow(700,380,700,380+L,RED,6,st);txt(T('يتمدد','Stretches'),800,640,44,RED,900,'center',st)}
  if(seg(t,17.0,17.4)>0&&t<18.8)stroked(T('ما يكفي!','Not enough!'),540,1250,70,RED,'center',seg(t,17.0,17.4),10);
  const c=seg(t,20.8,21.2);if(c>0){counter(300,1150,1520,c,RED);stroked(T('± سنتيمترات','± centimetres'),760,1170,58,RED,'center',c,10)}
  X.restore()}
function S5(t){ // if it stops above the floor, you'd trip. How does it fix it? 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  X.save();rr(140,860,800,40,6);vfill('#6A5A44',860,900);X.restore();txt(T('أرضية الدور','Floor'),280,950,40,MU,800,'center',1);
  const off=lerp(0,60,eo(seg(t,23.2,23.8)));X.save();rr(540,560-off,360,300,10);vfill(CAB,560-off,860-off);X.restore();rr(540,860-off,360,14,4);X.fillStyle='#9AA8BC';X.fill();
  if(off>5){X.save();X.globalAlpha*=seg(t,23.6,24.0);X.fillStyle='rgba(255,77,77,.35)';X.fillRect(540,860-off+14,360,off-14);X.strokeStyle=GAP;X.lineWidth=5;X.strokeRect(540,860-off+14,360,off-14);X.restore();txt(T('خطر!','Danger!'),720,1060,56,GAP,900,'center',seg(t,23.6,24.0))}
  const q=back(seg(t,25.0,25.4));if(q>0){X.save();X.translate(540,420);X.scale(q,q);stroked(T('كيف يضبط نفسه؟','How does it fix it?'),0,0,T(76,64),SP,'center',1,12);X.restore()}
  X.restore()}
function S6(t){ // part 2 tomorrow + subscribe 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;cab(540,1210,200,110,1);endCard(t,27.0,ENC);X.restore()}
function endCard(t,t0,col){ // series end card: part 2 tomorrow + subscribe
  const p=back(seg(t,t0,t0+.4));if(p>0){X.save();X.translate(540,560);X.scale(p,p);stroked(T('الجزء ٢ بكرة','Part 2 tomorrow'),0,0,T(92,80),col,'center',1,12);X.restore()}
  const s=back(seg(t,t0+.6,t0+1.0));if(s>0){X.save();X.translate(540,820);X.scale(s,s);const lab=T('اشترك','Subscribe');X.font='900 72px Cairo';const w=X.measureText(lab).width+200;
    rr(-w/2,-70,w,140,70);X.fillStyle='#FF0033';X.fill();X.restore();txt(lab,540+T(-40,40)*s,826,72,WH,900,'center',s);
    const bx=540+T(150,-170),by=820,sw=Math.sin(t*14)*.25*seg(t,t0+1.0,t0+1.3);X.save();X.globalAlpha*=s;X.translate(bx,by);X.rotate(sw);X.beginPath();X.moveTo(-26,18);X.quadraticCurveTo(-26,-30,0,-32);X.quadraticCurveTo(26,-30,26,18);X.closePath();X.fillStyle=WH;X.fill();X.beginPath();X.arc(0,24,8,0,7);X.fill();X.restore()}
  const h=seg(t,t0+1.3,t0+1.7);if(h>0)txt(T('عشان ما يفوتك','So you don\'t miss it'),540,1010,48,WH,800,'center',h);
}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);panel(280,800,.9,1,1,1);shaft(740,460,1130,240,1);cab(740,700,180,100,1);counter(740,1000,1520,1);
  stroked(T('عداد خفي','Hidden counter'),540,380,T(104,88),SP,'center',1,16);rr(390,1180,300,90,45);X.fillStyle=RED;X.fill();txt(T('الجزء ١','Part 1'),540,1227,52,WH,900,'center',1)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
