/* Episode: لماذا تغيّر الحرباء لونها؟ (not mainly pigment: cells (iridophores) hold a lattice of tiny guanine nanocrystals; spacing sets the reflected colour; excited -> crystals spread apart -> shift from blue/green to yellow/orange/red. Teyssier et al., Nat. Commun. 2015). Design time 0..30. */
const CG='#3DDC84',CB='#3FA9F5',CY='#FFE14D',CO='#FF8A1F',CR='#FF4D4D',CRY='#E8F6FF',PAL='#C8A27A';
window.HIGHLIGHT=[['الحرباء',CG],['بمرايا',CRY],['تلوّن',PAL],['بأصباغ',PAL],['السر',SP],['بلورات',CRY],['البلورات',CRY],['كالشبكة',CRY],['لونًا',SP],['لون',SP],['تتحمس',CO],['تتباعد',CO],['متقاربة',CB],['الأزرق',CB],['والأخضر',CG],['متباعدة',CO],['الأصفر',CY],['والأحمر',CR],['ترتّبه',SP],['مرايا',CRY],['أزرق',CB],['وأخضر',CG],['أصفر',CY],['وأحمر',CR],['ألوان',PAL],
 ['chameleon',CG],['mirrors',CRY],['painted',PAL],['paint',PAL],['pigments',PAL],['secret',SP],['crystals',CRY],['grid',CRY],['color',SP],['excited',CO],['spread',CO],['blue',CB],['green',CG],['yellow',CY],['red',CR],['rearranges',SP]];

function mix(c1,c2,k){const p=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];const a=p(c1),b=p(c2);return `rgb(${a.map((v,i)=>Math.round(lerp(v,b[i],k))).join(',')})`}
function cham(x,y,s,col,a=1,t=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s*T(-1,1),s);
  X.strokeStyle='#6E4A2A';X.lineWidth=18;X.lineCap='round';X.beginPath();X.moveTo(-320,80);X.lineTo(320,80);X.stroke();
  groundShadow(0,95,300,.8);X.beginPath();X.ellipse(0,-20,200,110,0,0,7);X.save();X.shadowColor='transparent';X.fillStyle=col;X.fill();const vg=X.createLinearGradient(0,-130,0,90);vg.addColorStop(0,'rgba(255,255,255,.28)');vg.addColorStop(.5,'rgba(255,255,255,0)');vg.addColorStop(1,'rgba(0,0,0,.35)');X.fillStyle=vg;X.fill();X.restore();X.fillStyle=col;
  X.beginPath();X.moveTo(170,-90);X.quadraticCurveTo(300,-120,320,-20);X.quadraticCurveTo(300,40,180,40);X.closePath();X.fill();
  X.beginPath();X.moveTo(-60,-125);X.quadraticCurveTo(0,-170,60,-125);X.fill();
  X.lineWidth=26;X.strokeStyle=col;X.beginPath();X.moveTo(-190,0);X.quadraticCurveTo(-300,40,-280,110);X.arc(-240,110,40,Math.PI,Math.PI*2.6);X.stroke();
  X.lineWidth=22;[[-90,60],[90,60]].forEach(([u])=>{X.beginPath();X.moveTo(u,60);X.lineTo(u+20,85);X.stroke()});
  X.fillStyle='#F4F7FB';X.beginPath();X.arc(250,-50,34,0,7);X.fill();X.fillStyle='#0B1020';X.beginPath();X.arc(258+Math.sin(t*2)*8,-50,13,0,7);X.fill();
  X.fillStyle='rgba(255,255,255,.18)';for(let i=0;i<10;i++){X.beginPath();X.arc(-150+i*32,-30+Math.sin(i)*30,10,0,7);X.fill()}X.restore()}
function lattice(cx,cy,sp,a=1,R=200){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.arc(cx,cy,R,0,7);X.fillStyle='#0B1A2A';X.fill();X.clip();
  for(let j=-8;j<=8;j++)for(let i=-8;i<=8;i++){const x=cx+i*sp+(j%2?sp/2:0),y=cy+j*sp*.87;X.beginPath();X.arc(x,y,10,0,7);rfill('#BFE6FF',x,y,10)}X.restore();
  X.save();X.globalAlpha*=a;X.lineWidth=8;X.strokeStyle=WH;X.beginPath();X.arc(cx,cy,R,0,7);X.stroke();X.restore()}
function lightIn(x0,y0,x1,y1,a=1){if(a<=0)return;arrow(x0,y0,x1,y1,WH,12,a)}
function palette(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.beginPath();X.ellipse(0,0,150,110,0,0,7);vfill(PAL,-110,110);X.fillStyle='#0B1020';X.beginPath();X.arc(60,40,24,0,7);X.fill();
  [[CR,-80,-30],[CY,-30,-60],[CG,30,-60],[CB,80,-20]].forEach(([c,u,v])=>{X.beginPath();X.arc(u,v,22,0,7);rfill(c,u,v,22)});X.restore()}

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  const k=.5+.5*Math.sin(t*1.6);cham(540,850,1.25,mix(CG,CO,k),eo(seg(t,0,.5)),t);
  particles('dust',200,500,880,1200,24,t,.7);const m=seg(t,1.5,1.9);for(let i=0;i<8;i++){const x=360+rnd(i)*360,y=760+rnd(i+5)*120;const tw=(Math.sin(t*6+i*2)+1)/2;glow(x,y,30,'rgba(255,255,255,.9)',m*tw)}
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(T(820,260),520);X.scale(q*(1+.06*Math.sin(t*8)),q);stroked('?',0,0,150,SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // we thought: pigments like watercolors; the secret is stranger 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • أصباغ؟','1 • Pigment?'),PAL,1);
  cham(540,900,1.05,CG,1,t);palette(T(800,280),560,.9,eo(seg(t,6.4,6.9)));
  const b=seg(t,6.6,7.0);if(b>0){X.save();X.globalAlpha*=b;X.strokeStyle='#8C6A4A';X.lineWidth=12;X.lineCap='round';X.beginPath();X.moveTo(T(640,440),640);X.lineTo(T(560,520),780);X.stroke();X.restore()}
  const x=back(seg(t,8.4,8.8));if(x>0){X.save();X.translate(T(800,280),560);X.scale(x,x);X.strokeStyle=RED;X.lineWidth=16;X.lineCap='round';X.beginPath();X.moveTo(-110,-110);X.lineTo(110,110);X.moveTo(110,-110);X.lineTo(-110,110);X.stroke();X.restore()}
  X.restore()}
function S3(t){ // cells with a grid of tiny crystals reflect one color 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • بلورات تحت الجلد','2 • Crystals under the skin'),CRY,1);
  cham(T(760,320),1150,.5,CG,1,t);const z=eo(seg(t,10.6,11.4));X.save();X.globalAlpha*=z;X.strokeStyle=WH;X.lineWidth=4;X.setLineDash([10,10]);X.beginPath();X.moveTo(T(760,320),1100);X.lineTo(540,920);X.stroke();X.restore();
  lattice(540,720,lerp(70,44,eo(seg(t,12.6,13.6))),z,210);particles('spark',330,510,750,930,14,t,z*.6);
  const l=seg(t,14.6,15.0);if(l>0){lightIn(T(120,960),420,T(360,720),600,l);arrow(T(720,360),600,T(960,120),420,CB,14,l);txt(T('ضوء أبيض','White light'),T(200,880),380,40,WH,900,'center',l);txt(T('أزرق','Blue'),T(900,180),380,44,CB,900,'center',l)}
  X.restore()}
function S4(t){ // excited -> crystals spread -> another color 17.0–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • لما تتحمس','3 • When excited'),CO,1);
  const sp=eio(seg(t,18.8,20.4));lattice(540,700,lerp(44,62,sp),1,210);
  if(sp>0){for(let i=0;i<4;i++){const an=i*Math.PI/2;arrow(540+Math.cos(an)*230,700+Math.sin(an)*230,540+Math.cos(an)*300,700+Math.sin(an)*300,CO,8,seg(t,18.8,19.2)*(1-seg(t,20.4,20.8)))}}
  const c=seg(t,20.8,21.2);lightIn(T(120,960),420,T(360,720),560,1);arrow(T(720,360),560,T(960,120),420,mix('#3FA9F5','#FF8A1F',c),14,1);
  cham(540,1130,.55,mix(CG,CO,c),1,t);
  X.restore()}
function S5(t){ // close -> blue/green, apart -> yellow/red 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • المسافة = اللون','4 • Spacing = color'),SP,1);
  const L=T(760,320),R=T(320,760);
  lattice(L,700,40,eo(seg(t,23.2,23.6)),170);lattice(R,700,62,eo(seg(t,25.0,25.4)),170);
  const a1=seg(t,23.4,23.8),a2=seg(t,25.2,25.6);
  if(a1>0){X.save();X.globalAlpha*=a1;rr(L-130,920,120,70,16);X.fillStyle=CB;X.fill();rr(L+10,920,120,70,16);X.fillStyle=CG;X.fill();X.restore();txt(T('متقاربة','Close'),L,1050,46,CB,900,'center',a1)}
  if(a2>0){X.save();X.globalAlpha*=a2;rr(R-130,920,120,70,16);X.fillStyle=CY;X.fill();rr(R+10,920,120,70,16);X.fillStyle=CR;X.fill();X.restore();txt(T('متباعدة','Apart'),R,1050,46,CO,900,'center',a2)}
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);
  const k=.5+.5*Math.sin(t*2);cham(540,820,1.1,mix(CB,CO,k),1,t);
  stroked(T('ترتيب… لا تلوين!','Arranged, not painted!'),540,1060,T(74,66),SP,'center',seg(t,27.1,27.5),12);
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1180);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1182,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);cham(540,880,1.2,mix(CG,CO,.5),1,0);lattice(T(830,250),560,48,1,130);stroked(T('مرايا صغيرة!','Tiny mirrors!'),540,330,T(112,100),CRY,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
