/* Episode: ليش صوتك أحلى في الحمام؟ (hard smooth tiles reflect sound instead of absorbing it; reflections arrive just after the direct sound and blend in (reverberation), smoothing small pitch errors and sustaining notes; small rooms have resonances that boost some low frequencies, so the voice sounds fuller; carpets, sofas and curtains absorb sound so a living room sounds plain). Design time 0..30. */
const TILE='#DDE9F2',WAVE='#8FD3FF',NOTE='#FFE45C',LOW='#FF8A1F',CARP='#B5523B',SOFA='#7A5CC0',SKIN='#E9B48A';
window.HIGHLIGHT=[['صوتك',NOTE],['الحمام',WAVE],['أحلى',NOTE],['ثلاث',SP],['البلاط',TILE],['الأملس',TILE],['يرجّعه',WAVE],['يمتص',CARP],['الصدى',WAVE],['المرتدة',WAVE],['النشاز',RED],['أنعم',NOTE],['صغيرة',SP],['الغليظة',LOW],['تتضخم',LOW],['أفخم',LOW],['سجاد',CARP],['تمتص',CARP],['عادي',MU],
 ['voice',NOTE],['shower',WAVE],['showering',WAVE],['better',NOTE],['3',SP],['tiles',TILE],['bounce',WAVE],['bounces',WAVE],['echo',WAVE],['Bounced',WAVE],['wrong',RED],['smoother',NOTE],['small',SP],['deep',LOW],['louder',LOW],['richer',LOW],['carpets',CARP],['soaks',CARP],['plain',MU]];

function tiles(x,y,w,h,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.shadowColor='transparent';X.beginPath();X.rect(x,y,w,h);vfill(TILE,y,y+h);X.strokeStyle='rgba(120,150,180,.55)';X.lineWidth=3;
  for(let u=x;u<=x+w;u+=90){X.beginPath();X.moveTo(u,y);X.lineTo(u,y+h);X.stroke()}for(let v=y;v<=y+h;v+=90){X.beginPath();X.moveTo(x,v);X.lineTo(x+w,v);X.stroke()}
  X.fillStyle='rgba(255,255,255,.25)';for(let u=x;u<x+w;u+=90)for(let v=y;v<y+h;v+=90){X.fillRect(u+8,v+8,22,6)}X.restore()}
function shower(x,y,t,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.strokeStyle='#C9D3E2';X.lineWidth=12;X.lineCap='round';X.beginPath();X.moveTo(x+120,y-80);X.lineTo(x+120,y-20);X.lineTo(x,y-20);X.stroke();
  X.beginPath();X.ellipse(x,y,70,26,0,0,7);vfill('#C9D3E2',y-26,y+26);X.restore();
  for(let i=0;i<16;i++){const f=(t*1.4+rnd(i))%1;X.save();X.globalAlpha*=a*(1-f)*.8;X.strokeStyle=WAVE;X.lineWidth=4;const xx=x-55+rnd(i+4)*110;X.beginPath();X.moveTo(xx,y+20+f*380);X.lineTo(xx,y+44+f*380);X.stroke();X.restore()}}
function singer(x,y,s,t,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.beginPath();X.arc(0,0,90,0,7);rfill(SKIN,0,0,90);X.fillStyle='#3A2A20';X.beginPath();X.arc(0,-30,92,Math.PI,0);X.fill();
  X.fillStyle='#0B1020';X.beginPath();X.arc(-30,0,9,0,7);X.arc(30,0,9,0,7);X.fill();X.beginPath();X.ellipse(0,45,18,14+6*Math.sin(t*10),0,0,7);X.fillStyle='#8C2A2A';X.fill();X.restore()}
function notes(x,y,t,a=1,n=5){if(a<=0)return;for(let i=0;i<n;i++){const f=(t*.5+i/n)%1;X.save();X.globalAlpha*=a*(1-f);txt(i%2?'♪':'♫',x+Math.sin(f*6+i)*60+(i-2)*30,y-f*300,56,NOTE,900,'center',1);X.restore()}}
function rings(x,y,t,a=1,col=WAVE,n=4,max=380){if(a<=0)return;for(let i=0;i<n;i++){const f=(t*.7+i/n)%1;X.save();X.globalAlpha*=a*(1-f);X.strokeStyle=col;X.lineWidth=6;X.beginPath();X.arc(x,y,30+f*max,0,7);X.stroke();X.restore()}}
function bounceRay(pts,k,col,a){if(a<=0)return;X.save();X.globalAlpha*=a;X.strokeStyle=col;X.lineWidth=7;X.lineCap='round';X.beginPath();X.moveTo(pts[0][0],pts[0][1]);let tot=0;const L=[];for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);L.push(d);tot+=d}
  let rem=tot*k;for(let i=1;i<pts.length;i++){if(rem<=0)break;const f=Math.min(1,rem/L[i-1]);X.lineTo(lerp(pts[i-1][0],pts[i][0],f),lerp(pts[i-1][1],pts[i][1],f));rem-=L[i-1]}X.stroke();X.restore()}
function wave(y,amp,jag,t,col,a=1,ph=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.strokeStyle=col;X.lineWidth=8;X.lineJoin='round';X.beginPath();for(let x=130;x<=950;x+=10){const v=Math.sin(x*.025+t*4+ph)*amp+(rnd(Math.floor(x/10))-.5)*jag;x===130?X.moveTo(x,y+v):X.lineTo(x,y+v)}X.stroke();X.restore()}
function sofa(x,y,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.rect(x-200,y-130,400,90);vfill(SOFA,y-130,y-40);X.beginPath();X.rect(x-230,y-60,460,90);vfill(shade(SOFA,-.1),y-60,y+30);[-1,1].forEach(k=>{X.beginPath();X.rect(x+k*230-30,y-100,60,140);vfill(shade(SOFA,-.2),y-100,y+40)});X.restore()}

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  tiles(110,330,860,960,1);shower(T(760,320),470,t,1);singer(T(420,660),900,1.3,t,eo(seg(t,.2,.6)));notes(T(420,660),720,t,seg(t,.4,.8));
  rings(T(420,660),960,t,seg(t,1.4,1.8),WAVE,3,300);
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(540,500);X.scale(q,q);stroked(T('٣ أسرار!','3 secrets!'),0,0,100,SP,'center',1,12);X.restore()}
  X.restore()}
function S2(t){ // smooth tiles bounce the sound everywhere 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • البلاط الأملس','1 • Smooth tiles'),TILE,1);
  X.save();X.strokeStyle=TILE;X.lineWidth=24;X.strokeRect(160,450,760,780);X.restore();singer(540,840,.7,t,1);
  const k=seg(t,6.4,8.4);const R=[[[540,840],[908,620],[300,462],[172,980],[700,1218]],[[540,840],[172,560],[760,462],[908,1100],[400,1218]],[[540,840],[640,1218],[908,880],[600,462],[172,700]],[[540,840],[300,1218],[172,1000],[500,462],[908,640]]];
  R.forEach((p,i)=>bounceRay(p,k,i%2?WAVE:NOTE,seg(t,6.4,6.8)));
  const b=seg(t,8.4,8.8);if(b>0)stroked(T('يرتد من كل جهة!','Bounces everywhere!'),540,1300-20,58,WAVE,'center',b,9);
  X.restore()}
function S3(t){ // echo: bounced waves blend, hide wrong notes, smoother 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • الصدى','2 • The echo'),WAVE,1);
  const sm=eio(seg(t,14.6,15.8));wave(640,60,lerp(70,0,sm),t,NOTE,1);txt(T('صوتك','Your voice'),T(860,220),540,40,NOTE,900,'center',1);
  const e=seg(t,12.6,13.2);for(let i=1;i<=3;i++)wave(640+i*14,60-i*10,lerp(60,0,sm),t-i*.08,WAVE,e*(.6-i*.12));
  if(e>0)txt(T('صدى من البلاط','Echo from tiles'),T(860,220),780,40,WAVE,900,'center',e);
  const n=seg(t,14.6,15.0);if(n>0){txt(T(sm<.5?'نشاز':'أنعم!',sm<.5?'Off notes':'Smoother!'),540,1000,64,sm<.5?RED:NOTE,900,'center',n)}
  X.restore()}
function S4(t){ // small room: some deep notes get louder, richer voice 17.0–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • غرفة صغيرة','3 • A small room'),LOW,1);
  tiles(330,430,420,300,1);singer(540,600,.5,t,1);
  const g=eio(seg(t,18.8,20.4));const V=[.45,.5,.55,.5,.45,.4,.35];const B=[.95,.85,.6,.5,.45,.4,.35];
  V.forEach((v,i)=>{const h=lerp(v,i<2?B[i]:v,g)*300;X.save();X.beginPath();X.rect(240+i*90,1180-h,60,h);vfill(i<2?LOW:WAVE,1180-h,1180);X.restore()});
  txt(T('غليظ','Deep'),285,1230,40,LOW,900,'center',1);txt(T('رفيع','High'),825,1230,40,WAVE,900,'center',1);
  const r=seg(t,20.8,21.2);if(r>0)stroked(T('أفخم!','Richer!'),540,800,80,LOW,'center',r,10);
  X.restore()}
function S5(t){ // living room with carpet and sofa soaks up sound 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • غرفة الجلوس','4 • The living room'),CARP,1);
  X.save();X.beginPath();X.moveTo(160,1240);X.lineTo(920,1240);X.lineTo(820,1080);X.lineTo(260,1080);X.closePath();vfill(CARP,1080,1240);X.restore();sofa(540,1000,1);
  singer(T(820,260),640,.55,t,1);const k=seg(t,23.2,24.6);[[T(820,260),640,540,900],[T(820,260),640,400,1120],[T(820,260),640,700,1140]].forEach(([x0,y0,x1,y1],i)=>{X.save();X.globalAlpha*=(1-seg(t,24.6,25.4));arrow(x0,y0,lerp(x0,x1,k),lerp(y0,y1,k),WAVE,8,1);X.restore()});
  const s=seg(t,25.0,25.4);if(s>0)stroked(T('يمتصها!','Soaked up!'),540,520,74,CARP,'center',s,10);
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);
  tiles(110,430,860,860,1);shower(T(760,320),560,t,1);singer(T(420,660),940,1.15,t,1);notes(T(420,660),780,t,1);
  stroked(T('الحمام = استوديو!','Shower = studio!'),540,500,T(78,80),NOTE,'center',seg(t,27.1,27.5),12);
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1220);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1222,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);tiles(110,500,860,800,1);shower(T(760,320),620,1,1);singer(T(420,660),980,1.2,1,1);notes(T(420,660),820,1.2,1);stroked(T('استوديو مجاني!','Free studio!'),540,380,T(112,100),NOTE,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
