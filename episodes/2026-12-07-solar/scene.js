/* Episode: كيف تحوّل الألواح الشمسية الضوء إلى كهرباء؟ (photons hit silicon, free electrons; two layers with an electric field push them one way; they flow through wires = electricity; no moving parts, no fuel). Design time 0..30. */
const SUNC='#FFD23F',PHO='#FFE45C',PANEL='#1E4FA8',SIL='#7F8EA8',ELE='#4FB3FF',NL='#3F6FD8',PL='#C0504D',WIRE='#C9D3E2';
window.HIGHLIGHT=[['اللوح',PANEL],['الشمسي',SUNC],['كهرباء',ELE],['الكهرباء',ELE],['يتحرك',RED],['الشمس',SUNC],['طاقة',PHO],['الفوتونات',PHO],['الفوتون',PHO],['السيليكون',SIL],['إلكترونات',ELE],['الإلكترونات',ELE],['يحررها',SP],['طبقتان',NL],['حقل',SP],['السلك',WIRE],['بيتك',G],['ضوء',PHO],['محرك',RED],['وقود',RED],
 ['panel',PANEL],['solar',SUNC],['electricity',ELE],['moving',RED],['Sunlight',SUNC],['energy',PHO],['photons',PHO],['photon',PHO],['silicon',SIL],['electrons',ELE],['frees',SP],['layers',NL],['field',SP],['wires',WIRE],['home',G],['light',PHO],['engine',RED],['fuel',RED]];

function sun(x,y,s,t,a=1){if(a<=0)return;glow(x,y,150*s,'rgba(255,210,63,.55)',a);X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(t*.3);X.strokeStyle=SUNC;X.lineWidth=9*s;X.lineCap='round';
  for(let i=0;i<10;i++){const an=i*Math.PI/5;X.beginPath();X.moveTo(Math.cos(an)*72*s,Math.sin(an)*72*s);X.lineTo(Math.cos(an)*98*s,Math.sin(an)*98*s);X.stroke()}X.beginPath();X.arc(0,0,56*s,0,7);X.fillStyle=SUNC;X.fill();X.restore()}
function panel(x,y,w,h,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.transform(1,0,-.25,1,0,0);rr(-w/2,-h/2,w,h,10);X.fillStyle=PANEL;X.fill();X.lineWidth=6;X.strokeStyle='#C9D3E2';X.stroke();
  X.strokeStyle='rgba(255,255,255,.35)';X.lineWidth=3;for(let i=1;i<6;i++){X.beginPath();X.moveTo(-w/2+i*w/6,-h/2);X.lineTo(-w/2+i*w/6,h/2);X.stroke()}for(let j=1;j<3;j++){X.beginPath();X.moveTo(-w/2,-h/2+j*h/3);X.lineTo(w/2,-h/2+j*h/3);X.stroke()}X.restore();
  X.save();X.globalAlpha*=a;X.fillStyle='#9AA6B8';X.fillRect(x-10,y+h/2,20,120);X.restore()}
function photon(x,y,a=1,r=12){if(a<=0)return;glow(x,y,r*2.4,'rgba(255,228,92,.7)',a);X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,r,0,7);X.fillStyle=PHO;X.fill();X.restore()}
function electron(x,y,a=1,r=11){if(a<=0)return;glow(x,y,r*2,'rgba(79,179,255,.7)',a);X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,r,0,7);X.fillStyle=ELE;X.fill();X.restore();txt('−',x,y-1,20,'#0B1020',900,'center',a)}
function lattice(a=1,t=0,freed=0){if(a<=0)return;for(let i=0;i<6;i++)for(let j=0;j<5;j++){const x=220+i*128,y=620+j*120;X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,30,0,7);X.fillStyle=SIL;X.fill();X.restore();
    const k=i*5+j;const fr=freed>0&&k%3===0;if(!fr){const an=t*2+k;electron(x+Math.cos(an)*46,y+Math.sin(an)*46,a,9)}else{const f=Math.min(1,freed);electron(x+Math.cos(k)*46+f*(rnd(k)-.5)*300,y-f*(120+rnd(k+3)*200),a*(1-f*.3),9)}}}
function house(x,y,s,lit,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.fillStyle='#F3E9D2';rr(-120,-100,240,200,8);X.fill();X.fillStyle='#C8693A';X.beginPath();X.moveTo(-150,-100);X.lineTo(0,-210);X.lineTo(150,-100);X.closePath();X.fill();
  X.fillStyle=lit>0?`rgba(255,228,92,${.4+.6*lit})`:'#2B3550';rr(-80,-50,60,60,6);X.fill();rr(20,-50,60,60,6);X.fill();X.fillStyle='#8C6A4A';rr(-25,30,50,70,6);X.fill();X.restore();if(lit>0)glow(x,y-20*s,160*s,'rgba(255,228,92,.45)',lit*a)}

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  sun(T(820,260),450,.9,t,eo(seg(t,0,.4)));panel(540,850,560,300,eo(seg(t,.2,.7)));
  for(let i=0;i<6;i++){const ph=(t*.9+i/6)%1;photon(lerp(T(800,280),420+i*50,ph),lerp(500,820,ph),seg(t,.5,.8))}
  const x=seg(t,1.6,2.0);if(x>0){txt(T('بلا أجزاء متحركة','0 moving parts'),540,1170,52,D,900,'center',x)}
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(T(260,820),560);X.scale(q*(1+.06*Math.sin(t*8)),q);stroked('?',0,0,150,SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // sunlight = photons raining down 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • حبات الضوء','1 • Light packets'),PHO,1);
  sun(540,520,1,t,eo(seg(t,4.4,4.8)));
  const p=seg(t,6.4,6.8);if(p>0){photon(540,760,1,40*back(p));txt(T('فوتون','Photon'),540,850,48,PHO,900,'center',p)}
  const r=seg(t,8.4,8.8);panel(540,1100,600,180,r);for(let i=0;i<14;i++){const ph=(t*1.1+rnd(i))%1;photon(260+rnd(i+3)*560,lerp(620,1060,ph),r*(1-ph*.2),9)}
  X.restore()}
function S3(t){ // silicon lattice; photon frees electrons 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • داخل السيليكون','2 • Inside the silicon'),SIL,1);
  const fr=eio(seg(t,14.8,16.4));lattice(eo(seg(t,10.6,11.2)),t,fr);
  const e=seg(t,12.6,13.0);if(e>0)txt(T('إلكترونات مربوطة','Bound electrons'),540,1230,48,ELE,900,'center',e*(1-seg(t,14.6,14.8)));
  const h=seg(t,14.4,14.8);if(h>0){for(let i=0;i<4;i++){const ph=Math.min(1,(t-14.4)*1.5+i*.1);photon(lerp(300+i*150,348+i*130,ph),lerp(420,600,ph),h*(1-seg(t,15.0,15.4)))}stroked(T('تحرّرت!','Free!'),540,1230,64,SP,'center',seg(t,15.0,15.4),10)}
  X.restore()}
function S4(t){ // two layers + electric field push electrons one way 17.0–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • طبقتان','3 • Two layers'),NL,1);
  const l=eo(seg(t,17.0,17.6));X.save();X.globalAlpha*=l;rr(190,520,700,260,20);X.fillStyle=NL;X.fill();rr(190,800,700,260,20);X.fillStyle=PL;X.fill();X.restore();
  txt(T('طبقة ١','Layer 1'),T(800,280),560,40,WH,900,'center',l);txt(T('طبقة ٢','Layer 2'),T(800,280),1020,40,WH,900,'center',l);
  const f=seg(t,18.8,19.2);if(f>0){X.save();X.globalAlpha*=f*(.5+.5*Math.sin(t*6));X.fillStyle=SP;X.fillRect(190,780,700,20);X.restore();for(let i=0;i<5;i++)arrow(260+i*140,900,260+i*140,840,SP,8,f);txt(T('حقل كهربائي','Electric field'),540,1110,46,SP,900,'center',f)}
  const p=seg(t,20.8,21.2);if(p>0){for(let i=0;i<8;i++){const ph=(t*.9+i/8)%1;electron(240+i*85,lerp(960,560,ph),p)}}
  X.restore()}
function S5(t){ // flow through wires to your home 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • إلى بيتك','4 • To your home'),G,1);
  sun(T(840,240),440,.7,t,1);const PX=T(720,360),HX=T(330,750);panel(PX,700,380,220,1);
  const W=[[PX,820],[PX,1100],[HX,1100],[HX,980]];X.save();X.strokeStyle=WIRE;X.lineWidth=10;X.lineJoin='round';X.beginPath();W.forEach((p,i)=>i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]));X.stroke();X.restore();
  const on=seg(t,23.4,23.8);for(let i=0;i<8;i++){const f=(t*.5+i/8)%1;let x,y;const L1=280,L2=Math.abs(HX-PX),L3=120,T3=L1+L2+L3;let d=f*T3;
    if(d<L1){x=PX;y=820+d}else if(d<L1+L2){x=lerp(PX,HX,(d-L1)/L2);y=1100}else{x=HX;y=1100-(d-L1-L2)}electron(x,y,on,10)}
  house(HX,900,.7,seg(t,25.0,25.4),1);
  const e=seg(t,25.2,25.6);if(e>0)stroked(T('كهرباء!','Electricity!'),HX,700,64,ELE,'center',e,10);
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);
  sun(540,540,.8,t,1);panel(540,860,520,260,1);for(let i=0;i<6;i++){const ph=(t*.9+i/6)%1;photon(lerp(540,360+i*70,ph),lerp(600,830,ph),1)}
  stroked(T('فقط ضوء!','Just light!'),540,1150,T(84,80),PHO,'center',seg(t,27.1,27.5),12);
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1250);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1252,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);sun(T(820,260),480,1,1,1);panel(540,880,580,320,1);for(let i=0;i<6;i++)photon(lerp(T(800,280),420+i*50,.5+i*.06),lerp(520,840,.5+i*.06),1);stroked(T('بلا محرك!','No engine!'),540,330,T(116,100),PHO,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
