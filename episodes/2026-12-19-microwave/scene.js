/* Episode: كيف يسخن الميكروويف الأكل؟ (a magnetron emits 2.45 GHz microwaves; their electric field reverses direction ~2.45 billion times per second; polar water molecules (O slightly negative, H slightly positive) keep twisting to follow it, and this molecular friction (dielectric heating) heats the food; dry dishes have little water so warm mainly from the food; ice heats poorly because its molecules are locked in a lattice. Not a "resonance" of water. Sources: HyperPhysics (GSU) Microwave Ovens; Prof. C. Baird, West Texas A&M; LSBU Water Structure & Science). Design time 0..30. */
const OXY='#E8473C',HYD='#F4F7FB',BOX='#C9D3E2',CAV='#1B2A44',WAVE='#8FD3FF',HEAT='#FF6A3D',ICE='#BFE8FF',SOUP='#E8A33C',PLATE='#E8EEF6';
window.HIGHLIGHT=[['الميكروويف',BOX],['٢٫٥',SP],['مليار',SP],['ماغنترون',G],['موجات',WAVE],['يقلب',SP],['انقلب',SP],['الماء',WAVE],['موجب',RED],['سالب',WAVE],['لف',SP],['اللفات',SP],['حرارة',HEAT],['والاحتكاك',HEAT],['أبرد',ICE],['والثلج',ICE],['يرقص',SP],
 ['microwave',BOX],['2.5',SP],['billion',SP],['magnetron',G],['waves',WAVE],['flips',SP],['flip',SP],['water',WAVE],['positive',RED],['negative',WAVE],['twists',SP],['heat',HEAT],['friction',HEAT],['cooler',ICE],['Ice',ICE],['dancing',SP]];

function h2o(x,y,s,rot,a=1,signs=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(rot);X.scale(s,s);
  [[-0.9],[0.9]].forEach(([an])=>{const hx=Math.sin(an)*58,hy=Math.cos(an)*58;X.strokeStyle='rgba(255,255,255,.5)';X.lineWidth=10;X.beginPath();X.moveTo(0,0);X.lineTo(hx,hy);X.stroke();X.beginPath();X.arc(hx,hy,24,0,7);rfill(HYD,hx,hy,24)});
  X.beginPath();X.arc(0,0,38,0,7);rfill(OXY,0,0,38);
  if(signs){X.save();X.globalAlpha*=signs;X.font='900 40px Cairo';X.textAlign='center';X.textBaseline='middle';X.fillStyle=WAVE;X.fillText('−',0,-60);X.fillStyle=RED;X.fillText('+',0,110);X.restore()}
  X.restore()}
function oven(x,y,s,t,a=1,glowK=1,door=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);groundShadow(0,250,380,1);
  rr(-380,-240,760,480,30);vfill(BOX,-240,240);rr(-340,-200,500,400,20);X.fillStyle=CAV;X.fill();
  X.save();rr(-340,-200,500,400,20);X.clip();glow(-90,0,320,`rgba(255,210,120,${.45*glowK})`,1);
  // turntable + bowl
  X.beginPath();X.ellipse(-90,150,190,34,0,0,7);X.fillStyle='rgba(255,255,255,.25)';X.fill();
  X.save();X.translate(-90,90);X.beginPath();X.moveTo(-120,-40);X.lineTo(120,-40);X.quadraticCurveTo(110,60,0,62);X.quadraticCurveTo(-110,60,-120,-40);X.closePath();vfill(PLATE,-40,62);X.beginPath();X.ellipse(0,-40,120,20,0,0,7);X.fillStyle=SOUP;X.fill();X.restore();
  for(let i=0;i<3;i++){const f=(t*.6+i/3)%1;X.save();X.globalAlpha*=glowK*(1-f)*.7;X.strokeStyle='#fff';X.lineWidth=6;X.lineCap='round';X.beginPath();for(let k=0;k<5;k++){const yy=30-k*18-f*80,xx=-90+(i-1)*40+Math.sin(k+t*4+i)*10;k?X.lineTo(xx,yy):X.moveTo(xx,yy)}X.stroke();X.restore()}
  X.restore();
  X.fillStyle='rgba(255,255,255,.08)';X.fillRect(-340,-200,500,400);shine(-250,-120,30,90,1);
  rr(190,-200,150,400,14);vfill('#9AA8BC',-200,200);for(let i=0;i<6;i++){X.beginPath();X.arc(265,-140+i*50,12,0,7);X.fillStyle='#5C6A80';X.fill()}
  X.restore()}
function magnetron(x,y,s,t,a){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);
  for(let i=0;i<7;i++){rr(-110,-90+i*28,220,14,6);vfill('#B9C4D6',-90+i*28,-76+i*28)}rr(-60,-120,120,240,20);vfill('#C98A3A',-120,120);X.beginPath();X.arc(0,-140,26,0,7);rfill('#8E9BB0',0,-140,26);
  glow(0,-140,80,'rgba(143,211,255,.6)',.6+.4*Math.sin(t*20));X.restore();txt(T('ماغنترون','Magnetron'),x,y+170*s,40,G,900,'center',a)}
function fieldArrow(x,y,len,t,rate,a){if(a<=0)return;const d=Math.sin(t*rate)>=0?1:-1;arrow(x,y-d*len/2,x,y+d*len/2,SP,12,a);return d}
function thermo(x,y,val,col,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;rr(x-22,y-150,44,190,22);X.fillStyle='rgba(255,255,255,.9)';X.fill();const h=lerp(20,150,val);rr(x-11,y+30-h,22,h,11);X.fillStyle=col;X.fill();X.beginPath();X.arc(x,y+40,34,0,7);rfill(col,x,y+40,34);X.restore()}

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  oven(540,700,1,t,eo(seg(t,0,.4)),1);
  const m=seg(t,1.5,1.9);for(let i=0;i<5;i++){h2o(220+i*160,1080+(i%2)*40,.75,Math.sin(t*40+i*2)*1.2,m)}
  const n=back(seg(t,1.6,2.0));if(n>0){X.save();X.translate(540,1250);X.scale(n,n);stroked(T('٢٫٥ مليار مرة/ث','2.5 billion/sec'),0,0,64,SP,'center',1,10);X.restore()}
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(540,400);X.scale(q,q);stroked(T('كيف؟','How?'),0,0,84,SP,'center',1,12);X.restore()}
  X.restore()}
function S2(t){ // magnetron sends waves; field flips 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('المصدر','The source'),G,1);
  magnetron(260,760,1,t,eo(seg(t,4.4,4.9)));
  const w=seg(t,6.4,6.9);for(let i=0;i<5;i++){const f=(t*.7+i/5)%1;X.save();X.globalAlpha*=w*(1-f);X.strokeStyle=WAVE;X.lineWidth=8;X.beginPath();X.arc(260,620,80+f*620,-.6,.6);X.stroke();X.restore()}
  if(w>0)txt(T('موجات','Waves'),700,500,48,WAVE,900,'center',w);
  const f=seg(t,8.4,8.8);if(f>0){X.save();X.globalAlpha*=f;rr(560,720,360,420,24);X.fillStyle='rgba(255,255,255,.06)';X.fill();X.restore();const d=fieldArrow(740,930,300,t,22,f);
    txt(d>0?'+':'−',740,d>0?760:1100,70,d>0?RED:WAVE,900,'center',f);txt(d>0?'−':'+',740,d>0?1100:760,70,d>0?WAVE:RED,900,'center',f);stroked(T('ينقلب!','Flips!'),740,1240,56,SP,'center',f,9)}
  X.restore()}
function S3(t){ // water molecule has + and − ends; it twists with each flip 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('جزيء الماء','Water molecule'),WAVE,1);
  const sg=seg(t,12.6,13.2),tw=seg(t,14.6,15.0);
  let rot=0;if(tw>0){const d=Math.sin(t*9)>=0?1:-1;rot=lerp(rot,d>0?0:Math.PI,eio(cl((Math.abs(Math.sin(t*9)))*3)));fieldArrow(900,820,320,t,9,tw)}
  h2o(500,820,2.3,rot+Math.sin(t*2)*.08*(1-tw),eo(seg(t,10.6,11.1)),sg);
  if(sg>0){txt(T('سالب','Negative'),T(260,260),620,40,WAVE,900,'center',sg*(1-tw));txt(T('موجب','Positive'),T(260,260),1060,40,RED,900,'center',sg*(1-tw))}
  if(tw>0)stroked(T('يلف معه!','It twists!'),500,1250,58,SP,'center',tw,9);
  X.restore()}
function S4(t){ // billions of twists rub, friction = heat 16.8–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الاحتكاك','Friction'),HEAT,1);
  const h=seg(t,18.8,21.0);glow(540,800,420,`rgba(255,106,61,${.45*h})`,1);
  for(let i=0;i<14;i++){const x=200+(i%5)*150+(Math.floor(i/5)%2)*70,y=560+Math.floor(i/5)*230;h2o(x+Math.sin(t*30+i)*6*(1+h*2),y+Math.cos(t*27+i)*6*(1+h*2),.8,Math.sin(t*40+i*1.7)*1.3,1)}
  for(let i=0;i<8;i++){const f=(t*.7+i/8)%1;X.save();X.globalAlpha*=h*(1-f);X.beginPath();X.arc(200+i*95,lerp(1080,520,f),10,0,7);rfill(HEAT,200+i*95,lerp(1080,520,f),10);X.restore()}
  thermo(940,980,lerp(.2,.95,h),HEAT,seg(t,18.8,19.2));
  const l=seg(t,21.0,21.4);if(l>0)stroked(T('حرارة!','Heat!'),540,1250,64,HEAT,'center',l,10);
  X.restore()}
function S5(t){ // dry plate stays cooler; ice heats slowly 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  const p=1-seg(t,24.9,25.3);
  if(p>0){X.save();X.globalAlpha*=p;chip(T('الصحن','The plate'),ICE,1);
    X.save();X.translate(540,820);X.beginPath();X.ellipse(0,40,320,70,0,0,7);vfill(PLATE,-30,110);X.beginPath();X.ellipse(0,20,230,44,0,0,7);X.fillStyle=shade(PLATE,-.08);X.fill();X.restore();
    glow(540,700,220,'rgba(255,106,61,.4)',1);X.beginPath();X.ellipse(540,800,150,30,0,0,7);X.fillStyle=SOUP;X.fill();
    txt(T('الأكل: حار','Food: hot'),540,560,46,HEAT,900,'center',seg(t,23.2,23.6));txt(T('الصحن: ما فيه ماء','Plate: no water'),540,1010,46,ICE,900,'center',seg(t,23.6,24.0));X.restore()}
  const c=seg(t,25.0,25.4);if(c>0){X.save();X.globalAlpha*=c;chip(T('الثلج','Ice'),ICE,1);rr(300,580,480,480,40);vfill(ICE,580,1060);X.globalAlpha*=.9;
    for(let i=0;i<3;i++)for(let j=0;j<3;j++){h2o(390+i*150,680+j*150,.6,(i+j)%2?Math.PI:0,1)}
    X.strokeStyle='rgba(30,60,90,.5)';X.lineWidth=4;for(let i=0;i<3;i++){X.beginPath();X.moveTo(390,680+i*150);X.lineTo(690,680+i*150);X.stroke();X.beginPath();X.moveTo(390+i*150,680);X.lineTo(390+i*150,980);X.stroke()}
    X.restore();stroked(T('مقفّلة!','Locked!'),540,1200,56,ICE,'center',seg(t,25.6,26.0),9)}
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  oven(540,760,.9,t,1,1);for(let i=0;i<4;i++)h2o(260+i*190,460,.6,Math.sin(t*40+i)*1.2,1);
  stroked(T('ماء يرقص!','Dancing water!'),540,1110,T(76,70),SP,'center',seg(t,27.1,27.5),12);
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1270);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1272,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);oven(540,820,1,1,1,1);for(let i=0;i<4;i++)h2o(260+i*190,1180,.65,i*.8,1);stroked(T('رقصة الماء','Water dance'),540,380,T(110,96),SP,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
