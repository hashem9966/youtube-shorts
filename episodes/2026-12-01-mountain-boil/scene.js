/* Episode: لماذا يغلي الماء عند ٧٠ درجة فوق إيفرست؟ (air pressure on the water surface; at the summit ~1/3 pressure → boils ~70°C; food cooks poorly; pressure cooker). Design time 0..30. */
const DEG=v=>'\u202A'+AR(v)+'°\u202C';
const AIR='#8FD3FF',WAT='#3FA9F5',HOT='#FF6A1F',SNOW='#F4F7FB',ROCK='#5B6B85',POT='#9AA6B8',GRN='#22C3A6';
window.HIGHLIGHT=[['إيفرست',SNOW],['القمة',SNOW],['الجبال',SNOW],['٧٠',HOT],['١٠٠',HOT],['يغلي',HOT],['المغلي',HOT],['الهواء',AIR],['يضغط',AIR],['الضغط',AIR],['الفقاعات',WAT],['الماء',WAT],['البحر',WAT],['الثلث',AIR],['أبرد',AIR],['الطعام',SP],['قدر',GRN],
 ['Everest',SNOW],['70°C',HOT],['100°C',HOT],['boils',HOT],['Boiling',HOT],['Air',AIR],['air',AIR],['presses',AIR],['pressure',AIR],['bubbles',WAT],['water',WAT],['sea',WAT],['third',AIR],['cooler',AIR],['food',SP],['cookers',GRN]];

function pot(x,y,s,t,boil,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);
  if(boil>0){flames(0,118,150,t,boil*.9)}
  X.save();rr(-150,-90,300,200,26);X.clip();X.fillStyle=WAT;X.fillRect(-150,-50,300,170);
  for(let i=0;i<10;i++){const ph=(t*(.6+rnd(i)*.6)+rnd(i+3))%1;const bx=-120+rnd(i+7)*240;const by=lerp(100,-50,ph);
    X.globalAlpha=a*boil*(1-ph*.3);X.beginPath();X.arc(bx,by,6+ph*10,0,7);X.fillStyle='rgba(255,255,255,.8)';X.fill()}X.restore();
  X.globalAlpha=a;X.lineWidth=10;X.strokeStyle=POT;rr(-150,-90,300,200,26);X.stroke();
  rr(-190,-70,40,18,8);X.fillStyle=POT;X.fill();rr(150,-70,40,18,8);X.fill();
  if(boil>.3){for(let i=0;i<3;i++){const ph=(t*.7+i/3)%1;glow(-60+i*60,-90-ph*120,46,'rgba(255,255,255,.35)',boil*(1-ph))}}
  X.restore()}
function thermo(x,y,s,lvl,val,col,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);
  rr(-22,-170,44,200,22);X.fillStyle='rgba(255,255,255,.14)';X.fill();X.lineWidth=4;X.strokeStyle=WH;X.stroke();
  X.beginPath();X.arc(0,52,40,0,7);X.fillStyle=col;X.fill();X.strokeStyle=WH;X.stroke();
  const h=lvl*170;rr(-11,30-h,22,h+10,11);X.fillStyle=col;X.fill();X.restore();
  stroked(T(DEG(val),val+'°C'),x,y-200*s,62*s,col,'center',a,8)}
function column(x,top,bottom,w,n,a=1){ // stacked air blocks pressing down
  if(a<=0)return;const h=(bottom-top)/Math.max(n,1);for(let i=0;i<n;i++){X.save();X.globalAlpha*=a;rr(x-w/2,top+i*h+4,w,h-8,14);X.fillStyle='rgba(143,211,255,.28)';X.fill();X.lineWidth=3;X.strokeStyle=AIR;X.stroke();X.restore()}}
function mountain(a=1,snow=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.moveTo(110,1260);X.lineTo(540,420);X.lineTo(930,1260);X.closePath();X.fillStyle=ROCK;X.fill();
  X.beginPath();X.moveTo(540,420);X.lineTo(450,596);X.lineTo(500,570);X.lineTo(540,610);X.lineTo(585,568);X.lineTo(632,600);X.closePath();X.fillStyle=SNOW;X.globalAlpha*=snow;X.fill();X.restore()}
function egg(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.beginPath();X.ellipse(0,0,46,60,0,0,7);X.fillStyle='#F6EEDC';X.fill();X.restore()}

function S1(t){ // hook 0–4.2: summit pot boiling at 70
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  const m=eo(seg(t,0,.5));X.save();X.translate(0,lerp(80,0,m));mountain(m);X.restore();
  const fl=seg(t,.4,.8);if(fl>0){X.save();X.globalAlpha*=fl;X.strokeStyle=WH;X.lineWidth=6;X.beginPath();X.moveTo(540,420);X.lineTo(540,330);X.stroke();X.fillStyle=RED;X.beginPath();X.moveTo(540,330);X.lineTo(610,352);X.lineTo(540,374);X.fill();X.restore()}
  txt(T('إيفرست','Everest'),540,1180,52,SNOW,900,'center',seg(t,.3,.7));
  const p=seg(t,1.5,1.9);pot(540,800,.95,t,p,p);thermo(T(240,840),860,.8,.55,70,HOT,seg(t,1.7,2.1));
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(T(840,240),700);X.scale(q*(1+.06*Math.sin(t*8)),q);stroked('?',0,0,150,SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // air presses on the water, holds bubbles 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • الهواء يضغط','1 • Air pushes down'),AIR,1);
  const c=eo(seg(t,4.4,4.9));column(540,430,760,330,4,c);
  pot(540,960,1.2,t,seg(t,6.4,7.0)*.5,1);
  const ar=seg(t,6.4,6.8);for(let i=0;i<4;i++){const y0=740+Math.sin(t*5+i)*8;arrow(380+i*107,y0,380+i*107,y0+70,AIR,9,ar)}
  const hb=seg(t,8.2,8.6);if(hb>0){for(let i=0;i<4;i++){const bx=410+i*85;const by=880+Math.abs(Math.sin(t*4+i))*40;X.save();X.globalAlpha*=hb;X.beginPath();X.arc(bx,by,16,0,7);X.strokeStyle=WH;X.lineWidth=5;X.stroke();X.restore()}
    stroked(T('ممنوع الخروج!','Held back!'),540,1250,60,RED,'center',hb,9)}
  X.restore()}
function S3(t){ // sea level 100°C; climbing reduces air above 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • عند البحر','2 • At sea level'),WAT,1);
  const up=eio(seg(t,14.6,16.6));const n=Math.max(1,Math.round(lerp(6,2,up)));
  column(540,lerp(430,690,up),820,300,n,eo(seg(t,10.6,11.1)));
  pot(540,980,1.05,t,seg(t,12.4,13.0),1);
  const th=seg(t,12.4,12.8);const v=Math.round(lerp(20,100,eo(seg(t,12.6,14.0))));thermo(T(200,880),1000,.75,lerp(.15,.95,eo(seg(t,12.6,14.0))),v,HOT,th);
  const cl2=seg(t,14.6,15.0);if(cl2>0){txt(T('نصعد…','Climbing…'),T(880,200),620,46,SNOW,900,'center',cl2);arrow(T(880,200),760,T(880,200),540,SNOW,10,cl2*(.6+.4*Math.sin(t*6)))}
  X.restore()}
function S4(t){ // summit: 1/3 pressure, boils at 70 17.0–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • على القمة','3 • At the summit'),SNOW,1);
  const L=T(760,320),R=T(320,760);
  // comparison columns: sea (3 blocks) vs summit (1 block)
  column(L,500,800,200,3,eo(seg(t,17.0,17.5)));txt(T('البحر','Sea'),L,1150,44,WAT,900,'center',seg(t,17.0,17.5));
  column(R,700,800,200,1,eo(seg(t,17.4,17.9)));txt(T('القمة','Summit'),R,1150,44,SNOW,900,'center',seg(t,17.4,17.9));
  pot(L,940,.62,t,1,1);pot(R,940,.62,t,seg(t,19.0,19.4),1);
  const fr=seg(t,17.8,18.3);if(fr>0)stroked(T('الثلث','1/3'),R,600,72,AIR,'center',fr,9);
  const th=seg(t,19.0,19.4);if(th>0){stroked(T(DEG(100),'100°C'),L,420,64,HOT,'center',th,8);stroked(T(DEG(70),'70°C'),R,420,64,HOT,'center',th,8)}
  const cd=seg(t,21.0,21.4);if(cd>0){stroked(T('أبرد!','Cooler!'),R,1240,60,AIR,'center',cd,9)}
  X.restore()}
function S5(t){ // food doesn't cook; pressure cooker 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • الطبخ هناك','4 • Cooking up there'),SP,1);
  const PX=T(760,320),CX=T(320,760);
  const e=eo(seg(t,23.2,23.7));pot(PX,880,.8,t,1,e);egg(PX+lerp(0,0,1),860+Math.sin(t*6)*6,.8,e);
  const x=seg(t,23.8,24.2);if(x>0){X.save();X.globalAlpha*=x;X.strokeStyle=RED;X.lineWidth=14;X.lineCap='round';X.beginPath();X.moveTo(PX-90,1090);X.lineTo(PX+90,1170);X.moveTo(PX+90,1090);X.lineTo(PX-90,1170);X.stroke();X.restore()}
  const pc=eo(seg(t,25.0,25.5));if(pc>0){pot(CX,880,.8,t,1,pc);X.save();X.globalAlpha*=pc;rr(CX-130,740,260,40,14);X.fillStyle=GRN;X.fill();rr(CX-14,700,28,44,8);X.fill();X.restore();
    for(let i=0;i<2;i++){const ph=(t*.9+i/2)%1;glow(CX,690-ph*90,40,'rgba(255,255,255,.5)',pc*(1-ph))}
    txt(T('قدر الضغط','Pressure cooker'),CX,1150,46,GRN,900,'center',pc);
    const ok=back(seg(t,25.8,26.2));if(ok>0){X.save();X.globalAlpha*=a;X.translate(CX+120,580);X.scale(ok,ok);X.beginPath();X.arc(0,0,44,0,7);X.fillStyle=GRN;X.fill();X.strokeStyle=WH;X.lineWidth=10;X.lineCap='round';X.beginPath();X.moveTo(-18,0);X.lineTo(-4,16);X.lineTo(20,-14);X.stroke();X.restore()}}
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);
  X.save();X.translate(540,1260);X.scale(.8,.8);X.translate(-540,-1260);mountain(.55,1);X.restore();pot(540,900,.9,t,1,1);
  const v=Math.round(lerp(100,70,eio(seg(t,27.2,28.4))));thermo(T(200,880),920,.75,lerp(.95,.55,eio(seg(t,27.2,28.4))),v,HOT,1);
  stroked(T('ليس دائمًا '+DEG(100)+'!','Not always 100°C!'),540,500,T(86,80),SP,'center',seg(t,27.1,27.5),12);
  const f=back(seg(t,28.6,29.0));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1230);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1232,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);mountain(1,1);pot(540,830,1,2.3,1,1);thermo(T(220,860),900,.85,.55,70,HOT,1);
  stroked(T('ليس '+DEG(100)+'!','Not 100°C!'),540,320,T(104,96),HOT,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
