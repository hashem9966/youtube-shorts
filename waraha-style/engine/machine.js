/* ---------- shared places, props and the "comes apart" move ---------- */
let TL=[],CUR=null;const SH=[];
const at=(k,off=0)=>CUR.wt&&CUR.wt[k]?CUR.wt[k][0]-CUR.st+off:.4*k+off;      // second in this line when word k is spoken: hang every reveal on it
const pop=(s,a,d=.28)=>s<a?0:back(seg(s,a,a+d));                                // springy 0..1
function sky(a='#58BDF7',b='#BDE9FF',c='#FFF3D6'){X.fillStyle=grad(0,H,a,b,c);X.fillRect(-600,-600,W+1200,H+1200)}
function star(x,y,r,col='#fff'){X.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,q=i%2?r*.45:r;X.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}X.closePath();fs(col,8)}
function arrow(x,y,dir,col,s=1){sv(()=>{X.translate(x,y);X.scale(s,s*dir);poly([[-38,-150],[38,-150],[38,20],[92,20],[0,140],[-92,20],[-38,20]],col,12)})}
function plant(x,y,s){sv(()=>{X.translate(x,y);X.scale(s,s);for(let i=-3;i<=3;i++){X.save();X.translate(0,-90);X.rotate(i*.33);X.beginPath();X.ellipse(0,-110,26,115,0,0,7);fs(i%2?'#3FAE5A':'#5CCB74',7);X.restore()}poly([[-70,-100],[70,-100],[52,0],[-52,0]],'#E8704A',8)})}
function rays(x,y,t,col='rgba(255,255,255,.28)',n=12,r=1700){sv(()=>{X.translate(x,y);X.rotate(t*.12);X.fillStyle=col;for(let i=0;i<n;i++){X.rotate(Math.PI*2/n);X.beginPath();X.moveTo(0,0);X.lineTo(-r*.13,-r);X.lineTo(r*.13,-r);X.closePath();X.fill()}})}
function shake(s,hit,amp=26,k=7){return s>hit?Math.exp(-(s-hit)*k)*amp:0}
function smoke(x,y,s,n=9,dir=1){for(let i=0;i<n;i++){const q=s*1.6-i*.05;if(q<=0||q>=1)continue;X.save();X.globalAlpha*=(1-q)*.85;X.fillStyle='#fff';X.beginPath();X.arc(x+dir*(q*260+rnd(i)*70),y-rnd(i+3)*60-q*90,34+q*70+rnd(i+6)*24,0,7);X.fill();X.restore()}}
function money(t,n=22){for(let i=0;i<n;i++){const x=rnd(i)*W,y=((rnd(i+40)*2200+t*(620+rnd(i+9)*420))%2300)-200;sv(()=>{X.translate(x,y);X.rotate(Math.sin(t*3+i)*.7);X.scale(1,.55+.45*Math.sin(t*6+i*2));box(-105,-56,210,112,12,i%2?'#D6F5DC':'#BDF0C8',8);box(-88,-40,176,80,8,null,4,'#2FB45A');circ(0,0,30,'#6CCB7E',6)})}}
/* a workshop, floor line at y=1500 */
function garage(o={}){X.fillStyle=grad(0,1500,o.a||'#BFEFFF',o.b||'#7FD3F2');X.fillRect(-900,-600,2900,2110);
  X.fillStyle='rgba(255,255,255,.32)';for(let i=-5;i<12;i++)X.fillRect(i*180,-600,90,2100);
  for(let i=-1;i<3;i++){box(120+i*440,330,300,34,12,'#fff',8);glow(270+i*440,360,230,'#FFFBE0',.8)}
  box(-220,640,360,26,8,'#C9824A',8);[['#F2453D',90],['#FFD02E',120],['#35B6A6',76],['#8A5BD1',104]].forEach(([c,h],i)=>box(-200+i*82,640-h,64,h,8,c,7));
  box(930,620,360,26,8,'#C9824A',8);[['#35B6A6',84],['#F2453D',118],['#FFD02E',92],['#5C7CEB',110]].forEach(([c,h],i)=>box(948+i*82,620-h,64,h,8,c,7));
  X.fillStyle='#46A9D6';X.fillRect(-900,1290,2900,210);X.fillStyle='#2F86B3';X.fillRect(-900,1290,2900,16);
  X.fillStyle=grad(1500,2050,'#F4F7FC','#C3CEE2');X.fillRect(-900,1500,2900,1300);line(-900,1500,2000,1500,11,INK);
  X.fillStyle='rgba(42,31,61,.1)';for(let r=0;r<4;r++)for(let c=-6;c<9;c++)if((r+c)%2){const y=1506+r*r*26+r*60,h=60+r*52,f=1+r*.28;X.beginPath();X.moveTo(540+(c*170)*f,y);X.lineTo(540+((c+1)*170)*f,y);X.lineTo(540+((c+1)*170)*(f+.28),y+h);X.lineTo(540+(c*170)*(f+.28),y+h);X.closePath();X.fill()}}
function stage(t,a='#FFE7BE',b='#FFC978',fl='#46B8A9'){X.fillStyle=grad(0,H,a,b);X.fillRect(-600,-600,W+1200,H+1200);rays(540,900,t);X.fillStyle=fl;X.fillRect(-600,1520,W+1200,1200);line(-600,1520,W+600,1520,12,INK)}
/* price tag: b = pop 0..1, big = "٥٠٠ ألف". The owner wants part, job, price for every piece */
function price(x,y,b,big,o={}){if(b<=0)return;const s=(o.s||1)*b,unit=o.unit??'ريال',pre=o.pre??'حوالي',size=o.size||165;sv(()=>{X.translate(x,y);X.rotate((o.rot??-.05)+Math.sin((o.t||0)*4)*.02);X.scale(s,s);
  X.save();X.font=`900 ${size}px Cairo`;const w=Math.max(X.measureText(big).width+100,460),o2=0;X.restore();
  line(0,-240,-60,-390,9,INK);line(0,-240,60,-390,9,INK);
  X.beginPath();X.moveTo(-w/2,-150);X.lineTo(-70,-250);X.lineTo(70,-250);X.lineTo(w/2,-150);X.lineTo(w/2,204);X.lineTo(-w/2,204);X.closePath();fs(o.col||YEL,13);circ(0,-206,18,'#fff',8);
  word(pre,0,-140,58,INK,0);word(big,0,40,size,o.ink||RED,size*.12);word(unit,0,152,58,INK,0)})}
/* the bill: rows [name, value]; n = how many are visible (fraction slides the last one in) */
function bill(x,y,rows,n,o={}){const w=o.w||640,h=120+rows.length*92+46,vis=120+Math.min(rows.length,n)*92+46;sv(()=>{X.translate(x,y);X.rotate(o.rot||0);X.beginPath();X.rect(-w/2-20,-20,w+40,vis+20);X.clip();
  X.beginPath();X.moveTo(-w/2,0);X.lineTo(w/2,0);X.lineTo(w/2,vis-22);for(let i=0;i<=16;i++)X.lineTo(w/2-i*w/16,vis-(i%2?4:24));X.closePath();fs('#fff',10);word('الفاتورة',0,58,72,INK,0);line(-w/2+30,106,w/2-30,106,6,'#B9C4D8');
  rows.forEach(([a,b,c],i)=>{const q=cl(n-i);if(q<=0)return;X.globalAlpha=q;word(a,w/2-36,154+i*92,58,INK,0,'right');word(b,-w/2+36,154+i*92,58,c||RED,0,'left');if(i<rows.length-1)line(-w/2+36,198+i*92,w/2-36,198+i*92,3,'#D9E1EE')})})}
function subscribe(s,a,b,o={}){const p=pop(s,a),pr=s>b?1-.12*Math.exp(-(s-b)*6):1,done=s>b+.05,y=o.y||470;sv(()=>{X.translate(540,y);X.scale(p*pr*.92,p*pr*.92);box(-330,-100,660,200,100,done?'#2FB45A':RED,14);word(done?'مشترك':'اشترك',-40,2,120,'#fff',0);sv(()=>{X.translate(230,0);X.rotate(done?Math.sin(s*26)*.3*Math.exp(-(s-b)*1.6):0);X.beginPath();X.arc(0,-8,42,Math.PI,0);X.lineTo(52,40);X.lineTo(-52,40);X.closePath();fs(YEL,8);circ(0,52,13,YEL,7)})});
  const h=eio(seg(s,b-.55,b));if(h>0&&s<b+.8)sv(()=>{X.translate(lerp(1000,650,h),lerp(y+630,y+70,h));X.rotate(-.35);X.scale(.75,.75);limb([[0,20],[0,150]],50,SKIN);box(-50,120,170,150,50,SKIN,11);box(-44,250,158,90,14,TH,11)})}
/* mechanic with helmet. origin = feet */
function crew(x,y,s,o={}){const c=o.col||'#F28C28';X.save();X.translate(x,y);shadow(0,4,100*s);X.scale(s*(o.flip?-1:1),s);X.rotate(o.rot||0);const b=Math.sin((o.t||0)*9)*3,k=o.kneel?70:0;
  [[-34,0],[34,0]].forEach(([fx])=>{limb([[fx*.8,-150+k],[fx*(k?2.1:1),-80+k*.4],[fx,-20]],42,shade(c,-.25));ell(fx-10,-12,36,16,INK,6)});X.translate(0,b+k);
  X.beginPath();X.roundRect(-74,-320,148,190,44);fs(c,8);X.fillStyle='#fff';X.fillRect(-68,-236,136,20);
  const A=(sd,a)=>{const sx=sd*62,sy=-280,ex=sx+sd*Math.sin(a[0])*76,ey=sy+Math.cos(a[0])*76,hx=ex+sd*Math.sin(a[1])*72,hy=ey+Math.cos(a[1])*72;limb([[sx,sy],[ex,ey],[hx,hy]],38,c);circ(hx,hy,22,'#3A3550',7);return[hx,hy]};
  circ(0,-386,82,c,9);X.beginPath();X.ellipse(-10,-384,66,36,0,0,7);fs('#2B3F66',8);X.save();X.globalAlpha=.55;line(-48,-396,-14,-402,9,'#fff');X.restore();line(-20,-466,40,-458,14,'#fff');
  const h=A(-1,o.la||[1,1.5]);A(1,o.ra||[.4,.2]);if(o.gun){sv(()=>{X.translate(h[0],h[1]);box(-86,-20,100,34,10,'#5E6C88',8);box(-8,-10,30,60,8,'#5E6C88',8);box(-116,-14,36,22,5,'#C4CEDF',7)})}X.restore()}
/* ----- COMES APART. PARTS = [{id, draw(), off:[dx,dy,rot]}] in drawing order. o.e = 0..1 for all, or {id:0..1}; o.gone = {id:1}; o.glow = id ----- */
function machine(PARTS,o={}){PARTS.forEach((p,i)=>{if(o.gone&&o.gone[p.id])return;const e=typeof o.e=='object'?(o.e[p.id]||0):(o.e||0);sv(()=>{const k=e?eio(cl(e)):0,[dx,dy,r]=p.off||[0,0,0];
  if(k>0){X.translate((p.piv?.[0]||0)+dx*k,(p.piv?.[1]||0)+dy*k+Math.sin((o.t||0)*3+i)*6*k);X.rotate((r||0)*k);X.translate(-(p.piv?.[0]||0),-(p.piv?.[1]||0))}
  if(o.glow==p.id)glow(p.piv?.[0]||0,p.piv?.[1]||0,p.r||240,YEL,.95);p.draw(o)})})}
window.frame=t=>{X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.clearRect(0,0,W,H);let i=TL.findIndex(l=>t<l.en);if(i<0)i=TL.length-1;const L=TL[i],d=L.en-L.st,s=t-L.st;CUR=L;
  sv(()=>SH[i](cl(s/d),s,d,t));X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;caption(L,t)};
