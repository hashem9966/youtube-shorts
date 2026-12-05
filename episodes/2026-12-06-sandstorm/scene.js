/* Episode: كيف تتكوّن العاصفة الرملية؟ (haboob: thunderstorm downdraft of cold heavy air hits the ground, spreads sideways as strong wind; wind bounces sand grains (saltation), fine dust lifted high; wall kilometers wide, car-speed). Design time 0..30. */
const SAND='#D9A35B',DUST='#B9844A',CLOUD='#4A5568',COLD='#8FD3FF',WINDC='#F4F7FB',CITY='#2B3550';
window.HIGHLIGHT=[['عاصفة',DUST],['رملية',SAND],['الرملية',SAND],['غيمة',CLOUD],['السماء',COLD],['رعدية',SP],['بارد',COLD],['ثقيل',COLD],['يهبط',COLD],['الأرض',SAND],['للجوانب',WINDC],['رياح',WINDC],['الرياح',WINDC],['الرمل',SAND],['تقفز',SP],['الغبار',DUST],['جدار',DUST],['كيلومترات',SP],['السيارة',RED],
 ['sandstorm',SAND],['Sandstorms',SAND],['cloud',CLOUD],['sky',COLD],['thunderstorm',SP],['cold',COLD],['heavy',COLD],['ground',SAND],['sideways',WINDC],['wind',WINDC],['sand',SAND],['bounce',SP],['dust',DUST],['wall',DUST],['kilometers',SP],['car',RED]];

const GY=1180;
function ground(a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.moveTo(90,GY);for(let x=90;x<=990;x+=20)X.lineTo(x,GY+Math.sin(x*.012)*10);X.lineTo(990,1290);X.lineTo(90,1290);X.closePath();const g=X.createLinearGradient(0,GY,0,1290);g.addColorStop(0,SAND);g.addColorStop(1,'#A8743A');X.fillStyle=g;X.fill();X.restore()}
function stormCloud(x,y,s,t,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.fillStyle=CLOUD;[[-160,20,90],[-70,-30,120],[60,-40,130],[170,10,95],[0,40,110]].forEach(([u,v,r])=>{X.beginPath();X.arc(u,v,r,0,7);X.fill()});
  X.fillStyle='#36404F';X.fillRect(-250,40,500,70);X.restore();if(Math.sin(t*3)>.85)bolt(x+40*s,y+150*s,1.1*s,SP,a)}
function downArrows(x,y,t,a=1,n=4){if(a<=0)return;for(let i=0;i<n;i++){const ph=(t*.9+i/n)%1;arrow(x-150+i*100,y+ph*120,x-150+i*100,y+ph*120+110,COLD,10,a*(1-ph*.5))}}
function outflow(t,a=1,cx=540){if(a<=0)return;for(let i=0;i<4;i++){const ph=(t*1.1+i/4)%1;const d=60+ph*320;arrow(cx+d,GY-40-i*22,cx+d+120,GY-40-i*22,WINDC,8,a*(1-ph));arrow(cx-d,GY-40-i*22,cx-d-120,GY-40-i*22,WINDC,8,a*(1-ph))}}
function grain(x,y,r,col=SAND,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,r,0,7);X.fillStyle=col;X.fill();X.restore()}
function dustWall(x0,h,t,a=1,dir=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.rect(90,300,900,GY-300+20);X.clip();
  const g=X.createLinearGradient(x0,0,x0-dir*500,0);g.addColorStop(0,'rgba(185,132,74,.95)');g.addColorStop(1,'rgba(150,100,55,1)');X.fillStyle=g;X.beginPath();X.moveTo(x0-dir*1200,GY+20);
  for(let i=0;i<=14;i++){const yy=GY-h*i/14;const bx=x0+dir*(Math.sin(i*1.3+t*2)*30+30*Math.sin(i*.7))-dir*i*6;X.lineTo(bx+dir*20*Math.sin(t*3+i),yy)}
  X.lineTo(x0-dir*1200,GY-h);X.closePath();X.fill();
  for(let i=0;i<12;i++){X.beginPath();X.arc(x0+dir*(10+rnd(i)*40)-dir*rnd(i+3)*200,GY-rnd(i+7)*h,40+rnd(i+9)*50,0,7);X.fillStyle='rgba(210,160,100,.35)';X.fill()}X.restore()}
function skyline(a=1,x0=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.fillStyle=CITY;[[0,140,70],[80,260,60],[150,190,80],[240,330,50],[300,220,70]].forEach(([u,h,w])=>{X.fillRect(x0+u,GY-h,w,h)});X.restore()}
function carSm(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.fillStyle=RED;rr(-90,-40,180,50,16);X.fill();rr(-50,-75,100,40,12);X.fill();[-55,55].forEach(v=>{X.beginPath();X.arc(v,12,20,0,7);X.fillStyle='#0b0e14';X.fill()});X.restore()}

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  ground(1);stormCloud(540,480,1,t,eo(seg(t,0,.5)));
  const w=eio(seg(t,1.0,2.8));dustWall(lerp(T(1200,-120),T(560,520),w),620,t,seg(t,.8,1.1),T(-1,1));
  skyline(1,T(110,670));
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(T(820,260),720);X.scale(q*(1+.06*Math.sin(t*8)),q);stroked('?',0,0,150,SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // thunderstorm with cold heavy air that crashes down 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • عاصفة رعدية','1 • A thunderstorm'),SP,1);
  ground(1);stormCloud(540,600,1.0,t,eo(seg(t,4.4,4.9)));
  const c=seg(t,6.4,6.8);if(c>0){for(let i=0;i<10;i++){const x=400+rnd(i)*280,y=780+rnd(i+5)*100;grain(x,y+Math.sin(t*2+i)*6,10,COLD,c)}txt(T('هواء بارد','Cold air'),540,760,48,COLD,900,'center',c)}
  downArrows(540,880,t,seg(t,8.4,8.8));
  X.restore()}
function S3(t){ // hits the ground, spreads sideways as strong wind 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • ينتشر للجوانب','2 • It spreads out'),WINDC,1);
  ground(1);stormCloud(540,580,.9,t,1);downArrows(540,780,t,1,4);
  const hit=seg(t,10.6,11.0);if(hit>0)burst(540,GY-10,30,hit*(1-seg(t,11.6,12.2)));
  outflow(t,seg(t,12.6,13.0));
  const f=seg(t,14.6,15.0);if(f>0){stroked(T('رياح قوية!','Strong wind!'),540,GY-200,64,WINDC,'center',f,10)}
  X.restore()}
function S4(t){ // saltation: grains bounce, dust lifts 17.0–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • الرمل يقفز','3 • Sand jumps'),SAND,1);
  X.save();X.beginPath();X.rect(90,500,900,800);X.clip();
  X.fillStyle=SAND;X.fillRect(90,1080,900,220);for(let i=0;i<40;i++)grain(100+rnd(i)*880,1090+rnd(i+4)*30,9,'#C99248',1);
  const w=seg(t,17.0,17.4);for(let i=0;i<5;i++){const ph=(t*1.3+i/5)%1;arrow(T(980,100)-T(1,-1)*ph*900,700+i*60,T(980,100)-T(1,-1)*(ph*900+120),700+i*60,WINDC,6,w*.6*(1-ph))}
  const b=seg(t,18.8,19.2);for(let i=0;i<8;i++){const ph=(t*.9+i/8)%1;const x0=T(900,180)-T(1,-1)*(rnd(i)*300);const x=x0-T(1,-1)*ph*400;const y=1080-Math.sin(ph*Math.PI)*140;grain(x,y,11,SP,b)}
  const d=seg(t,20.8,21.2);for(let i=0;i<30;i++){const ph=(t*.35+rnd(i))%1;grain(100+rnd(i+20)*880-T(1,-1)*ph*200,lerp(1060,560,ph),4+rnd(i)*4,DUST,d*(1-ph*.6))}
  X.restore();
  if(b>0)txt(T('تقفز!','Bounce!'),T(820,260),960,48,SP,900,'center',b);if(d>0)txt(T('غبار','Dust'),540,560,52,DUST,900,'center',d);
  X.restore()}
function S5(t){ // a wall kilometers wide, car speed 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • جدار من الغبار','4 • A wall of dust'),DUST,1);
  ground(1);const w=eio(seg(t,23.2,26.6));dustWall(lerp(T(980,100),T(560,520),w),700,t,1,T(-1,1));
  const cx=lerp(T(800,280),T(200,880),eio(seg(t,25.0,26.6)));carSm(cx,GY-20,1,seg(t,25.0,25.3));
  const s=seg(t,25.2,25.6);if(s>0)stroked(T('حتى ١٠٠ كم/س','Up to 100 km/h'),T(330,750),470,60,SP,'center',s,9);
  txt(T('عرض كيلومترات','Kilometers wide'),540,1250,44,WH,900,'center',seg(t,23.4,23.8));
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);
  ground(1);stormCloud(540,580,.85,t,1);downArrows(540,760,t,1,3);outflow(t,1);
  stroked(T('تبدأ من السماء!','It starts in the sky!'),540,860,T(78,70),SP,'center',seg(t,27.1,27.5),12);
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1040);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1042,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);ground(1);stormCloud(540,520,1,0,1);dustWall(T(600,480),700,1,1,T(-1,1));skyline(1,T(110,670));stroked(T('من الغيمة!','From a cloud!'),540,330,T(116,100),SP,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
