/* Episode: كيف يعرف جوالك مكانك بالـGPS؟ (30+ satellites ~20,200 km up broadcast time; phone only receives, measures delay → distance; 3 circles meet; 4th fixes the clock → a few meters). Design time 0..30. */
const SAT='#C9D3E2',PANEL='#3F6FD8',SIG='#22C3A6',PIN='#FF4D4D',EARTH='#1F6FB2',LAND='#2FA36B',CLK='#FFE45C';
window.HIGHLIGHT=[['جوالك',G],['أقمار',SAT],['قمرًا',SAT],['قمر',SAT],['القمر',SAT],['الرابع',CLK],['الوقت',CLK],['الساعة',CLK],['يستقبل',SIG],['الإشارة',SIG],['يستمع',SIG],['تأخرت',CLK],['دائرة',SIG],['الدوائر',SIG],['أنت',PIN],['بالضبط',PIN],['أمتارًا',PIN],['يرسل',RED],
 ['phone',G],['satellites',SAT],['satellite',SAT],['fourth',CLK],['time',CLK],['clock',CLK],['listens',SIG],['late',CLK],['circle',SIG],['circles',SIG],['you',PIN],['exactly',PIN],['meters',PIN],['nothing',RED]];

function sat(x,y,s,a=1,rot=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(rot);X.scale(s,s);
  X.fillStyle=PANEL;rr(-110,-22,70,44,6);X.fill();rr(40,-22,70,44,6);X.fill();X.strokeStyle='rgba(255,255,255,.35)';X.lineWidth=2;for(const o of[-110,40])for(let i=1;i<3;i++){X.beginPath();X.moveTo(o+i*23,-22);X.lineTo(o+i*23,22);X.stroke()}
  X.fillStyle=SAT;rr(-40,-34,80,68,12);X.fill();X.fillStyle='#8792a6';X.beginPath();X.arc(0,40,12,0,7);X.fill();X.restore()}
function phone(x,y,s,a=1,glowOn=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);rr(-70,-130,140,260,24);X.fillStyle='#1B2233';X.fill();X.strokeStyle=WH;X.lineWidth=5;X.stroke();
  rr(-58,-112,116,212,14);X.fillStyle=glowOn>0?`rgba(34,195,166,${.25+.5*glowOn})`:'#0b1020';X.fill();X.restore()}
function pin(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.beginPath();X.moveTo(0,0);X.bezierCurveTo(-18,-30,-44,-50,-44,-80);X.arc(0,-80,44,Math.PI,0);X.bezierCurveTo(44,-50,18,-30,0,0);
  X.fillStyle=PIN;X.fill();X.beginPath();X.arc(0,-82,16,0,7);X.fillStyle=WH;X.fill();X.restore()}
function earth(cy,R,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.rect(0,0,1080,1300);X.clip();X.beginPath();X.arc(540,cy,R,0,7);X.fillStyle=EARTH;X.fill();X.clip();X.fillStyle=LAND;
  [[380,-R+60,140,60],[640,-R+90,180,70],[520,-R+170,120,50]].forEach(([x,dy,w,h])=>{X.beginPath();X.ellipse(x,cy+dy,w,h,0,0,7);X.fill()});X.restore()}
function clock(x,y,r,t,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,r,0,7);X.fillStyle='#0b1020';X.fill();X.lineWidth=5;X.strokeStyle=CLK;X.stroke();
  X.lineCap='round';X.beginPath();X.moveTo(x,y);X.lineTo(x+Math.cos(t*4-1.57)*r*.75,y+Math.sin(t*4-1.57)*r*.75);X.stroke();X.beginPath();X.moveTo(x,y);X.lineTo(x,y-r*.5);X.stroke();X.restore()}
function pulse(x,y,t,a=1,col=SIG,max=140){if(a<=0)return;for(let i=0;i<3;i++){const ph=(t*.8+i/3)%1;X.save();X.globalAlpha*=a*(1-ph);X.strokeStyle=col;X.lineWidth=5;X.beginPath();X.arc(x,y,20+ph*max,0,7);X.stroke();X.restore()}}
function dot(x1,y1,x2,y2,f,a=1){if(a<=0)return;const x=lerp(x1,x2,f),y=lerp(y1,y2,f);glow(x,y,34,'rgba(34,195,166,.8)',a);X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,10,0,7);X.fillStyle=SIG;X.fill();X.restore()}
function dashed(x1,y1,x2,y2,col,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.strokeStyle=col;X.lineWidth=4;X.setLineDash([14,12]);X.beginPath();X.moveTo(x1,y1);X.lineTo(x2,y2);X.stroke();X.restore()}
function ring(x,y,r,f,col,a=1){if(a<=0||f<=0)return;X.save();X.globalAlpha*=a;X.strokeStyle=col;X.lineWidth=6;X.beginPath();X.arc(x,y,r,-Math.PI/2,-Math.PI/2+Math.PI*2*f);X.stroke();X.restore()}
function clipBox(){X.beginPath();X.rect(90,400,850,900);X.clip()}

const S4S=[[230,520],[860,560],[300,1180]],ME=[600,860];
function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  earth(1900,820,eo(seg(t,0,.5)));
  const SS=[[200,420],[440,330],[680,350],[900,450]];
  SS.forEach((p,i)=>{const s=eo(seg(t,.1+i*.12,.5+i*.12));sat(p[0],p[1],.7,s,-.2+i*.13);const l=seg(t,.7+i*.15,1.1+i*.15);dashed(p[0],p[1]+30,540,1000,SIG,l*.8);if(l>0)dot(p[0],p[1]+30,540,1000,(t*.7+i*.25)%1,l)});
  phone(540,1050,.75,eo(seg(t,.4,.9)),seg(t,1.6,2.0));
  const pp=back(seg(t,1.7,2.1));if(pp>0){X.save();X.translate(540,1000);X.scale(pp,pp);pin(0,0,1,1);X.restore()}
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(T(820,260),720);X.scale(q*(1+.06*Math.sin(t*8)),q);stroked('?',0,0,150,SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // 30+ satellites, 20,000 km, broadcasting time 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • فوقنا','1 • Up above'),SAT,1);
  earth(1650,560,1);
  const n=eo(seg(t,4.4,5.4));for(let i=0;i<9;i++){const an=Math.PI+.25+i*(Math.PI-.5)/8+t*.03;const x=540+Math.cos(an)*520,y=1250+Math.sin(an)*800;if(y<440)continue;sat(x,y,.42,n*seg(t,4.4+i*.08,4.8+i*.08),an+1.57)}
  stroked(T('+٣٠','30+'),540,560,96,SAT,'center',seg(t,5.0,5.4),12);
  const h=seg(t,6.2,6.6);if(h>0){arrow(T(860,220),1080,T(860,220),720,WH,8,h);arrow(T(860,220),720,T(860,220),1080,WH,8,h);
    stroked(T('٢٠ ألف كم','20,000 km'),T(700,380),900,52,WH,'center',h,9)}
  const c=seg(t,8.2,8.6);if(c>0){clock(540,800,60,t,c);pulse(540,800,t,c,CLK,160)}
  X.restore()}
function S3(t){ // phone only receives; delay → distance 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • يستمع فقط','2 • Only listening'),SIG,1);
  const SX=T(780,300),PX=T(300,780);
  sat(SX,520,.8,1,.2);clock(SX,640,34,t,1);phone(PX,1050,.7,1,seg(t,10.8,11.2));
  dashed(SX,560,PX,960,SIG,.5);
  const f=(t*.45)%1;dot(SX,560,PX,960,f,seg(t,10.6,11.0));
  const ear=seg(t,11.2,11.6);if(ear>0)arrow(T(PX+120,PX-120),900,T(PX+30,PX-30),960,SIG,8,ear*(.6+.4*Math.sin(t*6)));
  const sw=seg(t,12.6,13.0);if(sw>0){const ms=Math.round(lerp(0,67,eo(seg(t,12.8,14.2))));clock(PX,760,50,t*3,sw);
    stroked(T('تأخير '+AR(ms)+' مللي ثانية',ms+' ms late'),PX,T(660,660),T(42,46),CLK,'center',sw,8)}
  const d=seg(t,14.6,15.0);if(d>0){stroked(T('= المسافة','= distance'),540,1230,64,SIG,'center',d,10)}
  X.restore()}
function S4(t){ // circles intersect 17.0–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • التقاء الدوائر','3 • Circles meet'),SIG,1);
  X.save();clipBox();
  const st=[17.0,18.8,19.6];const cols=[SIG,'#4FB3FF','#B07CFF'];
  S4S.forEach((p,i)=>{const r=Math.hypot(p[0]-ME[0],p[1]-ME[1]);const s=seg(t,st[i],st[i]+.4);sat(p[0],p[1],.5,s);ring(p[0],p[1],r,eio(seg(t,st[i]+.2,st[i]+1.4)),cols[i],s)});
  X.restore();
  const p=back(seg(t,21.0,21.4));if(p>0){glow(ME[0],ME[1],90,'rgba(255,77,77,.6)',p);X.save();X.translate(ME[0],ME[1]);X.scale(p,p);pin(0,0,1,1);X.restore();
    stroked(T('أنت!','You!'),ME[0]+T(-150,150),ME[1]-160,64,PIN,'center',p,10)}
  X.restore()}
function S5(t){ // 4th satellite fixes the clock; error → meters 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • القمر الرابع','4 • The fourth one'),CLK,1);
  const SX=T(760,320);sat(SX,520,.7,eo(seg(t,23.2,23.6)));clock(SX,640,36,t*2,seg(t,23.4,23.8));
  const err=lerp(230,22,eio(seg(t,25.0,26.2)));const PX=T(380,700);
  X.save();X.globalAlpha*=.35;X.beginPath();X.arc(PX,950,err,0,7);X.fillStyle=PIN;X.fill();X.restore();
  pin(PX,960,.9,1);
  const m=seg(t,25.8,26.2);if(m>0)stroked(T('أمتار قليلة','A few meters'),PX,1250,60,PIN,'center',m,9);
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);
  phone(540,860,.9,1,1);
  [[220,500],[860,500]].forEach((p,i)=>{sat(p[0],p[1],.5,1);dot(p[0],p[1],540,760,(t*.6+i*.5)%1,1)});
  const x=seg(t,27.6,28.0);if(x>0){arrow(540,700,540,560,RED,8,x);X.save();X.globalAlpha*=x;X.strokeStyle=RED;X.lineWidth=10;X.lineCap='round';X.beginPath();X.moveTo(500,590);X.lineTo(580,670);X.moveTo(580,590);X.lineTo(500,670);X.stroke();X.restore()}
  stroked(T('يستمع فقط!','Just listening!'),540,1110,T(80,76),SIG,'center',seg(t,27.2,27.6),12);
  const f=back(seg(t,28.6,29.0));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1235);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1237,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);earth(1900,820,1);[[200,560],[440,470],[680,490],[900,590]].forEach((p,i)=>{sat(p[0],p[1],.7,1,-.2+i*.13);dashed(p[0],p[1]+30,540,1000,SIG,.8)});
  phone(540,1060,.75,1,1);pin(540,1010,1,1);stroked(T('مكانك من الفضاء','Found from space'),540,340,T(104,82),SAT,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
