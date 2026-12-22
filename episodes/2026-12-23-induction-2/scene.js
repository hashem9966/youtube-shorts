/* Episode: الطباخ الحثّي الجزء ٢ (payoff). Iron/steel is ferromagnetic: it is pulled by magnets and concentrates the coil's field in the pan base; iron also has much higher electrical resistance than aluminium, so the induced currents make heat. Aluminium is not magnetic and conducts easily, so it barely heats and standard hobs switch off when no suitable pan is detected. Magnet test: if a magnet sticks firmly to the base, the pan works on induction. Sources: Tom's Guide, KitchenAid, PBS NOVA, Straight Dope 2023. Part 1 recap below. A copper coil under the glass carries alternating current (typically ~20–75 kHz, i.e. more than 20,000 reversals a second); this makes an alternating magnetic field that passes through the glass and induces eddy currents in the base of an iron/steel pot; the pot's resistance turns them into heat, so the pot heats itself. Plain aluminium pans do not work on a standard induction hob (non-ferromagnetic). Cliffhanger: why not aluminium? Sources: Wikipedia "Induction cooking", PBS NOVA, HowStuffWorks, ExplainThatStuff, US patents (20–75 kHz). Design time 0..30. */
const CU='#E08A4A',MAG='#B98CFF',GL='#1A2233',IRON='#4A5260',AL='#C8D0DA',HOT='#FF6A1F',WAT='#5EC8FF';
window.HIGHLIGHT=[['ينجذب',MAG],['يعاند',HOT],['حرارة',HOT],['بسهولة',WAT],['بارد',WAT],['لصق',D],['الفشار',SP],['فشار',SP],['الحديد',MU],['نار',FL],['يغلي',HOT],['مغناطيس',MAG],['مغناطيسي',MAG],['٢٠',SP],['ألف',SP],['نحاس',CU],['تيار',SP],['تيارات',SP],['الزجاج',WAT],['الحديد',MU],['وتسخنه',HOT],['بنفسه',HOT],['ألمنيوم',AL],['ليش',RED],['اشترك',RED]];

function glassTop(x,y,w,a=1,lit=0){if(a<=0)return;X.save();X.globalAlpha*=a;groundShadow(x,y+90,w*.55,.8);
  rr(x-w/2,y,w,70,14);vfill('#2A3346',y,y+70);rr(x-w/2,y-26,w,30,10);vfill(GL,y-26,y+4);shine(x-w*.3,y-14,w*.18,5,1);
  if(lit>0){X.save();X.globalAlpha*=lit;X.strokeStyle='rgba(255,90,60,.8)';X.lineWidth=5;X.beginPath();X.ellipse(x,y-11,w*.25,9,0,0,7);X.stroke();X.restore()}
  rr(x+w/2-170,y+18,130,34,10);X.fillStyle='#0B111C';X.fill();X.restore()}
function coil(x,y,w,t,a=1,cur=0,dir=1,RY=22){if(a<=0)return;X.save();X.globalAlpha*=a;const n=7;
  for(let i=0;i<n;i++){const rx=w/2*(1-i*.12),ry=RY*(1-i*.12);X.strokeStyle=shade(CU,-.15+i*.05);X.lineWidth=13;X.beginPath();X.ellipse(x,y,rx,ry,0,0,7);X.stroke()}
  X.strokeStyle=shade(CU,.4);X.lineWidth=3;X.beginPath();X.ellipse(x,y-4,w/2,RY*.9,0,3.4,6.0);X.stroke();
  if(cur>0){for(let i=0;i<10;i++){const k=((i/10+t*1.6*dir)%1+1)%1*6.283;const px=x+Math.cos(k)*w/2,py=y+Math.sin(k)*RY;X.save();X.globalAlpha*=cur;X.beginPath();X.arc(px,py,8,0,7);X.fillStyle=SP;X.shadowColor=SP;X.shadowBlur=12;X.fill();X.restore()}}
  X.restore()}
function fieldLines(x,y,t,a=1,h=1){if(a<=0)return;const flip=Math.sin(t*9)>0;X.save();X.globalAlpha*=a;X.lineWidth=6;X.setLineDash([16,12]);X.lineDashOffset=(flip?1:-1)*t*80;
  for(let i=1;i<=4;i++){X.strokeStyle=i%2?MAG:shade(MAG,.3);X.globalAlpha=a*(.35+.15*i);X.beginPath();X.ellipse(x,y-i*42*h,60+i*52,i*58*h,0,Math.PI,0);X.stroke()}
  X.setLineDash([]);X.restore()}
function pot(x,y,s,col,a=1,heat=0,t=0,water=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);
  rr(-200,-250,400,250,24);vfill(col,-250,0);
  if(heat>0){X.save();X.globalAlpha*=heat;rr(-200,-60,400,60,20);const g=X.createLinearGradient(0,-60,0,0);g.addColorStop(0,'rgba(255,106,31,0)');g.addColorStop(1,'rgba(255,90,20,.95)');X.fillStyle=g;X.fill();X.restore()}
  rr(-230,-275,460,40,18);vfill(shade(col,.15),-275,-235);rr(-300,-230,100,26,13);vfill(shade(col,-.2),-230,-204);rr(200,-230,100,26,13);vfill(shade(col,-.2),-230,-204);shine(-110,-170,30,70,1);
  if(water>0&&heat>.3){for(let i=0;i<5;i++){const f=(t*.7+i/5)%1;X.save();X.globalAlpha*=(heat-.3)*1.4*(1-f)*.7;X.strokeStyle='rgba(235,245,255,.8)';X.lineWidth=12;X.lineCap='round';X.beginPath();const sx=-120+i*60;X.moveTo(sx,-290-f*200);X.bezierCurveTo(sx+30,-330-f*200,sx-30,-370-f*200,sx,-410-f*200);X.stroke();X.restore()}}
  X.restore()}
function magnetBar(x,y,ang,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(ang);X.scale(s,s);
  rr(-130,-40,130,80,14);vfill(RED,-40,40);rr(0,-40,130,80,14);vfill('#3D7BFF',-40,40);txt('N',-65,10,56,WH,900,'center',1);txt('S',65,10,56,WH,900,'center',1);X.restore()}
function eddy(x,y,r,t,a=1,dir=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.strokeStyle=SP;X.lineWidth=7;X.lineCap='round';X.shadowColor=SP;X.shadowBlur=14;const k=t*5*dir;
  X.beginPath();X.ellipse(x,y,r,r*.35,0,k,k+4.4);X.stroke();const ex=x+Math.cos(k+4.4)*r,ey=y+Math.sin(k+4.4)*r*.35;X.beginPath();X.arc(ex,ey,9,0,7);X.fillStyle=SP;X.fill();X.restore()}

function kernel(x,y,s,t,pop,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);
  if(pop<1){X.beginPath();X.ellipse(0,0,46,60,0,0,7);rfill('#F2B233',0,0,60);shine(-14,-22,10,18,1)}
  if(pop>0){const k=back(pop);X.save();X.scale(k,k);[[0,-30,48],[-40,0,42],[40,4,44],[-18,30,40],[24,34,38],[0,0,46]].forEach(c=>{X.beginPath();X.arc(c[0],c[1],c[2],0,7);rfill('#FFF6DE',c[0],c[1],c[2])});X.restore()}
  X.restore()}
function electrons(x0,x1,y,h,t,speed,bump,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;
  for(let i=0;i<5;i++)for(let j=0;j<3;j++){const ax=x0+60+i*((x1-x0-120)/4),ay=y+h*(j+.5)/3;X.beginPath();X.arc(ax,ay,16,0,7);rfill(bump?'#8A93A3':'#C8D0DA',ax,ay,16)}
  for(let i=0;i<14;i++){let u=((rnd(i)+t*speed)%1);let px=x0+u*(x1-x0),py=y+rnd(i+20)*h;if(bump)py+=Math.sin(t*25+i)*18;X.beginPath();X.arc(px,py,7,0,7);X.fillStyle=SP;X.shadowColor=SP;X.shadowBlur=10;X.fill()}
  X.restore()}

function S1(t){ // recap: iron boils, aluminium does nothing. Why? 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  glassTop(540,1060,900,eo(seg(t,0,.4)));
  pot(320,1036,.62,IRON,eo(seg(t,0,.4)),.4+.6*seg(t,0,1.2),t);
  const al=eo(seg(t,1.5,2.0));pot(770,lerp(760,1036,al),.62,AL,al,0,t);
  if(seg(t,.3,.6)>0)txt(T('حديد','Iron'),320,1160,46,WH,900,'center',seg(t,.3,.6));if(al>0)txt(T('ألمنيوم','Aluminium'),770,1160,46,AL,900,'center',al);
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(770,640);X.scale(q,q);stroked('?',0,0,170,SP,'center',1,14);X.restore();stroked(T('ليش؟','Why?'),540,420,110,SP,'center',Math.min(1,q),14)}
  X.restore()}
function S2(t){ // secret 1: iron is pulled by magnets and gathers the field; aluminium is not 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('السر الأول: المغناطيس','Secret 1: magnetism'),MAG,1);
  const m=seg(t,4.4,4.9);const sn=eo(seg(t,4.6,5.0));
  // iron block pulled to the magnet
  magnetBar(lerp(150,300,sn),560,0,.8,m);X.save();X.globalAlpha*=m;rr(lerp(620,410,sn),510,160,100,12);vfill(IRON,510,610);shine(lerp(650,440,sn),530,30,8,1);X.restore();
  if(sn>=1)txt(T('ينجذب!','Pulled!'),700,580,52,SP,900,'center',seg(t,5.0,5.3));
  // field lines squeezed into the pot base
  const al0=seg(t,8.3,8.6);const f=seg(t,6.4,6.9)*(1-al0);if(al0>0){X.save();X.globalAlpha*=al0*.8;X.strokeStyle=MAG;X.lineWidth=6;X.setLineDash([14,12]);for(let i=0;i<7;i++){const x=180+i*120;X.beginPath();X.moveTo(x,1140);X.lineTo(x,760);X.stroke()}X.restore()}
  if(f>0){X.save();X.globalAlpha*=f;X.strokeStyle=MAG;X.lineWidth=6;for(let i=0;i<7;i++){const x=180+i*120;X.beginPath();X.moveTo(x,1140);X.quadraticCurveTo(x,1000,540+(x-540)*.35,930);X.stroke()}X.restore();
    X.save();X.globalAlpha*=f;rr(330,880,420,60,16);vfill(IRON,880,940);X.restore();glow(540,910,260,'rgba(185,140,255,.55)',f*(.6+.4*Math.sin(t*8)))}
  const al=seg(t,8.4,8.8);if(al>0){X.save();X.globalAlpha*=al;rr(330,880,420,60,16);vfill(AL,880,940);X.restore();
    X.save();X.globalAlpha*=al;X.strokeStyle=RED;X.lineWidth=14;X.lineCap='round';X.beginPath();X.moveTo(800,860);X.lineTo(900,960);X.moveTo(900,860);X.lineTo(800,960);X.stroke();X.restore();txt(T('ما ينجذب','Not pulled'),540,1240,48,AL,900,'center',al)}
  X.restore()}
function S3(t){ // secret 2: iron resists the current -> heat; aluminium lets it flow 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('السر الثاني: العناد','Secret 2: resistance'),HOT,1);
  const ir=seg(t,10.6,11.0);if(ir>0){X.save();X.globalAlpha*=ir;rr(130,470,820,300,26);vfill('#2C323D',470,770);X.restore();txt(T('حديد','Iron'),540,450,48,WH,900,'center',ir);electrons(150,930,490,260,t,.12,1,ir);
    const h=seg(t,12.6,14.0);if(h>0){glow(540,620,460,'rgba(255,106,31,.55)',h);particles('spark',160,480,920,760,10,t,h*.8);stroked(T('حرارة!','Heat!'),540,640,80,HOT,'center',seg(t,12.7,13.1),12)}}
  const al=seg(t,14.6,15.0);if(al>0){X.save();X.globalAlpha*=al;rr(130,880,820,300,26);vfill('#6F7A8A',880,1180);X.restore();txt(T('ألمنيوم','Aluminium'),540,860,48,AL,900,'center',al);electrons(150,930,900,260,t,.9,0,al);
    txt(T('يمر بسهولة','Flows easily'),540,1240,46,WAT,800,'center',seg(t,15.0,15.4))}
  X.restore()}
function S4(t){ // aluminium stays cold and the hob switches itself off; test your pot? 16.8–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  glassTop(540,1060,860,1);pot(540,1036,1.05,AL,1,0,t);
  const off=seg(t,17.0,17.4);if(off>0){const blink=t<18.6?(Math.sin(t*12)>0?1:.2):0;X.save();X.globalAlpha*=off*Math.max(blink,.15);X.beginPath();X.arc(855,1095,10,0,7);X.fillStyle=t<18.6?RED:'#333';X.fill();X.restore();
    stroked(T('بارد!','Cold!'),540,520,80,WAT,'center',off*(1-seg(t,20.6,20.9)),12);particles('rgba(190,230,255,.7)',300,650,780,1000,8,t,off*(1-seg(t,20.6,20.9))*.7)}
  const o=seg(t,18.8,19.2);if(o>0)txt(T('الطباخ طفى نفسه','The hob switched off'),540,1210,44,MU,800,'center',o);
  const q=back(seg(t,20.8,21.2));if(q>0){X.save();X.globalAlpha*=Math.min(1,q)*(1-seg(t,22.6,22.9));magnetBar(540,560,Math.sin(t*3)*.15,q*.9,1);X.restore();
    if(t>21.0)stroked(T('اختبار المغناطيس','The magnet test'),540,420,64,SP,'center',seg(t,21.0,21.4)*(1-seg(t,22.6,22.9)),10)}
  X.restore()}
function S5(t){ // magnet sticks to iron = works; slides off aluminium = won't 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  // pots seen from below: two bases
  X.save();X.beginPath();X.arc(320,820,190,0,7);rfill(IRON,320,820,190);X.restore();X.save();X.beginPath();X.arc(770,820,190,0,7);rfill(AL,770,820,190);X.restore();
  txt(T('حديد','Iron'),320,1070,48,WH,900,'center',1);txt(T('ألمنيوم','Aluminium'),770,1070,48,AL,900,'center',1);
  const s1=eo(seg(t,23.2,23.6));magnetBar(320,lerp(460,820,s1),0,.55,1);
  if(s1>=1){X.save();X.globalAlpha*=seg(t,23.6,23.9);X.strokeStyle='#3FD17A';X.lineWidth=16;X.lineCap='round';X.beginPath();X.moveTo(250,560);X.lineTo(300,610);X.lineTo(400,500);X.stroke();X.restore();txt(T('يشتغل','Works'),320,1140,44,'#3FD17A',900,'center',seg(t,23.6,23.9))}
  const s2=seg(t,25.0,26.6);const y2=s2<.35?lerp(460,820,eo(s2/.35)):820+Math.pow((s2-.35)/.65,2)*420;magnetBar(770,y2,(s2>.35?(s2-.35)*2:0),.55,seg(t,24.9,25.0)*(1-seg(t,26.3,26.6)));
  if(s2>.4){X.save();X.globalAlpha*=seg(t,25.5,25.8);X.strokeStyle=RED;X.lineWidth=16;X.lineCap='round';X.beginPath();X.moveTo(710,500);X.lineTo(830,620);X.moveTo(830,500);X.lineTo(710,620);X.stroke();X.restore();txt(T('ما يشتغل','Won\'t work'),770,1140,44,RED,900,'center',seg(t,25.5,25.8))}
  X.restore()}
function S6(t){ // next series teaser + subscribe 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;kernel(440,1220,.9,t,seg(t,27.6,27.9),1);kernel(640,1220,.9,t,seg(t,28.4,28.7),1);endCard(t,27.0,SP,T('بكرة: سر الفشار!','Tomorrow: popcorn!'));X.restore()}
function endCard(t,t0,col,headTxt){ // next series + subscribe
  const p=back(seg(t,t0,t0+.4));if(p>0){X.save();X.translate(540,560);X.scale(p,p);stroked(headTxt,0,0,80,col,'center',1,12);X.restore()}
  const s=back(seg(t,t0+.6,t0+1.0));if(s>0){X.save();X.translate(540,820);X.scale(s,s);const lab=T('اشترك','Subscribe');X.font='900 72px Cairo';const w=X.measureText(lab).width+200;
    rr(-w/2,-70,w,140,70);X.fillStyle='#FF0033';X.fill();X.restore();txt(lab,540+T(-40,40)*s,826,72,WH,900,'center',s);
    const bx=540+T(150,-170),by=820,sw=Math.sin(t*14)*.25*seg(t,t0+1.0,t0+1.3);X.save();X.globalAlpha*=s;X.translate(bx,by);X.rotate(sw);X.beginPath();X.moveTo(-26,18);X.quadraticCurveTo(-26,-30,0,-32);X.quadraticCurveTo(26,-30,26,18);X.closePath();X.fillStyle=WH;X.fill();X.beginPath();X.arc(0,24,8,0,7);X.fill();X.restore()}
  const h=seg(t,t0+1.3,t0+1.7);if(h>0)txt(T('سلسلة جديدة','A new series'),540,1010,48,WH,800,'center',h);
}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);glassTop(540,1060,900,1);pot(320,1036,.62,IRON,1,.9,1.3);pot(770,1036,.62,AL,1,0,1);magnetBar(540,600,0,.8,1);
  stroked(T('اختبار المغناطيس','Magnet test'),540,380,T(96,84),SP,'center',1,16);rr(390,1160,300,90,45);X.fillStyle=RED;X.fill();txt(T('الجزء ٢','Part 2'),540,1207,52,WH,900,'center',1)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
