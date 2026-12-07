/* Episode: لماذا يبدو صوتك المسجّل غريبًا؟ (you hear your voice through air AND bone conduction; bone boosts low frequencies, so you sound deeper/warmer to yourself; a microphone, like other people, gets only the air path, so the recording sounds thinner — that's how others hear you). Design time 0..30. */
const AIRW='#8FD3FF',BONE='#F5E6C8',BASS='#FF8A1F',SKINC='#E9B48A',MIC='#C9D3E2';
window.HIGHLIGHT=[['جمجمتك',BONE],['عظام',BONE],['العظام',BONE],['صوتك',SP],['الهواء',AIRW],['بطريقين',SP],['أذنك',SKINC],['الغليظة',BASS],['أعمق',BASS],['وأدفأ',BASS],['الميكروفون',MIC],['المسجّل',MIC],['أرفع',AIRW],['الناس',D],
 ['skull',BONE],['bones',BONE],['Bones',BONE],['bone',BONE],['voice',SP],['air',AIRW],['paths',SP],['ear',SKINC],['deep',BASS],['deeper',BASS],['warmer',BASS],['microphone',MIC],['recording',MIC],['thinner',AIRW],['People',D],['people',D]];

function head(x,y,s,a=1,skull=0,t=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s*T(-1,1),s);
  X.fillStyle=SKINC;X.beginPath();X.ellipse(0,0,170,210,0,0,7);X.fill();X.beginPath();X.moveTo(150,-20);X.lineTo(200,30);X.lineTo(150,60);X.closePath();X.fill();
  X.beginPath();X.ellipse(-150,10,34,56,0,0,7);X.fillStyle='#D99A70';X.fill();
  X.fillStyle='#0B1020';X.beginPath();X.arc(80,-40,12,0,7);X.fill();X.strokeStyle='#8C3A2A';X.lineWidth=8;X.lineCap='round';X.beginPath();X.moveTo(110,110+Math.sin(t*12)*6);X.lineTo(150,105);X.stroke();
  if(skull>0){X.globalAlpha=a*skull;X.strokeStyle=BONE;X.lineWidth=14;X.beginPath();X.ellipse(-10,-20,140,170,0,0,7);X.stroke();X.lineWidth=10;X.beginPath();X.moveTo(40,150);X.quadraticCurveTo(100,190,150,140);X.stroke()}X.restore()}
function waves(x,y,dir,t,a=1,col=AIRW,n=4,spread=.5,len=260){if(a<=0)return;for(let i=0;i<n;i++){const ph=(t*.9+i/n)%1;X.save();X.globalAlpha*=a*(1-ph);X.strokeStyle=col;X.lineWidth=6;X.beginPath();X.arc(x,y,30+ph*len,dir-spread,dir+spread);X.stroke();X.restore()}}
function eq(x,y,vals,a=1,cols,st=62,bw=44){if(a<=0)return;vals.forEach((v,i)=>{X.save();X.globalAlpha*=a;const h=v*260;rr(x+i*st,y-h,bw,h,10);X.fillStyle=cols?cols[i]:AIRW;X.fill();X.restore()})}
function mic(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);rr(-45,-120,90,150,45);X.fillStyle=MIC;X.fill();X.strokeStyle='#5B6B85';X.lineWidth=3;for(let i=0;i<5;i++){X.beginPath();X.moveTo(-40,-100+i*25);X.lineTo(40,-100+i*25);X.stroke()}
  X.strokeStyle=MIC;X.lineWidth=10;X.beginPath();X.arc(0,0,70,0,Math.PI);X.stroke();X.fillStyle=MIC;X.fillRect(-6,70,12,110);rr(-60,175,120,20,8);X.fill();X.restore()}
function person(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.fillStyle=D;X.beginPath();X.arc(0,-90,40,0,7);X.fill();rr(-55,-45,110,140,40);X.fill();X.restore()}
const BASSY=[.95,.85,.7,.55,.45,.35,.3],THIN=[.35,.4,.5,.55,.5,.4,.32];const BC=[BASS,BASS,BASS,AIRW,AIRW,AIRW,AIRW];

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  head(540,780,1.4,eo(seg(t,0,.5)),seg(t,.4,.9)*(.6+.4*Math.sin(t*6)),t);waves(540+T(-280,280),860,T(Math.PI,0),t,seg(t,.3,.6));
  const b=seg(t,1.6,2.0);if(b>0){for(let i=0;i<4;i++){const ph=(t*.8+i/4)%1;X.save();X.globalAlpha*=b*(1-ph);X.strokeStyle=BASS;X.lineWidth=8;X.beginPath();X.ellipse(540,760,60+ph*120,80+ph*140,0,0,7);X.stroke();X.restore()}}
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(T(840,240),430);X.scale(q*(1+.06*Math.sin(t*8)),q);stroked('?',0,0,150,SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // two paths: air to the ear, bone inside the head 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • طريقان','1 • Two paths'),SP,1);
  head(540,820,1.35,1,seg(t,8.4,8.8),t);
  const p1=seg(t,6.4,6.8);if(p1>0){const mx=540+T(-260,260),ex=540+T(200,-200);X.save();X.globalAlpha*=p1;X.strokeStyle=AIRW;X.lineWidth=8;X.setLineDash([16,12]);X.beginPath();X.moveTo(mx,920);X.bezierCurveTo(mx+T(-80,80),520,ex+T(80,-80),460,ex,800);X.stroke();X.restore();
    for(let i=0;i<4;i++){const f=(t*.5+i/4)%1;const bx=Math.pow(1-f,3)*mx+3*Math.pow(1-f,2)*f*(mx+T(-80,80))+3*(1-f)*f*f*(ex+T(80,-80))+f*f*f*ex,by=Math.pow(1-f,3)*920+3*Math.pow(1-f,2)*f*520+3*(1-f)*f*f*460+f*f*f*800;X.save();X.globalAlpha*=p1;X.beginPath();X.arc(bx,by,10,0,7);X.fillStyle=AIRW;X.fill();X.restore()}
    txt(T('عبر الهواء','Through air'),540,450,48,AIRW,900,'center',p1)}
  const p2=seg(t,8.4,8.8);if(p2>0){for(let i=0;i<5;i++){const f=(t*.6+i/5)%1;X.save();X.globalAlpha*=p2;X.beginPath();X.arc(lerp(540+T(-200,200),540+T(200,-200),f),830+Math.sin(f*Math.PI)*-60,12,0,7);X.fillStyle=BASS;X.fill();X.restore()}
    txt(T('عبر العظام','Through bone'),540,1180,48,BASS,900,'center',p2)}
  X.restore()}
function S3(t){ // bone boosts deep tones: you sound deeper and warmer 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • ما تسمعه أنت','2 • What you hear'),BASS,1);
  const k=eio(seg(t,10.8,12.4));eq(320,960,BASSY.map((v,i)=>lerp(THIN[i],v,k)),1,BC);
  txt(T('غليظ','Deep'),340,1010,40,BASS,900,'center',1);txt(T('رفيع','Sharp'),700,1010,40,AIRW,900,'center',1);
  const w=seg(t,12.6,13.0);if(w>0)stroked(T('أعمق وأدفأ','Deeper & warmer'),540,560,72,BASS,'center',w,10);
  const r=seg(t,14.6,15.0);if(r>0)stroked(T('مما هو في الحقيقة!','Than reality!'),540,1150,58,WH,'center',r,9);
  X.restore()}
function S4(t){ // mic hears only air, like everyone else 17.0–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • الميكروفون','3 • The microphone'),MIC,1);
  const HXp=T(760,320),MX=T(300,780);head(HXp,760,.9,1,0,t);
  mic(MX,760,1,eo(seg(t,17.0,17.5)));waves(HXp+T(-200,200),830,T(Math.PI,0),t,1,AIRW,4,.4,300);
  const p=seg(t,18.8,19.2);if(p>0){person(T(260,820),1150,.8,p);person(T(420,660),1170,.8,p)}
  const n=seg(t,20.8,21.2);if(n>0){X.save();X.globalAlpha*=n;X.strokeStyle=RED;X.lineWidth=10;X.lineCap='round';const bx=HXp,by=640;X.beginPath();X.moveTo(bx-50,by-50);X.lineTo(bx+50,by+50);X.moveTo(bx+50,by-50);X.lineTo(bx-50,by+50);X.stroke();X.restore();txt(T('بلا عظام','No bone'),bx,560,46,BONE,900,'center',n)}
  X.restore()}
function S5(t){ // recording sounds thinner — how others hear you 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • التسجيل','4 • The recording'),AIRW,1);
  X.save();rr(330,440,420,620,50);X.fillStyle='#1B2233';X.fill();X.strokeStyle=WH;X.lineWidth=5;X.stroke();X.restore();
  eq(345,960,THIN,eo(seg(t,23.2,23.7)),THIN.map(()=>AIRW));
  const s=seg(t,25.0,25.4);if(s>0){stroked(T('هذا صوتك!','That\'s you!'),540,1160,74,D,'center',s,10);person(T(860,220),860,.8,s);person(T(860,220)+T(-60,60),980,.7,s)}
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);
  const L=T(760,320),R=T(320,760);txt(T('أنت تسمع','You hear'),L,520,46,BASS,900,'center',1);txt(T('الناس تسمع','Others hear'),R,520,46,AIRW,900,'center',1);
  eq(L-150,860,BASSY.map(v=>v*.9),1,BC,46,32);eq(R-150,860,THIN,1,THIN.map(()=>AIRW),46,32);
  X.save();X.scale(1,1);X.restore();
  stroked(T('صوت لم تسمعه!','A voice you never hear!'),540,1010,T(70,62),SP,'center',seg(t,27.1,27.5),12);
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1150);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1152,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);head(540,820,1.4,1,1,0);for(let i=0;i<3;i++){X.save();X.globalAlpha=.7-i*.2;X.strokeStyle=BASS;X.lineWidth=8;X.beginPath();X.ellipse(540,800,90+i*60,110+i*70,0,0,7);X.stroke();X.restore()}mic(T(200,880),820,.7,1);stroked(T('هذا أنت؟','Is that you?'),540,330,T(116,100),SP,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
