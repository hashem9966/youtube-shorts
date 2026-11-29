/* Episode: كيف تعمل البطارية؟ (chemical energy; electrons flow from negative to positive through the wire, barrier blocks the inside path). Scene functions take DESIGN time t (0..30). */
const NEG='#4FB3FF',POS='#FF4D4D',ELEC='#FFE45C',WIRE='#C9D3E2',CHEM='#22C3A6',SHELL='#2B3550',BULB='#FFE45C';
window.HIGHLIGHT=[['كهرباء',ELEC],['الكهرباء',ELEC],['كيميائية',CHEM],['الكيميائي',CHEM],['المواد',CHEM],['سالب',NEG],['موجب',POS],['إلكترونات',ELEC],['الإلكترونات',ELEC],['حاجز',MU],['سلكًا',WIRE],['مصباحك',BULB],['جوالك',D],['تموت',RED],['الشحن',D],
 ['electricity',ELEC],['chemicals',CHEM],['chemistry',CHEM],['negative',NEG],['positive',POS],['electrons',ELEC],['barrier',MU],['wire',WIRE],['lamp',BULB],['phone',D],['dead',RED],['Charging',D]];

function battery(x,y,s,a=1,level=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);
  rr(-120,-230,240,460,40);X.fillStyle=SHELL;X.fill();rr(-50,-262,100,40,12);X.fillStyle='#9AA6B8';X.fill();
  rr(-100,-200+400*(1-level),200,400*level,26);X.fillStyle=level>.3?CHEM:RED;X.fill();
  X.fillStyle=WH;X.font='900 70px Cairo';X.textAlign='center';X.textBaseline='middle';X.fillText('+',0,-150);X.fillText('−',0,160);X.restore()}
function crossBolt(x,y,s,a=1){if(a<=0)return;bolt(x,y,s,ELEC,a);X.save();X.globalAlpha*=a;X.strokeStyle=RED;X.lineWidth=12;X.lineCap='round';X.beginPath();X.moveTo(x-70*s,y-70*s);X.lineTo(x+70*s,y+70*s);X.stroke();X.restore()}
function flask(x,y,s,a=1,t=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.beginPath();X.moveTo(-20,-80);X.lineTo(20,-80);X.lineTo(20,-20);X.lineTo(70,70);X.quadraticCurveTo(75,85,60,85);X.lineTo(-60,85);X.quadraticCurveTo(-75,85,-70,70);X.lineTo(-20,-20);X.closePath();
  X.strokeStyle=WH;X.lineWidth=6;X.stroke();X.save();X.clip();X.fillStyle=CHEM;X.fillRect(-80,20,160,70);X.restore();
  for(let i=0;i<3;i++){const ph=(t*.8+i/3)%1;X.beginPath();X.arc(-20+i*20,60-ph*70,6,0,7);X.fillStyle='rgba(255,255,255,.7)';X.fill()}X.restore()}
/* cell cross-section: left = negative electrode, right = positive, middle barrier */
const CL=150,CR=930,CT=560,CB=1060,MID=540;
function cellX(a=1,barrier=1){X.save();X.globalAlpha*=a;rr(CL,CT,CR-CL,CB-CT,30);X.fillStyle='rgba(43,53,80,.9)';X.fill();
  rr(CL+20,CT+20,220,CB-CT-40,20);X.fillStyle='rgba(79,179,255,.35)';X.fill();rr(CR-240,CT+20,220,CB-CT-40,20);X.fillStyle='rgba(255,77,77,.3)';X.fill();
  if(barrier>0){X.globalAlpha*=barrier;X.strokeStyle=MU;X.lineWidth=14;X.setLineDash([26,14]);X.beginPath();X.moveTo(MID,CT+10);X.lineTo(MID,CB-10);X.stroke();X.setLineDash([])}X.restore();
  txt('−',CL+130,CT-40,70,NEG,900,'center',a);txt('+',CR-130,CT-40,70,POS,900,'center',a)}
function electron(x,y,a=1,r=12){if(a<=0)return;glow(x,y,r*2.2,'rgba(255,228,92,.6)',a);X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,r,0,7);X.fillStyle=ELEC;X.fill();X.restore()}
/* wire path above the cell from negative top to positive top */
const WP=[[CL+130,CT],[CL+130,470],[CR-130,470],[CR-130,CT]];
function wirePt(f){const L=[260-0,0,0];const segs=[];let tot=0;for(let i=0;i<3;i++){const d=Math.hypot(WP[i+1][0]-WP[i][0],WP[i+1][1]-WP[i][1]);segs.push(d);tot+=d}
  let d=f*tot;for(let i=0;i<3;i++){if(d<=segs[i]){const k=d/segs[i];return[lerp(WP[i][0],WP[i+1][0],k),lerp(WP[i][1],WP[i+1][1],k)]}d-=segs[i]}return WP[3]}
function wire(a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.strokeStyle=WIRE;X.lineWidth=12;X.lineJoin='round';X.beginPath();WP.forEach((p,i)=>i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]));X.stroke();X.restore()}
function bulb(x,y,s,on,a=1){if(a<=0)return;if(on>0)glow(x,y,170*s,'rgba(255,228,92,.8)',on*a);X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.beginPath();X.arc(0,-20,60,0,7);
  X.fillStyle=on>0?`rgba(255,236,140,${.4+.6*on})`:'rgba(220,230,245,.25)';X.fill();X.strokeStyle=WH;X.lineWidth=5;X.stroke();rr(-30,35,60,40,8);X.fillStyle='#9AA6B8';X.fill();X.restore()}
function phone(x,y,s,on,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);rr(-70,-130,140,260,24);X.fillStyle='#1B2233';X.fill();X.strokeStyle=WH;X.lineWidth=5;X.stroke();
  rr(-58,-112,116,212,14);X.fillStyle=on>0?`rgba(34,195,166,${.3+.7*on})`:'#0b1020';X.fill();X.restore()}

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  const ti=eo(seg(t,0,.5));X.save();X.translate(0,lerp(-60,0,ti));X.globalAlpha*=ti;stroked(T('لا كهرباء فيها!','No electricity inside!'),540,340,T(104,84),ELEC,'center',1,12);X.restore();
  battery(330,820,1.1,eo(seg(t,0,.5)),.85);
  crossBolt(760,640,1.3,seg(t,.6,1.0));
  flask(760,1000,1.5,seg(t,1.7,2.1),t);txt(T('مواد كيميائية','Chemicals'),760,1170,44,CHEM,900,'center',seg(t,1.8,2.2));
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(560,650);X.scale(q*(1+.06*Math.sin(t*8)),q);stroked('?',0,0,150,SP,'center',1,14);X.restore()}
  X.restore();
}
function S2(t){ // two ends: negative wants to dump electrons, positive wants them 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • قطبان','1 • Two ends'),NEG,1);
  cellX(eo(seg(t,4.4,5.0)),0);
  const ne=seg(t,6.0,6.4);for(let i=0;i<12;i++)electron(CL+60+(i%3)*70+Math.sin(t*5+i)*8,CT+70+Math.floor(i/3)*110+Math.cos(t*4+i)*8,ne);
  if(ne>0){arrow(CL+250,780,CL+330,780,NEG,8,ne*(.6+.4*Math.sin(t*6)));txt(T('يريد التخلص منها','Wants them gone'),CL+130,CB+60,38,NEG,900,'center',ne)}
  const pe=seg(t,8.2,8.6);if(pe>0){for(let i=0;i<5;i++){X.save();X.globalAlpha*=pe;X.strokeStyle=ELEC;X.lineWidth=4;X.setLineDash([8,8]);X.beginPath();X.arc(CR-180+(i%2)*90,CT+90+i*85,16,0,7);X.stroke();X.setLineDash([]);X.restore()}
    arrow(CR-330,780,CR-250,780,POS,8,pe*(.6+.4*Math.sin(t*6)));txt(T('يريد أخذها','Wants them'),CR-130,CB+60,38,POS,900,'center',pe)}
  X.restore();
}
function S3(t){ // barrier; connect a wire; electrons flow = electricity 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • الطريق الوحيد','2 • The only way out'),ELEC,1);
  const bar=seg(t,10.6,11.0);cellX(1,bar);
  // electrons bounce off the barrier
  const flowOn=seg(t,14.6,15.0);
  for(let i=0;i<12;i++){const bx=CL+60+(i%3)*70,by=CT+70+Math.floor(i/3)*110;const push=bar*(1-flowOn)*Math.abs(Math.sin(t*3+i))*130;electron(bx+push,by,1-flowOn*.6)}
  if(bar>0&&flowOn<1){burst(MID-20,700,16,bar*(1-flowOn)*(.5+.5*Math.sin(t*9)));txt(T('ممنوع','Blocked'),MID,CB+60,40,MU,900,'center',bar*(1-flowOn))}
  const wa=seg(t,12.6,13.2);wire(wa);
  if(flowOn>0){for(let i=0;i<10;i++){const f=((t*.35)+i/10)%1;const [x,y]=wirePt(f);electron(x,y,flowOn,11)}
    stroked(T('هذه هي الكهرباء!','That\'s electricity!'),540,CB+70,58,ELEC,'center',seg(t,15.4,15.8),9)}
  X.restore();
}
function S4(t){ // lights lamp / runs phone; chemistry keeps feeding 16.8–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • تعمل لك','3 • Doing the work'),BULB,1);
  cellX(1,1);wire(1);
  for(let i=0;i<10;i++){const f=((t*.35)+i/10)%1;const [x,y]=wirePt(f);electron(x,y,1,11)}
  const b=seg(t,17.0,17.4);bulb(540,450,.9,b,1);
  const ph=seg(t,18.8,19.2);phone(CR-130,1170,.6,ph,ph);
  const ch=seg(t,20.4,20.8);if(ch>0){for(let i=0;i<8;i++){const p=(t*.7+i/8)%1;X.save();X.globalAlpha*=ch*(1-p);X.beginPath();X.arc(CL+60+rnd(i+5)*180,CB-40-p*300,10,0,7);X.fillStyle=CHEM;X.fill();X.restore()}
    txt(T('تفاعل كيميائي','Chemical reaction'),CL+130,CB+60,40,CHEM,900,'center',ch)}
  X.restore();
}
function S5(t){ // chemicals run out, flow stops 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • عندما تنفد','4 • When it runs out'),RED,1);
  const lvl=lerp(.9,.05,eio(seg(t,23.2,25.6)));battery(330,820,1.1,1,lvl);
  const on=cl((lvl-.05)/.85);bulb(760,700,1.3,on,1);
  const d=seg(t,24.8,25.2);if(d>0){stroked(T('ماتت!','Dead!'),760,1000,80,RED,'center',d,10)}
  X.restore();
}
function S6(t){ // payoff: charging restores the chemicals 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);
  const lvl=lerp(.05,1,eio(seg(t,27.1,28.8)));battery(330,820,1.1,1,lvl);
  const pl=seg(t,27.0,27.3);if(pl>0){X.save();X.globalAlpha*=pl;X.strokeStyle=WIRE;X.lineWidth=12;X.beginPath();X.moveTo(330,560);X.lineTo(330,470);X.lineTo(720,470);X.stroke();rr(700,430,120,80,16);X.fillStyle='#D8DEE8';X.fill();X.restore();
    for(let i=0;i<5;i++){const f=(t*.6+i/5)%1;electron(lerp(700,330,f),470,pl,10)}}
  txt(T('الشحن يعيد المواد','Charging restores the chemicals'),540,1150,T(48,42),CHEM,900,'center',seg(t,27.4,27.8));
  const f=back(seg(t,28.8,29.2));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(760,820);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,760,822,44,WH,900,'center',f)}
  X.restore();
}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);battery(330,840,1.2,1,.8);crossBolt(760,660,1.4,1);flask(760,1040,1.5,1,2);
  stroked(T('مواد لا كهرباء!','Chemicals, not power!'),540,340,T(110,88),CHEM,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
