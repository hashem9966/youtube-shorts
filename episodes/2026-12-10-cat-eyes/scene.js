/* Episode: كيف تشوف القطط بالليل؟ (pupil opens from slit to wide circle; retina packed with rods, several times more than humans; tapetum lucidum mirror behind the retina reflects light back so cells catch it twice -> eyeshine; cats need roughly 1/6 the light humans need. Ofri, WSAVA 2014; Wikipedia Cat senses). Design time 0..30. */
const FUR='#E39A4C',EYEG='#B8E04A',PUP='#0B1020',GLW='rgba(200,255,106,.95)',LITE='#FFE45C',ROD='#8FD3FF',MIRR='#E8F6FF',HUM='#F2C9A0';
window.HIGHLIGHT=[['قطتك',FUR],['قطّتك',FUR],['تلمع',EYEG],['بالليل',ROD],['ضوء',LITE],['الضوء',LITE],['بست',SP],['بؤبؤ',EYEG],['دائرة',EYEG],['شبكية',ROD],['الشبكية',ROD],['خلايا',ROD],['الخلايا',ROD],['الخافت',ROD],['مراية',MIRR],['المراية',MIRR],['ترجّعه',MIRR],['ثانية',SP],['عيونها',EYEG],
 ['cat',FUR],['glow',EYEG],['glows',EYEG],['night',ROD],['light',LITE],['Light',LITE],['six',SP],['pupil',EYEG],['circle',EYEG],['retina',ROD],['cells',ROD],['mirror',MIRR],['twice',SP],['eyes',EYEG]];

function night(a){if(a<=0)return;X.save();X.globalAlpha*=a;X.shadowColor='transparent';X.fillStyle='rgba(2,5,14,.55)';X.fillRect(0,0,W,H);X.restore()}
function catHead(x,y,s,t,glow=0,open=0,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);
  [[-1],[1]].forEach(([k])=>{X.beginPath();X.moveTo(k*150,-110);X.lineTo(k*190,-260);X.lineTo(k*60,-170);X.closePath();vfill(FUR,-260,-110);X.beginPath();X.moveTo(k*150,-140);X.lineTo(k*172,-220);X.lineTo(k*95,-170);X.closePath();X.fillStyle='#F7B7A3';X.fill()});
  X.beginPath();X.ellipse(0,0,230,190,0,0,7);vfill(FUR,-190,190);
  X.fillStyle=shade(FUR,-.25);for(let i=-1;i<=1;i++){X.beginPath();X.ellipse(i*40,-150,12,40,0,0,7);X.fill()}
  X.beginPath();X.ellipse(0,90,80,55,0,0,7);X.fillStyle='#F6E3CF';X.fill();X.beginPath();X.moveTo(-16,62);X.lineTo(16,62);X.lineTo(0,80);X.closePath();X.fillStyle='#E07A8A';X.fill();
  X.strokeStyle='rgba(255,255,255,.8)';X.lineWidth=3;[-1,1].forEach(k=>{for(let j=0;j<3;j++){X.beginPath();X.moveTo(k*60,95+j*14);X.lineTo(k*200,80+j*24);X.stroke()}});
  [-1,1].forEach(k=>{const ex=k*95,ey=-10;X.beginPath();X.ellipse(ex,ey,62,50,0,0,7);rfill(EYEG,ex,ey,62);
    const pw=lerp(7,40,open);X.beginPath();X.ellipse(ex,ey,pw,46,0,0,7);X.fillStyle=PUP;X.fill();X.beginPath();X.arc(ex-18,ey-18,9,0,7);X.fillStyle='rgba(255,255,255,.85)';X.fill();
    if(glow>0){X.save();X.shadowColor='transparent';glow2(ex,ey,150,glow*(.75+.25*Math.sin(t*4)));X.restore()}});
  X.restore()}
function glow2(x,y,r,a){const g=X.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,GLW);g.addColorStop(.35,'rgba(170,255,90,.45)');g.addColorStop(1,'rgba(0,0,0,0)');X.save();X.globalAlpha*=a;X.globalCompositeOperation='lighter';X.fillStyle=g;X.fillRect(x-r,y-r,2*r,2*r);X.restore()}
function bigEye(x,y,r,t,open,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.ellipse(x,y,r,r*.8,0,0,7);rfill(EYEG,x,y,r);
  X.fillStyle=shade(EYEG,-.25);for(let i=0;i<24;i++){const an=i/24*7;X.save();X.globalAlpha*=.35;X.beginPath();X.moveTo(x,y);X.lineTo(x+Math.cos(an)*r*.95,y+Math.sin(an)*r*.76);X.lineWidth=3;X.strokeStyle=shade(EYEG,-.35);X.stroke();X.restore()}
  const pw=lerp(r*.08,r*.55,open),ph=lerp(r*.72,r*.55,open);X.beginPath();X.ellipse(x,y,pw,ph,0,0,7);X.fillStyle=PUP;X.fill();X.beginPath();X.arc(x-r*.3,y-r*.3,r*.1,0,7);X.fillStyle='rgba(255,255,255,.8)';X.fill();X.restore()}
/* eye cross-section: light enters from the front (left in EN, right in AR) */
function section(t,a,mirror,bounce){if(a<=0)return;const dir=T(-1,1),cx=540,cy=800,R=300;X.save();X.globalAlpha*=a;
  X.beginPath();X.arc(cx,cy,R,0,7);rfill('#EAF2FA',cx,cy,R);X.beginPath();X.arc(cx,cy,R-26,0,7);X.fillStyle='#14233D';X.fill();
  X.beginPath();X.ellipse(cx-dir*R*.78,cy,40,110,0,0,7);vfill('#BFE6FF',cy-110,cy+110);
  X.lineWidth=26;X.strokeStyle='#D9607A';X.beginPath();X.arc(cx,cy,R-40,dir>0?-.75:Math.PI-.75,dir>0?.75:Math.PI+.75);X.stroke();
  for(let i=0;i<16;i++){const an=(dir>0?-.7:Math.PI-.7)+i*1.4/15;X.beginPath();X.arc(cx+Math.cos(an)*(R-40),cy+Math.sin(an)*(R-40),7,0,7);X.fillStyle=ROD;X.globalAlpha=a*(1-.6*bounce+.6*bounce*(.5+.5*Math.sin(t*12+i)));X.fill()}X.globalAlpha=a;
  if(mirror>0){X.save();X.globalAlpha*=mirror;X.lineWidth=16;X.strokeStyle=MIRR;X.beginPath();X.arc(cx,cy,R-12,dir>0?-.8:Math.PI-.8,dir>0?.8:Math.PI+.8);X.stroke();glow(cx+dir*(R-12),cy,140,'rgba(232,246,255,.7)',mirror*(.6+.4*Math.sin(t*5)));X.restore()}
  X.restore()}
function ray(x0,y0,x1,y1,col,k,a){if(a<=0||k<=0)return;arrow(x0,y0,lerp(x0,x1,k),lerp(y0,y1,k),col,12,a)}

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  particles('dust',100,300,980,1280,30,t,.5);catHead(540,860,1.35,t,eo(seg(t,.3,.8)),.6,1);night(.25);
  const d=back(seg(t,1.6,2.0));if(d>0){X.save();X.translate(540,520);X.scale(d,d);stroked(T('ضوء ÷ ٦','Light ÷ 6'),0,0,84,LITE,'center',1,10);X.restore()}
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(T(220,860),420);X.scale(q*(1+.06*Math.sin(t*8)),q);stroked('?',0,0,150,SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // pupil opens into a circle, more light 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • البؤبؤ','1 • The pupil'),EYEG,1);
  const open=eio(seg(t,6.4,7.6));bigEye(540,820,300,t,open,1);
  txt(T(open<.5?'بالنهار: شق':'بالليل: دائرة',open<.5?'Day: a slit':'Night: a circle'),540,1210,50,open<.5?SP:ROD,900,'center',1);
  const l=seg(t,8.4,8.8);if(l>0){for(let i=0;i<5;i++){const k=((t*.9+i*.2)%1);ray(T(980,100),420+i*30,540,820,LITE,k,l*(1-k*.3))}}
  X.restore()}
function S3(t){ // retina packed with dim-light cells, many more than yours 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • الشبكية','2 • The retina'),ROD,1);
  const L=T(760,320),R=T(320,760);
  [[L,T('قطتك','Your cat'),FUR,seg(t,12.6,13.6),60],[R,T('أنت','You'),HUM,seg(t,14.6,15.2),10]].forEach(([x,lab,col,k,n])=>{
    X.save();X.beginPath();X.rect(x-180,560,360,480);vfill('#1B2A47',560,1040);X.restore();txt(lab,x,1100,52,col,900,'center',1);
    const m=Math.round(n*k);for(let i=0;i<m;i++){const u=x-160+rnd(i+(col===FUR?0:500))*320,v=590+rnd(i+77+(col===FUR?0:500))*420;X.beginPath();X.rect(u-5,v-18,10,36);X.fillStyle=ROD;X.globalAlpha=.6+.4*Math.sin(t*4+i);X.fill();X.globalAlpha=1}});
  X.restore()}
function S4(t){ // the mirror: light bounces back, cells see it twice 17.0–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • المراية','3 • The mirror'),MIRR,1);
  const dir=T(-1,1),m=seg(t,18.8,19.4),b=seg(t,20.8,21.4);section(t,1,m,b);
  const k1=seg(t,17.4,18.6);ray(540-dir*470,760,540+dir*255,760,LITE,k1,1);
  if(b>0){const k2=seg(t,20.8,21.8);ray(540+dir*255,840,540-dir*470,840,MIRR,k2,b)}
  if(m>0)txt(T('مراية','Mirror'),540+dir*300,500,48,MIRR,900,'center',m);
  if(b>0)stroked(T('مرة ثانية!','Twice!'),540,1180,72,SP,'center',seg(t,21.2,21.6),10);
  X.restore()}
function S5(t){ // the mirror is what glows when light hits it at night 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • اللمعة','4 • The glow'),EYEG,1);
  const hl=seg(t,25.0,25.4);catHead(540,860,1.15,t,.25+.75*hl,1,1);night(.35);
  if(hl>0){X.save();X.globalAlpha*=hl*.5;X.globalCompositeOperation='lighter';X.shadowColor='transparent';const g=X.createLinearGradient(T(990,90),0,540,0);g.addColorStop(0,'rgba(255,240,180,.8)');g.addColorStop(1,'rgba(255,240,180,0)');X.fillStyle=g;X.beginPath();X.moveTo(T(990,90),700);X.lineTo(540,780);X.lineTo(540,900);X.lineTo(T(990,90),980);X.closePath();X.fill();X.restore();
    X.save();X.translate(T(950,130),840);X.beginPath();X.ellipse(0,0,40,60,0,0,7);rfill('#FFF6C8',0,0,40);X.restore()}
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);
  catHead(540,880,1.2,t,1,1,1);night(.3);
  stroked(T('مراية ورا العين!','A mirror in her eye!'),540,520,T(80,72),MIRR,'center',seg(t,27.1,27.5),12);
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1200);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1202,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);catHead(540,900,1.35,1,1,.8,1);night(.25);stroked(T('عيون تلمع!','Glowing eyes!'),540,380,T(120,100),EYEG,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
