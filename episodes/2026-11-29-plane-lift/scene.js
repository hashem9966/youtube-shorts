/* Episode: كيف تطير طائرة بأكثر من ٤٠٠ طن؟ (lift: wing turns air down; lower pressure above; lift grows with speed). Scene functions take DESIGN time t (0..30). */
const SKY1='#2E6FD8',SKY2='#9CCBFF',AIR='rgba(220,240,255,.85)',LIFT='#22C3A6',WT='#FF4D4D',WING='#D7DEE8',RUN='#3A4152',LOWP='#7FD4FF',HIGHP='#FFB020';
window.HIGHLIGHT=[['٤٠٠',G],['طن',G],['الهواء',LOWP],['الأسفل',LOWP],['للأعلى',LIFT],['الأعلى',LIFT],['ترتفع',LIFT],['يقل',LOWP],['أعلى',HIGHP],['الضغط',HIGHP],['السرعة',SP],['الرفع',LIFT],['وزنها',WT],['المدرج',SP],
 ['400',G],['tons',G],['air',LOWP],['down',LOWP],['up',LIFT],['pressure',HIGHP],['higher',HIGHP],['speed',SP],['lift',LIFT],['weight',WT],['runways',SP]];

function planeSide(x,y,s,rot=0,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(rot);X.scale(-s,s);
  X.fillStyle='#EEF3FA';rr(-230,-34,440,68,34);X.fill();X.beginPath();X.moveTo(150,-30);X.lineTo(240,-120);X.lineTo(270,-120);X.lineTo(225,-20);X.closePath();X.fill();
  X.fillStyle='#C9D3E2';X.beginPath();X.moveTo(-40,10);X.lineTo(80,10);X.lineTo(10,90);X.lineTo(-30,90);X.closePath();X.fill();
  X.fillStyle='#2B3A55';for(let i=0;i<8;i++){X.beginPath();X.arc(-160+i*40,-8,8,0,7);X.fill()}rr(-232,-18,40,22,10);X.fill();
  X.fillStyle=G;rr(-60,30,70,26,10);X.fill();X.restore()}
function airfoil(x,y,s,aoa,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(-aoa);X.scale(s,s);X.beginPath();X.moveTo(-200,0);
  X.bezierCurveTo(-190,-60,-40,-70,200,-6);X.bezierCurveTo(-40,10,-190,24,-200,0);X.closePath();const g=X.createLinearGradient(0,-60,0,20);g.addColorStop(0,'#FFFFFF');g.addColorStop(1,WING);X.fillStyle=g;X.fill();
  X.strokeStyle='rgba(255,255,255,.6)';X.lineWidth=3;X.stroke();X.restore()}
/* streamline k (−3..3): y offset; bends downward after the wing */
function stream(k,t,cx,cy,a=1,turn=1){if(a<=0)return;const y0=cy+k*70;X.save();X.globalAlpha*=a;X.strokeStyle=AIR;X.lineWidth=5;X.setLineDash([26,18]);X.lineDashOffset=-t*160;X.beginPath();
  for(let x=110;x<=970;x+=10){const d=x-cx,near=Math.exp(-(d*d)/(2*170*170));let y=y0-near*(k<0?34:k===0?20:10);
    if(x>cx)y+=turn*Math.min(1,(x-cx)/330)*(90-Math.abs(k)*14);X.lineTo(x,y)}X.stroke();X.setLineDash([]);X.restore()}
function bigArrow(x,y,len,col,lab,a=1,up=true){if(a<=0||len<=2)return;arrow(x,y,x,y+(up?-len:len),col,16,a);if(lab)txt(lab,x+(up?0:0),y+(up?-len-40:len+40),40,col,900,'center',a)}
function speedo(x,y,r,v,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.beginPath();X.arc(0,0,r,Math.PI*.8,Math.PI*2.2);X.strokeStyle='rgba(255,255,255,.3)';X.lineWidth=16;X.stroke();
  X.beginPath();X.arc(0,0,r,Math.PI*.8,Math.PI*.8+Math.PI*1.4*v);X.strokeStyle=SP;X.stroke();const an=Math.PI*.8+Math.PI*1.4*v;X.strokeStyle=WH;X.lineWidth=7;X.lineCap='round';X.beginPath();X.moveTo(0,0);X.lineTo(Math.cos(an)*(r-24),Math.sin(an)*(r-24));X.stroke();X.restore()}
function skyPanel(a=1){X.save();X.globalAlpha*=a;const g=X.createLinearGradient(0,440,0,1300);g.addColorStop(0,SKY1);g.addColorStop(1,SKY2);rr(100,440,880,860,36);X.fillStyle=g;X.fill();X.restore()}

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;skyPanel(1);
  const ti=eo(seg(t,0,.5));X.save();X.translate(0,lerp(-60,0,ti));X.globalAlpha*=ti;stroked(T('٤٠٠ طن!','400 tons!'),540,340,120,G,'center',1,12);X.restore();
  planeSide(540,780+Math.sin(t*2)*10,1.25,-.04,1);
  const w=seg(t,.4,.8);bigArrow(540,900,lerp(0,200,w),WT,T('الوزن','Weight'),w,false);
  const l=seg(t,1.7,2.1);bigArrow(540,680,lerp(0,200,l),LIFT,T('الهواء','Air'),l,true);
  for(let i=0;i<30;i++){const x=110+((rnd(i+3)*860+t*120)%860),y=460+rnd(i+9)*820;X.fillStyle='rgba(255,255,255,.35)';X.beginPath();X.arc(x,y,4,0,7);X.fill()}
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(860,560);X.scale(q*(1+.06*Math.sin(t*8)),q);stroked('?',0,0,170,SP,'center',1,14);X.restore()}
  X.restore();
}
function S2(t){ // wing turns air down, reaction up 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • الجناح يدفع الهواء','1 • The wing pushes air'),LOWP,1);
  const cx=520,cy=800,aoa=lerp(0,.12,eo(seg(t,4.6,5.6)));
  const tu=eo(seg(t,6.4,7.4));for(let k=-3;k<=3;k++)stream(k,t,cx,cy,seg(t,4.4,4.9),tu);
  airfoil(cx,cy,1.4,aoa,1);
  txt(T('مائل ومقوّس','Tilted + curved'),cx,cy-160,44,WH,900,'center',seg(t,5.0,5.4)*(1-seg(t,6.3,6.6)));
  const dn=seg(t,6.6,7.0);if(dn>0){[0,1,2].forEach(i=>arrow(760+i*60,900,780+i*60,1080,LOWP,10,dn))}
  const up=seg(t,8.4,8.8);bigArrow(cx,cy-40,lerp(0,260,eo(seg(t,8.4,9.4))),LIFT,T('رفع','Lift'),up,true);
  X.restore();
}
function S3(t){ // lower pressure above 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • فرق الضغط','2 • Pressure difference'),HIGHP,1);
  const cx=540,cy=820;
  const lo=seg(t,10.6,11.0);if(lo>0){X.save();X.globalAlpha*=lo*.35;X.fillStyle=LOWP;rr(160,500,760,250,40);X.fill();X.restore();
    for(let i=0;i<6;i++){const x=220+i*120,y=600+Math.sin(t*3+i)*12;stroked('−',x,y,70,LOWP,'center',lo,8)}txt(T('ضغط أقل','Lower pressure'),540,470,42,LOWP,900,'center',lo)}
  const hi=seg(t,12.6,13.0);if(hi>0){X.save();X.globalAlpha*=hi*.35;X.fillStyle=HIGHP;rr(160,900,760,250,40);X.fill();X.restore();
    for(let i=0;i<6;i++){const x=220+i*120,y=1030+Math.sin(t*3+i)*12;stroked('+',x,y,70,HIGHP,'center',hi,8)}txt(T('ضغط أعلى','Higher pressure'),540,1200,42,HIGHP,900,'center',hi)}
  const up=seg(t,14.4,14.8),dy=-eo(seg(t,14.6,16.2))*60;airfoil(cx,cy+dy,1.4,.12,1);
  if(up>0){[-1,0,1].forEach(i=>arrow(cx+i*140,1110,cx+i*140,930,LIFT,12,up))}
  X.restore();
}
function S4(t){ // speed -> lift beats weight on the runway 16.8–23.2
  const a=sceneAlpha(t,16.8,23.2);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • السرعة','3 • Speed'),SP,1);
  skyPanel(.5);X.save();X.fillStyle=RUN;rr(100,1080,880,130,20);X.fill();X.save();rr(100,1080,880,130,20);X.clip();X.fillStyle='#F4F1E6';for(let i=0;i<8;i++){const x=((i*140-t*400*seg(t,19.4,21))%1120+1120)%1120;X.fillRect(80+x,1140,80,12)}X.restore();X.restore();
  const v=eio(seg(t,17.2,22.6));speedo(260,620,110,v,1);txt(T('السرعة','Speed'),260,770,40,SP,900,'center',1);
  const lift=lerp(40,300,v),wt=230;const lx=740;
  const lifting=seg(t,21.4,23.2);planeSide(620,1030-lifting*120,.8,-lifting*.12,1);
  bigArrow(lx,980-lifting*120,lift,LIFT,T('رفع','Lift'),1,true);bigArrow(lx+120,1060-lifting*120,wt*.5,WT,'',1,false);
  txt(T('وزن','Weight'),lx+120,1240-lifting*120,38,WT,900,'center',1-lifting);
  if(v>.77){const ok=back(seg(t,21.6,22.0));if(ok>0){X.save();X.translate(820,540);X.scale(ok,ok);stroked(T('الرفع أكبر!','Lift wins!'),0,0,58,LIFT,'center',1,9);X.restore()}}
  X.restore();
}
function S5(t){ // takeoff 23.2–26.8
  const a=sceneAlpha(t,23.2,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • إقلاع','4 • Takeoff'),LIFT,1);skyPanel(1);
  const p=eio(seg(t,23.4,26.6));X.save();X.fillStyle=RUN;rr(100,lerp(1180,1290,p),880,40,14);X.fill();X.restore();
  planeSide(lerp(330,760,p),lerp(1080,560,p),lerp(.8,.6,p),-.32,1);
  for(let i=0;i<5;i++){const ph=(t*.8+i/5)%1;X.save();X.globalAlpha*=.6*(1-ph);X.strokeStyle=WH;X.lineWidth=5;X.beginPath();X.moveTo(lerp(330,760,p)-200-ph*120,lerp(1080,560,p)+30+i*14);X.lineTo(lerp(330,760,p)-260-ph*120,lerp(1080,560,p)+50+i*14);X.stroke();X.restore()}
  X.restore();
}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);skyPanel(.6);
  for(let i=0;i<46;i++){const x=110+rnd(i+3)*860,y=860+rnd(i+9)*360+Math.sin(t*2+i)*6;X.fillStyle='rgba(255,255,255,.55)';X.beginPath();X.arc(x,y,6,0,7);X.fill()}
  planeSide(540,720+Math.sin(t*2)*8,1.1,-.03,1);
  const lb=back(seg(t,28.4,28.8));if(lb>0){X.save();X.translate(540,500);X.scale(lb,lb);stroked(T('٤٠٠ طن على الهواء','400 tons on air'),0,0,64,G,'center',1,10);X.restore()}
  txt(T('هواء لا تراه','Invisible air'),540,1240,44,WH,900,'center',seg(t,27.1,27.5));
  const f=back(seg(t,29.0,29.4));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1110);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1112,44,WH,900,'center',f)}
  X.restore();
}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);skyPanel(1);planeSide(540,800,1.35,-.08,1);bigArrow(540,700,230,LIFT,'',1,true);
  stroked(T('يحملها الهواء!','Air lifts it!'),540,350,T(116,110),LIFT,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
