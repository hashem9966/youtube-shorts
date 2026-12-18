/* Episode: لماذا يلمع الألماس؟ (diamond's refractive index is about 2.42, so light travels about 2.4 times slower inside it and bends sharply on entering; its critical angle is about 24° (glass about 42°), so most light that hits an inner face is totally internally reflected; a well-proportioned cut returns it out of the top (brilliance), and dispersion splits it into spectral colours ("fire"). Sources: GIA "Modeling the appearance of the round brilliant cut diamond"; UCF Physics, Geometric Optics; UT Austin refraction handout). Design time 0..30. */
const DIA='#CFEFFF',RAY='#FFF7C2',GLS='#9FD8C8',RB=['#FF4D4D','#FF9F1C','#FFE45C','#4CD964','#5EC8FF','#7B6CFF'];
window.HIGHLIGHT=[['الضوء',RAY],['الألماس',DIA],['يبطئ',SP],['مرتين',SP],['باللمعة',SP],['ينحني',SP],['زاوية',G],['٢٤',G],['يرتد',RED],['ينحبس',RED],['لعينك',SP],['القص',D],['قزح',RB[4]],['الزجاج',GLS],['فيهرب',GLS],['سجن',RED],
 ['light',RAY],['diamond',DIA],['slows',SP],['2.4',SP],['sparkle',SP],['bends',SP],['angle',G],['24',G],['bounces',RED],['trapped',RED],['cut',D],['rainbow',RB[4]],['Glass',GLS],['escapes',GLS],['prison',RED]];

// side profile of a brilliant cut, centred at (x,y), width 2*w
function gemPts(x,y,w){return {tl:[x-w*.55,y-w*.45],tr:[x+w*.55,y-w*.45],gl:[x-w,y],gr:[x+w,y],cu:[x,y+w*.95]}}
function gem(x,y,w,col,a=1,t=0){if(a<=0)return;const p=gemPts(x,y,w);X.save();X.globalAlpha*=a;glow(x,y,w*1.5,'rgba(207,239,255,.25)',1);
  X.beginPath();X.moveTo(...p.tl);X.lineTo(...p.tr);X.lineTo(...p.gr);X.lineTo(...p.cu);X.lineTo(...p.gl);X.closePath();
  const g=X.createLinearGradient(x-w,y-w,x+w,y+w);g.addColorStop(0,'rgba(255,255,255,.55)');g.addColorStop(.5,col+'55');g.addColorStop(1,'rgba(255,255,255,.25)');X.fillStyle=g;X.fill();
  X.strokeStyle='rgba(255,255,255,.85)';X.lineWidth=4;X.stroke();X.lineWidth=2;X.strokeStyle='rgba(255,255,255,.45)';
  X.beginPath();X.moveTo(...p.gl);X.lineTo(...p.gr);[[-.55,-.2],[-.2,0],[.2,0],[.55,.2]].forEach(([u,v])=>{X.moveTo(x+u*w,y-w*.45);X.lineTo(x+v*w*2.2,y)});[-.6,-.2,.2,.6].forEach(u=>{X.moveTo(x+u*w,y);X.lineTo(...p.cu)});X.stroke();
  for(let i=0;i<5;i++){const tw=.5+.5*Math.sin(t*3+i*1.7);const sx=x+(rnd(i+4)-.5)*w*1.4,sy=y-w*.3+(rnd(i+9)-.5)*w*.6;X.save();X.globalAlpha*=tw;X.strokeStyle='#fff';X.lineWidth=4;X.beginPath();X.moveTo(sx-20,sy);X.lineTo(sx+20,sy);X.moveTo(sx,sy-20);X.lineTo(sx,sy+20);X.stroke();X.restore()}
  X.restore()}
function ray(pts,k,col,w=8,a=1){if(a<=0||k<=0)return;let L=0;const segs=[];for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);segs.push(d);L+=d}let rem=L*k;
  X.save();X.globalAlpha*=a;X.strokeStyle=col;X.lineWidth=w;X.lineCap='round';X.lineJoin='round';X.shadowColor=col;X.shadowBlur=16;X.beginPath();X.moveTo(...pts[0]);let end=pts[0];
  for(let i=1;i<pts.length&&rem>0;i++){const f=Math.min(1,rem/segs[i-1]);end=[lerp(pts[i-1][0],pts[i][0],f),lerp(pts[i-1][1],pts[i][1],f)];X.lineTo(...end);rem-=segs[i-1]}X.stroke();X.restore();return end}
function eye(x,y,s,a){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.beginPath();X.moveTo(-80,0);X.quadraticCurveTo(0,-60,80,0);X.quadraticCurveTo(0,60,-80,0);X.fillStyle='#F4F7FB';X.fill();X.beginPath();X.arc(0,0,30,0,7);rfill('#4A7BD0',0,0,30);X.beginPath();X.arc(0,0,13,0,7);X.fillStyle='#0E1A30';X.fill();X.restore()}

function S1(t){ // hook: light slows ~2.4x inside 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  gem(540,760,300,'#CFEFFF',eo(seg(t,0,.4)),t);
  // photons: fast outside, slow inside
  for(let i=0;i<6;i++){const f=((t*.5+i/6)%1);const x=lerp(100,980,f);const inside=x>300&&x<780;const px=inside?lerp(300,780,(x-300)/480):x;X.save();X.globalAlpha*=seg(t,.3,.6);X.beginPath();X.arc(px,700,inside?12:16,0,7);rfill(RAY,px,700,inside?12:16);X.restore()}
  const n=back(seg(t,1.5,1.9));if(n>0){X.save();X.translate(540,1230);X.scale(n,n);stroked(T('أبطأ ٢٫٤ مرة','2.4× slower'),0,0,68,SP,'center',1,10);X.restore()}
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(540,400);X.scale(q,q);stroked(T('واللمعة؟','And the sparkle?'),0,0,T(80,64),SP,'center',1,12);X.restore()}
  X.restore()}
function S2(t){ // entering, light bends sharply and hits inner faces 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('ينحني','It bends'),SP,1);
  X.save();X.beginPath();X.rect(90,760,900,520);X.fillStyle='rgba(207,239,255,.14)';X.fill();X.strokeStyle=DIA;X.lineWidth=4;X.beginPath();X.moveTo(90,760);X.lineTo(990,760);X.stroke();X.restore();
  txt(T('هوا','Air'),180,700,40,WH,800,'center',1);txt(T('ألماس','Diamond'),200,830,40,DIA,800,'center',1);
  X.save();X.globalAlpha*=.5;X.setLineDash([10,10]);X.strokeStyle=WH;X.lineWidth=3;X.beginPath();X.moveTo(540,460);X.lineTo(540,1260);X.stroke();X.restore();
  const k=seg(t,4.5,6.2);ray([[240,460],[540,760],[640,1100]],k,RAY,10,1);
  const g=seg(t,6.3,6.8);if(g>0){X.save();X.globalAlpha*=g*.5;X.setLineDash([12,10]);X.strokeStyle=WH;X.lineWidth=4;X.beginPath();X.moveTo(540,760);X.lineTo(840,1060);X.stroke();X.restore();txt(T('بدون انحناء','No bend'),880,1110,34,MU,800,'center',g)}
  const h=seg(t,8.4,9.6);if(h>0){gem(540,820,0,DIA,0);ray([[640,1100],[700,1230],[860,1060]],h,RAY,8,1);burst(700,1230,40,seg(t,9.0,9.4)*(1-seg(t,9.6,10.2)))}
  X.restore()}
function S3(t){ // critical angle ~24°: steeper light bounces back 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الزاوية السحرية','The magic angle'),G,1);
  // inner face (horizontal), diamond below, air above
  X.save();X.beginPath();X.rect(90,820,900,460);X.fillStyle='rgba(207,239,255,.16)';X.fill();X.strokeStyle=DIA;X.lineWidth=5;X.beginPath();X.moveTo(90,820);X.lineTo(990,820);X.stroke();X.restore();
  txt(T('ألماس','Diamond'),180,1240,38,DIA,800,'center',1);txt(T('هوا','Air'),180,760,38,WH,800,'center',1);
  X.save();X.globalAlpha*=.5;X.setLineDash([10,10]);X.strokeStyle=WH;X.lineWidth=3;X.beginPath();X.moveTo(540,520);X.lineTo(540,1250);X.stroke();X.restore();
  const an=seg(t,12.6,13.2);if(an>0){X.save();X.globalAlpha*=an;X.strokeStyle=G;X.lineWidth=6;X.beginPath();X.arc(540,820,140,Math.PI/2,Math.PI/2+.42);X.stroke();X.restore();stroked(T('\u2066٢٤°\u2069','24°'),620,1010,52,G,'center',an,8)}
  // ray 1 (shallow, < 24°): escapes
  const k1=seg(t,10.8,12.2);ray([[460,1240],[540,820],[700,520]],k1,RAY,7,1-seg(t,14.4,14.8)*.6);
  // ray 2 (steeper than 24°): reflects back
  const k2=seg(t,14.6,16.2);const e=ray([[180,1180],[540,820],[900,1180]],k2,'#FFD23F',9,1);
  if(k2>.5){stroked('✗',600,690,64,RED,'center',seg(t,15.2,15.6),8);stroked(T('يرتد!','Bounces!'),860,1080,52,RED,'center',seg(t,15.4,15.8),8)}
  X.restore()}
function S4(t){ // trapped light bounces around, exits the top to your eye 16.8–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('ينحبس','Trapped'),RED,1);
  gem(540,860,320,DIA,1,t);
  const p=gemPts(540,860,320);const k=seg(t,17.0,20.6);
  ray([[540,430],[480,716],[300,1020],[760,1000],[640,716],[640,430]],k,RAY,9,1);
  [[300,1020],[760,1000]].forEach(([x,y],i)=>{const b=seg(t,17.9+i*.8,18.3+i*.8);burst(x,y,36,b*(1-seg(t,19.5,20)))});
  const o=seg(t,20.8,21.4);eye(640,330+90,1,o);if(o>0){glow(640,560,160,'rgba(255,247,194,.6)',o)}
  X.restore()}
function S5(t){ // cut aims light up and splits it into colours; glass 42° leaks 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  const s=1-seg(t,24.9,25.3);
  if(s>0){X.save();X.globalAlpha*=s;chip(T('قوس قزح','Rainbow fire'),RB[4],1);gem(540,900,300,DIA,1,t);
    const k=seg(t,23.2,24.4);RB.forEach((c,i)=>{const an=-Math.PI/2+(i-2.5)*.13;ray([[540,770],[540+Math.cos(an)*420,770+Math.sin(an)*420]],k,c,10,1)});X.restore()}
  const g=seg(t,25.0,25.4);if(g>0){X.save();X.globalAlpha*=g;chip(T('الزجاج: \u2066٤٢°\u2069','Glass: 42°'),GLS,1);gem(540,780,260,'#9FD8C8',1,0);
    const k=seg(t,25.2,26.2);ray([[540,430],[500,670],[380,900],[300,1180]],k,RAY,8,1);ray([[580,430],[600,670],[700,900],[800,1180]],k,RAY,8,1);
    stroked(T('يهرب من تحت','Leaks out the bottom'),540,1260,50,GLS,'center',seg(t,25.8,26.2),9);X.restore()}
  X.restore()}
function S6(t){ // payoff: a prison for light 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  gem(540,820,300,DIA,1,t);X.save();X.globalAlpha*=seg(t,27.0,27.6)*.8;X.strokeStyle='#5C6A80';X.lineWidth=12;for(let i=0;i<6;i++){X.beginPath();X.moveTo(300+i*96,560);X.lineTo(300+i*96,1120);X.stroke()}X.restore();
  stroked(T('سجن للضوء!','A prison for light!'),540,440,T(84,72),SP,'center',seg(t,27.1,27.5),12);
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1270);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1272,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);gem(540,860,330,DIA,1,1.3);RB.forEach((c,i)=>{const an=-Math.PI/2+(i-2.5)*.13;ray([[540,720],[540+Math.cos(an)*300,720+Math.sin(an)*300]],1,c,9,1)});stroked(T('ضوء محبوس','No way out!'),540,330,T(110,96),SP,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
