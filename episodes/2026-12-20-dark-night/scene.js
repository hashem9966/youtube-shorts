/* Episode: ليش السماء مظلمة بالليل؟ (Olbers' paradox: if the universe were infinite, eternal and static, every line of sight would end on a star and the night sky would be as bright as the Sun's surface. Resolution: the universe has a finite age, about 13.8 billion years, so light from beyond a certain distance has not reached us yet; and cosmic expansion redshifts distant light out of the visible range. Sources: Penn State ASTRO 801; HyperPhysics (GSU); AMNH; Scientific American). Design time 0..30. */
const STAR='#FFF7C2',SKYD='#05070F',BLZ='#FFE7A0',LITE='#8FD3FF',RD2='#FF5A5A',IR='#B03050',EYE='#F4F7FB';
window.HIGHLIGHT=[['مليارات',SP],['النجوم',STAR],['أسود',MU],['قرون',SP],['السنين',SP],['نهاية',LITE],['نجمة',STAR],['تولع',BLZ],['الشمس',BLZ],['عمر',SP],['١٣٫٨',SP],['مليار',SP],['الضوء',LITE],['يتمدد',RD2],['يمط',RD2],['بداية',SP],['الكون',LITE],
 ['Billions',SP],['stars',STAR],['black',MU],['centuries',SP],['forever',LITE],['star',STAR],['blaze',BLZ],['age',SP],['13.8',SP],['billion',SP],['light',LITE],['hasn\'t',RED],['stretches',RD2],['stretching',RD2],['began',SP],['universe',LITE]];

function sky(t,a,n=140,bright=0){if(a<=0)return;X.save();X.globalAlpha*=a;rr(90,400,900,880,30);X.save();X.clip();X.fillStyle=SKYD;X.fillRect(90,400,900,880);
  if(bright>0){X.globalAlpha*=1;X.fillStyle=`rgba(255,231,160,${bright})`;X.fillRect(90,400,900,880)}
  for(let i=0;i<n;i++){const x=90+rnd(i+1)*900,y=400+rnd(i+71)*880,r=1+rnd(i+33)*3,tw=.5+.5*Math.sin(t*3+i);X.globalAlpha=a*(.4+.6*tw);X.beginPath();X.arc(x,y,r,0,7);X.fillStyle=STAR;X.fill()}
  X.restore();X.restore()}
function ground(t,a){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.moveTo(90,1180);for(let x=90;x<=990;x+=30)X.lineTo(x,1150+Math.sin(x/70)*22);X.lineTo(990,1280);X.lineTo(90,1280);X.closePath();X.fillStyle='#0A0F1A';X.fill();
  X.fillStyle='#111A2A';X.beginPath();X.arc(300,1150,16,0,7);X.fill();X.fillRect(290,1150,20,60);X.restore()}
function eye(x,y,s,a){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.beginPath();X.moveTo(-70,0);X.quadraticCurveTo(0,-50,70,0);X.quadraticCurveTo(0,50,-70,0);X.fillStyle=EYE;X.fill();X.beginPath();X.arc(0,0,26,0,7);rfill('#4A7BD0',0,0,26);X.beginPath();X.arc(0,0,11,0,7);X.fillStyle='#0E1A30';X.fill();X.restore()}
function starDot(x,y,r,col,a=1){if(a<=0)return;glow(x,y,r*4,'rgba(255,247,194,.5)',a);X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,r,0,7);rfill(col,x,y,r);X.restore()}

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  sky(t,eo(seg(t,0,.5)),Math.floor(lerp(30,260,seg(t,.2,1.4))));ground(t,1);
  const q=back(seg(t,1.6,2.0));if(q>0){X.save();X.translate(540,820);X.scale(q,q);stroked('?',0,0,200,SP,'center',1,14);X.restore()}
  const s=seg(t,2.9,3.3);if(s>0)stroked(T('لغز قديم!','An old puzzle!'),540,1240,60,SP,'center',s,10);
  X.restore()}
function S2(t){ // infinite universe: every line of sight hits a star → sky ablaze 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('لو الكون بلا نهاية','If space were endless'),LITE,1);
  const fill=seg(t,8.4,9.6);sky(t,1,60,fill*.85);
  eye(200,1150,1,1);
  const k=seg(t,6.4,8.2);for(let i=0;i<9;i++){const an=-1.45+i*.16;const L=(380+rnd(i+5)*420)*k;const x2=200+Math.cos(an)*L,y2=1150+Math.sin(an)*L;X.save();X.globalAlpha*=.7*(1-fill*.6);X.strokeStyle=LITE;X.lineWidth=4;X.setLineDash([10,8]);X.beginPath();X.moveTo(200,1150);X.lineTo(x2,y2);X.stroke();X.restore();if(k>=1)starDot(x2,y2,10,STAR,1-fill*.5)}
  if(fill>0){glow(540,800,600,'rgba(255,231,160,.6)',fill);stroked(T('سما مولّعة!','A blazing sky!'),540,820,70,'#7A4A10','center',seg(t,9.0,9.4),10)}
  X.restore()}
function S3(t){ // the universe has an age ~13.8 billion years; light needs time 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('عمر الكون','The universe\'s age'),SP,1);
  // timeline bar
  const k=seg(t,10.6,12.4);X.save();rr(140,560,800,40,20);X.fillStyle='rgba(255,255,255,.1)';X.fill();rr(T(940-800*k,140),560,800*k,40,20);const g=X.createLinearGradient(T(940,140),0,T(140,940),0);g.addColorStop(0,'#FFB020');g.addColorStop(1,'#5EC8FF');X.fillStyle=g;X.fill();X.restore();
  txt(T('الانفجار العظيم','Big Bang'),T(860,220),660,34,G,800,'center',seg(t,10.8,11.2));txt(T('اليوم','Today'),T(220,860),660,34,LITE,800,'center',seg(t,11.6,12.0));
  const n=back(seg(t,12.6,13.0));if(n>0){X.save();X.translate(540,480);X.scale(n,n);stroked(T('١٣٫٨ مليار سنة','13.8 billion years'),0,0,64,SP,'center',1,10);X.restore()}
  // light pulse travelling from a far star to the eye
  const l=seg(t,14.6,16.4);eye(200,1050,1,seg(t,14.6,15.0));starDot(880,860,16,STAR,seg(t,14.6,15.0));
  if(l>0){const x=lerp(860,240,l),y=lerp(868,1040,l);X.save();X.strokeStyle=LITE;X.lineWidth=5;X.setLineDash([12,10]);X.globalAlpha*=.5;X.beginPath();X.moveTo(860,868);X.lineTo(240,1040);X.stroke();X.restore();starDot(x,y,9,LITE,1);
    txt(T('الضوء يمشي…','Light travels…'),540,1220,44,LITE,800,'center',seg(t,15.0,15.4))}
  X.restore()}
function S4(t){ // far starlight hasn't arrived yet 16.8–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('للحين ما وصل','Still on its way'),RED,1);
  const cx=540,cy=880;eye(cx,cy,.9,1);
  const R=seg(t,17.0,18.4);X.save();X.globalAlpha*=.8;X.strokeStyle=LITE;X.lineWidth=5;X.setLineDash([14,10]);X.beginPath();X.arc(cx,cy,300*R,0,7);X.stroke();X.restore();
  if(R>0)txt(T('الضوء اللي وصلنا','Light that reached us'),cx,cy-320,36,LITE,800,'center',seg(t,18.0,18.4));
  for(let i=0;i<10;i++){const an=i*.628+.3,rr2=(i%2?190:250);starDot(cx+Math.cos(an)*rr2,cy+Math.sin(an)*rr2,8,STAR,R)}
  const f=seg(t,19.0,21.0);for(let i=0;i<8;i++){const an=i*.785+.1,d=470;const sx=cx+Math.cos(an)*d,sy=cy+Math.sin(an)*d*.8;if(sy<380||sy>1290)continue;starDot(sx,sy,9,'#C9B37A',f*.6);
    const p=((t*.3+i/8)%1)*.35;X.save();X.globalAlpha*=f*.8;X.beginPath();X.arc(lerp(sx,cx,p),lerp(sy,cy,p),6,0,7);X.fillStyle=LITE;X.fill();X.restore()}
  if(seg(t,21.0,21.4)>0)stroked(T('وفيه سر أغرب…','A stranger secret…'),cx,1260,56,SP,'center',seg(t,21.0,21.4),9);
  X.restore()}
function S5(t){ // expansion stretches light until it's invisible 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الكون يتمدد','Space stretches'),RD2,1);
  const s=eio(seg(t,23.2,25.6));const len=lerp(110,420,s);
  const col=s<.5?(s<.25?'#5EC8FF':'#FFE45C'):(s<.8?RD2:IR);
  X.save();X.strokeStyle=col;X.lineWidth=10;X.shadowColor=col;X.shadowBlur=16;X.globalAlpha*=1-seg(t,25.4,26.4)*.8;X.beginPath();for(let x=120;x<=960;x+=4){const yy=820-Math.sin((x-120)/len*6.283-t*3)*90;x==120?X.moveTo(x,yy):X.lineTo(x,yy)}X.stroke();X.restore();
  arrow(380,560,180,560,RD2,8,seg(t,23.4,23.8));arrow(700,560,900,560,RD2,8,seg(t,23.4,23.8));
  const q=back(seg(t,25.0,25.4));if(q>0){X.save();X.translate(540,1150);X.scale(q,q);stroked(T('وين يروح؟','Where does it go?'),0,0,T(76,64),SP,'center',1,12);X.restore()}
  X.restore()}
function S6(t){ // part 2 tomorrow + subscribe 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;sky(t,1,120);ground(t,1);endCard(t,27.0,SP);X.restore()}
function endCard(t,t0,col){ // series end card: part 2 tomorrow + subscribe
  const p=back(seg(t,t0,t0+.4));if(p>0){X.save();X.translate(540,560);X.scale(p,p);stroked(T('الجزء ٢ بكرة','Part 2 tomorrow'),0,0,T(92,80),col,'center',1,12);X.restore()}
  const s=back(seg(t,t0+.6,t0+1.0));if(s>0){X.save();X.translate(540,820);X.scale(s,s);const lab=T('اشترك','Subscribe');X.font='900 72px Cairo';const w=X.measureText(lab).width+200;
    rr(-w/2,-70,w,140,70);X.fillStyle='#FF0033';X.fill();X.restore();txt(lab,540+T(-40,40)*s,826,72,WH,900,'center',s);
    // bell
    const bx=540+T(1,-1)*(-(X.measureText?0:0))+T(150,-170),by=820,sw=Math.sin(t*14)*.25*seg(t,t0+1.0,t0+1.3);X.save();X.globalAlpha*=s;X.translate(bx,by);X.rotate(sw);X.beginPath();X.moveTo(-26,18);X.quadraticCurveTo(-26,-30,0,-32);X.quadraticCurveTo(26,-30,26,18);X.closePath();X.fillStyle=WH;X.fill();X.beginPath();X.arc(0,24,8,0,7);X.fill();X.restore()}
  const h=seg(t,t0+1.3,t0+1.7);if(h>0)txt(T('عشان ما يفوتك','So you don\'t miss it'),540,1010,48,WH,800,'center',h);
}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);sky(1,1,220);ground(1,1);stroked('?',540,820,220,SP,'center',1,16);stroked(T('ليش أسود؟','Black sky?'),540,330,T(110,96),SP,'center',1,16);rr(390,1160,300,90,45);X.fillStyle=RED;X.fill();txt(T('الجزء ١','Part 1'),540,1207,52,WH,900,'center',1)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
