const W=1080,H=1920,C=document.getElementById('c'),X=C.getContext('2d');
const INK='#2A1F3D',SKIN='#E9B087',SKD='#C98A62',YEL='#FFD02E',RED='#F2453D',TH='#FFFFFF',THS='#D9E1EE';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),seg=(t,a,b)=>cl((t-a)/(b-a)),lerp=(a,b,x)=>a+(b-a)*x;
const eo=x=>1-Math.pow(1-x,3),eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,back=x=>1+2.70158*Math.pow(x-1,3)+1.70158*Math.pow(x-1,2);
const AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
function rnd(i){const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)}
function shade(c,k){const n=parseInt(c.slice(1),16),f=v=>Math.round(k>=0?v+(255-v)*k:v*(1+k));return `rgb(${f(n>>16)},${f((n>>8)&255)},${f(n&255)})`}
const sv=f=>{X.save();f();X.restore()};
function fs(fill,lw=8,st=INK){if(fill){X.fillStyle=fill;X.fill()}if(lw){X.lineWidth=lw;X.strokeStyle=st;X.lineJoin='round';X.lineCap='round';X.stroke()}}
function box(x,y,w,h,r,fill,lw=8,st=INK){X.beginPath();X.roundRect(x,y,w,h,r);fs(fill,lw,st)}
function circ(x,y,r,fill,lw=8,st=INK){X.beginPath();X.arc(x,y,r,0,7);fs(fill,lw,st)}
function ell(x,y,a,b,fill,lw=8,rot=0){X.beginPath();X.ellipse(x,y,a,b,rot,0,7);fs(fill,lw)}
function line(x1,y1,x2,y2,w,col){X.beginPath();X.moveTo(x1,y1);X.lineTo(x2,y2);X.lineWidth=w;X.strokeStyle=col;X.lineCap='round';X.stroke()}
function poly(p,fill,lw=8){X.beginPath();p.forEach((q,i)=>i?X.lineTo(...q):X.moveTo(...q));X.closePath();fs(fill,lw)}
function grad(y0,y1,...c){const g=X.createLinearGradient(0,y0,0,y1);c.forEach((k,i)=>g.addColorStop(i/(c.length-1),k));return g}
function gradx(x0,x1,...c){const g=X.createLinearGradient(x0,0,x1,0);c.forEach((k,i)=>g.addColorStop(i/(c.length-1),k));return g}
function word(s,x,y,size,col='#fff',sw=size*.2,al='center'){X.save();X.font=`900 ${size}px Cairo`;X.direction='rtl';X.textAlign=al;X.textBaseline='middle';X.lineJoin='round';if(sw){X.lineWidth=sw;X.strokeStyle=INK;X.strokeText(s,x,y)}X.fillStyle=col;X.fillText(s,x,y);X.restore()}
function cam(cx,cy,z=1,rot=0){X.translate(540,960);X.rotate(rot);X.scale(z,z);X.translate(-cx,-cy)}
function glow(x,y,r,col,a=1){const g=X.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(255,255,255,0)');X.save();X.globalAlpha*=a;X.fillStyle=g;X.fillRect(x-r,y-r,2*r,2*r);X.restore()}
function shadow(x,y,w,a=.22){X.save();X.globalAlpha*=a;X.fillStyle=INK;X.beginPath();X.ellipse(x,y,w,w*.17,0,0,7);X.fill();X.restore()}
function cloud(x,y,s){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#fff';[[0,0,60],[60,-25,70],[130,0,58],[65,20,60]].forEach(q=>{X.beginPath();X.arc(...q,0,7);X.fill()});X.restore()}
function speed(t,n=26,col='rgba(255,255,255,.75)',v=2600){for(let i=0;i<n;i++){const x=rnd(i)*W,l=180+rnd(i+4)*260,y=H+300-((rnd(i+30)*2600+t*v*(.7+rnd(i+9)*.6))%2600);line(x,y,x,y+l,6+rnd(i+2)*8,col)}}
function spark(x,y,t,n=16,dir=0){for(let i=0;i<n;i++){const a=dir+(rnd(i)-.5)*2.6,q=(t*3+rnd(i+20))%1,r=30+q*280;X.save();X.globalAlpha*=1-q;line(x+Math.cos(a)*r,y+Math.sin(a)*r,x+Math.cos(a)*(r+46),y+Math.sin(a)*(r+46),10,i%2?YEL:'#FF8A1F');X.restore()}}
function qmark(x,y,s,t,col=YEL){X.save();X.translate(x,y);X.rotate(Math.sin(t*5+x)*.12);word('؟',0,0,s,col);X.restore()}
/* limbs */
function limb(pts,w,col){X.beginPath();pts.forEach((q,i)=>i?X.lineTo(...q):X.moveTo(...q));X.lineJoin='round';X.lineCap='round';X.lineWidth=w+14;X.strokeStyle=INK;X.stroke();X.lineWidth=w;X.strokeStyle=col;X.stroke()}
function bag(x,y,s,sw=0,kind=0){X.save();X.translate(x,y);X.rotate(sw);X.scale(s,s);
  X.beginPath();X.arc(0,34,30,Math.PI,0);X.lineWidth=9;X.strokeStyle=INK;X.stroke();
  if(kind==0){limb([[-22,60],[-42,-6]],20,'#E9A24B');X.beginPath();X.ellipse(24,42,24,30,.3,0,7);fs('#5CBF5A',6);X.beginPath();X.ellipse(44,46,16,26,.7,0,7);fs('#7AD673',6)}
  else{circ(-22,48,24,'#FF9A2E',6);circ(18,44,24,'#F2453D',6);line(18,20,24,10,6,INK)}
  poly([[-62,52],[62,52],[54,176],[-54,176]],kind?'#FFFFFF':'#F7C98B',8);
  if(kind){X.fillStyle='#35B6A6';X.fillRect(-56,92,112,34)}else{X.fillStyle='rgba(160,100,40,.22)';X.fillRect(24,58,32,112)}
  X.restore()}
/* the hero. origin = feet. o:{face,look,walk,la:[a1,a2],ra:[a1,a2],bags,lift,shadow} angles: 0=down, + = outwards */
function man(x,y,s,o={}){X.save();X.translate(x,y);if(o.shadow!==0)shadow(0,4,110*s);X.scale(s,s);X.rotate(o.rot||0);
  const w=o.walk??0,wk=o.walk!=null,bob=wk?-Math.abs(Math.sin(w))*12:Math.sin((o.t||0)*3)*3,f=o.face||'happy',lk=(o.look||0)*16,ly=(o.lookY||0)*12;
  const fl=o.fly||0;
  // feet
  [[-34,Math.sin(w)],[34,-Math.sin(w)]].forEach(([fx,q])=>{const up=wk?Math.max(0,q)*34:0,fy=-12-up;ell(fx+(wk?q*10:0)+ (o.look||0)*10,fy,34,15,'#8A5A3A',7)});
  X.translate(0,bob);
  // ghutra back
  const G1=new Path2D();G1.moveTo(-88,-440);G1.bezierCurveTo(-128,-360-fl*60,-136-fl*50,-300-fl*170,-104-fl*60,-262-fl*210);G1.lineTo(104+fl*60,-262-fl*210);G1.bezierCurveTo(136+fl*50,-300-fl*170,128,-360-fl*60,88,-440);G1.closePath();check(G1);
  // body
  const arm=(sd,a)=>{const sx=sd*62,sy=-272,a1=a[0],a2=a[1],ex=sx+sd*Math.sin(a1)*78,ey=sy+Math.cos(a1)*78,hx=ex+sd*Math.sin(a2)*72,hy=ey+Math.cos(a2)*72;return{sx,sy,ex,ey,hx,hy}};
  const L=arm(-1,o.la||[.25,.1]),R=arm(1,o.ra||[.25,.1]);
  const dA=(A)=>{limb([[A.sx,A.sy],[A.ex,A.ey],[lerp(A.ex,A.hx,.8),lerp(A.ey,A.hy,.8)]],38,TH);circ(A.hx,A.hy,20,SKIN,7)};
  if(o.armsBack){dA(L);dA(R)}
  X.beginPath();X.moveTo(-58,-304);X.quadraticCurveTo(0,-326,58,-304);X.quadraticCurveTo(84,-296,84,-256);X.lineTo(96,-26);X.quadraticCurveTo(0,-8,-96,-26);X.lineTo(-84,-256);X.quadraticCurveTo(-84,-296,-58,-304);X.closePath();fs(gradx(-96,96,'#FFFFFF','#FFFFFF','#CFD9EA'),8);
  line(lk*.5,-300,lk*.5,-200,5,'#B9C4D8');[-282,-252,-222].forEach(v=>circ(lk*.5+9,v,4,'#8FA0BC',0));
  // pocket pen
  box(30,-250,30,30,5,'#EEF3FB',4,'#B9C4D8');line(44,-262,44,-240,5,'#2F6BD8');
  // head
  X.translate(0,-388+(o.duck||0));X.rotate(o.tilt||0);
  X.beginPath();X.ellipse(0,0,74,82,0,0,7);fs(SKIN,8);
  X.save();X.beginPath();X.ellipse(0,0,70,78,0,0,7);X.clip();
  X.fillStyle='#3A2A2A';X.beginPath();X.moveTo(-90,2);X.quadraticCurveTo(-52,10,-46+lk*.6,34);X.quadraticCurveTo(lk,16,46+lk*.6,34);X.quadraticCurveTo(52,10,90,2);X.lineTo(90,100);X.lineTo(-90,100);X.closePath();X.fill();X.restore();
  // eyes
  const ey=-14+ly*.6,ex=30,big=f=='shock'?1.35:1,bl=((o.t||0)%2.6)>2.48?.12:1;
  [-1,1].forEach(k=>{const x0=k*ex+lk;if(f=='joy'||f=='relief'){X.beginPath();X.arc(x0,ey+6,17,Math.PI*1.1,Math.PI*1.9);X.lineWidth=9;X.strokeStyle=INK;X.lineCap='round';X.stroke()}
    else{X.beginPath();X.ellipse(x0,ey,19*big,24*big*bl,0,0,7);fs('#fff',5);circ(x0+lk*.35,ey+ly*.8+(f=='flat'?2:0),f=='shock'?7:11,INK,0);circ(x0+lk*.35+4,ey+ly*.8-5,4,'#fff',0);
      if(f=='flat'||f=='tired'){X.save();X.beginPath();X.ellipse(x0,ey,20,25,0,0,7);X.clip();X.fillStyle=SKD;X.fillRect(x0-24,ey-28,48,f=='flat'?24:28);X.restore();line(x0-19,ey-3,x0+19,ey-3,6,INK)}}
    const by=ey-40*big,dr=(f=='tired'||f=='shock')?12:f=='flat'?0:5;line(x0-20,by+(k<0?dr:0),x0+20,by+(k>0?dr:0),10,'#3A2A2A')});
  // nose+mouth
  X.beginPath();X.arc(lk*1.3,14,12,.2,Math.PI-.2);X.lineWidth=7;X.strokeStyle=SKD;X.stroke();
  const mx=lk*1.1,my=46;X.beginPath();
  if(f=='shock'){X.ellipse(mx,my+4,16,22,0,0,7);fs('#7A1F2B',5)}
  else if(f=='tired'){X.ellipse(mx,my+4,20,13,0,0,7);fs('#7A1F2B',5);X.beginPath();X.ellipse(mx+5,my+14,10,12,0,0,7);fs('#F07A86',0)}
  else if(f=='flat'){line(mx-16,my+2,mx+16,my+2,8,'#F3C9A6')}
  else{X.arc(mx,my-6,24,.05,Math.PI-.05);X.closePath();fs('#fff',5)}
  // ghutra front
  const G2=new Path2D();G2.moveTo(-84,8);G2.bezierCurveTo(-104,-70,-70,-112,0,-112);G2.bezierCurveTo(70,-112,104,-70,84,8);G2.bezierCurveTo(76,-34,58,-56,lk*.4,-60);G2.bezierCurveTo(-58,-56,-76,-34,-84,8);G2.closePath();check(G2);
  // agal
  X.lineCap='round';[0,16].forEach(q=>{X.beginPath();X.moveTo(-80,-58-q);X.quadraticCurveTo(0,-90-q,80,-58-q);X.lineWidth=13;X.strokeStyle='#17131F';X.stroke()});
  X.restore();
  // arms in front + bags (redo transform)
  X.save();X.translate(x,y);X.scale(s,s);X.rotate(o.rot||0);X.translate(0,bob);
  const sw=o.sway??Math.sin((wk?w:(o.t||0)*3))*.09;
  if(o.bags){bag(L.hx,L.hy,o.bs||.95,sw,0);bag(R.hx,R.hy,o.bs||.95,-sw,1)}
  if(!o.armsBack){dA(L);dA(R)}
  X.restore();
  if(o.sweat)for(let i=0;i<4;i++){const q=((o.t||0)*1.3+i*.25)%1,k=i%2?1:-1;X.save();X.globalAlpha=1-q;X.translate(x+k*(90+q*70)*s,y+(-470+q*90-30*i%60)*s);X.beginPath();X.moveTo(0,-20*s);X.quadraticCurveTo(18*s,8*s,0,14*s);X.quadraticCurveTo(-18*s,8*s,0,-20*s);fs('#6CC9FF',4);X.restore()}
}
function check(P){X.save();X.fillStyle='#fff';X.fill(P);X.clip(P);X.strokeStyle='rgba(226,52,52,.9)';X.lineWidth=5;for(let i=-460;i<200;i+=17){X.beginPath();X.moveTo(-220,i);X.lineTo(220,i);X.stroke()}for(let i=-220;i<220;i+=17){X.beginPath();X.moveTo(i,-640);X.lineTo(i,200);X.stroke()}X.restore();X.lineWidth=8;X.lineJoin='round';X.strokeStyle=INK;X.stroke(P)}
/* captions: big, one or two words at a time */
function caption(L,t,y=245){const ws=L.c.split(' '),g=[];for(let i=0;i<ws.length;){let j=i+1;if(j<ws.length&&(ws[i]+ws[j]).length<=7&&!L.k.includes(ws[i]))j++;g.push(ws.slice(i,j));i=j}
  let gi=0;const gt=L.wt?g.map(q=>{const r=L.wt[gi][0];gi+=q.length;return r}):null;const len=g.map(q=>q.join(' ').length+3),tot=len.reduce((a,b)=>a+b),span=((L.ve??L.en)-(L.vs??L.st))*(L.ve?1:.93);let a=L.vs??L.st;if(L.st==0)a=0;for(let i=0;i<g.length;i++){if(gt)a=(i==0)?(L.st==0?0:Math.min(gt[0],L.vs)):gt[i];const b=i==g.length-1?L.en:(gt?gt[i+1]:a+len[i]/tot*span);if((t>=a||i==0&&t>=a-.08)&&t<b){const p=L.st==0&&i==0?1:seg(t+.03,a,a+.13),key=g[i].some(w=>L.k.includes(w)),s=g[i].join(' ');let size=key?190:165;X.font=`900 ${size}px Cairo`;while(X.measureText(s).width>860){size-=6;X.font=`900 ${size}px Cairo`}
    X.save();X.translate(540,y);const z=lerp(.7,1,back(p));X.scale(z,z);X.rotate(key?-.03:0);word(s,0,0,size,key?YEL:'#fff',size*.2);X.restore();return}a=b}}
window.ready=Promise.all([800,900].map(w=>document.fonts.load(`${w} 40px Cairo`,'بنزين ٤٠٠'))).then(()=>document.fonts.ready);
