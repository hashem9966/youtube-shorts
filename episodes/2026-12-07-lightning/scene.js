/* Episode: كيف يتكوّن البرق؟ (updrafts carry ice crystals and soft hail (graupel); collisions transfer charge; light crystals rise positive, heavier graupel stays lower negative; cloud becomes a battery; when the difference is too big, the charge jumps: lightning). Design time 0..30. */
const CLD='#3A4458',ICE='#DDF3FF',GRP='#9AA6B8',POSC='#FF4D4D',NEGC='#4FB3FF',UP='#8FD3FF',BOLT='#FFF3A0';
window.HIGHLIGHT=[['الغيمة',UP],['جوالك',G],['شرارة',BOLT],['رياح',UP],['صاعدة',UP],['بلورات',ICE],['البلورات',ICE],['جليد',ICE],['بَرَد',GRP],['الحبات',GRP],['تتصادم',SP],['الشحنات',SP],['الشحنة',SP],['موجبة',POSC],['سالبة',NEGC],['بطارية',D],['برقًا',BOLT],['البرق',BOLT],['البالون',RED],
 ['cloud',UP],['phone',G],['spark',BOLT],['winds',UP],['upward',UP],['ice',ICE],['crystals',ICE],['hail',GRP],['pellets',GRP],['collide',SP],['charge',SP],['positive',POSC],['negative',NEGC],['battery',D],['lightning',BOLT],['Lightning',BOLT],['balloon',RED]];

const CX=540,CY=720,CW=380,CH=300;
function cloudShape(){X.beginPath();X.ellipse(CX,CY,CW,CH,0,0,7)}
function cloudCut(a=1){if(a<=0)return;X.save();X.globalAlpha*=a;cloudShape();const g=X.createLinearGradient(0,CY-CH,0,CY+CH);g.addColorStop(0,'#5A6680');g.addColorStop(1,'#2A3142');X.fillStyle=g;X.fill();X.lineWidth=6;X.strokeStyle='rgba(255,255,255,.35)';X.stroke();X.restore()}
function ground(a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.fillStyle='#2E5E3A';X.fillRect(90,1180,900,110);X.restore()}
function crystal(x,y,r,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.strokeStyle=ICE;X.lineWidth=3;for(let i=0;i<3;i++){X.rotate(Math.PI/3);X.beginPath();X.moveTo(-r,0);X.lineTo(r,0);X.stroke()}X.restore()}
function graupel(x,y,r,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,r,0,7);X.fillStyle=GRP;X.fill();X.beginPath();X.arc(x-r*.3,y-r*.3,r*.3,0,7);X.fillStyle='rgba(255,255,255,.5)';X.fill();X.restore()}
function sign(x,y,pos,a=1,s=40){if(a<=0)return;txt(pos?'+':'−',x,y,s,pos?POSC:NEGC,900,'center',a)}
function boltPath(x0,y0,x1,y1,seed,a=1,w=12){if(a<=0)return;X.save();X.globalAlpha*=a;X.strokeStyle=BOLT;X.lineWidth=w;X.lineJoin='round';X.shadowColor='#FFF';X.shadowBlur=30;X.beginPath();X.moveTo(x0,y0);
  const n=9;for(let i=1;i<=n;i++){const f=i/n;X.lineTo(lerp(x0,x1,f)+(i<n?(rnd(seed+i)-.5)*120:0),lerp(y0,y1,f))}X.stroke();X.restore()}
function phoneBat(x,y,s,lvl,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);rr(-70,-130,140,260,24);X.fillStyle='#1B2233';X.fill();X.strokeStyle=WH;X.lineWidth=5;X.stroke();
  rr(-35,-50,70,120,12);X.strokeStyle=WH;X.lineWidth=5;X.stroke();rr(-15,-64,30,14,4);X.fillStyle=WH;X.fill();const h=110*lvl;rr(-30,65-h,60,h,8);X.fillStyle=D;X.fill();X.restore()}
function battery(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);rr(-80,-150,160,300,26);X.strokeStyle=D;X.lineWidth=8;X.stroke();rr(-30,-176,60,26,8);X.fillStyle=D;X.fill();X.restore();sign(x,y-80*s,true,a,60*s);sign(x,y+80*s,false,a,70*s)}
const P=Array.from({length:26},(_,i)=>({x:CX-300+rnd(i+1)*600,y:CY-180+rnd(i+30)*360,ice:i%2===0}));
function particles(t,mode,a=1,sep=0){ // mode: 0 still, 1 rising/tumbling
  P.forEach((p,i)=>{let x=p.x+Math.sin(t*2+i)*14,y=p.y+(mode?-((t*60+i*37)%120)+60:0);
    if(sep>0){y=lerp(y,p.ice?CY-200+rnd(i+5)*80:CY+80+rnd(i+6)*100,sep)}
    X.save();cloudShape();X.clip();if(p.ice)crystal(x,y,14,a);else graupel(x,y,16,a);X.restore();
    if(sep>.6){X.save();cloudShape();X.clip();sign(x+20,y-20,p.ice,a*(sep-.6)/.4,30);X.restore()}})}

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  ground(1);cloudCut(eo(seg(t,0,.5)));phoneBat(T(820,260),1000,.7,eio(seg(t,.4,1.6)),seg(t,.3,.6));
  const b=seg(t,1.6,1.8)*(1-seg(t,2.6,2.9));if(b>0){boltPath(CX,CY+CH-20,CX+40,1180,Math.floor(t*6),b);glow(CX,1180,140,'rgba(255,243,160,.7)',b)}
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(T(260,820),400);X.scale(q*(1+.06*Math.sin(t*8)),q);stroked('?',0,0,150,SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // updrafts carry ice crystals and soft hail 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • داخل الغيمة','1 • Inside the cloud'),UP,1);
  cloudCut(1);
  const u=seg(t,4.6,5.0);for(let i=0;i<4;i++){const ph=(t*.8+i/4)%1;X.save();cloudShape();X.clip();arrow(CX-240+i*160,CY+240-ph*200,CX-240+i*160,CY+120-ph*200,UP,10,u*(1-ph));X.restore()}
  const c=seg(t,6.4,6.8),g=seg(t,8.4,8.8);P.forEach((p,i)=>{const x=p.x+Math.sin(t*2+i)*14,y=p.y-((t*50+i*37)%100)+50;X.save();cloudShape();X.clip();if(p.ice)crystal(x,y,14,c);else graupel(x,y,16,g);X.restore()});
  if(c>0)txt(T('بلورات جليد','Ice crystals'),T(800,280),CY+CH+60,44,ICE,900,'center',c);if(g>0)txt(T('بَرَد لين','Soft hail'),T(280,800),CY+CH+60,44,GRP,900,'center',g);
  X.restore()}
function S3(t){ // collisions swap charge, like a balloon on hair 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • تصادم','2 • Collisions'),SP,1);
  const z=seg(t,10.6,14.4);
  if(z<1){cloudCut(1-seg(t,14.2,14.5));particles(t,1,1-seg(t,14.2,14.5));for(let i=0;i<5;i++){const ph=(t*2+i/5)%1;if(ph<.25){const p=P[(i*5+Math.floor(t*2))%P.length];burst(p.x,p.y,14,1-ph*4)}}}
  const s=seg(t,12.6,13.0)*(1-seg(t,14.2,14.5));if(s>0){const k=Math.sin(t*10)*30;crystal(540-60+k,1180,22,s);graupel(540+60-k,1180,26,s);sign(540-110,1120,true,s,48);sign(540+110,1120,false,s,48)}
  const bl=seg(t,14.6,15.0);if(bl>0){X.save();X.globalAlpha*=bl;X.translate(540,780);X.beginPath();X.ellipse(0,-60,130,160,0,0,7);X.fillStyle=RED;X.fill();X.restore();
    X.save();X.globalAlpha*=bl;X.fillStyle='#3A2418';X.beginPath();X.arc(540,1100,120,Math.PI,0);X.fill();X.restore();
    for(let i=0;i<6;i++){X.save();X.globalAlpha*=bl;X.strokeStyle='#3A2418';X.lineWidth=5;X.beginPath();X.moveTo(450+i*36,990);X.quadraticCurveTo(460+i*34,940,470+i*30,900+Math.sin(t*6+i)*10);X.stroke();X.restore()}
    for(let i=0;i<4;i++)sign(470+i*45,930+Math.sin(t*4+i)*8,i%2===0,bl,36)}
  X.restore()}
function S4(t){ // separate: light crystals up (+), graupel down (−); battery 17.0–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • بطارية في السماء','3 • A sky battery'),D,1);
  cloudCut(1);particles(t,0,1,eio(seg(t,17.0,20.4)));
  const b=seg(t,20.8,21.4);if(b>0)battery(T(860,220),CY,.6,b);
  X.restore()}
function S5(t){ // difference too big: the charge jumps 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • القفزة','4 • The jump'),BOLT,1);
  ground(1);cloudCut(1);particles(t,0,1,1);
  const gp=seg(t,23.2,23.6);for(let i=0;i<8;i++)sign(160+i*110,1230,true,gp,40);
  const f=seg(t,25.0,25.1)*(1-seg(t,26.2,26.6));if(f>0){boltPath(CX-40,CY+CH-20,CX+20,1180,Math.floor(t*8),f,14);glow(CX,1180,180,'rgba(255,243,160,.8)',f);X.save();X.globalAlpha=f*.25*(Math.sin(t*40)>0?1:.3);X.fillStyle='#FFF';X.fillRect(90,300,900,1000);X.restore()}
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);
  ground(1);cloudCut(1);battery(CX,CY+60,.45,1);const f=(Math.sin(t*5)>.3)?1:0;boltPath(CX,CY+CH-20,CX+30,1180,Math.floor(t*4),f*.9);
  stroked(T('شرارة البطارية!','The battery spark!'),540,CY-170,T(72,66),BOLT,'center',seg(t,27.1,27.5),12);
  const fb=back(seg(t,28.4,28.8));if(fb>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(T(820,260),1120);X.scale(fb,fb);X.font='900 40px Cairo';const w=X.measureText(lab).width+80;
    rr(-w/2,-36,w,72,36);X.fillStyle=RED;X.fill();X.restore();txt(lab,T(820,260),1122,40,WH,900,'center',fb)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);ground(1);cloudCut(1);particles(0,0,1,1);boltPath(CX-40,CY+CH-20,CX+20,1180,7,1,14);glow(CX,1180,180,'rgba(255,243,160,.8)',1);stroked(T('شرارة السماء!','Sky spark!'),540,330,T(108,90),BOLT,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
