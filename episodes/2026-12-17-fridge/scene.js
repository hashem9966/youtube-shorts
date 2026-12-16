/* Episode: كيف تبرّد الثلاجة؟ (vapor-compression cycle: refrigerant evaporates in the evaporator inside and absorbs heat from the food; the compressor squeezes the vapor so it gets hotter than room air; condenser coils at the back release that heat to the kitchen; through the expansion device it becomes cold liquid again. Home fridges are kept at about 4°C (FDA: 40°F/4°C or below). Sources: Danfoss, Penn State EGEE 102, iFixit). Design time 0..30. */
const BODY='#E3EAF3',COLD='#5EC8FF',HOT='#FF6A3D',PIPE='#9AA8BC',APP='#E8473C',MILK='#F4F7FB',SKIN='#D9A47A';
window.HIGHLIGHT=[['أربع',COLD],['دافي',HOT],['برد',COLD],['الحرارة',HOT],['حرارة',HOT],['سائل',COLD],['يتبخر',COLD],['العرق',COLD],['الضاغط',G],['يكبس',G],['يسخن',HOT],['فيسخن',HOT],['ورا',HOT],['يبرد',COLD],['اللفة',D],['دفا',HOT],
 ['4',COLD],['warm',HOT],['cold',COLD],['heat',HOT],['fluid',COLD],['evaporates',COLD],['sweat',COLD],['compressor',G],['squeezes',G],['hotter',HOT],['coils',HOT],['looping',D]];

function fridge(x,y,s,t,a=1,open=0,heat=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);
  groundShadow(20,420,260,1);
  // side panel (depth)
  X.beginPath();X.moveTo(150,-400);X.lineTo(230,-360);X.lineTo(230,440);X.lineTo(150,420);X.closePath();vfill(shade(BODY,-.25),-400,440);
  // back coils glow
  if(heat>0){glow(250,0,300,'rgba(255,106,61,.55)',heat);for(let i=0;i<3;i++){const f=(t*.6+i/3)%1;X.save();X.globalAlpha*=heat*(1-f);X.strokeStyle=HOT;X.lineWidth=7;X.lineCap='round';X.beginPath();for(let k=0;k<8;k++){const yy=-260+k*90-f*60,xx=270+i*30+f*60+Math.sin(k*1.3+t*4+i)*12;k?X.lineTo(xx,yy):X.moveTo(xx,yy)}X.stroke();X.restore()}}
  // cabinet
  rr(-150,-400,300,820,26);vfill(BODY,-400,420);
  // inside (visible when open)
  if(open>0){X.save();rr(-130,-380,260,780,16);X.fillStyle='#16304F';X.fill();glow(0,-100,320,'rgba(94,200,255,.45)',open);
    X.fillStyle='rgba(200,235,255,.5)';[-140,60,250].forEach(yy=>X.fillRect(-120,yy,240,8));
    X.beginPath();X.arc(-50,-180,38,0,7);rfill(APP,-50,-180,38);X.beginPath();rr(30,-235,60,92,10);vfill(MILK,-235,-143);X.restore();
    // door swung open (thin panel on the left)
    X.beginPath();X.moveTo(-150,-400);X.lineTo(-150-200*open,-370);X.lineTo(-150-200*open,400);X.lineTo(-150,420);X.closePath();vfill(shade(BODY,-.08),-400,420)}
  else{X.fillStyle=shade(BODY,-.18);X.fillRect(-150,-130,300,8);rr(105,-320,16,140,8);X.fillStyle='#8E9BB0';X.fill();rr(105,-90,16,180,8);X.fill();shine(-70,-250,26,120,1)}
  X.restore()}
function thermo(x,y,val,col,lab,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;rr(x-22,y-150,44,190,22);X.fillStyle='rgba(255,255,255,.9)';X.fill();
  const h=lerp(20,150,val);rr(x-11,y+30-h,22,h,11);X.fillStyle=col;X.fill();X.beginPath();X.arc(x,y+40,34,0,7);rfill(col,x,y+40,34);X.restore();
  if(lab)stroked(lab,x,y-190,54,col,'center',a,9)}
// closed loop of tubes: inside box (left) and outside (right)
const LOOP=[[260,620],[260,1060],[820,1060],[820,620]];
function loopPt(f){f=((f%1)+1)%1;const P=LOOP,seg4=f*4,i=Math.floor(seg4),k=seg4-i,a=P[i],b=P[(i+1)%4];return [lerp(a[0],b[0],k),lerp(a[1],b[1],k),i]}
function loopTubes(t,a,flow=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.strokeStyle=PIPE;X.lineWidth=26;X.lineJoin='round';X.beginPath();LOOP.forEach((p,i)=>i?X.lineTo(...p):X.moveTo(...p));X.closePath();X.stroke();
  X.strokeStyle='rgba(255,255,255,.25)';X.lineWidth=6;X.stroke();
  for(let i=0;i<16;i++){const [px,py]=loopPt(i/16+t*.12*flow);const hot=px>540?seg(px,560,800):1-seg(px,280,520);const c=(px>540)?HOT:COLD;X.beginPath();X.arc(px,py,12,0,7);rfill(c,px,py,12)}
  X.restore()}

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  const o=eo(seg(t,.2,.9))*(1-seg(t,1.5,1.9));fridge(500,770,.95,t,eo(seg(t,0,.3)),o,eo(seg(t,1.5,2.1)));
  thermo(820,700,.2,COLD,T('٤°','4°'),seg(t,.4,.8)*(1-seg(t,1.4,1.6)));
  const w=seg(t,1.6,2.0);if(w>0)stroked(T('دافي!','Warm!'),880,560,70,HOT,'center',w,10);
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(540,1240);X.scale(q,q);stroked(T('ليش؟','Why?'),0,0,80,SP,'center',1,12);X.restore()}
  X.restore()}
function S2(t){ // no cold made: heat is carried out by a looping fluid 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('تنقل الحرارة','It moves heat'),HOT,1);
  const s=seg(t,4.4,4.8)*(1-seg(t,6.2,6.6));if(s>0){stroked(T('برد ✗','Making cold ✗'),540,560,72,RED,'center',s,10)}
  const b=seg(t,6.4,7.0);
  if(b>0){X.save();X.globalAlpha*=b;rr(140,560,330,560,24);X.fillStyle='rgba(94,200,255,.12)';X.fill();X.lineWidth=4;X.strokeStyle=COLD;X.stroke();
    rr(610,560,330,560,24);X.fillStyle='rgba(255,106,61,.10)';X.fill();X.strokeStyle=HOT;X.stroke();X.restore();
    txt(T('جوّا','Inside'),305,520,42,COLD,900,'center',b);txt(T('برّا','Outside'),775,520,42,HOT,900,'center',b)}
  loopTubes(t,seg(t,8.4,8.9),1);
  const h=seg(t,6.6,8.2);if(h>0){for(let i=0;i<3;i++){const f=((t*.4+i/3)%1);const x=lerp(330,760,f),y=840+Math.sin(f*6+i)*40;X.save();X.globalAlpha*=h*(1-seg(t,8.4,8.8))*Math.sin(f*Math.PI);X.beginPath();X.arc(x,y,22,0,7);rfill(HOT,x,y,22);X.restore()}
    arrow(380,840,700,840,HOT,12,h*(1-seg(t,8.4,8.8)))}
  X.restore()}
function S3(t){ // evaporator pulls the food's heat; sweat analogy 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • التبخّر','1 • Evaporation'),COLD,1);const sw=seg(t,14.6,15.0);
  X.save();X.globalAlpha*=1-sw;
  rr(160,520,760,700,30);X.fillStyle='#16304F';X.fill();glow(540,700,420,'rgba(94,200,255,.3)',1);
  // evaporator pipe zig-zag at top
  X.strokeStyle=PIPE;X.lineWidth=22;X.lineJoin='round';X.beginPath();for(let i=0;i<=6;i++){const x=220+i*107;X.lineTo(x,i%2?620:580)}X.stroke();
  // food
  X.beginPath();X.arc(380,1040,80,0,7);rfill(APP,380,1040,80);X.fillStyle='#5A3A1E';X.fillRect(374,950,12,30);rr(600,900,140,230,16);vfill(MILK,900,1130);groundShadow(380,1120,100,1);groundShadow(670,1132,100,1);
  const k=seg(t,12.6,13.0);for(let i=0;i<6;i++){const f=(t*.7+i/6)%1,x=(i%2?670:380)+Math.sin(f*7+i)*20,y=lerp(940,640,f);X.save();X.globalAlpha*=k*(1-f);X.beginPath();X.arc(x,y,14,0,7);rfill(HOT,x,y,14);X.restore()}
  // liquid bubbling into vapor inside the pipe
  particles('bubble',220,560,860,640,14,t,seg(t,10.6,11.0));
  const c=seg(t,12.6,14.4);if(c>0){thermo(820,1040,lerp(.6,.25,c),lerp(0,1,c)>.5?COLD:HOT,null,1)}
  X.restore();
  if(sw>0){X.save();X.globalAlpha*=sw;X.beginPath();X.moveTo(140,900);X.quadraticCurveTo(540,760,940,880);X.lineTo(940,1200);X.lineTo(140,1200);X.closePath();vfill(SKIN,780,1200);
    for(let i=0;i<7;i++){const x=220+i*100,y=900-Math.sin((x-140)/800*Math.PI)*110+20,e=seg(t,15.0+i*.12,15.8+i*.12);X.save();X.globalAlpha*=1-e;drop(x,y,.5,'#BFE8FF');X.restore();
      X.save();X.globalAlpha*=e*(1-seg(t,16.2,16.6));X.strokeStyle='rgba(220,240,255,.8)';X.lineWidth=5;X.beginPath();X.moveTo(x,y-20);X.quadraticCurveTo(x+14,y-60-e*40,x,y-100-e*60);X.stroke();X.restore()}
    glow(540,900,300,'rgba(94,200,255,.35)',seg(t,15.6,16.2));txt(T('يبرّدك!','Cools you!'),540,600,60,COLD,900,'center',seg(t,15.4,15.8));X.restore()}
  X.restore()}
function S4(t){ // compressor squeezes the vapor so it heats 16.8–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • الضاغط','2 • Compressor'),G,1);
  const p=eio((Math.sin((t-17)*3)+1)/2)*seg(t,17.0,17.6),top=lerp(560,820,p*.8+seg(t,18.8,20.4)*.2);
  rr(330,520,420,700,30);vfill('#3B4A66',520,1220);shine(400,700,20,150,1);
  X.save();rr(360,top+40,360,1180-top-40,16);X.clip();X.fillStyle='#0E1A30';X.fillRect(360,top,360,1200-top);
  const heat=seg(t,18.8,20.6);for(let i=0;i<26;i++){const x=380+rnd(i)*320+Math.sin(t*6+i)*14,y=lerp(top+60,1160,rnd(i+40))+Math.cos(t*7+i)*10;X.beginPath();X.arc(x,y,13,0,7);rfill(heat>rnd(i+9)?HOT:COLD,x,y,13)}X.restore();
  rr(350,top,380,40,10);vfill('#C9D3E2',top,top+40);X.fillStyle='#8E9BB0';X.fillRect(525,430,30,top-430);
  if(heat>0)glow(540,1000,300,'rgba(255,106,61,.4)',heat);
  thermo(880,980,lerp(.3,.95,heat),HOT,null,seg(t,18.8,19.2));thermo(200,980,.55,'#F2C14E',null,seg(t,20.8,21.2));
  const l=seg(t,20.8,21.2);if(l>0){txt(T('المطبخ','Kitchen'),200,1270,36,'#F2C14E',800,'center',l);txt(T('البخار','Vapor'),880,1270,36,HOT,800,'center',l);stroked(T('أسخن!','Hotter!'),880,760,60,HOT,'center',seg(t,21.2,21.6),9)}
  X.restore()}
function S5(t){ // back coils dump heat; cold liquid returns 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • ورا الثلاجة','3 • The back coils'),HOT,1);
  const r=1-seg(t,25.0,26.0);X.strokeStyle=PIPE;X.lineWidth=20;X.lineJoin='round';X.beginPath();for(let i=0;i<=8;i++){const y=520+i*80;X.lineTo(i%2?820:260,y)}X.stroke();
  if(r>0){X.save();X.globalAlpha*=r;X.strokeStyle=HOT;X.lineWidth=12;X.beginPath();for(let i=0;i<=8;i++){const y=520+i*80;X.lineTo(i%2?820:260,y)}X.stroke();X.restore();glow(540,840,420,'rgba(255,106,61,.4)',r)}
  for(let i=0;i<5;i++){const f=(t*.5+i/5)%1,x=200+i*170;X.save();X.globalAlpha*=seg(t,23.2,23.6)*r*(1-f);X.strokeStyle=HOT;X.lineWidth=7;X.lineCap='round';X.beginPath();for(let k=0;k<6;k++){const yy=500-k*24-f*80+60,xx=x+Math.sin(k+t*4+i)*12;k?X.lineTo(xx,yy):X.moveTo(xx,yy)}X.stroke();X.restore()}
  const c=seg(t,25.0,25.6);if(c>0){for(let i=0;i<8;i++){const f=(t*.4+i/8)%1;const y=lerp(1180,520,f);X.save();X.globalAlpha*=c;X.beginPath();X.arc(540+Math.sin(f*20)*270,y,13,0,7);rfill(COLD,540+Math.sin(f*20)*270,y,13);X.restore()}
    stroked(T('سائل بارد من جديد','Cold liquid again'),540,1270,52,COLD,'center',c,9)}
  else stroked(T('الحرارة تطلع للمطبخ','Heat goes to the kitchen'),540,1270,50,HOT,'center',seg(t,23.4,23.8),9);
  X.restore()}
function S6(t){ // payoff: the warm back is your food's heat 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  fridge(470,800,.85,t,1,0,1);
  const k=seg(t,27.2,28.2);for(let i=0;i<3;i++){const f=(t*.5+i/3)%1;const x=lerp(470,720,f),y=760+i*60;X.save();X.globalAlpha*=k*Math.sin(f*Math.PI);X.beginPath();X.arc(x,y,16,0,7);rfill(HOT,x,y,16);X.restore()}
  stroked(T('حرارة أكلك!','Your food\'s heat!'),540,450,T(80,72),HOT,'center',seg(t,27.1,27.5),12);
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1270);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1272,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);fridge(470,900,1.05,1,1,0,1);thermo(860,760,.2,COLD,T('٤°','4°'),1);stroked(T('ظهرها دافي!','Warm back?!'),540,380,T(110,96),HOT,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
