/* Episode: ليش تطفو سفينة من حديد؟ (Archimedes: iron is ~8x denser than water so a solid nail sinks; a ship's hull is hollow, mostly air, so its average density is low; it sinks until the water it pushes aside weighs as much as the ship, then the upward push balances its weight). Design time 0..30. */
const SEAC='#1F6FB2',HULL='#C8463D',DECK='#2B3550',IRON='#9AA7BA',AIRC='#BFE6FF',PUSH='#5BE37D',WTR='#4FB3FF';
window.HIGHLIGHT=[['مسمار',IRON],['المسمار',IRON],['سفينة',HULL],['السفينة',HULL],['حديد',IRON],['الحديد',IRON],['الموية',WTR],['موية',WTR],['ثمان',SP],['مجوّف',AIRC],['هوا',AIRC],['بالهوا',AIRC],['تدفعها',PUSH],['لفوق',PUSH],['تطفو',D],['يغرق',RED],['البحر',WTR],['وزن',SP],
 ['nail',IRON],['ship',HULL],['iron',IRON],['Iron',IRON],['water',WTR],['eight',SP],['hollow',AIRC],['air',AIRC],['Air',AIRC],['up',PUSH],['floats',D],['sinks',RED],['sea',WTR],['weighs',SP],['weight',SP]];

function water(top,a=1,t=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.shadowColor='transparent';const g=X.createLinearGradient(0,top,0,1290);g.addColorStop(0,'#3FA6EC');g.addColorStop(1,'#0A2E55');X.fillStyle=g;
  X.beginPath();X.moveTo(90,1290);X.lineTo(90,top);for(let x=90;x<=990;x+=20)X.lineTo(x,top+Math.sin(x*.02+t*3)*6);X.lineTo(990,1290);X.closePath();X.fill();
  X.globalAlpha*=.35;X.strokeStyle='#fff';X.lineWidth=4;X.beginPath();for(let x=90;x<=990;x+=20)X.lineTo(x,top+Math.sin(x*.02+t*3)*6);X.stroke();X.restore()}
function nail(x,y,s,rot=0,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(rot);X.scale(s,s);
  X.beginPath();X.rect(-8,-70,16,120);vfill(IRON,-70,50);X.beginPath();X.moveTo(-8,50);X.lineTo(8,50);X.lineTo(0,78);X.closePath();X.fillStyle=shade(IRON,-.2);X.fill();
  X.beginPath();X.ellipse(0,-72,26,9,0,0,7);rfill(IRON,0,-72,26);shine(-3,-20,3,30,1);X.restore()}
function ship(x,y,s,t,a=1,cut=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y+Math.sin(t*2)*5);X.rotate(Math.sin(t*1.6)*.015);X.scale(s,s);
  X.beginPath();X.moveTo(-300,-40);X.lineTo(300,-40);X.lineTo(250,90);X.lineTo(-230,90);X.closePath();vfill(HULL,-40,90);
  X.beginPath();X.rect(-300,-40,600,26);X.fillStyle=DECK;X.fill();
  if(cut>0){X.save();X.globalAlpha*=cut;X.beginPath();X.moveTo(-270,-14);X.lineTo(270,-14);X.lineTo(230,72);X.lineTo(-212,72);X.closePath();X.fillStyle='#0E2440';X.fill();
    X.fillStyle=AIRC;for(let i=0;i<26;i++){const u=-200+rnd(i+3)*400,v=0+rnd(i+30)*60;X.globalAlpha=cut*(.5+.5*Math.sin(t*3+i));X.beginPath();X.arc(u+Math.sin(t+i)*8,v,6,0,7);X.fill()}X.restore()}
  X.beginPath();X.rect(-150,-130,240,90);vfill('#E8EEF6',-130,-40);X.fillStyle='#3B6EA5';for(let i=0;i<5;i++){X.fillRect(-130+i*44,-110,26,22)}
  X.beginPath();X.rect(110,-190,50,150);vfill('#F2B233',-190,-40);X.fillStyle=DECK;X.fillRect(110,-190,50,18);
  shine(-200,-25,60,8,1);X.restore()}
function scale(x,y,tilt,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.beginPath();X.rect(-14,0,28,260);vfill('#C9D3E2',0,260);X.beginPath();X.moveTo(-110,270);X.lineTo(110,270);X.lineTo(70,240);X.lineTo(-70,240);X.closePath();vfill('#8A97AB',240,270);
  X.rotate(tilt);X.beginPath();X.rect(-330,-10,660,20);vfill('#C9D3E2',-10,10);X.beginPath();X.arc(0,0,22,0,7);rfill(SP,0,0,22);X.restore()}
function pan(x,y,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.strokeStyle='#C9D3E2';X.lineWidth=5;X.beginPath();X.moveTo(x,y-150);X.lineTo(x-90,y);X.moveTo(x,y-150);X.lineTo(x+90,y);X.stroke();X.beginPath();X.ellipse(x,y,110,22,0,0,7);vfill('#8A97AB',y-22,y+22);X.restore()}
function cube(x,y,sz,col,a=1,lab=''){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.rect(x-sz/2,y-sz,sz,sz);vfill(col,y-sz,y);shine(x-sz*.25,y-sz*.8,sz*.18,sz*.05,1);X.restore();if(lab)txt(lab,x,y-sz/2,40,WH,900,'center',a)}
function upArrows(y0,a,t,n=5,col=PUSH){if(a<=0)return;for(let i=0;i<n;i++){const x=200+i*(680/(n-1));const o=(t*60+i*20)%40;arrow(x,y0+60-o,x,y0-60-o,col,12,a)}}

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  water(860,1,t);particles('bubble',110,900,980,1270,14,t,.6);
  const nx=T(780,300);const f=eio(seg(t,.4,2.0));nail(nx,lerp(560,1180,f),.9,f*.6,1);
  if(f>0&&f<1)particles('bubble',nx-40,lerp(560,1180,f)-10,nx+40,lerp(560,1180,f)+120,6,t,.8);
  ship(T(330,750),820,.62,t,eo(seg(t,1.4,1.9)));
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(540,500);X.scale(q*(1+.06*Math.sin(t*8)),q);stroked('?',0,0,150,SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // iron 8x heavier than water; the nail drops 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • الحديد ثقيل','1 • Iron is heavy'),IRON,1);
  const tl=eo(seg(t,4.6,5.6))*T(-.16,.16);const L=T(760,320),R=T(320,760);scale(540,760,tl,1);
  const dyL=Math.sin(tl)*220*T(-1,1),dyR=-dyL;pan(L,900+dyL);pan(R,900+dyR);
  cube(L,890+dyL,130,IRON,eo(seg(t,4.4,4.8)),T('حديد','Iron'));cube(R,890+dyR,130,WTR,eo(seg(t,4.4,4.8)),T('موية','Water'));
  const x8=back(seg(t,6.4,6.8));if(x8>0){X.save();X.translate(L,560);X.scale(x8,x8);stroked(T('× ٨','× 8'),0,0,96,SP,'center',1,12);X.restore()}
  const n=seg(t,8.4,8.8);if(n>0){water(1150,n,t);const f=eio(seg(t,8.5,10.2));nail(540,lerp(1040,1260,f),.6,f*.4,n)}
  X.restore()}
function S3(t){ // ship is not solid iron: hollow, mostly air 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • سر السفينة','2 • The ship\'s secret'),HULL,1);
  ship(540,820,1.25,t,1,seg(t,12.6,13.2));
  const l=seg(t,12.8,13.2);if(l>0)stroked(T('أغلبها هوا!','Mostly air!'),540,560,72,AIRC,'center',l,10);
  const w=seg(t,14.6,15.0);if(w>0){arrow(540,1040,140,1040,SP,10,w);arrow(540,1040,940,1040,SP,10,w);txt(T('الوزن موزّع','Weight spread out'),540,1110,48,SP,900,'center',w)}
  X.restore()}
function S4(t){ // ship pushes water aside; water pushes it up 17.0–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • دفع الموية','3 • Pushing water'),WTR,1);
  const sink=eio(seg(t,17.0,18.8));const lvl=lerp(900,860,seg(t,18.8,20.0));
  water(lvl,1,t);ship(540,lerp(640,840,sink),1.05,t,1);
  const d=seg(t,18.8,19.2);if(d>0){arrow(260,880,130,820,WTR,12,d);arrow(820,880,950,820,WTR,12,d);txt(T('موية تندفع','Water pushed aside'),540,1220,46,WTR,900,'center',d)}
  const u=seg(t,20.8,21.2);if(u>0){upArrows(1060,u,t,5);stroked(T('دفع لفوق!','Pushed up!'),540,520,76,PUSH,'center',u,10)}
  X.restore()}
function S5(t){ // pushed water weighs as much as the ship -> floats 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • التوازن','4 • Balance'),SP,1);
  const tl=lerp(T(.14,-.14),0,eio(seg(t,24.6,25.6)));const L=T(760,320),R=T(320,760);scale(540,760,tl,1);
  const dyL=Math.sin(tl)*220*T(-1,1),dyR=-dyL;pan(L,900+dyL);pan(R,900+dyR);
  ship(L,850+dyL,.3,t,1);cube(R,890+dyR,150,WTR,1,'');txt(T('الموية المدفوعة','Pushed water'),R,1060+dyR,38,WTR,900,'center',1);
  const ok=back(seg(t,25.2,25.6));if(ok>0){X.save();X.translate(540,520);X.scale(ok,ok);stroked(T('نفس الوزن = تطفو','Same weight = float'),0,0,T(66,62),D,'center',1,10);X.restore()}
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);
  water(860,1,t);const nx=T(800,280);nail(nx,lerp(900,1200,eio(seg(t,27.0,28.6))),.7,.5,1);ship(T(380,700),820,.6,t,1,1);
  stroked(T('الهوا يشيلها!','Air holds it up!'),540,560,84,AIRC,'center',seg(t,27.1,27.5),12);
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1200);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1202,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);water(900,1,0);ship(540,860,.95,0,1,1);nail(T(860,220),1120,.8,.5,1);stroked(T('حديد يطفو!','Iron floats!'),540,380,T(120,104),SP,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
