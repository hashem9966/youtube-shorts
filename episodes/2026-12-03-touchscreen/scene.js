/* Episode: كيف تحسّ شاشة اللمس بإصبعك؟ (capacitive grid under the glass holds a small charge; the body conducts, so a finger draws some charge; the phone locates the change; plastic pens/gloves don't conduct). Design time 0..30. */
const GRID='#4FB3FF',CHG='#FFE45C',SKIN='#E9B48A',BODY='#3FA9F5',PEN='#9AA6B8',OK='#22C3A6';
window.HIGHLIGHT=[['القلم',PEN],['البلاستيكي',PEN],['إصبعك',SKIN],['جسمك',SKIN],['شبكة',GRID],['خطوط',GRID],['شحنة',CHG],['الشحنة',CHG],['الكهرباء',CHG],['كهربائية',CHG],['بكهرباء',CHG],['الشاشة',GRID],['شاشتك',GRID],['القفازات',RED],['لا',RED],
 ['pen',PEN],['plastic',PEN],['finger',SKIN],['body',SKIN],["body's",SKIN],['grid',GRID],['charge',CHG],['electric',CHG],['electricity',CHG],['conducts',CHG],['conduct',CHG],['screen',GRID],['gloves',RED]];

/* screen panel: x 190–890, y 440–1260 */
const SL=200,SR=880,ST=450,SB=1220,NX=8,NY=10;
const gx=i=>lerp(SL+40,SR-40,i/(NX-1)),gy=j=>lerp(ST+40,SB-40,j/(NY-1));
function phoneBody(a=1){if(a<=0)return;X.save();X.globalAlpha*=a;rr(SL-40,ST-60,SR-SL+80,SB-ST+120,60);X.fillStyle='#1B2233';X.fill();X.lineWidth=6;X.strokeStyle='#C9D3E2';X.stroke();
  rr(SL,ST,SR-SL,SB-ST,26);X.fillStyle='#0B1020';X.fill();X.restore()}
function grid(a=1,t=0,hot=null,heat=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.lineWidth=4;
  for(let i=0;i<NX;i++){X.strokeStyle='rgba(79,179,255,.55)';X.beginPath();X.moveTo(gx(i),ST+20);X.lineTo(gx(i),SB-20);X.stroke()}
  for(let j=0;j<NY;j++){X.strokeStyle='rgba(79,179,255,.35)';X.beginPath();X.moveTo(SL+20,gy(j));X.lineTo(SR-20,gy(j));X.stroke()}
  for(let i=0;i<NX;i++)for(let j=0;j<NY;j++){let k=.5+.5*Math.sin(t*4+i*.7+j*.9);let col=CHG;
    if(hot){const d=Math.hypot(gx(i)-hot[0],gy(j)-hot[1]);const f=Math.max(0,1-d/170)*heat;k*=1-f*.85;if(f>.4)col=RED}
    X.globalAlpha=a*(.35+.5*k);X.beginPath();X.arc(gx(i),gy(j),7,0,7);X.fillStyle=col;X.fill()}
  X.restore()}
function finger(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.fillStyle=SKIN;rr(-42,-420,84,420,42);X.fill();X.fillStyle='#F4D2B5';rr(-28,-72,56,60,22);X.fill();X.restore()}
function pen(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.fillStyle=PEN;X.beginPath();X.moveTo(0,0);X.lineTo(-20,-50);X.lineTo(20,-50);X.closePath();X.fill();
  X.fillStyle='#5B6B85';rr(-24,-410,48,360,12);X.fill();X.fillStyle='#3F6FD8';rr(-24,-116,48,26,6);X.fill();X.restore()}
function glove(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.fillStyle='#7A5C9E';rr(-48,-420,96,420,46);X.fill();X.fillStyle='#5E4680';rr(-60,-420,120,120,20);X.fill();X.restore()}
function ripple(x,y,t,a=1,col=OK){if(a<=0)return;for(let i=0;i<3;i++){const ph=(t*1.2+i/3)%1;X.save();X.globalAlpha*=a*(1-ph);X.strokeStyle=col;X.lineWidth=6;X.beginPath();X.arc(x,y,20+ph*120,0,7);X.stroke();X.restore()}}
function bigX(x,y,a){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(a,a);X.strokeStyle=RED;X.lineWidth=16;X.lineCap='round';X.beginPath();X.moveTo(-55,-55);X.lineTo(55,55);X.moveTo(55,-55);X.lineTo(-55,55);X.stroke();X.restore()}
function chargeFlow(x0,y0,x1,y1,t,a=1,n=6){if(a<=0)return;for(let i=0;i<n;i++){const f=(t*.9+i/n)%1;const x=lerp(x0,x1,f),y=lerp(y0,y1,f);glow(x,y,26,'rgba(255,228,92,.8)',a);X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,8,0,7);X.fillStyle=CHG;X.fill();X.restore()}}

function S1(t){ // hook: pen fails, finger works 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  phoneBody(eo(seg(t,0,.5)));
  const PX=T(700,380),FX=T(380,700);
  const pd=eo(seg(t,.4,1.0));pen(PX,lerp(280,700,pd),1,pd);bigX(PX,640,back(seg(t,1.1,1.5)));
  const fd=eo(seg(t,1.6,2.2));finger(FX,lerp(300,840,fd),1,fd);if(fd>=1){ripple(FX,850,t,1);glow(FX,850,120,'rgba(34,195,166,.6)',1)}
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(540,380);X.scale(q*(1+.06*Math.sin(t*8)),q);stroked('?',0,0,130,SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // hidden grid under the glass, with a small charge 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • شبكة مخفية','1 • A hidden grid'),GRID,1);
  phoneBody(1);
  const g=seg(t,4.6,5.6);X.save();X.beginPath();X.rect(SL,ST,SR-SL,(SB-ST)*eio(g));X.clip();grid(1,seg(t,6.4,6.8)>0?t:0);X.restore();
  const m=seg(t,8.4,8.8);if(m>0){X.save();X.globalAlpha*=m;rr(SL+60,SB-150,SR-SL-120,100,20);X.fillStyle='rgba(10,16,32,.92)';X.fill();X.strokeStyle=OK;X.lineWidth=5;X.beginPath();
    for(let i=0;i<=60;i++){const x=SL+80+i*(SR-SL-160)/60;const y=SB-100+Math.sin(i*.5+t*8)*14;i?X.lineTo(x,y):X.moveTo(x,y)}X.stroke();X.restore()}
  X.restore()}
function S3(t){ // body conducts; finger draws charge 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • جسمك موصل','2 • Your body conducts'),SKIN,1);
  phoneBody(1);const H=[540,820];
  const fd=eo(seg(t,12.6,13.4));const touch=seg(t,13.4,13.6);
  grid(1,t,touch>0?H:null,eio(seg(t,14.6,15.6)));
  finger(H[0],lerp(300,H[1]-10,fd),1.05,seg(t,10.6,11.0));
  const b=seg(t,10.8,11.2);if(b>0){for(let i=0;i<4;i++){const ph=(t*1.4+i/4)%1;bolt(H[0]+Math.sin(i*2)*20,lerp(300,H[1]-10,fd)-140-i*60,.5,CHG,b*(.4+.6*Math.sin(t*9+i)))}}
  const pull=seg(t,14.6,15.0);if(pull>0){for(let k=0;k<6;k++){const an=k/6*Math.PI*2;chargeFlow(H[0]+Math.cos(an)*160,H[1]+Math.sin(an)*160,H[0],H[1],t+k*.1,pull,2)}
    chargeFlow(H[0],H[1]-40,H[0],420,t,pull,4)}
  chip(T('٢ • جسمك موصل','2 • Your body conducts'),SKIN,1);
  X.restore()}
function S4(t){ // the phone locates the change 17.0–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • أين تغيّرت؟','3 • Where did it change?'),CHG,1);
  phoneBody(1);const H=[T(420,660),720];
  grid(1,t,H,1);
  const c=eo(seg(t,18.8,19.6));if(c>0){X.save();X.globalAlpha*=c;X.strokeStyle=RED;X.lineWidth=5;X.setLineDash([16,10]);X.beginPath();X.moveTo(SL+20,H[1]);X.lineTo(lerp(SL+20,SR-20,c),H[1]);X.moveTo(H[0],ST+20);X.lineTo(H[0],lerp(ST+20,SB-20,c));X.stroke();X.restore()}
  const d=back(seg(t,19.6,20.0));if(d>0){glow(H[0],H[1],90,'rgba(255,77,77,.7)',d);X.save();X.translate(H[0],H[1]);X.scale(d,d);X.beginPath();X.arc(0,0,26,0,7);X.fillStyle=RED;X.fill();X.restore()}
  const r=seg(t,20.8,21.2);if(r>0){X.save();X.globalAlpha*=r;rr(H[0]-90,H[1]+80,180,180,40);X.fillStyle=OK;X.fill();X.restore();ripple(H[0]+0,H[1]+170,t,r,WH);txt('✓',H[0],H[1]+172,90,WH,900,'center',r)}
  X.restore()}
function S5(t){ // plastic pen and normal gloves don't conduct 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • عازل = لا شيء','4 • Insulator = nothing'),RED,1);
  phoneBody(1);grid(1,t);
  const PX=T(700,380),GX=T(380,700);
  const p=eo(seg(t,23.2,23.8));pen(PX,lerp(250,760,p),1,p);bigX(PX,640,back(seg(t,24.0,24.4)));
  const g=eo(seg(t,25.0,25.6));glove(GX,lerp(250,760,g),1,g);bigX(GX,640,back(seg(t,25.8,26.2)));
  chip(T('٤ • عازل = لا شيء','4 • Insulator = nothing'),RED,1);
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);
  phoneBody(1);const H=[540,780];grid(1,t,H,.9);finger(H[0],H[1]-10,1.05,1);ripple(H[0],H[1],t,1,CHG);chip(T('الخلاصة','Summary'),WH,1);
  stroked(T('كهرباء جسمك!','Your body\'s electricity!'),540,1110,T(76,68),CHG,'center',seg(t,27.1,27.5),12);
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1215);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1217,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);phoneBody(1);const H=[540,840];grid(1,1,H,.9);finger(H[0],H[1]-10,1.05,1);ripple(H[0],H[1],1.3,1,CHG);
  stroked(T('إصبعك موصل!','Your finger conducts!'),540,300,T(108,86),CHG,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
