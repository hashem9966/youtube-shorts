/* Episode: لماذا تدور الأعاصير؟ (NOAA AOML hurricane FAQ, NOAA NESDIS / SciJinks "Coriolis effect", National Geographic: warm moist air rises over warm ocean leaving low pressure; surrounding air flows in; Earth's rotation (Coriolis effect) deflects moving air to the right in the Northern Hemisphere and to the left in the Southern, so inflow spirals counterclockwise in the north and clockwise in the south; the effect is zero at the equator, so hurricanes almost never form within about 300 miles / ~500 km of it). Design time 0..30. */
const SEA='#1E6FA8',LAND='#3E8E5A',CLOUD='#E8EEF6',WARM='#FF6A3D',AIRB='#8FD3FF',EQ='#FFD23F',LOWC='#FF4D4D';
window.HIGHLIGHT=[['٥٠٠',SP],['الاستواء',EQ],['الأعاصير',CLOUD],['حار',WARM],['منخفض',LOWC],['يندفع',AIRB],['الأرض',D],['تدور',D],['ينحرف',SP],['لليمين',SP],['يلف',AIRB],['عقارب',SP],['بالعكس',SP],['انحراف',RED],['إعصار',CLOUD],['دوران',D],
 ['500',SP],['equator',EQ],['hurricanes',CLOUD],['warm',WARM],['low',LOWC],['rushes',AIRB],['Earth',D],['spins',D],['veers',SP],['right',SP],['circles',AIRB],['counterclockwise',SP],['opposite',SP],['curve',RED],['storm',CLOUD],['spin',D]];

function globe(x,y,r,t,a=1,eqBand=1){if(a<=0)return;X.save();X.globalAlpha*=a;glow(x,y,r*1.4,'rgba(94,200,255,.25)',1);X.beginPath();X.arc(x,y,r,0,7);rfill(SEA,x,y,r);
  X.save();X.beginPath();X.arc(x,y,r,0,7);X.clip();X.fillStyle=LAND;for(let i=0;i<6;i++){const lx=x+(((rnd(i+2)*2-1)*r+t*40+i*90)%(2.4*r))-1.2*r+r*.2,ly=y+(rnd(i+8)*2-1)*r*.75;X.beginPath();X.ellipse(lx,ly,r*.28,r*.18,rnd(i)*2,0,7);X.fill()}
  if(eqBand){X.fillStyle='rgba(255,210,63,.22)';X.fillRect(x-r,y-r*.12,2*r,r*.24);X.strokeStyle=EQ;X.lineWidth=4;X.setLineDash([14,10]);X.beginPath();X.moveTo(x-r,y);X.lineTo(x+r,y);X.stroke()}
  X.restore();X.restore()}
function spiral(x,y,r,t,dir,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(-dir*t*2.2);
  for(let arm=0;arm<3;arm++){X.beginPath();for(let k=0;k<=60;k++){const f=k/60,an=arm*2.094+dir*-f*4.2,rr2=r*(.12+f*.88);const px=Math.cos(an)*rr2,py=Math.sin(an)*rr2;k?X.lineTo(px,py):X.moveTo(px,py)}
    X.strokeStyle=CLOUD;X.lineWidth=r*.16;X.lineCap='round';X.globalAlpha=a*.85;X.stroke()}
  X.beginPath();X.arc(0,0,r*.12,0,7);X.fillStyle='#0E1A30';X.fill();X.restore()}
function lowL(x,y,a){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,60,0,7);rfill(LOWC,x,y,60);X.restore();txt('L',x,y+4,64,WH,900,'center',a)}
function sea(y0,t,a){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.rect(90,y0,900,1300-y0);vfill(SEA,y0,1300);X.strokeStyle='rgba(255,255,255,.35)';X.lineWidth=4;for(let r=0;r<3;r++){X.beginPath();for(let x=90;x<=990;x+=10){const yy=y0+20+r*50+Math.sin(x/50+t*3+r)*8;x==90?X.moveTo(x,yy):X.lineTo(x,yy)}X.stroke()}X.restore()}
// curved inflow arrow: from angle `an` at radius R toward center, deflected by `dev` (+ = right in north)
function inflow(cx,cy,R,an,k,dev,col,a){if(a<=0||k<=0)return;X.save();X.globalAlpha*=a;X.strokeStyle=col;X.lineWidth=9;X.lineCap='round';X.beginPath();let px,py;
  for(let i=0;i<=40*k;i++){const f=i/40,r=R*(1-f*.78),th=an+dev*f*f*2.2;px=cx+Math.cos(th)*r;py=cy+Math.sin(th)*r;i?X.lineTo(px,py):X.moveTo(px,py)}X.stroke();
  const f=k,r=R*(1-f*.78),th=an+dev*f*f*2.2,f2=Math.max(0,k-.04),r2=R*(1-f2*.78),th2=an+dev*f2*f2*2.2;const ang=Math.atan2(py-(cy+Math.sin(th2)*r2),px-(cx+Math.cos(th2)*r2));
  X.fillStyle=col;X.beginPath();X.moveTo(px+Math.cos(ang)*14,py+Math.sin(ang)*14);X.lineTo(px-Math.cos(ang-.5)*30,py-Math.sin(ang-.5)*30);X.lineTo(px-Math.cos(ang+.5)*30,py-Math.sin(ang+.5)*30);X.closePath();X.fill();X.restore()}

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  globe(540,800,380,t,eo(seg(t,0,.4)));
  spiral(430,590,80,t,1,seg(t,.3,.7));spiral(680,620,60,t,1,seg(t,.5,.9));spiral(470,1010,70,t,-1,seg(t,.7,1.1));spiral(700,980,55,t,-1,seg(t,.9,1.3));
  const b=seg(t,.4,.9);if(b>0){stroked(T('حوالي ٥٠٠ كم','~500 km'),540,450,56,EQ,'center',b,9)}
  const x=back(seg(t,1.6,2.0));if(x>0){X.save();X.translate(540,800);X.scale(x,x);stroked('✗',0,0,90,RED,'center',1,10);X.restore()}
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(540,1250);X.scale(q,q);stroked(T('ليش؟','Why?'),0,0,80,SP,'center',1,12);X.restore()}
  X.restore()}
function S2(t){ // warm air rises, low pressure, air rushes in 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('البداية','How it starts'),WARM,1);sea(1000,t,1);glow(540,1000,380,'rgba(255,106,61,.35)',1);
  for(let i=0;i<7;i++){const f=(t*.4+i/7)%1,x=380+i*55+Math.sin(f*8+i)*16,y=lerp(990,520,f);X.save();X.globalAlpha*=seg(t,4.4,4.8)*(1-f);X.beginPath();X.arc(x,y,16,0,7);rfill(WARM,x,y,16);X.restore()}
  arrow(540,900,540,560,WARM,12,seg(t,4.6,5.0));
  X.save();X.globalAlpha*=seg(t,5.0,5.6);for(let i=0;i<4;i++){X.beginPath();X.ellipse(400+i*90,470,90,46,0,0,7);vfill(CLOUD,424,516)}X.restore();
  lowL(540,930,back(seg(t,6.4,6.9)));if(seg(t,6.6,7.0)>0)txt(T('ضغط منخفض','Low pressure'),540,1040,42,WH,900,'center',seg(t,6.6,7.0));
  const k=seg(t,8.4,9.6);[[150,920,430,930],[930,920,650,930],[150,780,440,880],[930,780,640,880]].forEach(([x0,y0,x1,y1])=>{if(k>0)arrow(x0,y0,lerp(x0,x1,k),lerp(y0,y1,k),AIRB,10,1)});
  X.restore()}
function S3(t){ // Earth spins underneath, so air curves 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الأرض تدور','Earth spins'),D,1);
  globe(540,820,330,t*2.2,1,1);
  // spin arrow above globe
  const s=seg(t,10.6,11.0);if(s>0){X.save();X.globalAlpha*=s;X.strokeStyle=D;X.lineWidth=10;X.lineCap='round';X.beginPath();X.ellipse(540,820,400,90,0,3.6,5.8);X.stroke();X.restore();arrow(800,745,880,770,D,10,s)}
  // curving path of moving air on the northern half
  const k=seg(t,12.6,14.4);if(k>0){X.save();X.strokeStyle=SP;X.lineWidth=10;X.lineCap='round';X.setLineDash([22,14]);X.beginPath();for(let i=0;i<=40*k;i++){const f=i/40,x=lerp(360,720,f),y=lerp(560,700,f)+Math.pow(f,2)*90;i?X.lineTo(x,y):X.moveTo(x,y)}X.stroke();X.restore();
    X.save();X.globalAlpha*=.6;X.strokeStyle=WH;X.lineWidth=4;X.setLineDash([8,10]);X.beginPath();X.moveTo(360,560);X.lineTo(720,700);X.stroke();X.restore();
    const f=k,x=lerp(360,720,f),y=lerp(560,700,f)+f*f*90;X.beginPath();X.arc(x,y,20,0,7);rfill(AIRB,x,y,20)}
  const l=seg(t,14.6,15.0);if(l>0)stroked(T('ينحرف!','It curves!'),540,1250,62,SP,'center',l,9);
  X.restore()}
function S4(t){ // top view: veers right, misses center, spins counterclockwise 16.8–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('شمال الأرض','Northern half'),AIRB,1);
  const cx=540,cy=820;sea(440,t,.35);lowL(cx,cy,1);
  const k=seg(t,17.0,18.8);for(let i=0;i<6;i++){inflow(cx,cy,380,i*1.047,k,-1,AIRB,1)}
  const sp=seg(t,19.0,20.6);if(sp>0)spiral(cx,cy,300,t,1,sp*.8);
  const c=seg(t,20.9,21.3);if(c>0){X.save();X.globalAlpha*=c;X.strokeStyle=SP;X.lineWidth=12;X.lineCap='round';X.beginPath();X.arc(cx,cy,420,-.3,-2.6,true);X.stroke();X.restore();
    const an=-2.6;arrow(cx+Math.cos(an+.12)*420,cy+Math.sin(an+.12)*420,cx+Math.cos(an)*420,cy+Math.sin(an)*420,SP,12,c);stroked(T('↺ عكس عقارب الساعة','↺ Counterclockwise'),540,1290,52,SP,'center',c,9)}
  X.restore()}
function S5(t){ // south opposite; equator no curve, no hurricane 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  const s=1-seg(t,24.9,25.3);
  if(s>0){X.save();X.globalAlpha*=s;chip(T('الجنوب','Southern half'),AIRB,1);lowL(540,820,1);for(let i=0;i<6;i++)inflow(540,820,360,i*1.047,seg(t,23.2,24.2),1,AIRB,1);spiral(540,820,260,t,-1,seg(t,23.8,24.4)*.8);
    stroked(T('↻ مع عقارب الساعة','↻ Clockwise'),540,1290,52,SP,'center',seg(t,23.6,24.0),9);X.restore()}
  const e=seg(t,25.0,25.4);if(e>0){X.save();X.globalAlpha*=e;chip(T('عند الاستواء','At the equator'),EQ,1);lowL(540,820,1);
    for(let i=0;i<6;i++)inflow(540,820,360,i*1.047,seg(t,25.2,26.0),0,AIRB,1);
    stroked(T('ما فيه لفّة ✗','No spin ✗'),540,1290,56,RED,'center',seg(t,25.8,26.2),9);X.restore()}
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  globe(540,820,330,t,1,1);spiral(450,640,85,t,1,1);spiral(470,1010,75,t,-1,1);
  X.save();X.strokeStyle=D;X.lineWidth=10;X.lineCap='round';X.beginPath();X.ellipse(540,820,400,90,0,3.6,5.8);X.stroke();X.restore();arrow(800,745,880,770,D,10,1);
  stroked(T('دوران الأرض!','Earth\'s spin!'),540,420,T(84,76),D,'center',seg(t,27.1,27.5),12);
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1270);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1272,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);globe(540,880,360,1,1,1);spiral(440,690,95,1,1,1);spiral(470,1080,80,1,-1,1);stroked(T('سر اللفّة','Earth\'s trick'),540,380,T(110,96),SP,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
