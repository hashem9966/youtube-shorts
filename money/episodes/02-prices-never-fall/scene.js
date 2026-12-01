/* Episode 02: Why prices never go back down. Each beat draws from S (see longlib.js). */
function cup(x,y,s,fill=1){X.save();X.translate(x,y);X.scale(s,s);
  X.fillStyle='#F3E6D0';X.beginPath();X.moveTo(-70,-60);X.lineTo(70,-60);X.lineTo(55,80);X.quadraticCurveTo(0,100,-55,80);X.closePath();X.fill();
  X.lineWidth=14;X.strokeStyle='#F3E6D0';X.beginPath();X.arc(80,5,30,-1.2,1.2);X.stroke();
  X.fillStyle='#6B3F22';X.beginPath();X.ellipse(0,-60,70,14,0,0,7);X.fill();
  X.strokeStyle='rgba(255,255,255,.35)';X.lineWidth=6;X.lineCap='round';for(let i=-1;i<=1;i++){X.beginPath();X.moveTo(i*28,-85);X.bezierCurveTo(i*28+15,-110,i*28-15,-125,i*28,-150);X.stroke()}X.restore()}
function priceTag(s,x,y,col=GOLD,size=56,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.font=`900 ${size}px Cairo`;const w=X.measureText(s).width+70,h=size*1.5;X.translate(x,y);
  X.beginPath();X.moveTo(-w/2,-h/2);X.lineTo(w/2-10,-h/2);X.lineTo(w/2+h/2-10,0);X.lineTo(w/2-10,h/2);X.lineTo(-w/2,h/2);X.closePath();X.fillStyle=col;X.fill();
  X.fillStyle=INK;X.beginPath();X.arc(w/2-6,0,8,0,7);X.fill();X.textAlign='center';X.textBaseline='middle';X.fillText(s,-10,3);X.restore()}
function axes(x0,y0,w,h,a){if(a<=0)return;X.save();X.globalAlpha*=a;X.strokeStyle='rgba(243,247,245,.35)';X.lineWidth=3;X.beginPath();X.moveTo(x0,y0-h);X.lineTo(x0,y0);X.lineTo(x0+w,y0);X.stroke();X.restore()}
function curve(pts,x0,y0,w,h,p,col,lw=8){if(p<=0)return null;const n=pts.length-1,m=p*n;X.save();X.strokeStyle=col;X.lineWidth=lw;X.lineJoin='round';X.lineCap='round';X.beginPath();let last;
  for(let i=0;i<=Math.floor(m);i++){const px=x0+i/n*w,py=y0-pts[i]*h;i?X.lineTo(px,py):X.moveTo(px,py);last=[px,py]}
  if(m<n){const i=Math.floor(m),f=m-i;const px=x0+(i+f)/n*w,py=y0-lerp(pts[i],pts[i+1],f)*h;X.lineTo(px,py);last=[px,py]}X.stroke();X.restore();return last}
function carIcon(x,y,s,col=BLUE){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle=col;rr(-90,-30,180,50,16);X.fill();X.beginPath();X.moveTo(-50,-30);X.lineTo(-25,-65);X.lineTo(35,-65);X.lineTo(60,-30);X.closePath();X.fill();
  X.fillStyle='#BFE3FF';X.beginPath();X.moveTo(-38,-34);X.lineTo(-20,-58);X.lineTo(4,-58);X.lineTo(4,-34);X.closePath();X.fill();X.beginPath();X.moveTo(12,-34);X.lineTo(12,-58);X.lineTo(30,-58);X.lineTo(48,-34);X.closePath();X.fill();
  X.fillStyle='#111';[-50,50].forEach(v=>{X.beginPath();X.arc(v,22,20,0,7);X.fill()});X.fillStyle='#777';[-50,50].forEach(v=>{X.beginPath();X.arc(v,22,8,0,7);X.fill()});X.restore()}
function gauge(x,y,r,v,max,col,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.lineWidth=22;X.lineCap='round';X.strokeStyle='rgba(255,255,255,.12)';X.beginPath();X.arc(x,y,r,Math.PI*.8,Math.PI*2.2);X.stroke();
  X.strokeStyle=col;X.beginPath();X.arc(x,y,r,Math.PI*.8,Math.PI*.8+Math.PI*1.4*cl(v/max));X.stroke();const an=Math.PI*.8+Math.PI*1.4*cl(v/max);X.strokeStyle=WH;X.lineWidth=8;X.beginPath();X.moveTo(x,y);X.lineTo(x+Math.cos(an)*(r-30),y+Math.sin(an)*(r-30));X.stroke();
  X.fillStyle=WH;X.beginPath();X.arc(x,y,14,0,7);X.fill();X.restore()}
function bill(x,y,s,rot=0,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(rot);X.scale(s,s);rr(-80,-40,160,80,8);X.fillStyle='#3C9A6E';X.fill();X.lineWidth=3;X.strokeStyle='#A6E3C4';X.stroke();X.fillStyle='#A6E3C4';X.beginPath();X.arc(0,0,22,0,7);X.fill();X.fillStyle='#1E5A40';X.font='900 30px Cairo';X.textAlign='center';X.textBaseline='middle';X.fillText('$',0,2);X.restore()}
function box(x,y,s,col='#B07A45'){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle=col;X.fillRect(-45,-40,90,80);X.fillStyle='rgba(0,0,0,.18)';X.fillRect(-45,-40,90,16);X.strokeStyle='#E8C9A0';X.lineWidth=4;X.beginPath();X.moveTo(0,-40);X.lineTo(0,40);X.stroke();X.restore()}
function tv(x,y,s,col=BLUE){X.save();X.translate(x,y);X.scale(s,s);rr(-130,-85,260,160,14);X.fillStyle='#1B2328';X.fill();rr(-118,-73,236,136,8);const g=X.createLinearGradient(-118,-73,118,63);g.addColorStop(0,col);g.addColorStop(1,'#0B2A3F');X.fillStyle=g;X.fill();X.fillStyle='#1B2328';X.fillRect(-12,75,24,22);rr(-60,95,120,12,6);X.fill();X.restore()}
function choc(x,y,w,s){X.save();X.translate(x,y);X.scale(s,s);rr(-w/2,-60,w,120,10);X.fillStyle='#5A3520';X.fill();X.fillStyle='rgba(255,255,255,.08)';const n=Math.round(w/55);for(let i=0;i<n;i++)for(let j=0;j<2;j++){rr(-w/2+8+i*(w-16)/n,-52+j*56,(w-16)/n-8,48,6);X.fill()}
  rr(-w/2-6,-70,Math.min(w*.55,140),140,10);X.fillStyle=RED;X.fill();X.fillStyle=WH;X.font='900 34px Cairo';X.textAlign='center';X.textBaseline='middle';X.fillText('CHOC',-w/2-6+Math.min(w*.55,140)/2,2);X.restore()}
function pump(x,y,s,price,col=RED){X.save();X.translate(x,y);X.scale(s,s);rr(-90,-160,180,320,18);X.fillStyle='#22303A';X.fill();rr(-70,-135,140,80,10);X.fillStyle='#0B1E2A';X.fill();
  X.fillStyle=col;X.font='900 50px Cairo';X.textAlign='center';X.textBaseline='middle';X.fillText(price,0,-93);X.fillStyle=GOLD;rr(-40,-20,80,110,10);X.fill();
  X.strokeStyle='#22303A';X.lineWidth=14;X.beginPath();X.moveTo(90,-40);X.quadraticCurveTo(160,0,130,120);X.stroke();X.restore()}

const BEATS={
hook(S){const {lt,L,ap}=S;
  const h1=1-ap(3);
  if(h1>0){X.save();X.globalAlpha*=h1;cup(560,560,1.5);
    const yr=Math.round(lerp(1970,2024,eo(seg(lt,L[0]+1.2,L[0]+4.5))));const v=lerp(1,8,eo(seg(lt,L[0]+1.2,L[0]+4.5)));
    txt(String(yr),560,300,64,MU,900,'center',ap(0));priceTag(money(v,2),1250,500,GOLD,90,ap(0));
    if(ap(1)>0)label('Same thing. Not 8× better.',1250,700,WH,40,ap(1));
    if(ap(2)>0){for(let i=0;i<5;i++){const s=1-i*.13;bill(1250-180+i*90,830,.9*s,0,ap(2)*(1-i*.15))}txt('the dollar buys less',1250,920,34,RED,800,'center',ap(2))}
    X.restore()}
  if(ap(4)>0){const x0=300,y0=820,w=1300,h=520;const pts=[.15,.17,.2,.32,.55,.9,1,.75,.5,.38,.33,.3];const a=ap(4)*(1-ap(7));
    X.save();X.globalAlpha*=a;axes(x0,y0,w,h,1);const e=curve(pts,x0,y0,w,h,eo(seg(lt,L[4],L[4]+3)),RED);if(e){coin(e[0],e[1],18,1)}
    txt('Inflation rate',x0+20,y0-h-20,32,MU,800,'left',1);label('40-year high',x0+w*6/11,y0-h-60,RED,34,seg(lt,L[4]+2,L[4]+2.6));
    if(ap(5)>0)label('“Inflation is falling”',x0+w*.85,y0-h*.62,GREEN,34,ap(5));
    if(ap(6)>0){priceTag('$4.79',x0+w*.85,y0-h*.25,GOLD,48,ap(6));txt('Price on the shelf: still up',x0+w*.85,y0-h*.25+75,30,WH,800,'center',ap(6))}
    X.restore()}
  if(ap(7)>0&&ap(9)<=0){bigNumber('Why don’t prices',W/2,400,110,WH,ap(7));bigNumber('go back down?',W/2,540,110,GOLD,ap(7));
    if(ap(8)>0)label('…and why do central banks want it that way?',W/2,720,BLUE,40,ap(8))}
  if(ap(9)>0)bigNumber('Follow the money',W/2,H/2-40,120,GOLD,ap(9));
},
speed(S){const {lt,L,ap}=S;
  if(ap(0)>0&&ap(2)<=0)label('One idea fixes the confusion',W/2,450,GOLD,48,ap(0));
  if(ap(1)>0&&ap(2)<=0){txt('Inflation = how FAST prices change',W/2,600,52,WH,900,'center',ap(1))}
  if(ap(2)>0){const roadY=700;X.save();X.globalAlpha*=ap(2);X.fillStyle='#24323A';X.fillRect(150,roadY-10,1620,90);X.strokeStyle=GOLD;X.lineWidth=6;X.setLineDash([40,30]);X.lineDashOffset=0;X.beginPath();X.moveTo(150,roadY+35);X.lineTo(1770,roadY+35);X.stroke();X.setLineDash([]);
    // car position: drives forward, slows after line 4, never reverses
    const t0=L[2];const fast=seg(lt,t0,L[4]),slow=seg(lt,L[4],S.dur);const pos=fast*.55+(1-Math.pow(1-slow,2))*.35;const cx=260+pos*1350;
    for(let i=0;i<=10;i++){X.fillStyle=MU;X.fillRect(150+i*162,roadY+90,3,20)}txt('Start',260,roadY+140,28,MU,800,'center',1);
    X.fillStyle='rgba(245,197,66,.25)';X.fillRect(260,roadY-4,cx-260,8);carIcon(cx,roadY-10,1.1,BLUE);X.restore();
    if(ap(3)>0){label('Distance = price level',600,330,GOLD,38,ap(3));label('Speed = inflation',1320,330,BLUE,38,ap(3))}
    const sp=lt<L[4]?9:lerp(9,3,eo(seg(lt,L[4],L[4]+2)));gauge(1500,520,95,sp,12,sp>5?RED:GREEN,ap(3));txt(sp.toFixed(0)+'%',1500,560,44,WH,900,'center',ap(3));
    if(ap(5)>0)label('Still moving forward →',cx,560,GREEN,34,ap(5)*(1-ap(7)));
    if(ap(6)>0&&ap(7)<=0){bigNumber('No reverse gear',W/2,200,80,RED,ap(6))}
    if(ap(7)>0){bigNumber('Below 0%',W/2,180,80,RED,ap(7))}
    if(ap(8)>0)label('= DEFLATION (rare, usually bad news)',W/2,560-20,RED,40,ap(8))}
},
spike(S){const {lt,L,ap}=S;const x0=260,y0=830,w=1400,h=560;
  const pts=[.14,.12,.18,.33,.52,.68,.8,.9,1,.85,.66,.55,.43,.38,.35,.33,.31,.3,.29,.31];const max=9.1;
  axes(x0,y0,w,h,ap(0,.6));txt('US yearly inflation (CPI)',x0+10,y0-h-30,32,MU,800,'left',ap(0,.6));
  ['2020','2021','2022','2023','2024','2025'].forEach((s,i)=>txt(s,x0+i*w/5.2+40,y0+40,26,MU,700,'center',ap(0,.6)));
  const e=curve(pts,x0,y0,w,h,eo(seg(lt,L[0],L[1]+3)),RED);
  if(ap(1)>0){const px=x0+8/19*w,py=y0-h;coin(px,py,16,1);bigNumber('9.1%',px,py-75,90,RED,ap(1));txt('June 2022',px+150,py-70,30,WH,800,'left',ap(1))}
  if(ap(2)>0)label('Biggest jump since Nov 1981',1420,330,GOLD,36,ap(2));
  if(ap(3)>0)label('Food: +10%',1420,410,WH,34,ap(3));
  if(ap(4)>0){const px=x0+w*.92,py=y0-.31*h;label('≈ 3%',px,py-60,GREEN,38,ap(4))}
  if(ap(5)>0){X.save();X.globalAlpha*=ap(5);X.fillStyle='rgba(6,20,15,.92)';X.fillRect(-300,-300,W+600,H+600);X.restore();
    const g=eo(seg(lt,L[5],L[5]+1.5));const bx=[660,1260];[['2021',100,MU],['2025',119,GOLD]].forEach(([y,v,c],i)=>{const hh=(v/119)*420*(i?g:1);rr(bx[i]-110,820-hh,220,hh,14);X.fillStyle=c;X.globalAlpha=ap(5);X.fill();X.globalAlpha=1;txt(y,bx[i],860,38,WH,800,'center',ap(5))});
    bigNumber('+19%',1260,330,110,GOLD,ap(5)*g);txt('price level, yearly averages',W/2,930-0,28,MU,700,'center',0)}
  if(ap(6)>0)label('Speed came down. Distance stayed.',W/2,220,WH,40,ap(6));
  if(ap(7)>0)label('The new starting line',1260,560-70,GREEN,32,ap(7));
},
moneysupply(S){const {lt,L,ap}=S;
  if(ap(0)>0&&ap(2)<=0){bigNumber('?',W/2,420,240,GOLD,ap(0));label('Economists still argue about the mix',W/2,680,MU,36,ap(1))}
  if(ap(2)>0&&ap(5)<=0){const a=ap(2);txt('Force 1: MONEY',W/2,180,56,GOLD,900,'center',a);
    const n=Math.floor(eo(seg(lt,L[3],L[3]+5))*40)+6;for(let i=0;i<n;i++){const xx=230+(i%10)*66+rnd(i)*20,yy=760-Math.floor(i/10)*60;bill(xx,yy,.6,(rnd(i+7)-.5)*.4,a)}
    if(ap(3)>0){const v=lerp(0,26.9,eo(seg(lt,L[3],L[3]+3)));bigNumber('+'+v.toFixed(1)+'%',1360,450,130,GOLD,ap(3));txt('US money supply (M2), Feb 2021, vs a year before',1360,560,28,WH,700,'center',ap(3))}
    if(ap(4)>0)label('Faster than in the 1970s inflation (St. Louis Fed)',1360,660,MU,28,ap(4))}
  if(ap(5)>0&&ap(7)<=0){txt('Force 2: SUPPLY',W/2,180,56,BLUE,900,'center',ap(5));
    X.save();X.globalAlpha*=ap(6);X.fillStyle='#244A6B';X.fillRect(150,700,1620,120);X.restore();
    for(let i=0;i<3;i++){const sx=400+i*520,bob=Math.sin(lt*2+i)*6;X.save();X.globalAlpha*=ap(6);X.translate(sx,680+bob);X.fillStyle='#3A3F46';X.beginPath();X.moveTo(-170,0);X.lineTo(170,0);X.lineTo(130,60);X.lineTo(-130,60);X.closePath();X.fill();
      for(let k=0;k<4;k++){X.fillStyle=[RED,BLUE,GOLD,GREEN][(k+i)%4];X.fillRect(-140+k*70,-50,62,50)}X.restore()}
    if(ap(6)>0)label('STUCK',W/2,500,RED,44,ap(6))}
  if(ap(7)>0){const a=ap(7)*(1-ap(8)*.85);txt('More money',560,300,52,GOLD,900,'center',a);txt('Fewer goods',1360,300,52,BLUE,900,'center',a);
    for(let i=0;i<14;i++){const ph=((lt-L[7])*.5+i/14)%1;bill(lerp(360,760,rnd(i)),lerp(400,700,ph),.55,0,a)}for(let i=0;i<3;i++)box(1240+i*120,560,1,undefined);
    if(a>0)bigNumber('= higher prices',W/2,800,80,RED,a)}
  if(ap(8)>0){label('Climb slowed. Not undone.',W/2,560,GREEN,44,ap(8))}
},
sticky(S){const {lt,L,ap}=S;
  const shop=()=>{store(0,0,1.5)};pop(ap(0,.6),420,430,shop);txt('Your coffee shop',420,620,34,WH,800,'center',ap(0,.6));
  const costs=[['Beans',GOLD],['Milk',WH],['Rent',BLUE],['Wages',GREEN]];
  costs.forEach(([s,c],i)=>{const a=ap(1)*(1-ap(4)*.3);if(a<=0)return;const up=eo(seg(lt,L[1]+i*.3,L[1]+i*.3+1));const x=860+i*230;const hh=120+up*140;rr(x-60,740-hh,120,hh,10);X.fillStyle=c;X.globalAlpha=a*.85;X.fill();X.globalAlpha=1;txt(s,x,780,30,WH,800,'center',a);txt('↑',x,740-hh-36,50,RED,900,'center',a)});
  if(ap(2)>0){const v=lerp(3.5,4.25,eo(seg(lt,L[2],L[2]+1.2)));priceTag('Latte '+money(v,2),420,820,GOLD,44,ap(2))}
  if(ap(3)>0){const a=ap(3);txt('Beans a bit cheaper…',1210,250,40,GREEN,800,'center',a);txt('cut the price?',1210,310,40,WH,800,'center',a)}
  if(ap(4)>0){bigNumber('Probably not',1210,420,72,RED,ap(4)*(1-ap(6)))}
  if(ap(6)>0&&ap(10)<=0){X.save();X.globalAlpha*=ap(6);X.fillStyle='rgba(6,20,15,.94)';X.fillRect(780,180,1100,640);X.restore();
    ['New menus','New labels','New signs'].forEach((s,i)=>{const a=seg(lt,L[6]+i*.5,L[6]+i*.5+.5);pop(a,1000+i*300,420,()=>{rr(-120,-100,240,200,18);X.fillStyle=PANEL;X.fill();X.lineWidth=4;X.strokeStyle=GOLD;X.stroke()});txt(s,1000+i*300,420,34,WH,800,'center',a)});
    label('“Menu costs”',1300,640,GOLD,42,ap(7));
    if(ap(8)>0)label('Cut now, raise later = angry customers',1300,740,RED,32,ap(8))}
  if(ap(9)>0){X.save();X.globalAlpha*=ap(9);X.fillStyle='rgba(6,20,15,.94)';X.fillRect(-300,-300,W+600,H+600);X.restore();
    const up=eo(seg(lt,L[9],L[9]+1)),dn=eo(seg(lt,L[9]+1.5,L[9]+5));arrowLine(700,760,700,760-up*420,RED,18,ap(9),1);arrowLine(1220,340,1220,340+dn*120,GREEN,18,ap(9),1);
    txt('Up: fast',700,830,40,RED,800,'center',ap(9));txt('Down: slow, if at all',1220,830,40,GREEN,800,'center',ap(9));
    if(ap(10)>0)bigNumber('STICKY PRICES',W/2,200,90,GOLD,ap(10))}
},
wages(S){const {lt,L,ap}=S;
  if(ap(0)>0&&ap(1)<=0){X.save();X.globalAlpha*=ap(0);rr(560,300,800,420,20);X.fillStyle='#E9F1EC';X.fill();X.restore();txt('PAYCHECK',960,370,52,INK,900,'center',ap(0));bigNumber('$ — — —',960,520,90,GREEN,ap(0));label('The stickiest price of all',960,780,GOLD,40,ap(0))}
  if(ap(1)>0){const a=ap(1)*(1-ap(4)*.0);txt('Truman Bewley, Yale (1990s)',W/2,200,40,GOLD,800,'center',a);
    for(let i=0;i<7;i++){const s=seg(lt,L[1]+i*.25,L[1]+i*.25+.5);pop(s,360+i*200,430,()=>person(0,20,.85,i%2?BLUE:PURPLE))}
    txt('hundreds of interviews, mostly managers',W/2,580,32,MU,700,'center',ap(1))}
  if(ap(2)>0)label('“Why not cut wages when business is bad?”',W/2,680,WH,38,ap(2)*(1-ap(4)));
  if(ap(4)>0){X.save();X.globalAlpha*=ap(4);X.fillStyle='rgba(6,20,15,.95)';X.fillRect(-300,-300,W+600,H+600);X.restore();
    const drop=eo(seg(lt,L[4],L[4]+1.5));const mx=560,my=520;X.save();X.globalAlpha*=ap(4);X.lineWidth=40;X.lineCap='round';X.strokeStyle='rgba(255,255,255,.12)';X.beginPath();X.moveTo(mx-200,my);X.lineTo(mx+200,my);X.stroke();
    X.strokeStyle=lerp(1,0,drop)>.5?GREEN:RED;X.beginPath();X.moveTo(mx-200,my);X.lineTo(mx-200+400*(1-drop*.75),my);X.stroke();X.restore();txt('Team morale',mx,my-70,40,WH,800,'center',ap(4));
    if(ap(5)>0){['Insulted','Stop cooperating','Best ones leave'].forEach((s,i)=>label(s,1350,330+i*130,RED,36,seg(lt,L[5]+i*.6,L[5]+i*.6+.5)))}
    if(ap(6)>0)label('Many chose layoffs over pay cuts',mx,760,GOLD,36,ap(6))}
  if(ap(7)>0){X.save();X.globalAlpha*=ap(7);X.fillStyle='rgba(6,20,15,.96)';X.fillRect(-300,-300,W+600,H+600);X.restore();
    txt('Sticky wages',560,480,60,GREEN,900,'center',ap(7));arrowLine(820,480,1080,480,GOLD,12,ap(7),eo(seg(lt,L[7],L[7]+1)));txt('Sticky prices',1360,480,60,GOLD,900,'center',seg(lt,L[7]+.8,L[7]+1.3))}
},
ratchet(S){const {lt,L,ap}=S;
  const oilUp=eo(seg(lt,L[1],L[1]+1.5)),oilDn=eo(seg(lt,L[2],L[2]+2));const pumpUp=eo(seg(lt,L[1]+.6,L[1]+1.6)),pumpDn=seg(lt,L[2]+.5,L[2]+8)*.6;
  if(ap(0)>0&&ap(3)<=0){const a=ap(0);
    X.save();X.globalAlpha*=a;rr(330,620-120-oilUp*200+oilDn*200,140,120+oilUp*200-oilDn*200,12);X.fillStyle='#2A2A2A';X.fill();X.restore();txt('Oil price',400,680,36,WH,800,'center',a);
    const pr=3.2+pumpUp*1-pumpDn*1;pump(1250,450,1.4,'$'+pr.toFixed(2),pr>3.8?RED:GOLD);
    if(ap(1)>0)label('Up within days',1550,280,RED,34,ap(1)*(1-ap(2)));if(ap(2)>0)label('Down… slowly',1550,280,GREEN,34,ap(2))}
  if(ap(3)>0){const a=ap(3);const T=lt-L[3];
    const ry=lerp(780,240,eo(cl(T/1.6)));X.save();X.globalAlpha*=a;X.translate(600,ry);X.fillStyle=WH;X.beginPath();X.moveTo(0,-90);X.quadraticCurveTo(40,-40,35,40);X.lineTo(-35,40);X.quadraticCurveTo(-40,-40,0,-90);X.fill();X.fillStyle=RED;X.beginPath();X.moveTo(-35,20);X.lineTo(-65,70);X.lineTo(-35,50);X.fill();X.beginPath();X.moveTo(35,20);X.lineTo(65,70);X.lineTo(35,50);X.fill();
    X.fillStyle=GOLD;X.beginPath();X.moveTo(-20,40);X.lineTo(0,100+Math.sin(lt*30)*12);X.lineTo(20,40);X.fill();X.restore();txt('Prices UP',600,880,40,RED,800,'center',a);
    const fy=lerp(240,780,cl((T-1)/(S.dur-L[3]-2)));const fx=1300+Math.sin(T*1.6)*90;X.save();X.globalAlpha*=a;X.translate(fx,fy);X.rotate(Math.sin(T*1.6)*.5);X.fillStyle=GOLD;X.beginPath();X.ellipse(0,0,24,80,.3,0,7);X.fill();X.strokeStyle=GOLD2;X.lineWidth=4;X.beginPath();X.moveTo(-20,70);X.lineTo(22,-70);X.stroke();X.restore();txt('Prices DOWN',1300,880,40,GREEN,800,'center',a);
    bigNumber('Rockets & feathers',W/2,150,72,GOLD,ap(3)*(1-ap(7)))}
  if(ap(5)>0&&ap(7)<=0)label('How strong? Still debated',W/2,520,MU,34,ap(5)*(1-ap(6)));
  if(ap(7)>0){X.save();X.globalAlpha*=ap(7);X.fillStyle='rgba(6,20,15,.95)';X.fillRect(-300,-300,W+600,H+600);X.restore();
    const rot=(lt-L[7])*1.2;X.save();X.globalAlpha*=ap(7);X.translate(W/2,480);X.rotate(rot);X.fillStyle=GOLD;X.beginPath();for(let i=0;i<24;i++){const an=i/24*Math.PI*2;const r1=200,r2=150;X.lineTo(Math.cos(an)*r1,Math.sin(an)*r1);X.lineTo(Math.cos(an+.2)*r2,Math.sin(an+.13)*r2)}X.closePath();X.fill();X.fillStyle=INK;X.beginPath();X.arc(0,0,60,0,7);X.fill();X.restore();
    txt('THE RATCHET',W/2,780,60,GOLD,900,'center',ap(7));txt('turns one way easily',W/2,850,34,MU,800,'center',ap(7))}
},
tvs(S){const {lt,L,ap}=S;
  if(ap(0)>0&&ap(5)<=0){const a=ap(1)*(1-ap(5));pop(ap(0,.6),520,420,()=>tv(0,0,1.8,BLUE));
    if(ap(2)>0){const g=eo(seg(lt,L[2],L[2]+3));const x0=960,y0=760,w=760,h=420;axes(x0,y0,w,h,ap(2));const pts=[1,.82,.62,.45,.32,.22,.15,.1,.08,.06];const e=curve(pts,x0,y0,w,h,g,GREEN);
      txt('1997',x0,y0+36,28,MU,700,'center',ap(2));txt('2015',x0+w,y0+36,28,MU,700,'center',ap(2));txt('TV price index (BLS)',x0+10,y0-h-30,30,MU,800,'left',ap(2));
      bigNumber('−94%',x0+w-110,y0-h+70,110,GREEN,seg(lt,L[2]+2,L[2]+2.6))}
    if(ap(3)>0)label('Better TV, same money = lower price',520,700,GOLD,32,ap(3));
    if(ap(4)>0)label('Cheaper to make + competition',520,780,BLUE,32,ap(4))}
  if(ap(5)>0&&ap(9)<=0){if(ap(5)>0&&ap(6)<=0)label('Now the trick that goes the other way',W/2,300,GOLD,44,ap(5));
    if(ap(6)>0){const sh=eo(seg(lt,L[6]+1,L[6]+3));choc(W/2,520,lerp(620,460,sh),1.2);priceTag('$2.00',W/2,760,GOLD,52,ap(6));txt(sh>.5?'smaller bar':'',W/2,330,36,MU,800,'center',ap(6))}
    if(ap(7)>0)bigNumber('SHRINKFLATION',W/2,200,90,RED,ap(7));
    if(ap(8)>0)label('Counted per ounce → a price increase',W/2,880,WH,34,ap(8))}
  if(ap(9)>0){X.save();X.globalAlpha*=ap(9);X.fillStyle='rgba(6,20,15,.95)';X.fillRect(-300,-300,W+600,H+600);X.restore();
    const tilt=lerp(0,.18,eo(seg(lt,L[9],L[9]+1.5)));X.save();X.globalAlpha*=ap(9);X.translate(W/2,540);X.fillStyle=WH;X.beginPath();X.moveTo(-30,200);X.lineTo(30,200);X.lineTo(0,0);X.fill();X.rotate(tilt);X.fillStyle=MU;X.fillRect(-520,-14,1040,20);
    X.translate(-440,-14);tv(0,-100,.8,BLUE);X.translate(880,0);for(let i=0;i<6;i++)box(-150+(i%3)*95,-50-Math.floor(i/3)*85,1);X.restore();
    txt('Getting cheaper',W/2-470,860,36,GREEN,800,'center',ap(9));txt('Getting pricier',W/2+470,860,36,RED,800,'center',ap(9))}
},
target(S){const {lt,L,ap}=S;
  if(ap(0)>0&&ap(2)<=0){pop(ap(0,.6),W/2,420,()=>bank(0,0,1.6,BLUE));label('Not trying to bring prices back down',W/2,720,RED,40,ap(1))}
  if(ap(2)>0){const a=ap(2)*(1-ap(4));const cx=W/2,cy=470;X.save();X.globalAlpha*=a;[260,190,120,55].forEach((r,i)=>{X.fillStyle=i%2?WH:RED;X.beginPath();X.arc(cx,cy,r,0,7);X.fill()});X.restore();
    const fly=eo(seg(lt,L[2]+.5,L[2]+1.6));X.save();X.globalAlpha*=a;X.strokeStyle=GOLD;X.lineWidth=10;X.beginPath();X.moveTo(lerp(-200,cx,fly),cy);X.lineTo(lerp(-200,cx,fly)-180,cy);X.stroke();X.restore();
    bigNumber('2%',cx,cy,120,INK,a*seg(lt,L[2]+1.6,L[2]+2));txt('Fed inflation target, since 2012',cx,800,36,WH,800,'center',a)}
  if(ap(3)>0&&ap(4)<=0){bigNumber('Not 0.',W/2-200,200,90,MU,ap(3));bigNumber('Two.',W/2+220,200,90,GOLD,ap(3))}
  if(ap(4)>0){const a=ap(4);X.save();X.globalAlpha*=a;X.fillStyle='rgba(255,90,95,.18)';X.fillRect(150,660,1620,180);X.restore();txt('DEFLATION ZONE (below 0%)',W/2,760,40,RED,900,'center',a);
    const y=lerp(560,450,eo(seg(lt,L[4],L[4]+1.5)));X.save();X.globalAlpha*=a;X.strokeStyle=GREEN;X.lineWidth=8;X.setLineDash([20,14]);X.beginPath();X.moveTo(150,y);X.lineTo(1770,y);X.stroke();X.restore();
    txt('2% line',300,y-36,32,GREEN,800,'center',a);label('Safety buffer',W/2,(y+660)/2,GOLD,36,a)}
  if(ap(5)>0)label('Room to cut interest rates',W/2,280,BLUE,40,ap(5)*(1-ap(7)));
  if(ap(6)>0&&ap(7)<=0){['ECB','Bank of England','Bank of Canada'].forEach((s,i)=>label(s+' ≈ 2%',400+i*560,180,WH,32,seg(lt,L[6]+i*.4,L[6]+i*.4+.5)))}
  if(ap(7)>0){X.save();X.globalAlpha*=ap(7);X.fillStyle='rgba(6,20,15,.96)';X.fillRect(-300,-300,W+600,H+600);X.restore();
    const g=eo(seg(lt,L[7],L[7]+3));const pts=[];for(let i=0;i<=20;i++)pts.push(Math.pow(1.02,i*2)/Math.pow(1.02,40));axes(360,820,1200,560,ap(7));curve(pts,360,820,1200,560,g,GOLD);txt('slowly up, every year',W/2,900,36,GOLD,800,'center',ap(7))}
},
deflation(S){const {lt,L,ap}=S;
  if(ap(0)>0&&ap(2)<=0){bigNumber('Why fear falling prices?',W/2,400,84,WH,ap(0));label('History',W/2,580,GOLD,44,ap(1))}
  if(ap(2)>0&&ap(8)<=0){const a=ap(2);txt('USA 1929 → 1933',W/2,170,52,GOLD,900,'center',a);
    const g1=eo(seg(lt,L[2]+1,L[2]+3));rr(450,300,280,480*(1-g1*.24),12);X.fillStyle=BLUE;X.globalAlpha=a;X.fill();X.globalAlpha=1;txt('Prices',590,830,36,WH,800,'center',a);bigNumber('−¼',590,380,80,WH,a*g1);
    if(ap(4)>0){const g2=eo(seg(lt,L[4],L[4]+2));rr(1190,300,280,480*(1-g2*.32),12);X.fillStyle=RED;X.globalAlpha=ap(4);X.fill();X.globalAlpha=1;txt('Real output',1330,830,36,WH,800,'center',ap(4));bigNumber('−⅓',1330,380,80,WH,ap(4)*g2)}
    if(ap(3)>0&&ap(4)<=0)label('Sounds nice…',1330,520,GREEN,40,ap(3))}
  if(ap(5)>0&&ap(8)<=0){X.save();X.globalAlpha*=ap(5);X.fillStyle='rgba(6,20,15,.95)';X.fillRect(-300,-300,W+600,H+600);X.restore();
    const steps=[['People wait',BLUE],['Sales fall',GOLD],['Jobs cut',RED],['Less spending',PURPLE]];const cx=W/2,cy=500,R=280;const rot=(lt-L[5])*.25;
    steps.forEach(([s,c],i)=>{const an=-Math.PI/2+i*Math.PI/2+rot;const a=seg(lt,L[5]+i*.8,L[5]+i*.8+.5);label(s,cx+Math.cos(an)*R*1.3,cy+Math.sin(an)*R,c,36,a)});
    X.save();X.globalAlpha*=ap(5);X.strokeStyle=MU;X.lineWidth=6;X.beginPath();X.arc(cx,cy,R*.6,rot,rot+Math.PI*1.7);X.stroke();X.restore();
    if(ap(7)>0)label('Debts stay the same, income shrinks',cx,cy,WH,32,ap(7))}
  if(ap(8)>0){const a=ap(8);txt('JAPAN 1998 → 2012',W/2,170,52,GOLD,900,'center',a);X.save();X.globalAlpha*=a;X.fillStyle=WH;X.beginPath();X.arc(560,480,170,0,7);X.fill();X.fillStyle=RED;X.beginPath();X.arc(560,480,80,0,7);X.fill();X.restore();
    if(ap(9)>0){const x0=900,y0=720,w=800,h=380;axes(x0,y0,w,h,ap(9));const pts=[1,.98,.95,.93,.9,.88,.86,.85,.85,.84,.82,.8,.81,.78,.76];curve(pts,x0,y0,w,h,eo(seg(lt,L[9],L[9]+4)),RED);
      label('≈ −4% total, slow drift',x0+w/2,y0+70,RED,32,ap(9))}
    if(ap(10)>0)label('Small drops, long caution',560,760,GOLD,34,ap(10))}
},
realwage(S){const {lt,L,ap}=S;
  if(ap(0)>0&&ap(2)<=0){bigNumber('What catches up?',W/2,380,90,WH,ap(0));bigNumber('Your income',W/2,540,110,GREEN,ap(1))}
  const bars=(pay,price,y,i)=>{const a=ap(i);if(a<=0)return;const g=eo(seg(lt,L[i],L[i]+1.5));
    rr(500,y,pay*80*g,70,12);X.fillStyle=GREEN;X.globalAlpha=a;X.fill();rr(500,y+90,price*80*g,70,12);X.fillStyle=RED;X.fill();X.globalAlpha=1;
    txt('Pay +'+pay+'%',470,y+35,34,GREEN,800,'right',a);txt('Prices +'+price+'%',470,y+125,34,RED,800,'right',a);
    const up=pay>price;label(up?'Real wage UP':'Poorer, even with a raise',1450,y+80,up?GREEN:RED,36,seg(lt,L[i]+1.5,L[i]+2))};
  if(ap(2)>0&&ap(5)<=0){txt('Real wage = pay after inflation',W/2,180,46,GOLD,900,'center',ap(2));bars(5,3,280,3);bars(2,9,560,4)}
  if(ap(5)>0&&ap(6)<=0){const a=ap(5);const pr=eo(seg(lt,L[5],L[5]+1)),wg=eo(seg(lt,L[5]+1,L[5]+6));arrowLine(700,800,700,800-pr*450,RED,20,a,1);arrowLine(1220,800,1220,800-wg*300,GREEN,20,a,1);
    txt('Prices: jump fast',700,860,36,RED,800,'center',a);txt('Wages: catch up slowly',1220,860,36,GREEN,800,'center',a)}
  if(ap(6)>0){const a=ap(6);const yrs=Math.round(lerp(0,35,eo(seg(lt,L[7],L[7]+3))));const v=1/Math.pow(1.02,yrs);
    X.save();X.globalAlpha*=a;rr(300,560,700,120,20);X.fillStyle='#E9F1EC';X.fill();rr(300,520,700,60,20);X.fillStyle='#B8C9C0';X.fill();X.restore();
    for(let i=0;i<5;i++)bill(450+i*100,600-i*4,.8,(i-2)*.08,a*(i<Math.ceil(v*5)?1:.2));txt('Cash under the mattress',650,760,34,WH,800,'center',a);
    if(ap(7)>0){bigNumber(yrs+' years',1400,330,90,GOLD,ap(7));txt('at 2% inflation',1400,410,32,MU,800,'center',ap(7))}
    if(ap(8)>0){bigNumber('buys ≈ '+Math.round(v*100)+'%',1400,560,90,v<.6?RED:WH,ap(8))}
    if(ap(9)>0)label('The quiet cost',1400,720,GOLD,38,ap(9))}
},
summary(S){const {ap}=S;const cols=[['Slower ≠ lower','falling inflation still means rising prices',BLUE],['Sticky','cutting prices & wages is costly and painful',GOLD],['On purpose','central banks aim for about 2%',GREEN]];
  if(ap(0)>0)txt('Why prices almost never fall',W/2,170,60,WH,900,'center',ap(0));
  cols.forEach(([h,s,c],i)=>{const a=ap(i+1);if(a<=0)return;const x=420+i*540;pop(a,x,520,()=>{rr(-230,-210,460,420,30);X.fillStyle=PANEL;X.fill();X.lineWidth=5;X.strokeStyle=c;X.stroke()});
    bigNumber(String(i+1),x,420,110,c,a);txt(h,x,560,48,WH,900,'center',a);const w=s.split(' ');const m=Math.ceil(w.length/2);txt(w.slice(0,m).join(' '),x,630,26,MU,700,'center',a);txt(w.slice(m).join(' '),x,665,26,MU,700,'center',a)});
  if(ap(4)>0)label('Prices falling everywhere = warning sign',W/2,840,RED,38,ap(4));
},
outro(S){const {lt,ap}=S;
  cup(560,470,1.4);X.save();X.globalAlpha*=ap(0);X.strokeStyle=RED;X.lineWidth=14;X.beginPath();X.moveTo(400,300);X.lineTo(720,640);X.stroke();X.restore();
  priceTag('$1.00',560,760,MU,52,ap(0));txt('Not coming back.',1320,400,64,WH,900,'center',ap(0));txt('The system, working as designed.',1320,480,36,GOLD,800,'center',ap(0));
  if(ap(1)>0){const s=1+.05*Math.sin(lt*6);X.save();X.translate(1320,640);X.scale(s,s);rr(-220,-50,440,100,50);X.fillStyle=RED;X.fill();X.restore();txt('SUBSCRIBE',1320,642,44,WH,900,'center',ap(1));txt('How Money Moves',1320,730,40,GOLD,900,'center',ap(1))}
  txt('Educational content only. Not financial advice.',1320,800,28,MU,700,'center',ap(2));
}};
function drawCover(){bg(0);glow(560,560,420,'rgba(245,197,66,.25)');cup(520,600,2.1);
  X.save();X.strokeStyle=RED;X.lineWidth=22;X.lineCap='round';X.beginPath();X.moveTo(980,860);X.lineTo(1120,420);X.stroke();X.fillStyle=RED;X.beginPath();X.moveTo(1150,330);X.lineTo(1065,450);X.lineTo(1185,470);X.closePath();X.fill();X.restore();
  priceTag('$1',300,280,MU,70,1);priceTag('$8',830,230,GOLD,90,1);
  bigNumber('ONLY',1500,380,190,WH,1);bigNumber('GOES',1500,570,190,WH,1);bigNumber('UP',1500,770,230,RED,1)}
window.BEATS=BEATS;window.drawCover=drawCover;
