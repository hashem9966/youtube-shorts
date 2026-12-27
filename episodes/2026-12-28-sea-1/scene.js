/* Episode: ليش البحر أزرق؟ الجزء ١. A glass of sea water looks clear. The sea's surface does reflect the sky, but that is only part of the answer: underwater, with no sky to reflect, everything still looks blue. Divers notice that a few metres down most red and orange light has gone, so red things look dull. Cliffhanger: where did the red go and who took it (water absorbs red light; Part 2). Sources: WHOI Ocean Learning Hub 'Why is the ocean blue?'; NASA Ocean Color 'Blue, bluer, bluest ocean'; NOAA Ocean Service; PADI. Design time 0..30. */
const SEA='#1E6FB8',DEEP='#062A55',SKY='#6EC3FF',GLASS='rgba(220,240,255,.35)',APPLE='#E23B3B',SUNC='#FFD23F';
window.HIGHLIGHT=[['البحر',SEA],['شفاف',WH],['أزرق',SKY],['السما',SKY],['مراية',SKY],['نص',SP],['تحت',SEA],['الماي',SEA],['الغواصين',SEA],['الأحمر',APPLE],['الحمرا',APPLE],['باهتة',MU],['يختفي',RED],['اشترك',RED]];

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

function S1(t){ // hook 0–4.2: a glass of sea water is clear, not blue. So why is the sea blue?
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  seaBand(t,1060,1);const sc=eio(seg(t,.2,1.2));glassCup(lerp(780,540,sc),lerp(1100,760,sc),1.25,lerp(.3,.75,sc),1);
  if(seg(t,1.5,1.9)>0)stroked(T('شفاف!','Clear!'),540,420,100,WH,'center',seg(t,1.5,1.9)*(1-seg(t,2.8,3.0)),12);
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(540,420);X.scale(q,q);stroked(T('ليش البحر أزرق؟','Why is the sea blue?'),0,0,T(84,70),SKY,'center',1,12);X.restore()}
  X.restore()}
function S2(t){ // most say: the sky — the sea is a mirror. But that's only half the answer 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  X.save();const g=X.createLinearGradient(0,300,0,820);g.addColorStop(0,'#2E7FD0');g.addColorStop(1,SKY);X.fillStyle=g;X.fillRect(90,300,900,520);X.restore();
  glow(820,420,180,'rgba(255,210,63,.6)',1);X.beginPath();X.arc(820,420,60,0,7);rfill(SUNC,800,400,60);
  seaBand(t,820,1);
  const m=seg(t,6.4,6.8);if(m>0){X.save();X.globalAlpha*=m*.5;X.scale(1,-1);const g2=X.createLinearGradient(0,-1300,0,-820);g2.addColorStop(0,'rgba(110,195,255,0)');g2.addColorStop(1,'rgba(110,195,255,.9)');X.fillStyle=g2;X.fillRect(90,-1300,900,480);X.restore();
    for(let i=0;i<3;i++){arrow(300+i*220,360,360+i*220,800,'rgba(255,255,255,.8)',5,m);arrow(360+i*220,820,420+i*220,1040,'rgba(255,255,255,.5)',5,m)}stroked(T('مراية!','A mirror!'),540,1180,70,SKY,'center',m*(1-seg(t,8.2,8.4)),10)}
  const h=back(seg(t,8.4,8.8));if(h>0){X.save();X.translate(540,1180);X.scale(h,h);stroked(T('نص الجواب بس!','Only half the answer!'),0,0,T(70,58),SP,'center',1,12);X.restore()}
  if(seg(t,4.4,4.8)>0&&t<6.4)txt(T('السما؟','The sky?'),300,420,64,WH,900,'center',seg(t,4.4,4.8));
  X.restore()}
function S3(t){ // go underwater: no sky to reflect, yet everything is blue 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  const d=seg(t,10.6,16.6);X.save();const g=X.createLinearGradient(0,300,0,1300);g.addColorStop(0,lerp(0,1,d)>.5?'#1E6FB8':'#3B8FDB');g.addColorStop(1,DEEP);X.fillStyle=g;X.fillRect(90,300,900,1000);X.restore();
  for(let i=0;i<6;i++){X.save();X.globalAlpha*=.12*(1-d);X.fillStyle='#fff';X.beginPath();X.moveTo(200+i*130,300);X.lineTo(240+i*130,300);X.lineTo(180+i*130+Math.sin(t+i)*30,1300);X.lineTo(140+i*130+Math.sin(t+i)*30,1300);X.fill();X.restore()}
  particles('bubble',120,320,960,1280,12,t,.8);diver(520,lerp(560,900,d),1.3,t,seg(t,10.6,11.0));
  const ns=seg(t,12.6,13.0);if(ns>0&&t<14.6){X.save();X.globalAlpha*=ns;X.beginPath();X.arc(820,430,60,0,7);X.strokeStyle=RED;X.lineWidth=10;X.stroke();X.beginPath();X.moveTo(778,388);X.lineTo(862,472);X.stroke();X.restore();txt(T('ما فيه سما','No sky here'),820,540,44,WH,900,'center',ns)}
  const b=seg(t,14.6,15.0);if(b>0)stroked(T('ومع ذلك أزرق!','Still blue!'),540,420,84,SKY,'center',b,12);
  X.restore()}
function S4(t){ // divers notice: after a few metres red disappears; a red apple looks dull 16.8–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  X.save();const g=X.createLinearGradient(0,300,0,1300);g.addColorStop(0,'#3B8FDB');g.addColorStop(1,DEEP);X.fillStyle=g;X.fillRect(90,300,900,1000);X.restore();
  X.save();X.strokeStyle='rgba(255,255,255,.5)';X.lineWidth=4;X.beginPath();X.moveTo(180,340);X.lineTo(180,1260);X.stroke();for(let i=0;i<=4;i++){const y=340+i*230;X.beginPath();X.moveTo(160,y);X.lineTo(200,y);X.stroke();txt(T(AR(i*5)+' م',i*5+' m'),240,y+14,32,WH,800,'left',1)}X.restore();
  const k=eio(seg(t,17.0,22.0));const ay=lerp(560,1120,k);const red=1-seg(t,18.8,21.0)*.92;apple(600,ay,70,red,1);
  if(seg(t,17.1,17.5)>0&&t<18.8)txt(T('الغواصين لاحظوا','Divers noticed'),600,420,50,WH,900,'center',seg(t,17.1,17.5));
  if(seg(t,18.9,19.3)>0)stroked(T('الأحمر يختفي!','Red disappears!'),620,420,72,APPLE,'center',seg(t,18.9,19.3)*(1-seg(t,20.6,20.8)),10);
  if(seg(t,20.8,21.2)>0)stroked(T('باهتة!','Dull!'),620,420,84,MU,'center',seg(t,20.8,21.2),12);
  X.restore()}
function S5(t){ // where did the red go? who took it? 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  seaBand(t,980,1);spectrum(540,640,840,110,seg(t,23.4,24.4),seg(t,23.1,23.4));
  const q=back(seg(t,24.0,24.4));if(q>0){X.save();X.translate(540-420+60,800);X.scale(q,q);stroked('?',0,0,130,APPLE,'center',1,12);X.restore()}
  if(seg(t,23.3,23.7)>0&&t<25)stroked(T('وين راح الأحمر؟','Where did red go?'),540,420,72,APPLE,'center',seg(t,23.3,23.7),12);
  const w=back(seg(t,25.0,25.4));if(w>0){X.save();X.translate(540,420);X.scale(w,w);stroked(T('ومين أخذه؟','Who took it?'),0,0,T(96,80),SP,'center',1,14);X.restore()}
  X.restore()}
function S6(t){ // part 2 tomorrow + subscribe 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;seaBand(t,1150,1);endCard(t,27.0,SKY);X.restore()}
function endCard(t,t0,col){ // series end card: part 2 tomorrow + subscribe
  const p=back(seg(t,t0,t0+.4));if(p>0){X.save();X.translate(540,560);X.scale(p,p);stroked(T('الجزء ٢ بكرة','Part 2 tomorrow'),0,0,T(92,80),col,'center',1,12);X.restore()}
  const s=back(seg(t,t0+.6,t0+1.0));if(s>0){X.save();X.translate(540,820);X.scale(s,s);const lab=T('اشترك','Subscribe');X.font='900 72px Cairo';const w=X.measureText(lab).width+200;
    rr(-w/2,-70,w,140,70);X.fillStyle='#FF0033';X.fill();X.restore();txt(lab,540+T(-40,40)*s,826,72,WH,900,'center',s);
    const bx=540+T(150,-170),by=820,sw=Math.sin(t*14)*.25*seg(t,t0+1.0,t0+1.3);X.save();X.globalAlpha*=s;X.translate(bx,by);X.rotate(sw);X.beginPath();X.moveTo(-26,18);X.quadraticCurveTo(-26,-30,0,-32);X.quadraticCurveTo(26,-30,26,18);X.closePath();X.fillStyle=WH;X.fill();X.beginPath();X.arc(0,24,8,0,7);X.fill();X.restore()}
  const h=seg(t,t0+1.3,t0+1.7);if(h>0)txt(T('عشان ما يفوتك','So you don\'t miss it'),540,1010,48,WH,800,'center',h);
}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);seaBand(1,980,1);glassCup(360,780,1.0,.7,1);apple(760,760,90,.15,1);
  stroked(T('وين الأحمر؟','Where\'s the red?'),540,380,T(104,88),SP,'center',1,16);rr(390,1180,300,90,45);X.fillStyle=RED;X.fill();txt(T('الجزء ١','Part 1'),540,1227,52,WH,900,'center',1)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
