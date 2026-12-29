/* Episode: ليش البحر أزرق؟ الجزء ٢ (payoff). Water molecules absorb red light most strongly (red photon energy matches their vibrational transitions), then orange/yellow, then green; blue is absorbed least, penetrates deepest and is scattered back to our eyes, so deep clear water looks blue. A glass holds too little water to absorb a visible amount, so it looks clear. Sources: NASA Ocean Color 'Blue, bluer, bluest ocean'; WHOI 'Why is the ocean blue?'; NOAA Ocean Service. */
const SEA='#1E6FB8',DEEP='#062A55',SKY='#6EC3FF',GLASS='rgba(220,240,255,.35)',APPLE='#E23B3B',SUNC='#FFD23F';
window.HIGHLIGHT=[['أكله',APPLE],['الألوان',SP],['جزيئات',WH],['تمتص',APPLE],['تهتز',APPLE],['وتشربه',APPLE],['البرتقالي','#FF8A2A'],['والأصفر',SP],['الأخضر','#3FD17A'],['والأزرق',SKY],['أعمق',SKY],['قليل',WH],['النمل',SP],['البحر',SEA],['شفاف',WH],['أزرق',SKY],['السما',SKY],['مراية',SKY],['نص',SP],['تحت',SEA],['الماي',SEA],['الغواصين',SEA],['الأحمر',APPLE],['الحمرا',APPLE],['باهتة',MU],['يختفي',RED],['اشترك',RED]];

function seaBand(t,y0,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.moveTo(90,y0);for(let x=90;x<=990;x+=20)X.lineTo(x,y0+Math.sin(x/60+t*2)*12);X.lineTo(990,1300);X.lineTo(90,1300);X.closePath();const g=X.createLinearGradient(0,y0,0,1300);g.addColorStop(0,'#3B8FDB');g.addColorStop(1,DEEP);X.fillStyle=g;X.fill();X.restore()}
function glassCup(x,y,s,lvl,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);groundShadow(0,190,110,.6);
  X.beginPath();X.moveTo(-90,-170);X.lineTo(90,-170);X.lineTo(70,180);X.lineTo(-70,180);X.closePath();X.fillStyle='rgba(255,255,255,.08)';X.fill();
  X.save();X.clip();const top=180-lvl*330;X.fillStyle='rgba(230,245,255,.28)';X.fillRect(-100,top,200,400);X.strokeStyle='rgba(255,255,255,.6)';X.lineWidth=4;X.beginPath();X.moveTo(-90,top);X.lineTo(90,top);X.stroke();X.restore();
  X.strokeStyle='rgba(255,255,255,.75)';X.lineWidth=6;X.beginPath();X.moveTo(-90,-170);X.lineTo(-70,180);X.lineTo(70,180);X.lineTo(90,-170);X.stroke();shine(-50,-60,10,90,1);X.restore()}
function apple(x,y,r,red,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;const c=red>.5?APPLE:'#7A6A78';const col=`rgb(${Math.round(lerp(90,226,red))},${Math.round(lerp(100,59,red))},${Math.round(lerp(130,59,red))})`;
  X.beginPath();X.arc(x-r*.35,y,r*.75,0,7);X.arc(x+r*.35,y,r*.75,0,7);rfill(col,x-r*.3,y-r*.3,r*1.1);X.strokeStyle='#5A3A1A';X.lineWidth=r*.12;X.beginPath();X.moveTo(x,y-r*.6);X.lineTo(x+r*.1,y-r*1.05);X.stroke();X.beginPath();X.ellipse(x+r*.35,y-r*.9,r*.3,r*.14,-.4,0,7);X.fillStyle='#3FAE6A';X.fill();X.restore();shine(x-r*.4,y-r*.3,r*.16,r*.24,a)}
function diver(x,y,s,t,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.rotate(Math.sin(t)*.05);X.fillStyle='#10182A';
  X.beginPath();X.ellipse(0,0,90,26,0,0,7);X.fill();X.beginPath();X.arc(100,-6,26,0,7);X.fill();rr(70,-22,40,26,8);X.fillStyle='#5EC8FF';X.fill();X.fillStyle='#10182A';
  X.beginPath();X.moveTo(-90,0);X.lineTo(-170,-30+Math.sin(t*4)*14);X.lineTo(-150,10);X.closePath();X.fill();rr(-40,-46,80,22,10);X.fillStyle='#F5B800';X.fill();X.restore();
  for(let i=0;i<4;i++){const k=(t*.8+i/4)%1;X.save();X.globalAlpha*=a*(1-k);X.beginPath();X.arc(x+110*s,y-40*s-k*200,6+k*6,0,7);X.strokeStyle='rgba(220,240,255,.8)';X.lineWidth=3;X.stroke();X.restore()}}
function spectrum(x,y,w,h,missing,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;const cols=['#E23B3B','#FF8A2A','#FFD23F','#3FD17A','#3B8FDB','#5B5BD6','#9B59D0'];const cw=w/7;
  cols.forEach((c,i)=>{const gone=i===0?missing:(i===1?missing*.6:0);X.save();X.globalAlpha*=1-gone*.92;rr(x-w/2+i*cw+3,y,cw-6,h,10);X.fillStyle=c;X.fill();X.restore()});X.restore()}

function sun(x,y,r,t,a=1){if(a<=0)return;glow(x,y,r*2.4,'rgba(255,210,63,.5)',a);X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,r,0,7);rfill(SUNC,x-r*.3,y-r*.3,r);X.restore()}
const SPEC=['#E23B3B','#FF8A2A','#FFD23F','#3FD17A','#3B8FDB','#5B5BD6','#9B59D0'];
function ray(x0,y0,x1,y1,col,a=1,w=10){if(a<=0)return;X.save();X.globalAlpha*=a;X.strokeStyle=col;X.lineWidth=w;X.lineCap='round';X.shadowColor=col;X.shadowBlur=14;X.beginPath();X.moveTo(x0,y0);X.lineTo(x1,y1);X.stroke();X.restore()}
function h2o(x,y,s,t,shake=0,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x+Math.sin(t*40)*shake*6,y);X.scale(s,s);X.beginPath();X.arc(0,0,40,0,7);rfill('#E23B3B',-8,-8,40);[[-46,34],[46,34]].forEach(([hx,hy])=>{X.strokeStyle='#DDE6F0';X.lineWidth=10;X.beginPath();X.moveTo(0,0);X.lineTo(hx,hy);X.stroke();X.beginPath();X.arc(hx,hy,24,0,7);rfill('#F4F7FB',hx-5,hy-5,24)});X.restore()}

function S1(t){ // recap: the red vanished — the water itself ate it 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  X.save();const g=X.createLinearGradient(0,300,0,1300);g.addColorStop(0,'#3B8FDB');g.addColorStop(1,DEEP);X.fillStyle=g;X.fillRect(90,300,900,1000);X.restore();
  apple(540,780,90,1-seg(t,.3,1.3)*.9,1);
  const e=back(seg(t,1.5,1.9));if(e>0){X.save();X.translate(540,420);X.scale(e,e);stroked(T('الماي أكله!','The water ate it!'),0,0,T(92,76),SKY,'center',1,12);X.restore()}
  X.restore()}
function S2(t){ // sunlight has all colours; water molecules absorb red, vibrating as they drink it 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  sun(170+0,380,60,t,1);seaBand(t,700,1);
  const r=seg(t,4.4,5.2);SPEC.forEach((c,i)=>{const x0=230,y0=420,x1=300+i*95,y1=700;ray(x0,y0,lerp(x0,x1,r),lerp(y0,y1,r),c,1,8);
    const depth=i===0?(t>6.4?lerp(820,760,seg(t,6.4,7.0)):1240):1240;if(t>5.2)ray(x1,700,x1,i===0?Math.min(depth,lerp(700,depth,seg(t,5.2,6.4))):lerp(700,1240,seg(t,5.2,6.4)),c,i===0?1-seg(t,7.2,8.0):.8,8)});
  if(seg(t,4.6,5.0)>0&&t<6.4)txt(T('كل الألوان','All colours'),620,420,50,WH,900,'center',seg(t,4.6,5.0));
  const m=seg(t,6.4,6.8);if(m>0){h2o(300,900,1.2,t,seg(t,8.4,8.8),m);h2o(560,1040,1,t+1,seg(t,8.4,8.8),m);txt(T('جزيئات الماي','Water molecules'),700,900,44,WH,900,'center',m);if(t>6.6&&t<8.4)stroked(T('تمتص الأحمر','Absorb red'),620,420,60,APPLE,'center',seg(t,6.6,7.0),10)}
  if(seg(t,8.5,8.9)>0)stroked(T('تهتز وتشربه!','Vibrate & drink it!'),620,420,64,APPLE,'center',seg(t,8.5,8.9),10);
  X.restore()}
function S3(t){ // next orange and yellow, then green; blue reaches deepest 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  X.save();const g=X.createLinearGradient(0,300,0,1300);g.addColorStop(0,'#3B8FDB');g.addColorStop(1,DEEP);X.fillStyle=g;X.fillRect(90,300,900,1000);X.restore();
  X.save();X.strokeStyle='rgba(255,255,255,.4)';X.lineWidth=3;for(let i=0;i<=4;i++){const y=340+i*230;X.beginPath();X.moveTo(160,y);X.lineTo(200,y);X.stroke()}X.restore();
  const stops=[420,560,700,900,1240];const reach=[seg(t,10.6,11.6),seg(t,10.6,12.2),seg(t,10.6,12.8),seg(t,12.6,14.4),seg(t,14.6,16.4)];
  [0,1,2,3,4].forEach(i=>{const x=330+i*120;const yEnd=lerp(330,stops[i],reach[i]);ray(x,330,x,yEnd,SPEC[i],1,14);if(reach[i]>=1&&i<4){X.save();X.globalAlpha*=.8;X.beginPath();X.arc(x,stops[i],14,0,7);X.fillStyle='rgba(0,0,0,.6)';X.fill();X.restore()}});
  if(seg(t,10.7,11.1)>0&&t<12.6)txt(T('البرتقالي والأصفر','Orange and yellow'),620,1180,46,'#FFB020',900,'center',seg(t,10.7,11.1));
  if(seg(t,12.7,13.1)>0&&t<14.6)txt(T('بعدين الأخضر','Then green'),620,1180,46,'#3FD17A',900,'center',seg(t,12.7,13.1));
  if(seg(t,14.7,15.1)>0)stroked(T('الأزرق أعمق!','Blue goes deepest!'),720,1180,60,SKY,'center',seg(t,14.7,15.1),10);
  X.restore()}
function S4(t){ // and bounces back to you, so you see the sea blue 16.8–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  seaBand(t,760,1);sun(200,400,60,t,1);
  const k=seg(t,17.0,18.6);ray(260,440,lerp(260,540,k),lerp(440,1000,k),SPEC[4],1,12);
  const b=seg(t,18.6,19.8);if(b>0){ray(540,1000,lerp(540,820,b),lerp(1000,520,b),SPEC[4],1,12)}
  X.save();X.globalAlpha*=seg(t,18.8,19.2);X.beginPath();X.ellipse(860,480,70,36,0,0,7);X.fillStyle='#F4F7FB';X.fill();X.beginPath();X.arc(860,480,26,0,7);rfill('#3B8FDB',852,472,26);X.restore();
  const s=back(seg(t,20.8,21.2));if(s>0){X.save();X.translate(540,1220);X.scale(s,s);stroked(T('فتشوفه أزرق!','So you see blue!'),0,0,T(84,72),SKY,'center',1,12);X.restore()}
  X.restore()}
function S5(t){ // in a glass there's little water: it absorbs too little to show, so it's clear 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  glassCup(330,820,1.1,.7,1);X.save();rr(620,420,300,820,20);const g=X.createLinearGradient(0,420,0,1240);g.addColorStop(0,'#3B8FDB');g.addColorStop(1,DEEP);X.fillStyle=g;X.fill();X.restore();
  txt(T('كاس: ماي قليل','Glass: little water'),330,1110,40,WH,900,'center',seg(t,23.2,23.6));txt(T('بحر: ماي كثير','Sea: lots of water'),770,1290,40,SKY,900,'center',seg(t,23.6,24.0));
  const s=back(seg(t,25.0,25.4));if(s>0){X.save();X.translate(330,420);X.scale(s,s);stroked(T('شفاف!','Clear!'),0,0,84,WH,'center',1,12);X.restore()}
  X.restore()}
function ant(x,y,s,t,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.fillStyle='#E0A050';[[-34,0,16],[0,0,13],[30,-2,15]].forEach(([cx,cy,r])=>{X.beginPath();X.ellipse(cx,cy,r,r*.8,0,0,7);X.fill()});X.strokeStyle='#E0A050';X.lineWidth=4;for(let i=-1;i<=1;i++){const w=Math.sin(t*12+i)*6;X.beginPath();X.moveTo(i*8,0);X.lineTo(i*14+w,22);X.moveTo(i*8,0);X.lineTo(i*14-w,-22);X.stroke()}X.restore()}
function S6(t){ // next series teaser + subscribe 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;for(let i=0;i<4;i++)ant(360+((t*60+i*90)%360),1210+Math.sin(i)*10,1.6,t+i,1);endCard(t,27.0,SP,T('بكرة: سر النمل!','Tomorrow: ants!'));X.restore()}
function endCard(t,t0,col,headTxt){ // next series + subscribe
  const p=back(seg(t,t0,t0+.4));if(p>0){X.save();X.translate(540,560);X.scale(p,p);stroked(headTxt,0,0,80,col,'center',1,12);X.restore()}
  const s=back(seg(t,t0+.6,t0+1.0));if(s>0){X.save();X.translate(540,820);X.scale(s,s);const lab=T('اشترك','Subscribe');X.font='900 72px Cairo';const w=X.measureText(lab).width+200;
    rr(-w/2,-70,w,140,70);X.fillStyle='#FF0033';X.fill();X.restore();txt(lab,540+T(-40,40)*s,826,72,WH,900,'center',s);
    const bx=540+T(150,-170),by=820,sw=Math.sin(t*14)*.25*seg(t,t0+1.0,t0+1.3);X.save();X.globalAlpha*=s;X.translate(bx,by);X.rotate(sw);X.beginPath();X.moveTo(-26,18);X.quadraticCurveTo(-26,-30,0,-32);X.quadraticCurveTo(26,-30,26,18);X.closePath();X.fillStyle=WH;X.fill();X.beginPath();X.arc(0,24,8,0,7);X.fill();X.restore()}
  const h=seg(t,t0+1.3,t0+1.7);if(h>0)txt(T('سلسلة جديدة','A new series'),540,1010,48,WH,800,'center',h);
}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);seaBand(1,700,1);h2o(400,900,1.6,0,0,1);[0,4].forEach(i=>ray(620+i*40,380,620+i*40,i===0?760:1200,SPEC[i],1,14));
  stroked(T('الماي ياكل الأحمر','Water eats red'),540,330,T(84,72),SP,'center',1,16);rr(390,1180,300,90,45);X.fillStyle=RED;X.fill();txt(T('الجزء ٢','Part 2'),540,1227,52,WH,900,'center',1)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
