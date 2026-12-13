/* Episode: كيف يحفظ الترمس الحرارة؟ (heat moves by conduction (touch), convection (moving air/liquid) and radiation; a vacuum flask has two walls with a vacuum between them, which stops conduction and convection, and silvered/shiny walls reflect radiant heat back; the stopper stops air escaping. Britannica: vacuum bottle / Dewar flask). Design time 0..30. */
const STEEL='#C9D3E2',COF='#7A4A2A',HOT='#FF6A3D',VAC='#0B1020',MIR='#E8F6FF',AIRC='#8FD3FF',TEA='#C8742E';
window.HIGHLIGHT=[['الحرارة',HOT],['ثلاث',SP],['الترمس',STEEL],['يسكرها',D],['سكرها',D],['اللمس',HOT],['ملعقة',STEEL],['الهوا',AIRC],['هوا',AIRC],['لفوق',AIRC],['جدارين',STEEL],['فراغ',SP],['تعبر',RED],['الإشعاع',HOT],['اللامعة',MIR],['وترجعه',MIR],
 ['Heat',HOT],['heat',HOT],['3',SP],['thermos',STEEL],['blocks',D],['blocked',D],['touch',HOT],['spoon',STEEL],['air',AIRC],['rises',AIRC],['walls',STEEL],['empty',SP],['rays',HOT],['shiny',MIR]];

function thermos(x,y,s,t,a=1,cut=0,steam=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);
  groundShadow(0,330,170,1);X.beginPath();X.rect(-130,-230,260,550);vfill(STEEL,-230,320);
  if(cut>0){X.save();X.globalAlpha*=cut;X.beginPath();X.rect(-110,-200,220,500);X.fillStyle=VAC;X.fill();for(let i=0;i<14;i++){X.fillStyle='rgba(255,255,255,.4)';X.beginPath();X.arc(-100+rnd(i+3)*200,-190+rnd(i+9)*480,2,0,7);X.fill()}
    X.beginPath();X.rect(-80,-180,160,460);vfill(MIR,-180,280);X.beginPath();X.rect(-66,-120,132,386);vfill(COF,-120,266);txt(T('فراغ','Vacuum'),-95,40,26,SP,900,'center',1);X.restore()}
  X.beginPath();X.rect(-110,-300,220,80);vfill('#3B4A66',-300,-220);X.beginPath();X.rect(-70,-330,140,40);vfill('#2B3550',-330,-290);shine(-80,-120,16,140,1);X.restore();
  if(steam>0){for(let i=0;i<3;i++){const f=(t*.5+i/3)%1;X.save();X.globalAlpha*=a*steam*(1-f)*.6;X.strokeStyle='#fff';X.lineWidth=8;X.lineCap='round';X.beginPath();for(let k=0;k<6;k++){const yy=y-340*s-k*20-f*120,xx=x+(i-1)*40+Math.sin(k+t*3+i)*14;k?X.lineTo(xx,yy):X.moveTo(xx,yy)}X.stroke();X.restore()}}}
function cupTea(x,y,s,t,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);groundShadow(0,130,200,1);X.beginPath();X.moveTo(-150,-100);X.lineTo(150,-100);X.quadraticCurveTo(140,120,0,125);X.quadraticCurveTo(-140,120,-150,-100);X.closePath();vfill('#F4F7FB',-100,125);
  X.beginPath();X.ellipse(0,-100,150,26,0,0,7);X.fillStyle=TEA;X.fill();X.lineWidth=14;X.strokeStyle='#E8EEF6';X.beginPath();X.arc(170,0,50,-1.2,1.2);X.stroke();X.restore()}
function spoon(x,y,s,heat,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(-.5);X.scale(s,s);const g=X.createLinearGradient(0,60,0,-300);g.addColorStop(0,HOT);g.addColorStop(Math.max(.01,heat),HOT);g.addColorStop(Math.min(.99,heat+.15),STEEL);g.addColorStop(1,STEEL);X.fillStyle=g;X.beginPath();X.rect(-10,-300,20,340);X.fill();X.beginPath();X.ellipse(0,60,34,50,0,0,7);X.fillStyle=HOT;X.fill();X.restore()}
function blockArrow(x0,y0,x1,y1,k,stop,a){if(a<=0)return;const xe=lerp(x0,x1,Math.min(k,stop)),ye=lerp(y0,y1,Math.min(k,stop));arrow(x0,y0,xe,ye,HOT,12,a);if(k>=stop){X.save();X.globalAlpha*=a;X.strokeStyle=D;X.lineWidth=12;X.lineCap='round';X.beginPath();X.moveTo(xe-30,ye-30);X.lineTo(xe+30,ye+30);X.moveTo(xe+30,ye-30);X.lineTo(xe-30,ye+30);X.stroke();X.restore()}}

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  thermos(540,820,1.2,t,eo(seg(t,.1,.5)));const k=seg(t,.6,1.6);
  blockArrow(540,700,170,560,k,.7,1);blockArrow(540,800,920,640,k,.7,1);blockArrow(540,560,540,330,k,.7,1);
  const s=back(seg(t,1.6,2.0));if(s>0){X.save();X.translate(540,1250);X.scale(s,s);stroked(T('٣ طرق مسكّرة','3 ways blocked'),0,0,64,D,'center',1,10);X.restore()}
  X.restore()}
function S2(t){ // way one: touch (conduction), a spoon warming in tea 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • اللمس','1 • Touch'),HOT,1);cupTea(540,980,1.3,t,1);
  const h=eio(seg(t,6.4,9.4));spoon(600,860,1.2,h,eo(seg(t,4.4,4.9)));
  const d=seg(t,6.4,6.8);if(d>0){for(let i=0;i<6;i++){const f=((t*.6+i/6)%1)*h;X.save();X.globalAlpha*=d*.9;X.beginPath();const px=600+Math.sin(-.5)*-1*(f*300)*-1+Math.sin(t*20+i)*4,py=860-Math.cos(.5)*f*300;X.arc(px+f*140,py,10,0,7);X.fillStyle=HOT;X.fill();X.restore()}}
  const l=seg(t,8.4,8.8);if(l>0)txt(T('حتى الطرف سخن!','Even the handle heats!'),540,500,52,HOT,900,'center',l);
  X.restore()}
function S3(t){ // way two: hot air rises and carries heat away 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • الهوا','2 • Moving air'),AIRC,1);cupTea(540,1080,1.1,t,1);
  const r=seg(t,12.6,13.0);for(let i=0;i<8;i++){const f=(t*.35+i/8)%1;const x=440+((i*53)%200)+Math.sin(f*8+i)*30,y=lerp(940,420,f);X.save();X.globalAlpha*=r*(1-f);X.beginPath();X.arc(x,y,14,0,7);rfill(HOT,x,y,14);X.restore()}
  if(r>0){X.save();X.globalAlpha*=r*.7;X.strokeStyle=AIRC;X.lineWidth=6;X.setLineDash([16,12]);X.lineDashOffset=-t*60;X.beginPath();X.ellipse(540,680,220,260,0,0,7);X.stroke();X.restore()}
  const l=seg(t,14.6,15.0);if(l>0)txt(T('الهوا ياخذ الحرارة','Air carries heat away'),540,360+80,50,AIRC,900,'center',l);
  X.restore()}
function S4(t){ // two walls with a vacuum between: no touch, no flow 17.0–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • الفراغ','3 • The vacuum'),SP,1);thermos(540,860,1.12,t,1,eo(seg(t,17.0,17.8)),.4);
  const k=seg(t,18.8,20.4);[[-1,700],[1,820],[-1,940],[1,1060]].forEach(([d,y])=>{blockArrow(540+d*50,y,540+d*260,y,k,.42,seg(t,18.8,19.2))});
  const s=seg(t,20.8,21.2);if(s>0)stroked(T('ما تعبر!','Can\'t cross!'),540,1290,64,D,'center',s,10);
  X.restore()}
function S5(t){ // way three: radiation, bounced back by shiny walls 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • الإشعاع','4 • Heat rays'),HOT,1);thermos(540,860,1.12,t,1,1,.3);
  const k=seg(t,23.2,24.6),b=seg(t,25.0,25.8);[720,860,1000].forEach((y,i)=>{X.save();X.strokeStyle=HOT;X.lineWidth=6;X.globalAlpha*=seg(t,23.2,23.6);X.beginPath();for(let s=0;s<=1;s+=.02){const xx=540+s*100*k*(1-b)+ s*100*b*(1-2*s), yy=y+Math.sin(s*30+t*10)*8;s?X.lineTo(xx,yy):X.moveTo(xx,yy)}X.stroke();X.restore()});
  if(b>0){glow(620,860,120,'rgba(232,246,255,.7)',b);txt(T('ترجع!','Bounced!'),T(800,280),860,56,MIR,900,'center',b)}
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);thermos(540,960,.95,t,1,0,1);
  stroked(T('٣ طرق مسكّرة!','3 ways blocked!'),540,470,T(76,72),D,'center',seg(t,27.1,27.5),12);
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1305);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1307,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);thermos(540,900,1.25,1,1,1,1);stroked(T('سر الفراغ!','The vacuum trick!'),540,380,T(120,96),SP,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
