/* Episode: كيف يلقى النمل أقرب طريق؟ الجزء ٢. Recap: ants lay a scent trail and follow it. Double-bridge experiment (Deneubourg, Goss et al.): with a short and a long bridge to food, ants first split between both; those on the short one come back sooner, so it gets more scent per minute; the scent evaporates, so the long trail fades and most ants end up on the short bridge, without any ant knowing the map. Engineers copied this (ant colony optimisation) to find short delivery routes. Series end: a new story tomorrow, subscribe. */
const BAT='#3FD17A',AL='#C8D0DA';const SOIL='#3A2A1C',ANT='#E0A050',PHER='#B98CFF',SUGAR='#F4F7FB',NEST='#5A3E24';
window.HIGHLIGHT=[['سكر',SUGAR],['نمل',ANT],['النمل',ANT],['كشافة',SP],['عشوائي',MU],['للبيت',NEST],['سري',PHER],['ريحة',PHER],['بقرونه',ANT],['الخريطة',SP],['أكثر',PHER],['أغرب',SP],['أقرب',SP],['اشترك',RED]];

function ground(a=1){if(a<=0)return;X.save();X.globalAlpha*=a;rr(90,330,900,950,30);const g=X.createLinearGradient(0,330,0,1280);g.addColorStop(0,'#4A3622');g.addColorStop(1,'#2A1E12');X.fillStyle=g;X.fill();for(let i=0;i<60;i++){X.beginPath();X.arc(110+rnd(i)*860,350+rnd(i+3)*910,2+rnd(i+5)*4,0,7);X.fillStyle='rgba(255,230,190,.08)';X.fill()}X.restore()}
function ant(x,y,s,ang,t,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(ang);X.scale(s,s);X.fillStyle=ANT;[[-34,0,16],[0,0,11],[28,-1,13]].forEach(([cx,cy,r])=>{X.beginPath();X.ellipse(cx,cy,r,r*.78,0,0,7);X.fill()});
  X.strokeStyle=ANT;X.lineWidth=3;for(let i=-1;i<=1;i++){const w=Math.sin(t*14+i*2)*7;X.beginPath();X.moveTo(i*8,0);X.lineTo(i*14+w,22);X.moveTo(i*8,0);X.lineTo(i*14-w,-22);X.stroke()}
  X.beginPath();X.moveTo(38,-6);X.quadraticCurveTo(52,-26,64,-22);X.moveTo(38,4);X.quadraticCurveTo(52,24,64,20);X.stroke();X.restore()}
function sugar(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(.3);X.scale(s,s);rr(-30,-30,60,60,6);rfill(SUGAR,-10,-10,40);X.restore();shine(x-10,y-12,8,5,a)}
function nest(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.ellipse(x,y,90*s,40*s,0,Math.PI,0);vfill(NEST,y-40*s,y);X.beginPath();X.ellipse(x,y-4*s,26*s,12*s,0,0,7);X.fillStyle='#120A04';X.fill();X.restore()}
function path(pts,k){const n=Math.max(1,Math.floor(k*(pts.length-1)));return pts[n]}
const WANDER=(()=>{const p=[[300,1120]];for(let i=1;i<=60;i++){const [x,y]=p[i-1];p.push([Math.max(140,Math.min(940,x+Math.sin(i*1.7)*60+12)),Math.max(380,Math.min(1240,y-11+Math.cos(i*2.3)*40))])}p.push([760,520]);return p})();
const HOME=(()=>{const p=[];for(let i=0;i<=40;i++){const u=i/40;p.push([lerp(760,300,u)+Math.sin(u*9)*30,lerp(520,1120,u)])}return p})();
function trail(pts,k,a=1,w=14){if(a<=0)return;X.save();X.globalAlpha*=a*.7;X.strokeStyle=PHER;X.lineWidth=w;X.lineCap='round';X.shadowColor=PHER;X.shadowBlur=18;X.beginPath();const n=Math.floor(k*(pts.length-1));for(let i=0;i<=n;i++){i?X.lineTo(pts[i][0],pts[i][1]):X.moveTo(pts[i][0],pts[i][1])}X.stroke();X.restore()}

window.HIGHLIGHT=[['أقرب',SP],['ريحة',PHER],['الخريطة',SP],['تجربة',SP],['قصير',BAT],['بالقصير',BAT],['القصير',BAT],['وطويل',RED],['الطويل',RED],['قبلهم',BAT],['أكثر',PHER],['تطير',MU],['تخف',MU],['أغلب',BAT],['المهندسين',SP],['للتوصيل',SP],['اشترك',RED]];
const NX=540,NY=1170,FX=540,FY=470;
const SHORT=(()=>{const p=[];for(let i=0;i<=40;i++){const u=i/40;p.push([lerp(NX,FX,u)+Math.sin(u*Math.PI)*150,lerp(NY-30,FY+40,u)])}return p})();
const LONG=(()=>{const p=[];for(let i=0;i<=40;i++){const u=i/40;p.push([lerp(NX,FX,u)-Math.sin(u*Math.PI)*400,lerp(NY-30,FY+40,u)+Math.sin(u*Math.PI*2)*60])}return p})();
function bridge(pts,a=1,col='#8A6238'){if(a<=0)return;X.save();X.globalAlpha*=a;X.lineCap='round';X.lineJoin='round';X.strokeStyle='rgba(0,0,0,.35)';X.lineWidth=70;X.beginPath();pts.forEach((p,i)=>i?X.lineTo(p[0]+6,p[1]+10):X.moveTo(p[0]+6,p[1]+10));X.stroke();X.strokeStyle=col;X.lineWidth=62;X.beginPath();pts.forEach((p,i)=>i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]));X.stroke();
  X.strokeStyle='rgba(60,36,16,.55)';X.lineWidth=4;for(let i=1;i<pts.length;i+=2){const [x,y]=pts[i],[x2,y2]=pts[i-1];const g=Math.atan2(y-y2,x-x2)+Math.PI/2;X.beginPath();X.moveTo(x-Math.cos(g)*28,y-Math.sin(g)*28);X.lineTo(x+Math.cos(g)*28,y+Math.sin(g)*28);X.stroke()}X.restore()}
function walkers(pts,n,t,speed,a=1,s=.6){if(a<=0||n<=0)return;for(let i=0;i<n;i++){let u=(t*speed+i/n)%2;const back=u>1;u=back?2-u:u;const k=Math.floor(u*(pts.length-1)),k2=Math.min(pts.length-1,Math.max(0,k+(back?-1:1)));const p=pts[k],q=pts[k2];ant(p[0],p[1],s,Math.atan2(q[1]-p[1],q[0]-p[0]),t+i,a)}}
function wisps(pts,t,a=1){if(a<=0)return;for(let i=0;i<10;i++){const p=pts[4+i*3];const f=(t*.7+i*.13)%1;X.save();X.globalAlpha*=a*(1-f)*.7;X.beginPath();X.arc(p[0]+Math.sin(t*3+i)*12,p[1]-f*90,7+f*12,0,7);X.fillStyle=PHER;X.fill();X.restore()}}
function scene0(a=1){ground(a);nest(NX,NY,1.2,a);sugar(FX,FY,1.3,a)}
function S1(t){ // hook 0–4.2: how do ants choose the nearest way? recap: they spray a scent and follow it like a map
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;scene0();
  const c=1-seg(t,1.4,1.7);if(c>0){X.save();X.globalAlpha*=c;X.strokeStyle='rgba(255,255,255,.5)';X.lineWidth=8;X.setLineDash([16,14]);[SHORT,LONG].forEach(P=>{X.beginPath();P.forEach((p,i)=>i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]));X.stroke()});X.restore();
    const q=back(seg(t,0,.4));X.save();X.translate(540,380);X.scale(q,q);stroked(T('أقرب طريق؟','The nearest way?'),0,0,T(88,72),SP,'center',1,12);X.restore()}
  const r=seg(t,1.5,1.8);if(r>0){trail(SHORT,seg(t,1.5,2.9),r,18);const p=path(SHORT,seg(t,1.5,2.9)),q=path(SHORT,Math.min(1,seg(t,1.5,2.9)+.03));if(t<2.9)ant(p[0],p[1],1,Math.atan2(q[1]-p[1],q[0]-p[0]),t,1);
    stroked(T('ريحة','Scent'),540,380,80,PHER,'center',r*(1-seg(t,2.8,3.0)),10);if(t>2.9){walkers(SHORT,6,t,.35,seg(t,2.9,3.2),.7);stroked(T('مثل الخريطة','Like a map'),540,380,76,SP,'center',seg(t,2.9,3.3),10)}}
  X.restore()}
function S2(t){ // the experiment: two bridges to food, short and long; at first the ants split across both 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  const l=1-seg(t,6.2,6.5);if(l>0){X.save();X.globalAlpha*=l;bg(3);const q=back(seg(t,4.4,4.9));X.save();X.translate(540,820);X.scale(q,q);rr(-200,-260,400,520,30);vfill('#E9E2D0',-260,260);rr(-80,-290,160,60,16);vfill(AL,-290,-230);X.strokeStyle='#8C8577';X.lineWidth=8;for(let i=0;i<5;i++){X.beginPath();X.moveTo(-140,-160+i*80);X.lineTo(140*(i%2?.6:1),-160+i*80);X.stroke()}X.restore();
    stroked(T('تجربة!','An experiment!'),540,400,90,SP,'center',seg(t,4.5,4.9),12);X.restore()}
  const b=seg(t,6.3,6.7);if(b>0){X.save();X.globalAlpha*=b;scene0();bridge(LONG,seg(t,6.4,6.9));bridge(SHORT,seg(t,6.6,7.1));nest(NX,NY,1.2,1);sugar(FX,FY,1.3,1);
    txt(T('قصير','Short'),830,800,58,BAT,900,'center',seg(t,6.8,7.2));txt(T('طويل','Long'),330,820,58,RED,900,'center',seg(t,7.2,7.6));
    if(t>8.4){walkers(SHORT,5,t,.3,seg(t,8.4,8.8),.6);walkers(LONG,5,t,.3*SHORT.length/LONG.length*.75,seg(t,8.4,8.8),.6);stroked(T('نص ونص','Half and half'),540,380,76,WH,'center',seg(t,8.5,8.9),10)}
    X.restore()}
  X.restore()}
function lay(t){scene0();bridge(LONG,1);bridge(SHORT,1);nest(NX,NY,1.2,1);sugar(FX,FY,1.3,1)}
function S3(t){ // short-bridge ants come back sooner, so more scent there; the scent evaporates 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;lay(t);
  const sw=lerp(14,30,seg(t,12.6,14.6)),lw=lerp(14,10,seg(t,14.6,16.6));trail(SHORT,1,1,sw);trail(LONG,1,1,lw);
  walkers(SHORT,5,t,.3,1,.8);walkers(LONG,5,t,.3*.35,1,.8);
  if(t>14.6)wisps(LONG,t,seg(t,14.6,15.0));if(t>14.6)wisps(SHORT,t+.5,seg(t,14.6,15.0)*.5);
  if(seg(t,10.7,11.1)>0&&t<12.6){stroked(T('يرجع قبلهم!','Back first!'),540,380,80,BAT,'center',seg(t,10.7,11.1),10);const q=back(seg(t,10.8,11.2));X.save();X.translate(860,560);X.scale(q,q);X.beginPath();X.arc(0,0,60,0,7);X.fillStyle=WH;X.fill();X.strokeStyle=BAT;X.lineWidth=8;X.stroke();X.strokeStyle='#1A2233';X.lineWidth=6;X.beginPath();X.moveTo(0,0);X.lineTo(Math.cos(t*6)*42,Math.sin(t*6)*42);X.stroke();X.restore()}
  if(seg(t,12.7,13.1)>0&&t<14.6)stroked(T('ريحة أكثر!','More scent!'),540,380,80,PHER,'center',seg(t,12.7,13.1),10);
  if(seg(t,14.7,15.1)>0)stroked(T('الريحة تطير…','The scent fades…'),540,380,76,MU,'center',seg(t,14.7,15.1),10);
  X.restore()}
function S4(t){ // the long trail fades; most ants end up on the short one; no ant knows the map 16.8–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;lay(t);
  trail(SHORT,1,1,30);trail(LONG,1,1-seg(t,17.0,18.6),10);wisps(LONG,t,1-seg(t,17.8,18.8));
  const m=seg(t,18.8,20.4);walkers(SHORT,Math.round(lerp(6,14,m)),t,.3,1,.6);walkers(LONG,Math.round(lerp(4,1,m)),t,.1,1,.6);
  if(seg(t,17.1,17.5)>0&&t<18.8)stroked(T('الطويل يخف','The long one fades'),540,380,72,RED,'center',seg(t,17.1,17.5),10);
  if(seg(t,18.9,19.3)>0&&t<20.8)stroked(T('أغلبهم بالقصير!','Most take the short one!'),540,380,72,BAT,'center',seg(t,18.9,19.3),10);
  const z=seg(t,20.9,21.3);if(z>0){X.save();X.globalAlpha*=z;X.beginPath();X.arc(820,860,150,0,7);X.fillStyle='rgba(20,14,8,.92)';X.fill();X.strokeStyle=ANT;X.lineWidth=6;X.stroke();X.restore();ant(800,880,2.6,-.3,t,z);
    X.save();X.globalAlpha*=z;X.translate(880,760);rr(-46,-34,92,68,8);X.fillStyle='#F4E3B8';X.fill();X.strokeStyle=RED;X.lineWidth=9;X.beginPath();X.moveTo(-50,-40);X.lineTo(50,40);X.moveTo(50,-40);X.lineTo(-50,40);X.stroke();X.restore();
    stroked(T('ولا وحدة تعرف الخريطة!','None knows the map!'),540,380,64,SP,'center',z,10)}
  X.restore()}
function S5(t){ // engineers copied the idea: they find the nearest route for deliveries 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;bg(3);
  const q=back(seg(t,23.2,23.7));X.save();X.translate(540,840);X.scale(q,q);rr(-400,-300,800,560,36);vfill('#24324E',-300,260);rr(-370,-270,740,500,20);X.fillStyle='#EAF1F7';X.fill();
  X.strokeStyle='#C9D3DE';X.lineWidth=14;for(let i=-3;i<=3;i++){X.beginPath();X.moveTo(i*110,-270);X.lineTo(i*110,230);X.stroke()}for(let j=-2;j<=2;j++){X.beginPath();X.moveTo(-370,j*100);X.lineTo(370,j*100);X.stroke()}
  const S=[[-330,200],[-330,100],[-110,100],[-110,-100],[220,-100],[220,-200],[330,-200]],D=[[-330,200],[-330,-200],[330,-200]];
  X.save();X.globalAlpha*=seg(t,23.4,23.8)*(1-seg(t,25.0,25.3)*.6);X.strokeStyle=PHER;X.lineWidth=10;X.setLineDash([16,10]);X.beginPath();D.forEach((p,i)=>i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]));X.stroke();X.restore();
  const k=seg(t,25.0,26.4);if(k>0){X.strokeStyle=BAT;X.lineWidth=14;X.lineCap='round';X.beginPath();X.moveTo(-330,200);X.lineTo(330,-200);X.stroke();const p=[lerp(-330,330,k),lerp(200,-200,k)];rr(p[0]-34,p[1]-22,68,44,10);X.fillStyle=SP;X.fill()}
  [[-330,200],[330,-200]].forEach(([x,y],i)=>{X.beginPath();X.arc(x,y,22,0,7);X.fillStyle=i?RED:'#1A2233';X.fill()});X.restore();
  if(seg(t,23.3,23.7)>0&&t<25)stroked(T('المهندسين نسخوها!','Engineers copied it!'),540,400,72,SP,'center',seg(t,23.3,23.7),10);
  if(seg(t,25.1,25.5)>0)stroked(T('أقرب طريق للتوصيل','Shortest delivery route'),540,400,66,BAT,'center',seg(t,25.1,25.5),10);
  X.restore()}
function S6(t){ // series end: a new story tomorrow + subscribe 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;for(let i=0;i<4;i++)ant(360+((t*60+i*90)%360),1210,1.4,0,t+i,1);endCard(t,27.0,SP);X.restore()}
function endCard(t,t0,col){
  const p=back(seg(t,t0,t0+.4));if(p>0){X.save();X.translate(540,560);X.scale(p,p);stroked(T('بكرة قصة جديدة','New story tomorrow'),0,0,T(86,76),col,'center',1,12);X.restore()}
  const s=back(seg(t,t0+.6,t0+1.0));if(s>0){X.save();X.translate(540,820);X.scale(s,s);const lab=T('اشترك','Subscribe');X.font='900 72px Cairo';const w=X.measureText(lab).width+200;
    rr(-w/2,-70,w,140,70);X.fillStyle='#FF0033';X.fill();X.restore();txt(lab,540+T(-40,40)*s,826,72,WH,900,'center',s);
    const bx=540+T(150,-170),by=820,sw=Math.sin(t*14)*.25*seg(t,t0+1.0,t0+1.3);X.save();X.globalAlpha*=s;X.translate(bx,by);X.rotate(sw);X.beginPath();X.moveTo(-26,18);X.quadraticCurveTo(-26,-30,0,-32);X.quadraticCurveTo(26,-30,26,18);X.closePath();X.fillStyle=WH;X.fill();X.beginPath();X.arc(0,24,8,0,7);X.fill();X.restore()}
  const h=seg(t,t0+1.3,t0+1.7);if(h>0)txt(T('عشان ما يفوتك','So you don\'t miss it'),540,1010,48,WH,800,'center',h);
}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);lay(0);trail(SHORT,1,1,28);walkers(SHORT,10,3,.3,1,.7);walkers(LONG,2,3,.1,1,.7);
  stroked(T('أقرب طريق','Nearest way'),540,380,T(104,88),SP,'center',1,16);rr(390,1180,300,90,45);X.fillStyle=RED;X.fill();txt(T('الجزء ٢','Part 2'),540,1227,52,WH,900,'center',1)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
