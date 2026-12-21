/* Episode: كيف تعرف الطيور طريقها؟ الجزء ١. Arctic terns average about 70,000 km a year (Egevang et al. 2010, PNAS: ~70,900 km average) flying between the Arctic and Antarctic and back. Birds use a time-compensated sun compass (Kramer's starling experiments, 1950s) and a star compass (Emlen's indigo buntings in a planetarium turned when the projected stars were moved). Under overcast skies birds still orient: a third cue (the magnetic compass), answered in Part 2. Sources: PNAS/PMC2836663, Yale e360, Newcastle University, Stanford Birds essays, Smithsonian National Zoo, Cornell All About Birds. Design time 0..30. */
const SEA='#2F6FB5',ICE='#E8F4FF',LAND='#3FAE6A',SUN='#FFD23F',NIGHT='#070B1A',STR='#FFF7C2',CLD='#8A97AE',BK='#FF6A3D';
window.HIGHLIGHT=[['٧٠',SP],['ألف',SP],['كيلو',SP],['خريطة',RED],['يضيع',RED],['الخرشنة',ICE],['قطب',ICE],['لقطب',ICE],['سنة',SP],['الشمس',SUN],['والوقت',SUN],['بوصلة',D],['وساعة',D],['النجوم',STR],['نجوم',STR],['غيم',CLD],['ثالث',SP],['اشترك',RED]];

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

function S1(t){ // hook 0–4.2: 70,000 km a year, no map, how?
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  globe(540,820,330,eo(seg(t,0,.4)),t*.3);
  const k=(t*.45)%1;const an=-1.57+k*6.283;tern(540+Math.cos(an)*400,820+Math.sin(an)*400,.75,t,1,Math.sin(an)>0?-1:1);
  const n=Math.round(lerp(0,70,eo(seg(t,.2,1.4))));stroked(T(AR(n)+' ألف كم','70,000 km'),540,1250,70,SP,'center',seg(t,.1,.4),10);
  const m=seg(t,1.5,1.9)*(1-seg(t,2.8,3.0));if(m>0){X.save();X.globalAlpha*=m;rr(230,330,150,120,12);vfill('#E7D7A8',330,450);X.strokeStyle='#B04030';X.lineWidth=5;X.beginPath();X.moveTo(260,360);X.lineTo(310,420);X.lineTo(350,350);X.stroke();
    rr(700,310,100,170,18);vfill('#2B3550',310,480);[[230,330,380,450],[700,310,800,480]].forEach(b=>{X.strokeStyle=RED;X.lineWidth=14;X.lineCap='round';X.beginPath();X.moveTo(b[0]-10,b[1]-10);X.lineTo(b[2]+10,b[3]+10);X.stroke()});X.restore()}
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(540,400);X.scale(q,q);stroked(T('كيف؟','How?'),0,0,130,SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // the Arctic tern: pole to pole and back every year 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  const intro=1-seg(t,6.2,6.6);if(intro>0){X.save();X.globalAlpha*=intro;chip(T('الخرشنة القطبية','The Arctic tern'),ICE,1);particles('dust',120,400,960,1250,10,t,.6);tern(540,800,2.1,t,eo(seg(t,4.4,4.9)));X.restore()}
  const m=seg(t,6.4,6.8);if(m>0){X.save();X.globalAlpha*=m;poleMap(t,1);const p=route(seg(t,6.6,8.3),1,0);
    if(t<8.4)tern(p[0],p[1],.5,t,1,1);else{const q=route(seg(t,8.5,10.1),1,1);tern(q[0],q[1],.5,t,1,-1);stroked(T('وترجع!','And back!'),540,830,64,SP,'center',seg(t,8.5,8.9),10)}X.restore()}
  X.restore()}
function S3(t){ // secret 1: the sun + the time of day = compass and clock 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('السر الأول: الشمس','Secret 1: the Sun'),SUN,1);
  const u=seg(t,10.6,16.6);const sx=lerp(180,900,u),sy=760-Math.sin(u*Math.PI)*330;glow(sx,sy,200,'rgba(255,210,63,.55)',1);X.beginPath();X.arc(sx,sy,62,0,7);rfill(SUN,sx,sy,62);
  X.save();X.strokeStyle='rgba(255,210,63,.35)';X.lineWidth=5;X.setLineDash([12,12]);X.beginPath();for(let i=0;i<=30;i++){const v=i/30;const xx=lerp(180,900,v),yy=760-Math.sin(v*Math.PI)*330;i?X.lineTo(xx,yy):X.moveTo(xx,yy)}X.stroke();X.restore();
  tern(540,1000,1,t,1);
  const b=seg(t,12.7,13.1);if(b>0){arrow(560,940,sx,sy+70,SUN,6,b*.8);txt(T('الاتجاه = الشمس + الساعة','Direction = Sun + time'),540,1215,44,WH,800,'center',b)}
  const c=back(seg(t,14.6,15.0));if(c>0){X.save();X.globalAlpha*=Math.min(1,c);rr(270,380,540,210,40);X.fillStyle='rgba(15,25,45,.85)';X.fill();X.restore();compass(420,485,80,Math.sin(t*2)*.3,Math.min(1,c));clock(660,485,80,t,Math.min(1,c))}
  X.restore()}
function S4(t){ // secret 2: stars; planetarium experiment 16.8–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('السر الثاني: النجوم','Secret 2: the stars'),STR,1);
  const rot=lerp(0,1.2,eio(seg(t,21.0,22.4)));nightDome(t,1,rot);
  const lab=seg(t,18.9,19.3);if(lab>0){txt(T('قبة نجوم صناعية','A planetarium'),540,520,48,STR,800,'center',lab)}
  // funnel cage with a small bird; its heading follows the dome
  X.save();X.globalAlpha*=seg(t,18.8,19.2);X.beginPath();X.moveTo(440,1060);X.lineTo(640,1060);X.lineTo(600,960);X.lineTo(480,960);X.closePath();X.fillStyle='rgba(200,215,235,.25)';X.fill();X.strokeStyle='#9FB0C8';X.lineWidth=4;X.stroke();X.restore();
  const hd=-Math.PI/2+rot;if(seg(t,18.8,19.2)>0){tern(540,1000,.38,t*.3,seg(t,18.8,19.2));arrow(540,940,540+Math.cos(hd)*170,940+Math.sin(hd)*170,SP,10,seg(t,19.4,19.8))}
  const g=seg(t,22.0,22.4);if(g>0)stroked(T('غيّرت اتجاهها!','It turned too!'),540,1220,58,SP,'center',g,10);
  X.restore()}
function S5(t){ // cliffhanger: clouds, no sun, no stars, still finds the way. A third secret? 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  nightDome(t,1,0,eo(seg(t,23.2,24.0)));particles('rgba(160,190,230,.6)',150,640,930,1060,14,t,seg(t,23.4,23.8));
  const fl=seg(t,23.4,23.5)*(1-seg(t,23.6,23.9));if(fl>0)glow(540,760,500,'rgba(220,230,255,.8)',fl);
  tern(540,1000,.7,t,1);
  const q=back(seg(t,25.0,25.4));if(q>0){X.save();X.translate(540,500);X.scale(q,q);stroked(T('سر ثالث؟','A third secret?'),0,0,T(96,80),SP,'center',1,14);X.restore()}
  X.restore()}
function S6(t){ // part 2 tomorrow + subscribe 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;tern(540,1210,.6,t,1);endCard(t,27.0,ICE);X.restore()}
function endCard(t,t0,col){ // series end card: part 2 tomorrow + subscribe
  const p=back(seg(t,t0,t0+.4));if(p>0){X.save();X.translate(540,560);X.scale(p,p);stroked(T('الجزء ٢ بكرة','Part 2 tomorrow'),0,0,T(92,80),col,'center',1,12);X.restore()}
  const s=back(seg(t,t0+.6,t0+1.0));if(s>0){X.save();X.translate(540,820);X.scale(s,s);const lab=T('اشترك','Subscribe');X.font='900 72px Cairo';const w=X.measureText(lab).width+200;
    rr(-w/2,-70,w,140,70);X.fillStyle='#FF0033';X.fill();X.restore();txt(lab,540+T(-40,40)*s,826,72,WH,900,'center',s);
    const bx=540+T(150,-170),by=820,sw=Math.sin(t*14)*.25*seg(t,t0+1.0,t0+1.3);X.save();X.globalAlpha*=s;X.translate(bx,by);X.rotate(sw);X.beginPath();X.moveTo(-26,18);X.quadraticCurveTo(-26,-30,0,-32);X.quadraticCurveTo(26,-30,26,18);X.closePath();X.fillStyle=WH;X.fill();X.beginPath();X.arc(0,24,8,0,7);X.fill();X.restore()}
  const h=seg(t,t0+1.3,t0+1.7);if(h>0)txt(T('عشان ما يفوتك','So you don\'t miss it'),540,1010,48,WH,800,'center',h);
}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);globe(540,860,300,1,.5);tern(560,760,1.3,.15,1);compass(820,1080,70,.4,1);
  stroked(T('بوصلة في الراس','Compass in its head'),540,380,T(100,84),SP,'center',1,16);rr(390,1180,300,90,45);X.fillStyle=RED;X.fill();txt(T('الجزء ١','Part 1'),540,1227,52,WH,900,'center',1)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
