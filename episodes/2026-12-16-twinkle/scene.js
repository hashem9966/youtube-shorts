/* Episode: ليش تتلألأ النجوم والكواكب لا؟ (stars are so far that they are point sources; their light passes through turbulent layers of warmer and cooler air that refract it slightly in shifting directions, so the point jumps and flickers (scintillation, twinkling); planets are near enough to show a small disc, made of many points whose flicker averages out, so they look steady. NASA; Britannica: scintillation). Design time 0..30. */
const STARC='#FFF6C8',PLAN='#FF9F6B',WARMA='rgba(255,138,31,.22)',COOLA='rgba(63,169,245,.22)',RAY='#FFE45C',EYEC='#E9B48A';
window.HIGHLIGHT=[['النجمة',STARC],['ترتعش',SP],['الكوكب',PLAN],['ثابت',D],['بعيدة',MU],['نقطة',RAY],['ضوء',RAY],['الضوء',RAY],['طبقات',SP],['هوا',SP],['حارة',FL],['وباردة',D],['الموج',SP],['تميل',SP],['تهتز',SP],['تلألؤ',STARC],['قريب',PLAN],['قرص',PLAN],['هوانا',SP],
 ['star',STARC],['stars',STARC],['flickers',SP],['planet',PLAN],['still',D],['far',MU],['dot',RAY],['light',RAY],['layers',SP],['air',SP],['warm',FL],['cold',D],['waves',SP],['bends',SP],['shakes',SP],['twinkling',STARC],['close',PLAN],['disc',PLAN],['steady',D],['Our',SP]];

function starfield(n,a=1,t=0){if(a<=0)return;for(let i=0;i<n;i++){X.save();X.globalAlpha*=a*(.3+.7*Math.abs(Math.sin(t*1.5+i*1.3)));X.fillStyle='#E8F6FF';X.beginPath();X.arc(110+rnd(i+3)*860,330+rnd(i+17)*950,1.5+rnd(i)*2.5,0,7);X.fill();X.restore()}}
function twStar(x,y,r,t,a=1,k=1){if(a<=0)return;const f=.55+.45*Math.sin(t*23)*Math.sin(t*7.3+1)*k+(1-k)*.45,jx=k*Math.sin(t*31)*6,jy=k*Math.cos(t*27)*6;glow(x+jx,y+jy,r*4*f,'rgba(255,246,200,.9)',a);
  X.save();X.globalAlpha*=a;X.translate(x+jx,y+jy);X.fillStyle=STARC;X.beginPath();for(let i=0;i<8;i++){const an=i/8*6.283,rr2=i%2?r*.35*f:r*f;X.lineTo(Math.cos(an)*rr2,Math.sin(an)*rr2)}X.closePath();X.fill();X.restore()}
function planet(x,y,r,a=1){if(a<=0)return;glow(x,y,r*3,'rgba(255,159,107,.5)',a*.7);X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,r,0,7);rfill(PLAN,x,y,r);X.restore()}
function eye(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.beginPath();X.moveTo(-90,0);X.quadraticCurveTo(0,-70,90,0);X.quadraticCurveTo(0,70,-90,0);X.closePath();X.fillStyle='#F4F7FB';X.fill();X.beginPath();X.arc(0,0,34,0,7);rfill('#3B6EA5',0,0,34);X.beginPath();X.arc(0,0,14,0,7);X.fillStyle='#0B1020';X.fill();X.restore()}
function airLayers(y0,y1,t,a=1){if(a<=0)return;const n=6,h=(y1-y0)/n;for(let i=0;i<n;i++){X.save();X.globalAlpha*=a;X.fillStyle=i%2?WARMA:COOLA;X.beginPath();X.moveTo(90,y0+i*h);for(let x=90;x<=990;x+=20)X.lineTo(x,y0+i*h+Math.sin(x*.012+t*(1.4+i*.3)+i)*14);X.lineTo(990,y0+(i+1)*h);for(let x=990;x>=90;x-=20)X.lineTo(x,y0+(i+1)*h+Math.sin(x*.012+t*(1.4+i*.3)+i+1)*14);X.closePath();X.fill();X.restore()}}
function bentRay(x0,y0,x1,y1,t,n,amp,a=1,col=RAY,w=6){if(a<=0)return;X.save();X.globalAlpha*=a;X.strokeStyle=col;X.lineWidth=w;X.lineJoin='round';X.beginPath();X.moveTo(x0,y0);for(let i=1;i<=n;i++){const f=i/n;X.lineTo(lerp(x0,x1,f)+(i<n?Math.sin(t*9+i*2.1)*amp:0),lerp(y0,y1,f))}X.stroke();X.restore()}

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  starfield(70,1,t);const sx=T(760,320),px=T(320,760);twStar(sx,700,40,t,eo(seg(t,.1,.5)));txt(T('نجمة','Star'),sx,820,44,STARC,900,'center',seg(t,.3,.7));
  const p=seg(t,1.4,1.8);planet(px,700,30,p);if(p>0)txt(T('كوكب','Planet'),px,820,44,PLAN,900,'center',p);
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(540,1050);X.scale(q*(1+.06*Math.sin(t*8)),q);stroked('?',0,0,150,SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // a star is so far it reaches us as a tiny dot, a thin thread of light 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • نقطة ضوء','1 • A dot of light'),RAY,1);starfield(50,.7,t);
  const z=eio(seg(t,4.4,6.0));twStar(540,lerp(700,470,z),lerp(60,10,z),t,1,0);eye(540,1160,1.1,1);
  const r=seg(t,6.4,7.0);if(r>0){bentRay(540,470,540,1120,t,2,0,r,RAY,4);txt(T('بعيدة مرّة','So far away'),T(800,280),480,44,MU,900,'center',r)}
  const th=seg(t,8.4,8.8);if(th>0)txt(T('خيط ضوء رفيع','A thin thread'),T(800,280),800,46,RAY,900,'center',th);
  X.restore()}
function S3(t){ // crosses moving layers of warm and cold air, like waves 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • طبقات الهوا','2 • Layers of air'),SP,1);starfield(30,.5,t);
  twStar(540,450,12,t,1,0);airLayers(560,1080,t,seg(t,10.6,11.4));eye(540,1180,1,1);bentRay(540,460,540,1140,t,2,0,1,RAY,4);
  const l=seg(t,14.6,15.0);if(l>0){txt(T('حار','Warm'),T(880,200),700,40,FL,900,'center',l);txt(T('بارد','Cold'),T(880,200),790,40,D,900,'center',l)}
  X.restore()}
function S4(t){ // each layer bends the light; the dot shakes and flickers: twinkling 17.0–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • ينحني ويهتز','3 • Bent & shaken'),SP,1);starfield(30,.5,t);
  twStar(540,450,12,t,1,0);airLayers(560,1080,t,1);eye(540,1180,1,1);const b=seg(t,17.2,17.8);bentRay(540,460,540,1140,t,7,lerp(0,40,b),1,RAY,5);
  const s=seg(t,18.8,19.2);if(s>0)twStar(T(820,260),1180,24,t,s,1);
  const w=seg(t,20.8,21.2);if(w>0)stroked(T('تلألؤ!','Twinkle!'),T(820,260),1060,64,STARC,'center',w,10);
  X.restore()}
function S5(t){ // a planet is close: a disc, not a dot, so it is steady 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • الكوكب','4 • The planet'),PLAN,1);starfield(30,.5,t);
  planet(540,460,46,1);airLayers(560,1080,t,1);eye(540,1180,1,1);
  const k=seg(t,23.2,24.0);for(let i=-3;i<=3;i++)bentRay(540+i*14,470,540+i*4,1140,t+i,6,18,k*.6,PLAN,3);
  const d=seg(t,25.0,25.4);if(d>0){planet(T(820,260),1180,26,d);stroked(T('ثابت!','Steady!'),T(820,260),1060,64,D,'center',d,10)}
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);starfield(70,1,t);twStar(T(760,320),800,38,t,1);planet(T(320,760),800,28,1);
  stroked(T('السبب هوانا!','It\'s our air!'),540,520,T(88,84),SP,'center',seg(t,27.1,27.5),12);
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1200);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1202,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);starfield(70,1,1.3);twStar(T(760,320),820,50,1.3,1);planet(T(320,760),820,34,1);stroked(T('ليش ترتعش؟','Why the flicker?'),540,420,T(120,96),STARC,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
