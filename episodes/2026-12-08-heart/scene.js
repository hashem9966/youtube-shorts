/* Episode: كيف يضخ القلب الدم؟ (function only, no medical advice: fist-sized muscle, 4 chambers, wall between right and left; right side sends low-oxygen blood to lungs; left side pumps oxygen-rich blood to the whole body; one-way valves; their closing is the heartbeat sound; ~100,000 beats a day). Design time 0..30. */
const HRT='#D7263D',LOW='#7A2E5C',HIGH='#FF3B3B',WALL='#F4E1E4',VALV=SP,LUNG='#F29CA3',BODYC='#3FA9F5';
window.HIGHLIGHT=[['قلبك',HRT],['القلب',HRT],['غرف',WALL],['أبواب',VALV],['الأبواب',VALV],['مئة',SP],['ألف',SP],['عضلة',HRT],['قبضتك',SKN()],['جدار',WALL],['اليمين',LOW],['المتعب',LOW],['الرئتين',LUNG],['الأكسجين',HIGH],['الأيسر',HIGH],['الجسم',BODYC],['صمامات',VALV],['دقات',SP],['توقف',SP],
 ['heart',HRT],['rooms',WALL],['doors',VALV],['100,000',SP],['muscle',HRT],['fist-sized',SKN()],['wall',WALL],['right',LOW],['tired',LOW],['lungs',LUNG],['oxygen',HIGH],['left',HIGH],['body',BODYC],['valves',VALV],['heartbeat',SP],['nonstop',SP]];
function SKN(){return '#E9B48A'}

const HX=540,HY=800;
function heartPath(x,y,s){X.beginPath();X.moveTo(x,y+150*s);X.bezierCurveTo(x-260*s,y-20*s,x-200*s,y-260*s,x,y-150*s);X.bezierCurveTo(x+200*s,y-260*s,x+260*s,y-20*s,x,y+150*s);X.closePath()}
function beat(t){const p=(t*1.2)%1;return 1+.05*Math.exp(-p*12)+.03*Math.exp(-Math.max(0,p-.18)*14)*(p>.18)}
function heart(t,a=1,s=1.3,rooms=0,wall=0){if(a<=0)return;const k=beat(t)*s;X.save();X.globalAlpha*=a;heartPath(HX,HY,k);const g=X.createRadialGradient(HX-60,HY-80,20,HX,HY,260*k);g.addColorStop(0,'#FF6B7A');g.addColorStop(1,HRT);X.fillStyle=g;X.fill();
  if(rooms>0){X.save();heartPath(HX,HY,k);X.clip();X.globalAlpha*=rooms;X.fillStyle='rgba(122,46,92,.85)';X.fillRect(HX-260*k,HY-170*k,250*k,140*k);X.fillRect(HX-260*k,HY-20*k,250*k,180*k);
    X.fillStyle='rgba(255,59,59,.85)';X.fillRect(HX+10*k,HY-170*k,250*k,140*k);X.fillRect(HX+10*k,HY-20*k,250*k,180*k);X.fillStyle=WALL;X.fillRect(HX-260*k,HY-30*k,520*k,10*k);X.restore()}
  if(wall>0){X.save();X.globalAlpha*=wall;X.fillStyle=WALL;X.fillRect(HX-8*k,HY-190*k,16*k,340*k);X.restore()}
  X.restore()}
function valves(t,a=1,s=1.3){if(a<=0)return;const k=beat(t)*s;const open=Math.sin(t*1.2*Math.PI*2)>0;[[-130,-25],[130,-25],[-60,-140],[60,-140]].forEach(([u,v],i)=>{X.save();X.globalAlpha*=a;X.translate(HX+u*k,HY+v*k);X.rotate((i<2?(open?.9:0):(open?0:.9))*(u<0?-1:1));X.fillStyle=VALV;rr(-34*k,-5*k,68*k,10*k,4);X.fill();X.restore()})}
function dot(x,y,col,a=1,r=12){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,r,0,7);X.fillStyle=col;X.fill();X.restore()}
function lungs(a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.fillStyle=LUNG;[[-170,1],[170,-1]].forEach(([u,d])=>{X.beginPath();X.ellipse(HX+u,520,95,105,d*.15,0,7);X.fill()});X.restore();txt(T('الرئتان','Lungs'),HX,520,40,'#0B1020',900,'center',a)}
function bodyFig(x,y,s,a=1,glowK=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.fillStyle=BODYC;X.beginPath();X.arc(0,-260,60,0,7);X.fill();rr(-80,-190,160,260,50);X.fill();rr(-80,70,60,230,26);X.fill();rr(20,70,60,230,26);X.fill();rr(-140,-180,50,220,24);X.fill();rr(90,-180,50,220,24);X.fill();X.restore();if(glowK>0)glow(x,y,260*s,'rgba(255,59,59,.45)',a*glowK)}
function fist(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.fillStyle=SKN();rr(-110,-90,220,180,60);X.fill();X.strokeStyle='rgba(0,0,0,.25)';X.lineWidth=5;for(let i=1;i<4;i++){X.beginPath();X.moveTo(-110+i*55,-90);X.lineTo(-110+i*55,-10);X.stroke()}rr(-130,-30,60,90,30);X.fill();X.restore()}
function ecg(y,t,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.strokeStyle=D;X.lineWidth=6;X.beginPath();for(let i=0;i<=120;i++){const x=140+i*6.7;const ph=((i/120)*2+t*1.2)%1;let v=0;if(ph>.40&&ph<.44)v=-90;else if(ph>.44&&ph<.47)v=60;else if(ph>.60&&ph<.66)v=-25;i?X.lineTo(x,y+v):X.moveTo(x,y+v)}X.stroke();X.restore()}

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  heart(t,eo(seg(t,0,.4)),1.3,seg(t,.4,.9));valves(t,seg(t,.8,1.2));
  const n=Math.round(lerp(0,100000,eo(seg(t,1.6,2.8))));if(seg(t,1.5,1.7)>0)stroked(T(AR(n.toLocaleString('en-US')),n.toLocaleString('en-US')),540,1170,84,SP,'center',seg(t,1.5,1.8),12);
  txt(T('مرة يوميًا','times a day'),540,1250,44,WH,900,'center',seg(t,1.6,2.0));
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(T(860,220),440);X.scale(q*(1+.06*Math.sin(t*8)),q);stroked('?',0,0,150,SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // muscle, fist-sized; 4 rooms; wall 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • مضخة بأربع غرف','1 • A 4-room pump'),HRT,1);
  const f=seg(t,4.6,5.0)*(1-seg(t,6.2,6.6));heart(t,1,f>0?.85:1.2,seg(t,6.4,7.2),seg(t,8.4,8.9));if(f>0){X.save();X.translate(T(-200,200),0);fist(HX+T(-120,120),HY,1,f);X.restore();txt('≈',HX,HY,90,WH,900,'center',f)}
  const l=seg(t,7.0,7.4);if(l>0){txt('1',HX-150,HY-110,52,WH,900,'center',l);txt('2',HX+150,HY-110,52,WH,900,'center',l);txt('3',HX-150,HY+80,52,WH,900,'center',l);txt('4',HX+150,HY+80,52,WH,900,'center',l)}
  const w=seg(t,8.6,9.0);if(w>0){txt(T('يمين','Right'),HX-170,HY+290,44,LOW,900,'center',w);txt(T('يسار','Left'),HX+170,HY+290,44,HIGH,900,'center',w);txt(T('(جهة صاحب القلب)','(the owner\'s side)'),540,1240,32,MU,800,'center',w)}
  X.restore()}
function S3(t){ // right side: tired blood to the lungs for oxygen 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • إلى الرئتين','2 • To the lungs'),LUNG,1);
  X.save();X.translate(0,110);heart(t,1,.95,1,1);X.restore();lungs(seg(t,12.6,13.0));
  for(let i=0;i<8;i++){const f=(t*.35+i/8)%1;let x,y,c=LOW;
    if(f<.4){x=lerp(140,HX-140,f/.4);y=HY+230}else if(f<.7){const k=(f-.4)/.3;x=lerp(HX-140,HX-170,k);y=lerp(HY+230,530,k)}else{const k=(f-.7)/.3;x=HX-170+Math.sin(k*6)*20;y=530;c=lerp(0,1,k)>.5&&seg(t,14.6,15.0)>0?HIGH:LOW}
    dot(x,y,c,seg(t,10.6,11.0))}
  const o=seg(t,14.6,15.0);if(o>0)stroked(T('+ أكسجين','+ Oxygen'),T(860,220),660,46,HIGH,'center',o,9);
  X.restore()}
function S4(t){ // left side pumps to the whole body 17.0–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • إلى كل الجسم','3 • To the whole body'),BODYC,1);
  X.save();X.translate(-200,-80);heart(t,1,.8,1,1);X.restore();
  bodyFig(760,860,1.05,eo(seg(t,18.8,19.3)),seg(t,20.8,21.4));
  for(let i=0;i<10;i++){const f=(t*.45+i/10)%1;const x=lerp(470,760+Math.sin(i*2)*60,f),y=lerp(720,lerp(600,1160,rnd(i)),f);dot(x,y,HIGH,seg(t,17.2,17.6),10)}
  const h=seg(t,20.8,21.2);if(h>0)txt(T('من الرأس للقدمين','Head to toes'),540,1250,46,BODYC,900,'center',h);
  X.restore()}
function S5(t){ // one-way valves; closing = heartbeat sound 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • الأبواب','4 • The doors'),VALV,1);
  heart(t,1,1.1,1,1);valves(t,1,1.1);
  const s=seg(t,25.0,25.4);if(s>0){ecg(1180,t,s);const p=(t*1.2)%1;if(p<.15)stroked(T('دُق!','Lub!'),T(820,260),500,70,SP,'center',s,10);else if(p>.18&&p<.33)stroked(T('دُق!','Dub!'),T(820,260),500,70,SP,'center',s,10)}
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);
  heart(t,1,1.1,1,1);valves(t,1,1.1);
  stroked(T('بلا توقف!','Nonstop!'),540,1120,T(84,80),SP,'center',seg(t,27.1,27.5),12);
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1230);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1232,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);heart(0,1,1.3,1,1);valves(0,1,1.3);stroked(T('٤ غرف','4 rooms'),540,330,T(120,110),HRT,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
