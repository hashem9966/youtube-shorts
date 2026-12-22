/* Episode: كيف تعرف الطيور طريقها؟ الجزء ٢ (payoff). Third cue: the geomagnetic field. The Earth behaves like a giant magnet; birds sense the field's direction. Wiltschko & Wiltschko (Science 1972): European robins changed heading when the surrounding magnetic field was turned (Helmholtz coils). The sensor is most likely in the eye (radical-pair reactions, cryptochrome in retinal cones), still under study. Sources: Science 176:62-64 (1972); PMC4264356; Science News; Nature 2009 (nature08528). Recap of Part 1: sun and star compasses. */
const MAGF='#C27BFF',ROB='#7A5A3A',ROBB='#F07A2A',CU2='#E08A4A';
const SEA='#2F6FB5',ICE='#E8F4FF',LAND='#3FAE6A',SUN='#FFD23F',NIGHT='#070B1A',STR='#FFF7C2',CLD='#8A97AE',BK='#FF6A3D';
window.HIGHLIGHT=[['مغناطيس',MAGF],['بالمغناطيس',MAGF],['المغناطيسي',MAGF],['الحناء',ROBB],['عينه',D],['خلايا',D],['الثالث',SP],['ثلاث',SP],['بوصلات',D],['العسل',SP],['النحل',SP],['يحس',D],['٧٠',SP],['ألف',SP],['كيلو',SP],['خريطة',RED],['يضيع',RED],['الخرشنة',ICE],['قطب',ICE],['لقطب',ICE],['سنة',SP],['الشمس',SUN],['والوقت',SUN],['البوصلة',D],['وساعة',D],['النجوم',STR],['نجوم',STR],['غيم',CLD],['ثالث',SP],['اشترك',RED]];

function tern(x,y,s,t,a=1,dir=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s*dir,s);const f=Math.sin(t*9);
  // far wing
  X.beginPath();X.moveTo(-10,-6);X.quadraticCurveTo(-40,-60-f*60,-110,-40-f*90);X.quadraticCurveTo(-50,-20,-10,6);X.closePath();X.fillStyle=shade('#DDE6F0',-.25);X.fill();
  // tail fork
  X.beginPath();X.moveTo(-60,0);X.lineTo(-150,-28);X.lineTo(-100,4);X.lineTo(-150,30);X.closePath();X.fillStyle='#DDE6F0';X.fill();
  // body
  X.beginPath();X.ellipse(0,0,80,26,0,0,7);rfill('#F4F7FB',-10,-10,80);
  // head + black cap + beak
  X.beginPath();X.arc(72,-10,24,0,7);rfill('#F4F7FB',66,-16,24);X.beginPath();X.arc(72,-14,24,3.3,6.2);X.closePath();X.fillStyle='#111';X.fill();
  X.beginPath();X.moveTo(92,-12);X.lineTo(140,-4);X.lineTo(92,2);X.closePath();X.fillStyle=BK;X.fill();X.beginPath();X.arc(80,-12,4,0,7);X.fillStyle='#000';X.fill();
  // near wing
  X.beginPath();X.moveTo(10,-6);X.quadraticCurveTo(-20,-70-f*70,-100,-60-f*110);X.quadraticCurveTo(-30,-26,10,8);X.closePath();X.fillStyle='#EEF3F8';X.fill();X.strokeStyle='rgba(0,0,0,.15)';X.lineWidth=2;X.stroke();
  X.restore()}
function globe(x,y,r,a=1,rot=0){if(a<=0)return;X.save();X.globalAlpha*=a;glow(x,y,r*1.3,'rgba(94,160,255,.35)',1);X.beginPath();X.arc(x,y,r,0,7);rfill(SEA,x,y,r);X.save();X.clip();
  for(let i=0;i<6;i++){const lx=x+((rnd(i+3)*2-1)*r+rot*r*.4+r*3)%(r*2)-r;X.beginPath();X.ellipse(lx,y-r*.6+rnd(i+9)*r*1.2,r*.22+rnd(i)*r*.15,r*.12+rnd(i+1)*r*.1,rnd(i+2),0,7);X.fillStyle=LAND;X.fill()}
  X.fillStyle=ICE;X.fillRect(x-r,y-r,2*r,r*.28);X.fillRect(x-r,y+r*.74,2*r,r*.3);X.restore();shine(x-r*.4,y-r*.45,r*.25,r*.12,1);X.restore()}
function poleMap(t,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;rr(150,380,780,900,30);vfill(SEA,380,1280);
  X.save();rr(150,380,780,900,30);X.clip();X.fillStyle=ICE;X.beginPath();X.moveTo(150,380);for(let x=150;x<=930;x+=40)X.lineTo(x,470+Math.sin(x/50)*18);X.lineTo(930,380);X.fill();
  X.beginPath();X.moveTo(150,1280);for(let x=150;x<=930;x+=40)X.lineTo(x,1190+Math.sin(x/45)*18);X.lineTo(930,1280);X.fill();
  X.fillStyle=LAND;X.beginPath();X.ellipse(260,760,90,170,.2,0,7);X.fill();X.beginPath();X.ellipse(830,820,80,200,-.2,0,7);X.fill();X.restore();
  txt(T('القطب الشمالي','Arctic'),540,440,40,'#24486E',900,'center',1);txt(T('القطب الجنوبي','Antarctic'),540,1245,40,'#24486E',900,'center',1);X.restore()}
function route(k,a=1,back=0){const pts=[];for(let i=0;i<=40;i++){const u=i/40;pts.push([540+Math.sin(u*9)*150*(back?-1:1),500+u*680])}
  X.save();X.globalAlpha*=a;X.strokeStyle=back?SP:WH;X.lineWidth=7;X.setLineDash([18,14]);X.beginPath();const n=Math.max(1,Math.floor(k*40));for(let i=0;i<=n;i++){const p=pts[back?40-i:i];i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1])}X.stroke();X.setLineDash([]);X.restore();const p=pts[back?40-n:n];return p}
function compass(x,y,r,ang,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,r,0,7);rfill('#E9EEF5',x,y,r);X.lineWidth=8;X.strokeStyle='#8A97AE';X.stroke();X.translate(x,y);X.rotate(ang);
  X.beginPath();X.moveTo(0,-r*.8);X.lineTo(r*.16,0);X.lineTo(-r*.16,0);X.closePath();X.fillStyle=RED;X.fill();X.beginPath();X.moveTo(0,r*.8);X.lineTo(r*.16,0);X.lineTo(-r*.16,0);X.closePath();X.fillStyle='#3B4A66';X.fill();X.restore()}
function clock(x,y,r,t,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,r,0,7);rfill('#F4F7FB',x,y,r);X.lineWidth=8;X.strokeStyle=D;X.stroke();X.strokeStyle='#22304A';X.lineCap='round';
  X.lineWidth=8;X.beginPath();X.moveTo(x,y);X.lineTo(x+Math.sin(t)*r*.5,y-Math.cos(t)*r*.5);X.stroke();X.lineWidth=5;X.beginPath();X.moveTo(x,y);X.lineTo(x+Math.sin(t*12)*r*.75,y-Math.cos(t*12)*r*.75);X.stroke();X.restore()}
function nightDome(t,a=1,rot=0,cloud=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.arc(540,1060,430,Math.PI,0);X.closePath();const g=X.createRadialGradient(540,1060,50,540,1060,430);g.addColorStop(0,'#16224A');g.addColorStop(1,NIGHT);X.fillStyle=g;X.fill();X.save();X.clip();
  X.translate(540,1060);X.rotate(rot);for(let i=0;i<90;i++){const an=rnd(i+4)*6.283,rd=60+rnd(i+8)*360;const sx=Math.cos(an)*rd,sy=Math.sin(an)*rd;X.globalAlpha=a*(.5+.5*Math.sin(t*3+i));X.beginPath();X.arc(sx,sy,2+rnd(i)*3,0,7);X.fillStyle=STR;X.fill()}
  X.globalAlpha=a;X.beginPath();X.arc(0,-250,9,0,7);X.fillStyle=SP;X.shadowColor=SP;X.shadowBlur=20;X.fill();X.restore();
  if(cloud>0){for(let i=0;i<6;i++){const cx=lerp(-200,0,cloud)+150+i*160,cy=760+rnd(i+2)*200;X.save();X.globalAlpha*=cloud;X.beginPath();X.ellipse(cx,cy,150,62,0,0,7);vfill(CLD,cy-62,cy+62);X.restore()}}
  X.lineWidth=6;X.strokeStyle='#3A4A6A';X.beginPath();X.arc(540,1060,430,Math.PI,0);X.stroke();X.restore()}


function magnetBar(x,y,ang,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(ang);X.scale(s,s);
  rr(-130,-40,130,80,14);vfill(RED,-40,40);rr(0,-40,130,80,14);vfill('#3D7BFF',-40,40);txt('N',-65,10,56,WH,900,'center',1);txt('S',65,10,56,WH,900,'center',1);X.restore()}
function dipole(x,y,r,t,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.lineWidth=5;X.setLineDash([14,10]);X.lineDashOffset=-t*40;
  for(let i=1;i<=3;i++){X.strokeStyle=MAGF;X.globalAlpha=a*(1-i*.18);const w=r*(.55+i*.42);[1,-1].forEach(sd=>{X.beginPath();X.ellipse(x+sd*w*.92,y,w,r*(.75+i*.25),0,0,7);X.stroke()})}
  X.setLineDash([]);X.restore()}
function robin(x,y,s,t,a=1,ang=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(ang);X.scale(s,s);
  X.beginPath();X.moveTo(-60,0);X.lineTo(-120,-14);X.lineTo(-120,14);X.closePath();X.fillStyle=shade(ROB,-.2);X.fill();
  X.beginPath();X.ellipse(0,0,70,48,0,0,7);rfill(ROB,-10,-10,70);X.beginPath();X.ellipse(30,12,40,32,0,0,7);rfill(ROBB,30,6,40);
  X.beginPath();X.arc(58,-24,30,0,7);rfill(ROB,52,-30,30);X.beginPath();X.ellipse(66,-8,22,18,0,0,7);X.fillStyle=ROBB;X.fill();
  X.beginPath();X.arc(68,-30,5,0,7);X.fillStyle='#000';X.fill();X.beginPath();X.moveTo(84,-26);X.lineTo(108,-20);X.lineTo(84,-14);X.closePath();X.fillStyle='#2A2A2A';X.fill();
  X.beginPath();X.ellipse(-14,-8,44,22,-.2+Math.sin(t*6)*.05,0,7);X.fillStyle=shade(ROB,-.25);X.fill();X.restore()}
function cloudBank(t,a,y=520){if(a<=0)return;for(let i=0;i<6;i++){const cx=120+i*170+Math.sin(t*.6+i)*14,cy=y+rnd(i+5)*70;X.save();X.globalAlpha*=a;X.beginPath();X.ellipse(cx,cy,150,64,0,0,7);vfill(CLD,cy-64,cy+64);X.restore()}}
function bee(x,y,s,t,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);
  X.save();X.globalAlpha*=.6;[-1,1].forEach(sd=>{X.beginPath();X.ellipse(-6,-30,22,36,sd*.5+Math.sin(t*40)*.3*sd,0,7);X.fillStyle='rgba(220,240,255,.8)';X.fill()});X.restore();
  X.beginPath();X.ellipse(0,0,46,30,0,0,7);rfill('#F5B800',-8,-8,46);X.fillStyle='#2A1E10';[-14,8].forEach(bx=>X.fillRect(bx,-28,10,56));X.beginPath();X.arc(46,-4,18,0,7);rfill('#2A1E10',42,-8,18);X.restore()}

function S1(t){ // recap: sun and stars; under clouds? the third secret 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  const ic=seg(t,1.5,1.9);if(ic>0){X.save();X.globalAlpha*=ic;glow(330,560,160,'rgba(255,210,63,.5)',1);X.beginPath();X.arc(330,560,60,0,7);rfill(SUN,330,560,60);
    for(let i=0;i<5;i++){const an=-1.57+i*1.2566;X.lineTo(0,0)}X.restore();for(let i=0;i<6;i++)starDot2(650+rnd(i)*260,470+rnd(i+4)*180,6+rnd(i+2)*4,ic)}
  cloudBank(t,seg(t,2.6,3.2),560);if(seg(t,2.7,2.8)>0)glow(540,520,480,'rgba(220,230,255,.8)',seg(t,2.7,2.8)*(1-seg(t,2.85,3.1)));
  particles('rgba(160,190,230,.6)',100,620,980,1250,12,t,seg(t,2.8,3.2));
  tern(540,950,1,t,eo(seg(t,0,.4)));
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(540,1230);X.scale(q,q);stroked(T('السر ٣','Secret #3'),0,0,84,SP,'center',1,12);X.restore()}
  X.restore()}
function starDot2(x,y,r,a){glow(x,y,r*4,'rgba(255,247,194,.5)',a);X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,r,0,7);X.fillStyle=STR;X.fill();X.restore()}
function S2(t){ // the Earth is a giant magnet; field lines wrap the planet; birds feel them 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الأرض مغناطيس','Earth is a magnet'),MAGF,1);
  const g=eo(seg(t,4.4,4.9));globe(540,800,230,g,t*.2);
  const m=back(seg(t,4.8,5.2));if(m>0){X.save();X.globalAlpha*=Math.min(1,m)*.85;X.translate(540,800);X.rotate(-1.57);magnetBar(0,0,0,m*.9,1);X.restore()}
  dipole(540,800,230,t,seg(t,6.4,7.2));
  const b=seg(t,8.4,8.8);if(b>0){const u=(t-8.4)*.35;const an=-2.6+u;const w=230*(.55+2*.42);tern(540-w*.92+Math.cos(an)*w,800+Math.sin(an)*230*1.25,.5,t,b,-1);compass(820,1180,62,Math.sin(t*2)*.2,b)}
  X.restore()}
function S3(t){ // the robin experiment: turn the field and the bird turns 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('تجربة أبو الحنّاء','The robin test'),ROBB,1);
  // coils around a round cage
  X.save();X.globalAlpha*=seg(t,10.6,11.0);[[540,520],[540,1120]].forEach(c=>{X.beginPath();X.ellipse(c[0],c[1],360,70,0,0,7);X.strokeStyle=CU2;X.lineWidth=20;X.stroke()});
  X.beginPath();X.ellipse(540,820,300,300,0,0,7);X.strokeStyle='rgba(200,215,235,.35)';X.lineWidth=4;X.stroke();for(let i=0;i<12;i++){const an=i/12*6.283;X.beginPath();X.moveTo(540+Math.cos(an)*300,820+Math.sin(an)*300);X.lineTo(540,820);X.strokeStyle='rgba(200,215,235,.08)';X.stroke()}X.restore();
  const rot=lerp(0,.9,eio(seg(t,12.6,13.6)));const brot=lerp(0,.9,eio(seg(t,14.6,15.5)));
  const fa=seg(t,11.0,11.4);if(fa>0){X.save();X.globalAlpha*=fa;X.translate(540,820);X.rotate(rot);X.strokeStyle=MAGF;X.lineWidth=6;X.setLineDash([16,12]);for(let i=-2;i<=2;i++){X.beginPath();X.moveTo(-260,i*60);X.lineTo(260,i*60);X.stroke()}X.setLineDash([]);X.restore();
    arrow(540,820,540+Math.cos(rot)*250,820+Math.sin(rot)*250,MAGF,12,fa)}
  robin(540,820,1.05,t,seg(t,10.6,11.0),brot);
  if(seg(t,12.7,13.1)>0)stroked(T('غيّروا المجال','Field turned'),540,1250,56,MAGF,'center',seg(t,12.7,13.1)*(1-seg(t,14.4,14.6)),10);
  if(seg(t,14.7,15.1)>0)stroked(T('والطير لف معه!','The bird turned too!'),540,1250,56,SP,'center',seg(t,14.7,15.1),10);
  X.restore()}
function S4(t){ // the compass is probably in its eye: light-sensitive cells; still being studied 16.8–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  const z=eo(seg(t,17.0,17.8));robin(lerp(540,520,z),lerp(820,880,z),lerp(1,2.8,z),t,1-seg(t,18.6,19.0));
  const e=seg(t,18.6,19.0);if(e>0){X.save();X.globalAlpha*=e;X.beginPath();X.arc(540,800,300,0,7);rfill('#1A1410',540,800,300);X.beginPath();X.arc(540,800,300,0,7);X.lineWidth=14;X.strokeStyle=ROB;X.stroke();X.beginPath();X.arc(540,800,150,0,7);X.fillStyle='#050505';X.fill();shine(470,720,60,30,1);
    for(let i=0;i<16;i++){const an=i/16*6.283;const cx=540+Math.cos(an)*225,cy=800+Math.sin(an)*225;X.beginPath();X.arc(cx,cy,16,0,7);X.fillStyle=i%2?'#8F6BFF':'#5EC8FF';X.globalAlpha=e*(.5+.5*Math.sin(t*6+i));X.fill()}X.restore();
    txt(T('خلايا تحس بالمغناطيس','Cells that sense magnetism'),540,1220,46,MAGF,800,'center',seg(t,19.0,19.4))}
  dipole(540,800,180,t,seg(t,19.2,19.8)*.5);
  const s=back(seg(t,20.9,21.3));if(s>0){X.save();X.translate(540,420);X.scale(s,s);stroked(T('لغز للحين!','Still a mystery!'),0,0,72,SP,'center',1,12);X.restore()}
  X.restore()}
function S5(t){ // sun + stars + magnetism = 3 compasses in a little bird 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  const s1=back(seg(t,23.2,23.5)),s2=back(seg(t,23.8,24.1)),s3=back(seg(t,24.4,24.7));
  if(s1>0){X.save();X.translate(250,560);X.scale(s1,s1);glow(0,0,130,'rgba(255,210,63,.5)',1);X.beginPath();X.arc(0,0,64,0,7);rfill(SUN,0,0,64);X.restore()}
  if(s2>0){X.save();X.translate(540,560);X.scale(s2,s2);starDot2(0,0,26,1);starDot2(-50,40,10,1);starDot2(46,-36,12,1);X.restore()}
  if(s3>0){X.save();X.translate(830,560);X.scale(s3,s3);magnetBar(0,0,-.5,.6,1);X.restore()}
  const t3=seg(t,25.0,25.4);tern(540,920,1.1,t,1);
  if(t3>0){[250,540,830].forEach(x=>arrow(x,650,540+(x-540)*.3,820,SP,7,t3*.7));const k=back(t3);X.save();X.translate(540,1220);X.scale(k,k);stroked(T('٣ بوصلات!','3 compasses!'),0,0,84,SP,'center',1,12);X.restore()}
  X.restore()}
function S6(t){ // next series teaser + subscribe 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;bee(540+Math.sin(t*2)*120,1220+Math.sin(t*5)*16,1,t,1);endCard(t,27.0,'#F5B800',T('بكرة: سر العسل!','Tomorrow: honey!'));X.restore()}
function endCard(t,t0,col,headTxt){ // next series + subscribe
  const p=back(seg(t,t0,t0+.4));if(p>0){X.save();X.translate(540,560);X.scale(p,p);stroked(headTxt,0,0,80,col,'center',1,12);X.restore()}
  const s=back(seg(t,t0+.6,t0+1.0));if(s>0){X.save();X.translate(540,820);X.scale(s,s);const lab=T('اشترك','Subscribe');X.font='900 72px Cairo';const w=X.measureText(lab).width+200;
    rr(-w/2,-70,w,140,70);X.fillStyle='#FF0033';X.fill();X.restore();txt(lab,540+T(-40,40)*s,826,72,WH,900,'center',s);
    const bx=540+T(150,-170),by=820,sw=Math.sin(t*14)*.25*seg(t,t0+1.0,t0+1.3);X.save();X.globalAlpha*=s;X.translate(bx,by);X.rotate(sw);X.beginPath();X.moveTo(-26,18);X.quadraticCurveTo(-26,-30,0,-32);X.quadraticCurveTo(26,-30,26,18);X.closePath();X.fillStyle=WH;X.fill();X.beginPath();X.arc(0,24,8,0,7);X.fill();X.restore()}
  const h=seg(t,t0+1.3,t0+1.7);if(h>0)txt(T('سلسلة جديدة','A new series'),540,1010,48,WH,800,'center',h);
}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);globe(540,860,260,1,.5);dipole(540,860,260,0,.9);tern(560,700,1.1,.15,1);
  stroked(T('مغناطيس الأرض','Earth magnet'),540,380,T(100,84),SP,'center',1,16);rr(390,1180,300,90,45);X.fillStyle=RED;X.fill();txt(T('الجزء ٢','Part 2'),540,1227,52,WH,900,'center',1)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
