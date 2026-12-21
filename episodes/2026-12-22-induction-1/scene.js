/* Episode: الطباخ الحثّي (الإنداكشن) الجزء ١. A copper coil under the glass carries alternating current (typically ~20–75 kHz, i.e. more than 20,000 reversals a second); this makes an alternating magnetic field that passes through the glass and induces eddy currents in the base of an iron/steel pot; the pot's resistance turns them into heat, so the pot heats itself. Plain aluminium pans do not work on a standard induction hob (non-ferromagnetic). Cliffhanger: why not aluminium? Sources: Wikipedia "Induction cooking", PBS NOVA, HowStuffWorks, ExplainThatStuff, US patents (20–75 kHz). Design time 0..30. */
const CU='#E08A4A',MAG='#B98CFF',GL='#1A2233',IRON='#4A5260',AL='#C8D0DA',HOT='#FF6A1F',WAT='#5EC8FF';
window.HIGHLIGHT=[['نار',FL],['يغلي',HOT],['مغناطيس',MAG],['مغناطيسي',MAG],['٢٠',SP],['ألف',SP],['نحاس',CU],['تيار',SP],['تيارات',SP],['الزجاج',WAT],['الحديد',MU],['وتسخنه',HOT],['بنفسه',HOT],['ألمنيوم',AL],['ليش',RED],['اشترك',RED]];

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

function S1(t){ // hook 0–4.2: pot boils, no flame; a magnet flips 20,000×/s
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  glassTop(540,1010,860,eo(seg(t,0,.4)),.4);pot(540,985,1,IRON,eo(seg(t,0,.4)),.4+.6*seg(t,0,1.2),t);
  // crossed-out flame
  const f=seg(t,.4,.8)*(1-seg(t,1.4,1.7));if(f>0){X.save();X.globalAlpha*=f;flames(840,560,120,t,1);X.strokeStyle=RED;X.lineWidth=16;X.lineCap='round';X.beginPath();X.moveTo(760,470);X.lineTo(920,630);X.stroke();X.restore()}
  const m=back(seg(t,1.5,1.9));if(m>0){X.save();X.globalAlpha*=1-seg(t,2.8,3.0);magnetBar(540,430,Math.round(t*8)*Math.PI,m,1);stroked(T('٢٠ ألف مرة/ث','20,000×/sec'),540,1210,62,SP,'center',m,10);X.restore()}
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(540,420);X.scale(q,q);stroked(T('كيف؟','How?'),0,0,130,SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // cutaway: copper coil under the glass, AC flipping 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('تحت الزجاج','Under the glass'),WAT,1);
  const g=1-.75*seg(t,4.6,5.4);X.save();X.globalAlpha*=g;glassTop(540,640,860,1);X.restore();
  X.save();X.globalAlpha*=1-g;rr(110,614,860,30,10);X.strokeStyle='rgba(94,200,255,.7)';X.lineWidth=4;X.stroke();X.restore();
  coil(540,900,760,t,eo(seg(t,4.6,5.2)),0,1,90);
  const c=seg(t,6.4,6.8);const dir=(t>8.4)?(Math.sin(t*14)>0?1:-1):1;coil(540,900,760,t*(t>8.4?3:1),0,c,dir,90);
  if(c>0){bolt(330,1060,.6,SP,c);txt(T('تيار كهربا','Electric current'),540,1080,50,SP,800,'center',c)}
  const fl=seg(t,8.4,8.8);if(fl>0){const d=Math.sin(t*14)>0;arrow(d?380:700,1170,d?700:380,1170,SP,12,fl);stroked(T('يقلب اتجاهه!','Flips direction!'),540,1260,56,WH,'center',fl,8)}
  X.restore()}
function S3(t){ // flipping magnetic field passes through the glass to the iron pot 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('مجال مغناطيسي','Magnetic field'),MAG,1);
  coil(540,1060,620,t*3,1,.7,Math.sin(t*14)>0?1:-1,50);
  X.save();X.globalAlpha*=.55;rr(110,840,860,34,10);vfill(GL,840,874);X.restore();X.save();X.globalAlpha*=.9;rr(110,840,860,34,10);X.strokeStyle='rgba(94,200,255,.75)';X.lineWidth=4;X.stroke();X.restore();
  fieldLines(540,1060,t,seg(t,10.6,11.2),lerp(.5,1.1,seg(t,12.6,13.6)));
  const p=seg(t,12.6,13.0);if(p>0){glow(540,857,380,'rgba(185,140,255,.5)',p*(1-seg(t,13.6,14.4)));stroked(T('يخترق الزجاج!','Right through glass!'),540,1250,52,WAT,'center',p,8)}
  const d=eo(seg(t,14.6,15.4));if(d>0)pot(540,lerp(420,838,d),.9,IRON,d,0,t);
  if(seg(t,15.4,15.8)>0)txt(T('حديد','Iron'),540,560,56,WH,900,'center',seg(t,15.4,15.8));
  X.restore()}
function S4(t){ // eddy currents in the iron base heat the pot itself 16.8–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  const heat=seg(t,18.8,21.5);glassTop(540,1060,860,1,heat*.25);pot(540,1036,1.15,IRON,1,heat,t);
  X.save();X.globalAlpha*=.6;fieldLines(540,1150,t,1,.45);X.restore();
  const e=seg(t,17.0,17.6);[-130,0,130].forEach((dx,i)=>eddy(540+dx,1000,58,t+i,e,i%2?-1:1));
  if(e>0)chip(T('تيارات تدور في القاع','Currents swirl in the base'),SP,e);
  const h=seg(t,19.0,19.4);if(h>0){particles('spark',300,960,780,1020,8,t,h*.7)}
  const s=back(seg(t,20.9,21.3));if(s>0){X.save();X.translate(540,520);X.scale(s,s);stroked(T('القدر يسخن نفسه!','The pot heats itself!'),0,0,T(64,58),HOT,'center',1,10);X.restore()}
  // glass stays dark: cool marker
  const c=seg(t,21.4,21.8);if(c>0){txt(T('الحرارة من القدر','Heat comes from the pot'),540,1215,40,WH,800,'center',c)}
  X.restore()}
function S5(t){ // cliffhanger: aluminium pot, nothing happens. Why? 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('قدر ألمنيوم','Aluminium pot'),AL,1);
  const d=eo(seg(t,23.2,23.8));glassTop(540,1060,860,1);pot(540,lerp(600,1036,d),1.05,AL,1,0,t);
  const x=back(seg(t,25.0,25.4));if(x>0){X.save();X.translate(925,1095);X.scale(x,x);X.strokeStyle=RED;X.lineWidth=8;X.lineCap='round';X.beginPath();X.moveTo(-14,-12);X.lineTo(14,12);X.moveTo(14,-12);X.lineTo(-14,12);X.stroke();X.restore();
    X.save();X.translate(540,450);X.scale(x,x);stroked(T('ما يسخن! ليش؟','No heat! Why?'),0,0,T(84,72),SP,'center',1,12);X.restore()}
  X.restore()}
function S6(t){ // part 2 tomorrow + subscribe 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;pot(540,1240,.42,IRON,1,.6,t);endCard(t,27.0,MAG);X.restore()}
function endCard(t,t0,col){ // series end card: part 2 tomorrow + subscribe
  const p=back(seg(t,t0,t0+.4));if(p>0){X.save();X.translate(540,560);X.scale(p,p);stroked(T('الجزء ٢ بكرة','Part 2 tomorrow'),0,0,T(92,80),col,'center',1,12);X.restore()}
  const s=back(seg(t,t0+.6,t0+1.0));if(s>0){X.save();X.translate(540,820);X.scale(s,s);const lab=T('اشترك','Subscribe');X.font='900 72px Cairo';const w=X.measureText(lab).width+200;
    rr(-w/2,-70,w,140,70);X.fillStyle='#FF0033';X.fill();X.restore();txt(lab,540+T(-40,40)*s,826,72,WH,900,'center',s);
    const bx=540+T(150,-170),by=820,sw=Math.sin(t*14)*.25*seg(t,t0+1.0,t0+1.3);X.save();X.globalAlpha*=s;X.translate(bx,by);X.rotate(sw);X.beginPath();X.moveTo(-26,18);X.quadraticCurveTo(-26,-30,0,-32);X.quadraticCurveTo(26,-30,26,18);X.closePath();X.fillStyle=WH;X.fill();X.beginPath();X.arc(0,24,8,0,7);X.fill();X.restore()}
  const h=seg(t,t0+1.3,t0+1.7);if(h>0)txt(T('عشان ما يفوتك','So you don\'t miss it'),540,1010,48,WH,800,'center',h);
}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);glassTop(540,1060,860,1,.3);pot(540,1036,1.1,IRON,1,.8,1.3);X.save();X.globalAlpha*=.7;fieldLines(540,1130,1,1,.5);X.restore();magnetBar(540,560,0,.9,1);
  stroked(T('سر المغناطيس','Magnet secret'),540,360,T(104,92),SP,'center',1,16);rr(390,1160,300,90,45);X.fillStyle=RED;X.fill();txt(T('الجزء ١','Part 1'),540,1207,52,WH,900,'center',1)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
