/* Episode: لماذا تسخن السيارة السوداء أكثر؟ (white reflects most light; black absorbs ~95%; absorbed light becomes heat). Design time 0..30. */
const SUN='#FFD23F',RAY='#FFE45C',HOT='#FF6A1F',COOL='#4FB3FF',BLK='#1A1D24',WHT='#EEF2F8';
window.HIGHLIGHT=[['الشمس',SUN],['ضوء',RAY],['الضوء',RAY],['طاقة',SUN],['يرتد',COOL],['يمتص',HOT],['يُمتص',HOT],['الممتص',HOT],['الأبيض',WHT],['أبيض',WHT],['الأسود',MU],['السوداء',MU],['حرارة',HOT],['تسخن',HOT],['تحرق',RED],['يدك',RED],['٩٥٪',HOT],['فاتحة',WHT],['اللون',SP],
 ['sun',SUN],['sunlight',RAY],['light',RAY],['energy',SUN],['bounces',COOL],['soaks',HOT],['absorbs',HOT],['absorbed',HOT],['white',WHT],['black',MU],['heat',HOT],['hot',HOT],['burns',RED],['hand',RED],['95%',HOT],['Color',SP]];

function sun(x,y,s,t,a=1){if(a<=0)return;glow(x,y,170*s,'rgba(255,210,63,.55)',a);X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(t*.3);
  X.strokeStyle=SUN;X.lineWidth=10*s;X.lineCap='round';for(let i=0;i<10;i++){const an=i*Math.PI/5;X.beginPath();X.moveTo(Math.cos(an)*78*s,Math.sin(an)*78*s);X.lineTo(Math.cos(an)*108*s,Math.sin(an)*108*s);X.stroke()}
  X.beginPath();X.arc(0,0,62*s,0,7);X.fillStyle=SUN;X.fill();X.restore()}
function car(x,y,s,col,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);
  X.beginPath();X.moveTo(-95,-55);X.quadraticCurveTo(-70,-120,-20,-122);X.lineTo(45,-122);X.quadraticCurveTo(85,-118,110,-55);X.closePath();X.fillStyle=col;X.fill();
  X.beginPath();X.moveTo(-72,-60);X.quadraticCurveTo(-58,-104,-22,-106);X.lineTo(6,-106);X.lineTo(6,-60);X.closePath();X.moveTo(18,-60);X.lineTo(18,-106);X.lineTo(42,-106);X.quadraticCurveTo(76,-102,92,-60);X.closePath();X.fillStyle='rgba(140,190,230,.55)';X.fill();
  rr(-170,-62,340,86,30);X.fillStyle=col;X.fill();X.lineWidth=4;X.strokeStyle='rgba(255,255,255,.35)';X.stroke();
  [-100,100].forEach(v=>{X.beginPath();X.arc(v,26,38,0,7);X.fillStyle='#0b0e14';X.fill();X.beginPath();X.arc(v,26,16,0,7);X.fillStyle='#8792a6';X.fill()});
  rr(142,-40,24,16,6);X.fillStyle=SP;X.fill();X.restore()}
function thermo(x,y,s,lvl,col,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);
  rr(-22,-170,44,200,22);X.fillStyle='rgba(255,255,255,.14)';X.fill();X.lineWidth=4;X.strokeStyle=WH;X.stroke();
  X.beginPath();X.arc(0,52,40,0,7);X.fillStyle=col;X.fill();X.strokeStyle=WH;X.stroke();
  const h=lvl*170;rr(-11,30-h,22,h+10,11);X.fillStyle=col;X.fill();X.restore()}
function heatWaves(x,y,w,t,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.strokeStyle=HOT;X.lineWidth=7;X.lineCap='round';
  for(let i=0;i<3;i++){const ph=(t*.9+i/3)%1;const yy=y-ph*120;X.globalAlpha=a*(1-ph);X.beginPath();for(let k=0;k<=20;k++){const xx=x-w/2+w*k/20;const v=yy+Math.sin(k*.9+t*6)*10;k?X.lineTo(xx,v):X.moveTo(xx,v)}X.stroke()}X.restore()}
function ray(x1,y1,x2,y2,f,col=RAY,a=1){ // ray grows from (x1,y1) toward (x2,y2) with progress f
  if(a<=0||f<=0)return;arrow(x1,y1,lerp(x1,x2,f),lerp(y1,y2,f),col,9,a)}
function hand(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.fillStyle='#E9B48A';
  rr(-40,-10,80,90,26);X.fill();for(let i=0;i<4;i++){rr(-38+i*20,-70,17,70,9);X.fill()}rr(36,0,18,50,9);X.fill();X.restore()}
function panel(x,y,col,lab,labcol,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;rr(x-170,y,340,70,16);X.fillStyle=col;X.fill();X.lineWidth=4;X.strokeStyle='rgba(255,255,255,.4)';X.stroke();X.restore();
  txt(lab,x,y+120,46,labcol,900,'center',a)}

function S1(t){ // hook 0–4.2: two cars, same sun, one burns
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  sun(540,420,1,t,eo(seg(t,0,.5)));
  const ci=eo(seg(t,.1,.6));const L=T(780,300),R=T(300,780);
  car(L,900,1.25,WHT,ci);car(R,900,1.25,BLK,ci);
  for(let i=0;i<2;i++){ray(500+i*80,520,L+(i?40:-40),780,seg(t,.5,1.1),RAY,ci);ray(500+i*80,520,R+(i?40:-40),780,seg(t,.5,1.1),RAY,ci)}
  const h=seg(t,1.7,2.1);if(h>0){hand(R,1090+lerp(60,0,eo(h)),1.3,h);heatWaves(R,800,220,t,h);burst(R,830,22,h*(.6+.4*Math.sin(t*10)));
    stroked(T('آخ!','Ouch!'),R,1268,70,RED,'center',h,10)}
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(540,700);X.scale(q*(1+.06*Math.sin(t*8)),q);stroked('?',0,0,150,SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // light is energy; bounce or soak 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • الضوء طاقة','1 • Light is energy'),SUN,1);
  sun(540,560,1.1,t,eo(seg(t,4.4,4.9)));
  const e=seg(t,4.9,5.4);if(e>0){bolt(540,560,1.0,'#C8860A',e)}
  const s=eo(seg(t,6.0,6.5));X.save();X.globalAlpha*=s;rr(190,1080,700,40,14);X.fillStyle='#5B6B85';X.fill();X.restore();txt(T('سطح','Surface'),540,1180,40,MU,900,'center',s);
  // incoming rays, then split at 8.0
  for(let i=0;i<3;i++){const f=((t*.7)+i/3)%1;if(s>0){const sx=420+i*120;const px=lerp(sx,sx+30,1);const ph=f;X.save();X.globalAlpha*=s;
      if(ph<.5){const k=ph/.5;X.beginPath();X.arc(lerp(sx,px,k),lerp(700,1075,k),12,0,7);X.fillStyle=RAY;X.fill()}X.restore()}}
  const sp=seg(t,8.0,8.5);if(sp>0){const ba=sp*(.7+.3*Math.sin(t*6));
    arrow(T(640,440),1060,T(820,260),760,COOL,10,ba);txt(T('يرتد','Bounces'),T(830,250),710,46,COOL,900,'center',sp);
    const sk=seg(t,9.0,9.4);arrow(T(440,640),900,T(440,640),1060,HOT,10,sk);glow(T(440,640),1100,90,'rgba(255,106,31,.7)',sk*(.6+.4*Math.sin(t*7)));
    txt(T('يُمتص','Soaks in'),T(300,780),980,46,HOT,900,'center',sk)}
  X.restore()}
function S3(t){ // white reflects; black absorbs ~95% 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • أبيض أم أسود؟','2 • White or black?'),WH,1);
  const W1=T(720,330),B1=T(330,720);
  const wa=eo(seg(t,10.6,11.1));panel(W1,860,WHT,T('أبيض','White'),WHT,wa);
  for(let i=0;i<4;i++){const f=((t*.8)+i/4)%1;if(wa>0){const x0=W1-120+i*70;
      if(f<.5){const k=f/.5;X.save();X.globalAlpha*=wa;X.beginPath();X.arc(x0+k*30,lerp(450,855,k),11,0,7);X.fillStyle=RAY;X.fill();X.restore()}
      else{const k=(f-.5)/.5;X.save();X.globalAlpha*=wa*(1-k*.5);X.beginPath();X.arc(x0+30+k*30,lerp(855,450,k),11,0,7);X.fillStyle=RAY;X.fill();X.restore()}}}
  const ba=eo(seg(t,14.4,14.9));panel(B1,860,BLK,T('أسود','Black'),MU,ba);
  for(let i=0;i<4;i++){const f=((t*.8)+i/4)%1;if(ba>0){const x0=B1-120+i*70;
      if(f<.5){const k=f/.5;X.save();X.globalAlpha*=ba;X.beginPath();X.arc(x0+k*30,lerp(450,855,k),11,0,7);X.fillStyle=RAY;X.fill();X.restore()}
      else{glow(x0+30,880,40,'rgba(255,106,31,.8)',ba*(1-(f-.5)/.5))}}}
  const n=Math.round(lerp(0,95,eo(seg(t,15.0,16.2))));
  if(ba>0)stroked(T(AR(n)+'٪',n+'%'),B1,1110,110,HOT,'center',ba,12);
  const wp=seg(t,12.6,13.0);if(wp>0)stroked(T('يعكس','Reflects'),W1,1110,70,COOL,'center',wp,10);
  X.restore()}
function S4(t){ // absorbed light -> heat, thermometers 16.8–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • ضوء ← حرارة','3 • Light → heat'),HOT,1);
  const L=T(780,300),R=T(300,780);
  car(L,820,1.15,WHT,1);car(R,820,1.15,BLK,1);
  const hz=seg(t,18.8,19.4);heatWaves(R,700,230,t,hz);glow(R,780,200,'rgba(255,106,31,.5)',hz*(.7+.3*Math.sin(t*5)));
  const up=eio(seg(t,19.0,22.0));
  thermo(L,1130,.85,lerp(.25,.45,up),COOL,1);thermo(R,1130,.85,lerp(.25,.92,up),HOT,1);
  const w=seg(t,21.6,22.0);if(w>0){stroked(T('أسخن!','Hotter!'),R,540,76,HOT,'center',w,10)}
  X.restore()}
function S5(t){ // white clothes, light-coloured houses 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • في حياتنا','4 • In real life'),SUN,1);
  sun(540,480,.8,t,1);
  const s1=eo(seg(t,23.2,23.7));const PX=T(720,330),HX=T(330,720);
  if(s1>0){X.save();X.globalAlpha*=s1;X.translate(PX,880);X.fillStyle=WHT;X.beginPath();X.arc(0,-170,48,0,7);X.fillStyle='#E9B48A';X.fill();
    X.beginPath();X.moveTo(-90,-110);X.lineTo(90,-110);X.lineTo(120,220);X.lineTo(-120,220);X.closePath();X.fillStyle=WHT;X.fill();X.restore();
    arrow(PX+30,600,PX+150,450,COOL,8,s1*(.6+.4*Math.sin(t*6)))}
  const s2=eo(seg(t,25.0,25.5));if(s2>0){X.save();X.globalAlpha*=s2;X.translate(HX,880);rr(-150,-60,300,280,10);X.fillStyle='#F3E9D2';X.fill();
    X.beginPath();X.moveTo(-180,-60);X.lineTo(0,-190);X.lineTo(180,-60);X.closePath();X.fillStyle='#E7DCC2';X.fill();rr(-35,110,70,110,8);X.fillStyle='#8C6A4A';X.fill();
    rr(-115,10,60,60,6);rr(55,10,60,60,6);X.fillStyle='rgba(120,170,220,.8)';X.fill();X.restore();
    arrow(HX-30,640,HX-150,470,COOL,8,s2*(.6+.4*Math.sin(t*6)))}
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);
  const L=T(780,300),R=T(300,780);
  car(L,780,1.0,WHT,1);car(R,780,1.0,BLK,1);thermo(L,1080,.7,.4,COOL,1);thermo(R,1080,.7,.92,HOT,1);heatWaves(R,660,200,t,1);
  stroked(T('اللون يقرر!','Color decides!'),540,500,T(96,84),SP,'center',seg(t,27.1,27.5),12);
  const f=back(seg(t,28.6,29.0));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1230);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1232,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);sun(540,560,1,1,1);const L=T(780,300),R=T(300,780);car(L,960,1.25,WHT,1);car(R,960,1.25,BLK,1);
  heatWaves(R,830,230,1.3,1);glow(R,900,200,'rgba(255,106,31,.5)',1);
  stroked(T('أيهما يحرق؟','Which one burns?'),540,340,T(110,90),HOT,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
