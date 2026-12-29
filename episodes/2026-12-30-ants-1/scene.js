/* Episode: كيف يلقى النمل طريقه للأكل؟ الجزء ١. Scout ants wander seemingly at random looking for food; when one finds it, it heads back to the nest laying a pheromone trail (a chemical scent we can't smell). Other ants smell it with their antennae and follow it like a map, and each returning ant reinforces the trail. Cliffhanger: over time the colony picks the shortest route (evaporation + faster reinforcement, Part 2). Sources: Wikipedia 'Ant colony optimization algorithms'; Deneubourg et al. double-bridge experiments (via PMC3603862, arXiv 1103.1612); NSF PAR 10275100. Design time 0..30. */
const SOIL='#3A2A1C',ANT='#E0A050',PHER='#B98CFF',SUGAR='#F4F7FB',NEST='#5A3E24';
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

function S1(t){ // hook 0–4.2: one sugar grain falls; minutes later a long line of ants. How?
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;ground(1);
  const f=eo(seg(t,0,.5));sugar(760,lerp(300,520,f),1.3,1);nest(300,1140,1.2,1);
  const l=seg(t,1.5,2.4);if(l>0){for(let i=0;i<10;i++){const u=((t*.25+i/10)%1);const p=HOME[Math.floor((1-u)*40)];ant(p[0],p[1],.7,-1.0,t+i,l)}stroked(T('بعد دقايق…','Minutes later…'),540,440,60,WH,'center',l*(1-seg(t,2.8,3.0)),10)}
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(540,440);X.scale(q,q);stroked(T('كيف عرفوا الطريق؟','How did they know?'),0,0,T(76,64),SP,'center',1,12);X.restore()}
  X.restore()}
function S2(t){ // a scout wanders randomly looking for food, finds it and heads home 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;ground(1);chip(T('النملة الكشافة','The scout'),SP,1);
  sugar(760,520,1.3,1);nest(300,1140,1.2,1);
  const w=seg(t,4.4,7.6);X.save();X.globalAlpha*=.35;X.setLineDash([8,10]);X.strokeStyle=WH;X.lineWidth=4;X.beginPath();const n=Math.floor(w*(WANDER.length-1));for(let i=0;i<=n;i++){i?X.lineTo(WANDER[i][0],WANDER[i][1]):X.moveTo(WANDER[i][0],WANDER[i][1])}X.stroke();X.restore();
  if(t<8.4){const p=path(WANDER,w),q=path(WANDER,Math.min(1,w+.02));ant(p[0],p[1],1,Math.atan2(q[1]-p[1],q[0]-p[0]),t,1)}
  if(seg(t,6.5,6.9)>0&&t<8.4)txt(T('عشوائي…','Random…'),560,1220,50,MU,900,'center',seg(t,6.5,6.9));
  const h=seg(t,8.4,10.3);if(h>0){const p=path(HOME,h),q=path(HOME,Math.min(1,h+.03));ant(p[0],p[1],1,Math.atan2(q[1]-p[1],q[0]-p[0]),t,1);sugar(p[0]+20,p[1]-10,.35,1);txt(T('لقيته! للبيت','Found it! Home'),560,1220,50,SP,900,'center',seg(t,8.5,8.9))}
  X.restore()}
function S3(t){ // on the way it sprays a scent on the ground we can't smell 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;ground(1);sugar(760,520,1.3,1);nest(300,1140,1.2,1);
  const k=seg(t,10.6,16.6);trail(HOME,k*(t>12.6?1:0)+(t>12.6?0:0),seg(t,12.6,13.0),16);
  const p=path(HOME,k),q=path(HOME,Math.min(1,k+.03));ant(p[0],p[1],1.1,Math.atan2(q[1]-p[1],q[0]-p[0]),t,1);
  if(t>12.6)for(let i=0;i<4;i++){const f=(t*1.5+i/4)%1;X.save();X.globalAlpha*=(1-f)*.7;X.beginPath();X.arc(p[0]-20+Math.sin(i)*10,p[1]+f*20,6+f*10,0,7);X.fillStyle=PHER;X.fill();X.restore()}
  if(seg(t,10.7,11.1)>0&&t<12.6)stroked(T('شي سري…','Something secret…'),540,440,64,WH,'center',seg(t,10.7,11.1),10);
  if(seg(t,12.7,13.1)>0&&t<14.6)stroked(T('ريحة!','A scent!'),540,440,90,PHER,'center',seg(t,12.7,13.1),12);
  if(seg(t,14.7,15.1)>0){X.save();X.globalAlpha*=seg(t,14.7,15.1);X.beginPath();X.ellipse(820,1150,60,30,0,0,7);X.fillStyle='#E9C9A8';X.fill();X.strokeStyle=RED;X.lineWidth=10;X.beginPath();X.moveTo(760,1100);X.lineTo(880,1200);X.stroke();X.restore();stroked(T('ما نشمها!','We can\'t smell it!'),540,440,70,WH,'center',seg(t,14.7,15.1),10)}
  X.restore()}
function S4(t){ // other ants smell it with their antennae and follow it like a map; each one adds more 16.8–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;ground(1);sugar(760,520,1.3,1);nest(300,1140,1.2,1);
  const th=lerp(14,30,seg(t,20.8,22.6));trail(HOME,1,1,th);
  const z=seg(t,17.0,17.4)*(1-seg(t,18.6,18.9));if(z>0){X.save();X.globalAlpha*=z;X.beginPath();X.arc(760,860,170,0,7);X.fillStyle='rgba(20,14,8,.92)';X.fill();X.strokeStyle=ANT;X.lineWidth=6;X.stroke();X.restore();ant(720,880,3.2,-.4,t,z);for(let i=0;i<5;i++){X.save();X.globalAlpha*=z*(.4+.4*Math.sin(t*6+i));X.beginPath();X.arc(860+i*14,760-i*10,8,0,7);X.fillStyle=PHER;X.fill();X.restore()}txt(T('يشمها بقرونه','Smells with antennae'),760,1080,42,WH,900,'center',z)}
  const n=Math.floor(lerp(2,14,seg(t,18.8,22.8)));for(let i=0;i<n;i++){const u=((t*.18+i/14)%1);const p=HOME[Math.floor((1-u)*40)],q=HOME[Math.max(0,Math.floor((1-u)*40)-1)];ant(p[0],p[1],.75,Math.atan2(q[1]-p[1],q[0]-p[0]),t+i,seg(t,18.8,19.2))}
  if(seg(t,18.9,19.3)>0&&t<20.8)stroked(T('مثل الخريطة!','Like a map!'),540,440,72,SP,'center',seg(t,18.9,19.3),10);
  if(seg(t,20.9,21.3)>0)stroked(T('الريحة تقوى!','The scent grows!'),540,440,72,PHER,'center',seg(t,20.9,21.3),10);
  X.restore()}
function S5(t){ // an even stranger secret: they pick the nearest route. How? 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;ground(1);nest(300,1140,1.2,1);sugar(760,520,1.3,1);
  X.save();X.globalAlpha*=seg(t,23.2,23.6);X.strokeStyle='rgba(185,140,255,.5)';X.lineWidth=10;X.setLineDash([16,14]);X.beginPath();X.moveTo(300,1110);X.bezierCurveTo(100,800,500,400,760,520);X.stroke();X.beginPath();X.moveTo(300,1110);X.lineTo(760,520);X.stroke();X.restore();
  const q=back(seg(t,25.0,25.4));if(q>0){X.save();X.translate(540,440);X.scale(q,q);stroked(T('أقرب طريق! كيف؟','The nearest way! How?'),0,0,T(76,64),SP,'center',1,12);X.restore()}
  if(seg(t,23.3,23.7)>0&&t<25)stroked(T('سر أغرب…','A stranger secret…'),540,440,70,WH,'center',seg(t,23.3,23.7),10);
  X.restore()}
function S6(t){ // part 2 tomorrow + subscribe 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;for(let i=0;i<4;i++)ant(360+((t*60+i*90)%360),1210,1.4,0,t+i,1);endCard(t,27.0,SP);X.restore()}
function endCard(t,t0,col){ // series end card: part 2 tomorrow + subscribe
  const p=back(seg(t,t0,t0+.4));if(p>0){X.save();X.translate(540,560);X.scale(p,p);stroked(T('الجزء ٢ بكرة','Part 2 tomorrow'),0,0,T(92,80),col,'center',1,12);X.restore()}
  const s=back(seg(t,t0+.6,t0+1.0));if(s>0){X.save();X.translate(540,820);X.scale(s,s);const lab=T('اشترك','Subscribe');X.font='900 72px Cairo';const w=X.measureText(lab).width+200;
    rr(-w/2,-70,w,140,70);X.fillStyle='#FF0033';X.fill();X.restore();txt(lab,540+T(-40,40)*s,826,72,WH,900,'center',s);
    const bx=540+T(150,-170),by=820,sw=Math.sin(t*14)*.25*seg(t,t0+1.0,t0+1.3);X.save();X.globalAlpha*=s;X.translate(bx,by);X.rotate(sw);X.beginPath();X.moveTo(-26,18);X.quadraticCurveTo(-26,-30,0,-32);X.quadraticCurveTo(26,-30,26,18);X.closePath();X.fillStyle=WH;X.fill();X.beginPath();X.arc(0,24,8,0,7);X.fill();X.restore()}
  const h=seg(t,t0+1.3,t0+1.7);if(h>0)txt(T('عشان ما يفوتك','So you don\'t miss it'),540,1010,48,WH,800,'center',h);
}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);ground(1);nest(300,1140,1.2,1);sugar(760,520,1.3,1);trail(HOME,1,1,24);for(let i=0;i<8;i++){const p=HOME[5+i*4],q=HOME[4+i*4];ant(p[0],p[1],.9,Math.atan2(q[1]-p[1],q[0]-p[0]),i,1)}
  stroked(T('خريطة الريحة','Scent map'),540,420,T(104,88),SP,'center',1,16);rr(390,1180,300,90,45);X.fillStyle=RED;X.fill();txt(T('الجزء ١','Part 1'),540,1227,52,WH,900,'center',1)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
