/* Episode: ظلام الليل الجزء ٢ (cosmic expansion stretches light to longer wavelengths (redshift): visible → infrared; the oldest light, from about 380,000 years after the Big Bang, is now the cosmic microwave background, discovered by Penzias and Wilson in 1964–65; microwaves are the same kind of radiation a kitchen microwave uses (CMB peaks near 160 GHz). Sources: NASA WMAP/Planck pages; Nobel Prize 1978). Part 1 context: (Olbers' paradox: if the universe were infinite, eternal and static, every line of sight would end on a star and the night sky would be as bright as the Sun's surface. Resolution: the universe has a finite age, about 13.8 billion years, so light from beyond a certain distance has not reached us yet; and cosmic expansion redshifts distant light out of the visible range. Sources: Penn State ASTRO 801; HyperPhysics (GSU); AMNH; Scientific American). Design time 0..30. */
const STAR='#FFF7C2',SKYD='#05070F',BLZ='#FFE7A0',LITE='#8FD3FF',RD2='#FF5A5A',IR='#B03050',EYE='#F4F7FB';
window.HIGHLIGHT=[['مليارات',SP],['النجوم',STAR],['أسود',MU],['قرون',SP],['السنين',SP],['نهاية',LITE],['نجمة',STAR],['تولع',BLZ],['الشمس',BLZ],['عمر',SP],['١٣٫٨',SP],['مليار',SP],['الضوء',LITE],['يتمدد',RD2],['يمط',RD2],['بداية',SP],['الكون',LITE],['ميكروويف',G],['مطبخك',G],['المطبخ',G],['الأزرق',LITE],['أحمر',RD2],['الانفجار',SP],['١٩٦٥',SP],['الطيور',D],['اشترك',RED],
 ['Billions',SP],['stars',STAR],['black',MU],['centuries',SP],['forever',LITE],['star',STAR],['blaze',BLZ],['age',SP],['13.8',SP],['billion',SP],['light',LITE],['hasn\'t',RED],['stretches',RD2],['stretching',RD2],['began',SP],['universe',LITE]];

function sky(t,a,n=140,bright=0){if(a<=0)return;X.save();X.globalAlpha*=a;rr(90,400,900,880,30);X.save();X.clip();X.fillStyle=SKYD;X.fillRect(90,400,900,880);
  if(bright>0){X.globalAlpha*=1;X.fillStyle=`rgba(255,231,160,${bright})`;X.fillRect(90,400,900,880)}
  for(let i=0;i<n;i++){const x=90+rnd(i+1)*900,y=400+rnd(i+71)*880,r=1+rnd(i+33)*3,tw=.5+.5*Math.sin(t*3+i);X.globalAlpha=a*(.4+.6*tw);X.beginPath();X.arc(x,y,r,0,7);X.fillStyle=STAR;X.fill()}
  X.restore();X.restore()}
function ground(t,a){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.moveTo(90,1180);for(let x=90;x<=990;x+=30)X.lineTo(x,1150+Math.sin(x/70)*22);X.lineTo(990,1280);X.lineTo(90,1280);X.closePath();X.fillStyle='#0A0F1A';X.fill();
  X.fillStyle='#111A2A';X.beginPath();X.arc(300,1150,16,0,7);X.fill();X.fillRect(290,1150,20,60);X.restore()}
function eye(x,y,s,a){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.beginPath();X.moveTo(-70,0);X.quadraticCurveTo(0,-50,70,0);X.quadraticCurveTo(0,50,-70,0);X.fillStyle=EYE;X.fill();X.beginPath();X.arc(0,0,26,0,7);rfill('#4A7BD0',0,0,26);X.beginPath();X.arc(0,0,11,0,7);X.fillStyle='#0E1A30';X.fill();X.restore()}
function starDot(x,y,r,col,a=1){if(a<=0)return;glow(x,y,r*4,'rgba(255,247,194,.5)',a);X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,r,0,7);rfill(col,x,y,r);X.restore()}

function endCard(t,t0,col,headTxt){ // series end card: part 2 tomorrow + subscribe
  const p=back(seg(t,t0,t0+.4));if(p>0){X.save();X.translate(540,560);X.scale(p,p);stroked(headTxt,0,0,66,col,'center',1,12);X.restore()}
  const s=back(seg(t,t0+.6,t0+1.0));if(s>0){X.save();X.translate(540,820);X.scale(s,s);const lab=T('اشترك','Subscribe');X.font='900 72px Cairo';const w=X.measureText(lab).width+200;
    rr(-w/2,-70,w,140,70);X.fillStyle='#FF0033';X.fill();X.restore();txt(lab,540+T(-40,40)*s,826,72,WH,900,'center',s);
    // bell
    const bx=540+T(1,-1)*(-(X.measureText?0:0))+T(150,-170),by=820,sw=Math.sin(t*14)*.25*seg(t,t0+1.0,t0+1.3);X.save();X.globalAlpha*=s;X.translate(bx,by);X.rotate(sw);X.beginPath();X.moveTo(-26,18);X.quadraticCurveTo(-26,-30,0,-32);X.quadraticCurveTo(26,-30,26,18);X.closePath();X.fillStyle=WH;X.fill();X.beginPath();X.arc(0,24,8,0,7);X.fill();X.restore()}
  const h=seg(t,t0+1.3,t0+1.7);if(h>0)txt(T('عشان ما يفوتك','So you don\'t miss it'),540,1010,48,WH,800,'center',h);
}

function microOven(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);groundShadow(0,150,230,1);rr(-230,-140,460,280,24);vfill('#C9D3E2',-140,140);rr(-200,-110,290,220,14);X.fillStyle='#1B2A44';X.fill();glow(-55,0,160,'rgba(255,210,120,.45)',1);rr(110,-110,90,220,10);vfill('#9AA8BC',-110,110);X.restore()}
function lwave(x0,x1,y,amp,len,ph,col,w,a){if(a<=0)return;X.save();X.globalAlpha*=a;X.strokeStyle=col;X.lineWidth=w;X.lineCap='round';X.shadowColor=col;X.shadowBlur=14;X.beginPath();for(let x=x0;x<=x1;x+=4){const yy=y-Math.sin((x-x0)/len*6.283+ph)*amp;x==x0?X.moveTo(x,yy):X.lineTo(x,yy)}X.stroke();X.restore()}
function S1(t){ // recap: stretched light, where does it go? answer in your kitchen 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  sky(t,1,120);const s=eio(seg(t,.2,1.4));lwave(120,960,760,80,lerp(120,360,s),-t*3,s<.5?LITE:RD2,9,1);
  const q=back(seg(t,1.5,1.9));if(q>0){X.save();X.translate(540,560);X.scale(q,q);stroked('?',0,0,140,SP,'center',1,12);X.restore()}
  const m=seg(t,2.9,3.3);if(m>0){microOven(540,1100,.6,m);stroked(T('في المطبخ؟!','In the kitchen?!'),540,1250,50,G,'center',m,8)}
  X.restore()}
function S2(t){ // universe expands, distances grow, light stretches 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الكون يتمدد','Space expands'),RD2,1);
  const e=1+.6*eio(seg(t,6.4,8.2));for(let i=0;i<14;i++){const ox=(rnd(i+3)-.5)*600,oy=(rnd(i+19)-.5)*460;starDot(540+ox*e,760+oy*e,7,STAR,seg(t,4.4,4.8))}
  if(seg(t,6.4,6.8)>0){for(let i=0;i<4;i++){const an=i*1.57+.78;arrow(540+Math.cos(an)*120,760+Math.sin(an)*120,540+Math.cos(an)*120*e*1.6,760+Math.sin(an)*120*e*1.6,RD2,7,seg(t,6.4,6.8))}}
  const w=seg(t,8.4,8.8);if(w>0)lwave(120,960,1170,50,lerp(100,260,eio(seg(t,8.6,10.2))),-t*3,LITE,8,w);
  X.restore()}
function S3(t){ // blue → red → invisible; the oldest light 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الضوء ينمط','Light stretches'),RD2,1);
  const k=seg(t,10.6,14.0);const len=lerp(90,420,eio(k));const col=k<.35?'#5EC8FF':(k<.7?RD2:'#6A1E2E');
  lwave(120,960,760,80,len,-t*3,col,10,1-seg(t,13.4,14.2)*.75);
  txt(T('أزرق','Blue'),220,600,42,'#5EC8FF',900,'center',seg(t,10.6,11.0)*(1-seg(t,11.8,12.2)));txt(T('أحمر','Red'),540,600,42,RD2,900,'center',seg(t,12.0,12.4)*(1-seg(t,13.0,13.4)));
  if(seg(t,13.0,13.4)>0){eye(540,1000,.8,1);stroked('✗',640,960,56,RED,'center',seg(t,13.2,13.6),8)}
  const o=seg(t,14.6,15.0);if(o>0)stroked(T('وأقدم ضوء؟','The oldest light?'),540,1240,56,SP,'center',o,9);
  X.restore()}
function S4(t){ // Big Bang light stretched into microwaves, same kind as your kitchen 16.8–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('ضوء الانفجار العظيم','Big Bang light'),SP,1);
  const b=seg(t,17.0,17.8);burst(540,700,160,b*(1-seg(t,18.6,19.2)));
  const s=eio(seg(t,18.8,20.6));lwave(120,960,760,70,lerp(40,520,s),-t*3,s<.6?SP:G,9,seg(t,18.6,19.0));
  if(seg(t,19.8,20.2)>0)stroked(T('ميكروويف!','Microwaves!'),540,560,72,G,'center',seg(t,19.8,20.2),10);
  const m=seg(t,21.0,21.4);if(m>0){microOven(540,1080,.65,m);txt('=',540,950,70,WH,900,'center',m)}
  X.restore()}
function S5(t){ // caught in 1965; the night is full of light we can't see 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  const s1=1-seg(t,24.9,25.3);
  if(s1>0){X.save();X.globalAlpha*=s1;chip(T('سنة ١٩٦٥','In 1965'),SP,1);
    X.save();X.translate(540,900);X.rotate(-.5);X.beginPath();X.moveTo(-40,60);X.lineTo(-180,-140);X.lineTo(180,-140);X.lineTo(40,60);X.closePath();vfill('#C9D3E2',-140,60);X.restore();X.fillStyle='#5C6A80';X.fillRect(520,950,40,180);
    for(let i=0;i<4;i++){const f=(t*.6+i/4)%1;X.save();X.globalAlpha*=(1-f);X.strokeStyle=G;X.lineWidth=6;X.beginPath();X.arc(640,760,60+f*240,-2.4,-.9);X.stroke();X.restore()}
    txt(T('التقطوه بالصدفة!','Found by accident!'),540,1250,48,SP,900,'center',seg(t,23.6,24.0));X.restore()}
  const s2=seg(t,25.0,25.4);if(s2>0){X.save();X.globalAlpha*=s2;sky(t,1,120);X.save();rr(90,400,900,880,30);X.clip();X.globalAlpha*=.35+.15*Math.sin(t*3);X.fillStyle='rgba(255,176,32,.35)';X.fillRect(90,400,900,880);X.restore();stroked(T('مليان ضوء!','Full of light!'),540,820,72,G,'center',seg(t,25.3,25.7),10);X.restore()}
  X.restore()}
function S6(t){ // next series teaser + subscribe 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;sky(t,1,80);
  for(let i=0;i<3;i++){const x=lerp(1000,80,((t-26.8)*.25+i*.2)%1),y=1160+i*30;X.save();X.strokeStyle=WH;X.lineWidth=6;X.lineCap='round';X.beginPath();X.moveTo(x-30,y);X.quadraticCurveTo(x-15,y-20+Math.sin(t*10+i)*10,x,y);X.quadraticCurveTo(x+15,y-20+Math.sin(t*10+i)*10,x+30,y);X.stroke();X.restore()}
  endCard(t,27.0,D,T('بكرة: سر الطيور!','Tomorrow: the bird secret!'));X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);sky(1,1,200);ground(1,1);microOven(540,860,.8,1);stroked(T('سر في مطبخك','A kitchen secret'),540,330,T(96,84),SP,'center',1,16);rr(390,1160,300,90,45);X.fillStyle=RED;X.fill();txt(T('الجزء ٢','Part 2'),540,1207,52,WH,900,'center',1)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
