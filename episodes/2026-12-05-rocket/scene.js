/* Episode: كيف يتحرك الصاروخ في الفضاء بلا هواء؟ (balloon analogy; Newton's 3rd law; rocket expels gas backward and carries its own oxidizer). Design time 0..30. */
const BAL='#FF4D4D',AIRP='#BFE6FF',GAS='#FF8A1F',RKT='#E8EEF6',OXC='#3FA9F5',ACT=SP,REA=D;
window.HIGHLIGHT=[['بالون',BAL],['البالون',BAL],['بالونًا',BAL],['الصاروخ',RKT],['هواء',AIRP],['الهواء',AIRP],['الفضاء',OXC],['للخلف',GAS],['للأمام',D],['نيوتن',SP],['فعل',ACT],['رد',REA],['الغاز',GAS],['أكسجينه',OXC],['عملاق',SP],
 ['balloon',BAL],['rockets',RKT],['rocket',RKT],['air',AIRP],['space',OXC],['back',GAS],['backward',GAS],['forward',D],["Newton's",SP],['action',ACT],['reaction',REA],['gas',GAS],['oxygen',OXC],['giant',SP]];

function balloon(x,y,s,rot,a=1,sq=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(rot);X.scale(s,s*sq);X.beginPath();X.ellipse(0,0,110,80,0,0,7);const g=X.createRadialGradient(-30,-30,10,0,0,120);g.addColorStop(0,'#FF8A8A');g.addColorStop(1,BAL);X.fillStyle=g;X.fill();
  X.beginPath();X.moveTo(-108,-12);X.lineTo(-140,-20);X.lineTo(-140,20);X.lineTo(-108,12);X.closePath();X.fill();X.beginPath();X.ellipse(30,-34,22,12,-.4,0,7);X.fillStyle='rgba(255,255,255,.5)';X.fill();X.restore()}
function rocket(x,y,s,a=1,fire=0,t=0,o2=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);
  if(fire>0){for(let i=0;i<5;i++){const h=150+40*Math.sin(t*20+i)+i*10;X.save();X.globalAlpha*=fire*(.9-i*.12);const g=X.createLinearGradient(0,150,0,150+h);g.addColorStop(0,'#FFF1C2');g.addColorStop(.4,GAS);g.addColorStop(1,'rgba(255,80,30,0)');X.fillStyle=g;X.beginPath();X.moveTo(-40+i*4,150);X.quadraticCurveTo(0,150+h*1.1,40-i*4,150);X.closePath();X.fill();X.restore()}}
  X.fillStyle=RKT;X.beginPath();X.moveTo(0,-230);X.quadraticCurveTo(70,-150,62,0);X.lineTo(62,150);X.lineTo(-62,150);X.lineTo(-62,0);X.quadraticCurveTo(-70,-150,0,-230);X.fill();
  X.fillStyle=BAL;X.beginPath();X.moveTo(-62,60);X.lineTo(-120,170);X.lineTo(-62,150);X.closePath();X.fill();X.beginPath();X.moveTo(62,60);X.lineTo(120,170);X.lineTo(62,150);X.closePath();X.fill();
  X.beginPath();X.arc(0,-90,28,0,7);X.fillStyle='#3FA9F5';X.fill();X.lineWidth=6;X.strokeStyle='#9AA6B8';X.stroke();
  if(o2>0){X.globalAlpha=a*o2;rr(-44,-30,88,150,20);X.fillStyle=OXC;X.fill();X.fillStyle=WH;X.font='900 46px Cairo';X.textAlign='center';X.textBaseline='middle';X.direction='ltr';X.fillText('O',-8,45);X.font='900 28px Cairo';X.fillText('2',16,58)}X.restore()}
function stars(t,a=1){if(a<=0)return;for(let i=0;i<50;i++){X.save();X.globalAlpha*=a*(.3+.5*rnd(i));X.beginPath();X.arc(90+rnd(i+1)*850,400+rnd(i+30)*880,2+rnd(i+9)*2,0,7);X.fillStyle=WH;X.fill();X.restore()}}
function gasPuffs(x,y,dir,t,a=1,n=8,len=320){if(a<=0)return;for(let i=0;i<n;i++){const f=(t*1.2+i/n)%1;X.save();X.globalAlpha*=a*(1-f);X.beginPath();X.arc(x+Math.cos(dir)*f*len+Math.sin(i*3)*14*f,y+Math.sin(dir)*f*len+Math.cos(i*2)*14*f,10+f*18,0,7);X.fillStyle=AIRP;X.fill();X.restore()}}
function cart(x,y,col,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;rr(x-90,y-60,180,100,18);X.fillStyle=col;X.fill();[-50,50].forEach(v=>{X.beginPath();X.arc(x+v,y+50,24,0,7);X.fillStyle='#0b0e14';X.fill()});X.restore()}

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  const bx=lerp(T(900,180),T(300,780),eio(seg(t,.2,2.6)));balloon(bx,620+Math.sin(t*9)*12,1,T(Math.PI,0),eo(seg(t,0,.4)));gasPuffs(bx+T(130,-130),620,T(0,Math.PI),t,1,6,200);
  rocket(T(320,760),1000,.9,eo(seg(t,1.4,1.9)),seg(t,1.8,2.2),t);
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(T(760,320),980);X.scale(q*(1+.06*Math.sin(t*8)),q);stroked('?',0,0,150,SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // no air in space 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • لا هواء','1 • No air'),OXC,1);
  stars(t,eo(seg(t,4.4,4.9)));rocket(540,820,1,1,0,t);
  const n=seg(t,4.8,5.2);for(let i=0;i<8;i++){const an=i/8*Math.PI*2+t*.3;const x=540+Math.cos(an)*300,y=820+Math.sin(an)*320;X.save();X.globalAlpha*=n*(1-seg(t,6.0,6.6));X.beginPath();X.arc(x,y,14,0,7);X.fillStyle=AIRP;X.fill();X.restore()}
  const x=seg(t,6.4,6.8);if(x>0){txt(T('فراغ','Vacuum'),540,1230,56,OXC,900,'center',x)}
  const q=back(seg(t,8.4,8.8));if(q>0){X.save();X.translate(T(820,260),620);X.scale(q,q);stroked('?',0,0,120,SP,'center',1,12);X.restore()}
  X.restore()}
function S3(t){ // balloon: air back, balloon forward 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • تجربة البالون','2 • The balloon test'),BAL,1);
  const inf=eio(seg(t,10.6,12.2));const go=eio(seg(t,12.6,16.4));
  const dir=T(-1,1);const bx=lerp(540,540+dir*330,go);
  balloon(bx,820,lerp(.5,1.25,inf)*lerp(1,.75,go),T(Math.PI,0),1,1);
  if(go>0){gasPuffs(bx-dir*170,820,T(0,Math.PI),t,1,10,300);arrow(bx-dir*180,980,bx-dir*360,980,AIRP,10,seg(t,12.6,13.0));
    const f=seg(t,14.6,15.0);if(f>0){arrow(bx+dir*20,660,bx+dir*200,660,D,12,f);stroked(T('للأمام!','Forward!'),bx+dir*110,580,58,D,'center',f,9)}}
  X.restore()}
function S4(t){ // Newton's third law 17.0–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • قانون نيوتن الثالث','3 • Newton\'s third law'),SP,1);
  stroked(T('لكل فعل رد فعل','Action = Reaction'),540,520,T(76,72),SP,'center',seg(t,18.8,19.2),12);
  const push=eio(seg(t,19.0,21.0));const L=T(700,380),R=T(380,700);
  cart(lerp(540+T(100,-100),L+T(80,-80)*push,1),940,ACT,1);cart(lerp(540-T(100,-100),R-T(80,-80)*push,1),940,REA,1);
  const ar=seg(t,20.8,21.2);if(ar>0){arrow(L+T(80,-80)*push+T(100,-100),800,L+T(80,-80)*push+T(260,-260),800,ACT,12,ar);arrow(R-T(80,-80)*push-T(100,-100),800,R-T(80,-80)*push-T(260,-260),800,REA,12,ar);
    txt(T('فعل','Action'),T(900,180),720,46,ACT,900,'center',ar);txt(T('رد فعل','Reaction'),T(180,900),720,46,REA,900,'center',ar);
    stroked(T('متساويان ومتعاكسان','Equal & opposite'),540,1140,56,WH,'center',seg(t,21.0,21.4),9)}
  X.restore()}
function S5(t){ // rocket throws gas back, carries its own oxygen 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • الصاروخ','4 • The rocket'),GAS,1);
  stars(t,1);const up=eio(seg(t,23.2,26.6));const y=lerp(880,800,up);
  rocket(540,y,.95,1,1,t,seg(t,25.0,25.4));
  for(let i=0;i<10;i++){const f=(t*1.4+i/10)%1;X.save();X.globalAlpha*=(1-f)*.8;X.beginPath();X.arc(540+Math.sin(i*2.3)*60*f,y+330+f*230,8+f*12,0,7);X.fillStyle=GAS;X.fill();X.restore()}
  arrow(540,y-250,540,y-340,D,12,seg(t,23.4,23.8));
  const o=seg(t,25.0,25.4);if(o>0)stroked(T('يحمل أكسجينه','Own oxygen'),T(820,280),y-60,46,OXC,'center',o,8);
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);
  balloon(T(760,320),820,.8,-Math.PI/2,1);gasPuffs(T(760,320),940,Math.PI/2,t,1,6,180);
  txt('=',540,820,110,WH,900,'center',seg(t,27.0,27.3));rocket(T(320,760),800,.75,1,1,t);
  stroked(T('بالون عملاق!','A giant balloon!'),540,500,T(84,76),SP,'center',seg(t,27.1,27.5),12);
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1230);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1232,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);stars(1,1);rocket(T(360,720),850,1,1,1,1);balloon(T(760,320),760,.9,-Math.PI/2,1);gasPuffs(T(760,320),880,Math.PI/2,1.2,1,6,160);stroked(T('سر الدفع!','The push secret!'),540,330,T(116,100),OXC,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
