/* ---------- places ---------- */
const FH=300;
function building(){ // ground y=0, 20 floors up
  const top=-20*FH-140;
  box(150,top,780,-top,0,gradx(150,930,'#FFE2B3','#FFD08F','#F2B56C'),10);
  for(let f=1;f<=20;f++){const y=-f*FH-60;X.fillStyle='rgba(150,80,20,.16)';X.fillRect(155,y+FH-12,770,14);
    if(f==1)continue;
    for(let c=0;c<3;c++){const x=205+c*235,lit=rnd(f*7+c)>.45,home=f==20&&c==1;box(x,y+50,170,170,14,home?'#FFE978':lit?'#FFF2B8':'#7FD0F2',8);
      if(!home){X.save();X.beginPath();X.rect(x+5,y+55,160,160);X.clip();poly([[x+20,y+230],[x+90,y+40],[x+130,y+40],[x+60,y+230]],'rgba(255,255,255,.4)',0);X.restore();line(x+85,y+54,x+85,y+216,7,INK)}
      if(rnd(f*3+c)>.55||home){box(x-14,y+196,198,40,8,['#E9615B','#3BB7A8','#5C7CEB'][f%3],7);for(let k=0;k<5;k++)line(x+8+k*38,y+200,x+8+k*38,y+232,5,INK)}
      else if(rnd(f*5+c)>.6){box(x+30,y+226,90,46,6,'#E9EEF5',6);circ(x+58,y+249,14,'#B9C6D8',4)}}
    box(858,y+100,64,56,10,'#fff',6);word(AR(f),890,y+130,38,INK,0)}
  box(120,top-34,840,44,8,'#C9824A',10);
}
function lobby(o={}){ // open 0..1, sign
  X.fillStyle=grad(0,1500,'#FFE7BE','#FFD595');X.fillRect(-300,-300,1700,1800);
  X.fillStyle='#F6BE74';for(let i=-2;i<9;i++)X.fillRect(i*180,-300,10,1780);
  X.fillStyle='#46B8A9';X.fillRect(-300,1150,1700,330);X.fillStyle='#2F9789';X.fillRect(-300,1150,1700,18);X.fillRect(-300,1452,1700,28);
  X.fillStyle=grad(1480,2000,'#E8EEF7','#BFCDE2');X.fillRect(-300,1480,1700,900);for(let i=-6;i<14;i++)line(540+(i-4)*120,1480,540+(i-4)*330,2300,5,'rgba(90,110,150,.35)');line(-300,1640,1400,1640,5,'rgba(90,110,150,.35)');line(-300,1880,1400,1880,5,'rgba(90,110,150,.35)');
  // frame
  box(215,500,650,990,16,'#8C98AE',10);box(255,545,570,935,8,'#4A3B66',8);
  sv(()=>{X.beginPath();X.rect(259,549,562,929);X.clip();
    X.fillStyle=grad(545,1480,'#FFF6D8','#FFDFA0');X.fillRect(255,545,570,935);X.fillStyle='#E3A75A';X.fillRect(255,1250,570,20);X.fillStyle='#B98B63';X.fillRect(255,1420,570,60);glow(540,560,420,'#fff',.9);line(300,1130,780,1130,16,'#8C98AE');
    if(o.inside)o.inside();
    const op=(o.open||0)*275;[[259-op,1],[541+op,-1]].forEach(([x])=>{box(x,545,280,935,0,gradx(x,x+280,'#D5DEEC','#F5F9FF','#AEBBD1'),7);X.save();X.globalAlpha=.6;poly([[x+60,1480],[x+150,545],[x+200,545],[x+110,1480]],'#fff',0);X.restore()});
  });
  box(420,400,240,88,18,INK,0);word(o.num||AR(1),540,447,64,'#FF6B4A',0);
  box(905,930,76,150,18,'#E8EEF7',8);circ(943,975,20,o.lit?YEL:'#fff',6);circ(943,1035,20,'#fff',6);
}
function brokenSign(x,y,rot,s=1){sv(()=>{X.translate(x,y);X.rotate(rot);X.scale(s,s);line(-150,90,0,0,8,INK);line(150,90,0,0,8,INK);circ(0,0,14,'#8C98AE',6);box(-225,80,450,190,24,RED,12);box(-205,100,410,150,14,null,6,'#fff');word('خربان',0,172,120,'#fff',0)})}
function stairs(sc,t){ // diagonal, sc scroll steps
  X.fillStyle=grad(0,H,'#CDEBFF','#9FD6F5');X.fillRect(0,0,W,H);
  X.fillStyle='rgba(255,255,255,.35)';for(let r=0;r<16;r++)for(let c=0;c<7;c++){const x=((c*190+(r%2)*95-sc*60)%1330+1330)%1330-190;X.beginPath();X.roundRect(x,r*125+((sc*40)%125),176,112,8);X.fill()}
  const sw=170,sh=104;
  for(let i=-4;i<14;i++){const n=i-Math.floor(sc)*-1,x=-120+(i-(sc%1))*sw,y=1720-(i-(sc%1))*sh;X.beginPath();X.rect(x,y,sw+4,1500);X.fillStyle=(Math.floor(sc)+i)%2?'#F6B35C':'#FFC673';X.fill();X.fillStyle='#fff';X.fillRect(x-14,y,sw+18,26);line(x-14,y,x+sw,y,8,INK);line(x-14,y,x-14,y+26,8,INK);line(x,y+26,x,y+sh,8,INK)}
  // rail
  for(let i=-3;i<14;i++){const x=-60+(i-(sc%1))*sw,y=1720-(i-(sc%1))*sh;line(x,y,x,y-330,12,'#5E7396')}
  line(-260,1720-330+128,1500,1720-330-945,30,INK);line(-260,1720-330+128,1500,1720-330-945,16,'#E8574A');
}
/* the shaft. car: y of car floor (negative = up). floors every FL */
const FL=430,SX=300,SW=480,CX=450,CWX=690,TOPY=-6*FL-60;
const ROOM=['#FFC3B0','#B8E6C9','#FFE08A','#BFD6FF','#E7C6FF','#FFCFA3','#B5ECEA'];
function room(x,y,w,i){ // y = floor line
  X.fillStyle=ROOM[(i+7)%7];X.fillRect(x,y-FL,w,FL);X.fillStyle='rgba(255,255,255,.35)';for(let k=0;k<6;k++)X.fillRect(x+k*w/6,y-FL,w/12,FL);X.fillStyle='#B9784A';X.fillRect(x,y-18,w,18);
  const c=x+w/2;
  if(i%3==0){box(c-60,y-330,150,130,10,'#8ED7FF',7);line(c+15,y-330,c+15,y-200,6,INK);box(c-90,y-120,200,70,24,'#E8574A',8);box(c-110,y-86,240,60,20,'#F27A6E',8)}
  else if(i%3==1){plant(c-40,y-18,.9);box(c+30,y-340,90,110,8,'#fff',7);circ(c+75,y-290,24,'#FFB347',5)}
  else{line(c,y-FL,c,y-300,6,INK);poly([[c-60,y-250],[c+60,y-250],[c+30,y-306],[c-30,y-306]],YEL,7);glow(c,y-220,150,'#FFF3B0',.7);box(c-90,y-130,180,24,6,'#A5693C',7);line(c-70,y-106,c-70,y-20,12,INK);line(c+70,y-106,c+70,y-20,12,INK)}
}
function wheel(x,y,r,rot,face){circ(x,y,r,'#5C6E8F',10);circ(x,y,r-22,'#90A4C6',7);for(let i=0;i<5;i++){const a=rot+i*Math.PI*.4;line(x,y,x+Math.cos(a)*(r-26),y+Math.sin(a)*(r-26),18,INK);line(x,y,x+Math.cos(a)*(r-26),y+Math.sin(a)*(r-26),8,'#DDE7F7')}circ(x+Math.cos(rot)*(r-46),y+Math.sin(rot)*(r-46),12,RED,5);circ(x,y,26,YEL,7)}
function rope(x,y1,y2,rot,n=3){for(let k=0;k<n;k++){const xx=x+(k-(n-1)/2)*15;line(xx,y1,xx,y2,13,INK);line(xx,y1,xx,y2,6,'#C4CEDF')}}
function motor(x,y,t,s=1,face='happy'){sv(()=>{X.translate(x,y+Math.sin(t*40)*1.5);X.scale(s,s);box(-150,70,300,34,8,'#5E6C88',8);box(-130,-80,260,160,34,'#35B6A6',10);[-70,-30,10,50].forEach(v=>line(v+90,-60,v+90,62,8,'rgba(0,60,60,.35)'));box(128,-26,54,52,8,'#C4CEDF',8);
  [-70,-14].forEach(v=>{circ(v,-14,21,'#fff',6);circ(v+4+Math.sin(t*2)*3,-12,10,INK,0)});X.beginPath();X.arc(-42,22,20,0,Math.PI);X.closePath();fs('#fff',6)})}
function carBox(y,inner,o={}){const x=CX,w=230,h=340; // floor y
  sv(()=>{box(x-w/2,y-h,w,h,14,grad(y-h,y,'#FFF6D8','#FFDFA0'),0);X.beginPath();X.rect(x-w/2,y-h,w,h);X.clip();glow(x,y-h,200,'#fff',1);line(x-w/2,y-120,x+w/2,y-120,10,'#C99B55');if(inner)inner(x,y-14)});
  box(x-w/2,y-h,w,h,14,null,16,'#E8574A');box(x-w/2-6,y-h-6,w+12,h+12,18,null,6);box(x-w/2+8,y-h+8,w-16,h-16,8,null,5);box(x-w/2-14,y-16,w+28,24,6,'#C23F37',7);box(x-46,y-h-34,92,30,8,'#5E6C88',7)}
function cweight(y){const x=CWX;box(x-52,y-250,104,250,10,'#5B6783',9);for(let k=0;k<5;k++)box(x-40,y-236+k*46,80,38,6,k%2?'#8D9BB8':'#A9B6CF',6);box(x-24,y-276,48,28,6,'#5E6C88',7)}
function shaft(carY,t,o={}){
  X.fillStyle='#fff';X.fillRect(-700,TOPY-2000,3000,8000);X.fillStyle=grad(TOPY-1300,TOPY-200,'#58BDF7','#C9EEFF');X.fillRect(-700,TOPY-2000,3000,2000);cloud(-40,TOPY-620,1.3);cloud(840,TOPY-760,1.1);
  for(let i=-3;i<6;i++){const y=-i*FL;room(-260,y,SX+260,i+3);room(SX+SW,y,SX+260,i+5)}
  X.fillStyle=gradx(SX,SX+SW,'#6E7FA3','#8C9DC2','#6E7FA3');X.fillRect(SX,TOPY,SW,9000);
  for(let i=-6;i<16;i++){X.fillStyle='rgba(30,30,70,.14)';X.fillRect(SX,-i*FL/2,SW,8)}
  [CX-128,CX+128].forEach(x=>line(x,TOPY,x,3000,12,'#4B5A7C'));
  for(let i=-3;i<6;i++){const y=-i*FL;[[-260,SX+260],[SX+SW,560]].forEach(([x,w])=>{box(x,y,w,34,0,'#C9824A',8)});
    if(o.magnets){box(SX+4,y-90,38,80,6,RED,7);X.fillStyle='#E8EEF7';X.fillRect(SX+9,y-48,28,34)}
    if(o.nums){circ(SX-62,y-150,44,'#fff',8);word(AR(o.nums+i),SX-62,y-146,48,INK,0)}}
  line(SX,TOPY,SX,3000,16,INK);line(SX+SW,TOPY,SX+SW,3000,16,INK);
  // machine room
  box(SX-330,TOPY-420,SW+660,430,20,'#FFE7BE',12);X.fillStyle='#F6BE74';for(let k=0;k<9;k++)X.fillRect(SX-310+k*125,TOPY-406,12,400);box(SX-370,TOPY-470,SW+740,60,12,'#C9824A',12);box(SX-330,TOPY-16,SW+660,36,0,'#8C98AE',10);
  X.fillStyle='#6E7FA3';X.fillRect(CX-40,TOPY-20,80,46);X.fillRect(CWX-40,TOPY-20,80,46);
  const wx=(CX+CWX)/2,wy=TOPY-170,r=(CWX-CX)/2,cw=o.cw??(-5.4*FL-carY+120);
  rope(CX,wy,carY-374);rope(CWX,wy,cw-276);wheel(wx,wy,r+16,-carY/r);
  motor(SX-120,TOPY-125,t,1.05);line(SX+90,TOPY-125,wx-r-20,wy+20,26,INK);line(SX+90,TOPY-125,wx-r-20,wy+20,14,'#C4CEDF');
  cweight(cw);carBox(carY,o.inner,o);return{cw}
}
const rider=(t,face='happy',ex={})=>(x,y)=>man(x,y,.56,{t,face,bags:1,bs:.8,la:[.18,0],ra:[.18,0],shadow:0,...ex});

/* ---------- shots, one per line: (p 0..1, s seconds in line, d, t global) ---------- */
SH[0]=(p,s,d,t)=>{ // street to the 20th floor
  sky();const q=eio(seg(s,.28,d-.4)),top=-20*FH-60+130,cy=lerp(-560,top,q),z=(lerp(1.0,1.5,seg(s,d-.8,d))+.22*Math.exp(-s*9));
  sv(()=>{X.translate(0,(1-q)*0);for(let i=0;i<7;i++)cloud(((rnd(i)*1300+s*40)%1500)-200,(rnd(i+5)*1900+q*1500)%2100-100,.9+rnd(i)*.7)});
  cam(540,cy,z);circ(1010,-20*FH-600,120,YEL,0);building();
  X.fillStyle='#7ED07A';X.fillRect(-800,0,2800,260);X.fillStyle='#8C98AE';X.fillRect(-800,130,2800,900);X.fillStyle='#fff';for(let i=-4;i<10;i++)X.fillRect(i*260+40,300,130,20);
  box(420,-290,240,290,10,'#7A5A9E',10);line(540,-286,540,0,8,INK);plant(330,6,1);plant(760,6,1);
  man(440,330,1.55,{t,face:'happy',look:.5,lookY:-1.6,bags:1,tilt:-.08,la:[.35,.05],ra:[.35,.05],walk:s<.9?s*13:null});
  if(q>.6){const a=back(seg(s,d-.75,d-.4));sv(()=>{X.translate(540,-20*FH-60-70);X.scale(a,a);box(-170,-64,340,120,30,RED,10);word('بيتك هنا',0,-2,72,'#fff',0);poly([[-26,54],[26,54],[0,92]],RED,8)})}
};
SH[1]=(p,s,d,t)=>{const hit=.3,k=s>hit?Math.exp(-(s-hit)*7)*26:0;cam(540+Math.sin(s*90)*k,930+Math.cos(s*77)*k,lerp(1.0,1.12,eo(p)));lobby({num:'×'});plant(110,1560,1.25);
  const y=lerp(-420,640,eio(seg(s,0,hit))),r=s>hit?Math.sin((s-hit)*11)*.16*Math.exp(-(s-hit)*2.2):.1;brokenSign(540,y,r,1.25);
  man(860,1640,1.35,{t,face:'shock',look:-1,bags:1,duck:s>hit?-10*Math.exp(-(s-hit)*4):0,la:[.5,.15],ra:[.4,.1]});
  if(s>hit)for(let i=0;i<8;i++){const a=i/8*6.28,q=seg(s,hit,hit+.35);if(q<1)line(540+Math.cos(a)*(340+q*120),850+Math.sin(a)*(200+q*120),540+Math.cos(a)*(400+q*160),850+Math.sin(a)*(250+q*160),14,YEL)}};
SH[2]=(p,s,d,t)=>{const sc=s*2.1+2;cam(540,960+Math.abs(Math.sin(s*6.6))*8,1.03);stairs(sc,t);
  const px=((1300-s*560)%1700);box(px,760,250,120,18,'#fff',9);word('الدور '+AR(3),px+125,822,62,INK,0);
  man(470,1395,1.62,{t,face:'tired',look:.7,walk:s*13,bags:1,sweat:1,rot:.09,la:[.35,.05],ra:[.5,.1]});
  const o=seg(s,.55,d),ox=560-o*760,oy=1300+o*430-Math.abs(Math.sin(o*13))*110;if(o>0)sv(()=>{X.translate(ox,oy);X.rotate(-s*9);circ(0,0,46,'#FF9A2E',8);line(0,-46,16,-62,9,'#3FAE5A')})};
SH[3]=(p,s,d,t)=>{cam(540,960,lerp(1,1.22,eio(p)));const op=eio(seg(s,.15,.75));lobby({open:op,num:AR(1),lit:1,inside:()=>{man(540,1440,1.5,{t,face:'joy',look:0,bags:1,la:[.42,.05],ra:[.42,.05]})}});plant(110,1560,1.25);
  if(s>.9){qmark(175,720,240,t);qmark(930,640,200,t+1);} };
SH[4]=(p,s,d,t)=>{const y=lerp(-FL*1.0,TOPY-120,eio(seg(s,0,.95)));cam(lerp(540,430,seg(s,.8,d)),y,lerp(.95,1.25,eio(seg(s,.9,d))));shaft(-FL-s*60,t,{inner:rider(t)})};
SH[5]=(p,s,d,t)=>{cam(lerp(560,570,p),TOPY-110,lerp(1.5,1.75,p));shaft(-FL-120-s*260,t,{inner:rider(t)});
  const a=s*2.4;for(let i=0;i<2;i++){const b=a+i*Math.PI;X.beginPath();X.arc(570,TOPY-170,190,b,b+1.5);X.lineWidth=26;X.strokeStyle=INK;X.stroke();X.lineWidth=13;X.strokeStyle=YEL;X.stroke()}};
SH[6]=(p,s,d,t)=>{const y=-FL-s*110;cam(470,y-260,lerp(1.75,1.95,p));shaft(y,t,{inner:rider(t,'joy')});const b=back(seg(s,.3,.55));sv(()=>{X.translate(CX,y-420);X.scale(1+.0*b,1);});};
SH[7]=(p,s,d,t)=>{const y=-FL-220+s*20,cw=-FL-160+s*70,m=eio(seg(s,0,.45));cam(lerp(470,650,m),lerp(y-260,cw-150,m),lerp(1.95,2.0,p));shaft(y,t,{inner:rider(t),cw});const b=back(seg(s,.5,.8));if(b>0)sv(()=>{X.translate(CWX,cw-125);X.scale(b*.9,b*.9);X.rotate(-.06);box(-92,-46,184,92,20,YEL,9);word('وزن',0,2,72,INK,0)})};
SH[8]=(p,s,d,t)=>{const q=eio(p);cam(540,-FL*2.4,lerp(.84,.9,p));const y=lerp(-3.0*FL,-1.1*FL,q);shaft(y,t,{inner:rider(t,'joy'),cw:-5.0*FL-y+150});const b=Math.sin(s*9)*16;
  arrow(SX-90,-FL*2.7+b,1,RED);arrow(SX+SW+90,-FL*2.3-b,-1,'#2FB45A')};
SH[9]=(p,s,d,t)=>{sky();cloud(120,520,1.3);cloud(760,640,1.1);X.fillStyle='#7ED07A';X.beginPath();X.ellipse(540,1980,1100,480,0,0,7);X.fill();cam(540,1060,lerp(1.02,1.07,p));
  const a=Math.sin(s*5.2)*.2*Math.exp(-s*1.5);poly([[470,1600],[610,1600],[556,900],[524,900]],'#8A5BD1',12);shadow(540,1605,190);
  sv(()=>{X.translate(540,890);X.rotate(a);box(-355,-20,710,40,18,YEL,11);circ(0,0,40,RED,10)});
  [[-1,0],[1,1]].forEach(([k,i])=>{const ex=540+k*330*Math.cos(a),ey=890+k*330*Math.sin(a);sv(()=>{X.translate(ex,ey);line(0,0,-130,430,8,INK);line(0,0,130,430,8,INK);
    if(!i){sv(()=>{X.translate(-CX,430);X.save();X.translate(CX,0);X.scale(1.08,1.08);X.translate(-CX,0);carBox(0,rider(t,'joy'));X.restore()})}
    else{for(let q=0;q<3;q++)box(-100+q*8,430-100*(q+1),200-q*16,96,14,q%2?'#8D9BB8':'#A9B6CF',9);word('وزن',0,284,78,'#fff',14)}
    X.beginPath();X.moveTo(-160,430);X.quadraticCurveTo(0,520,160,430);X.closePath();fs('#FF9A5A',10)})})};
SH[10]=(p,s,d,t)=>{X.fillStyle=grad(0,H,'#FFE7BE','#FFC978');X.fillRect(0,0,W,H);sv(()=>{X.translate(540,980);X.rotate(t*.12);X.fillStyle='rgba(255,255,255,.3)';for(let i=0;i<12;i++){X.rotate(Math.PI/6);poly([[0,0],[-120,-1500],[120,-1500]],'rgba(255,255,255,.3)',0)}});
  X.fillStyle='#46B8A9';X.fillRect(0,1500,W,500);line(0,1500,W,1500,12,INK);
  const up=Math.abs(Math.sin(s*4.2)),hy=lerp(980,790,up);motor(560,1320,t,2.1);
  limb([[330,1330],[205,1230],[215,hy+60]],58,'#35B6A6');limb([[880,1330],[960,1390],[900,1470]],58,'#35B6A6');
  sv(()=>{X.translate(230,hy);X.rotate(Math.sin(s*8)*.05);box(-150,-110,300,160,26,YEL,12);word('الفرق',0,-26,96,INK,0);circ(-15,72,36,'#35B6A6',9)});
  [[850,760],[930,900],[770,900]].forEach(([x,y],i)=>{const b=back(seg(s,.5+i*.12,.8+i*.12));sv(()=>{X.translate(x,y);X.scale(b,b);X.rotate(t+i);star(0,0,46)})})};
/* rope drama */
function ropeRoom(s,t,o){X.fillStyle=grad(0,H,o.bad?'#6A3E8E':'#4F74C9',o.bad?'#C2478A':'#8FC3F5');X.fillRect(-200,-200,1500,2400);for(let i=0;i<12;i++){X.fillStyle='rgba(20,10,60,.13)';X.fillRect(-200,i*190-((o.sc||0)%190),1500,14)}
  [90,990].forEach(x=>{line(x,-200,x,2200,54,INK);line(x,-200,x,2200,34,'#A9B6CF')});
  const cy=1130+(o.cy||0);
  for(let k=0;k<5;k++){const x=300+k*120,sn=k==o.snap?o.q:0,al=o.solo!=null&&k!=o.solo?.28:1;sv(()=>{X.globalAlpha=al;if(o.solo==k)glow(x,640,260,YEL,.9);
    const R=(pts)=>{X.beginPath();X.moveTo(...pts[0]);X.bezierCurveTo(...pts[1],...pts[2],...pts[3]);X.lineCap='round';X.lineWidth=52;X.strokeStyle=INK;X.stroke();X.lineWidth=36;X.strokeStyle='#C4CEDF';X.stroke();X.setLineDash([12,20]);X.lineWidth=36;X.lineCap='butt';X.strokeStyle='#7F8DA9';X.stroke();X.setLineDash([])};
    if(sn>0){const w=sn*150;R([[x,-100],[x,200],[x-w*.4,420-sn*60],[x+w,600-sn*200]]);R([[x,cy],[x,1000],[x+w*.6,860+sn*40],[x-w*1.1,800+sn*170]])}
    else R([[x,-100],[x,300],[x,700],[x,cy]])
    if(o.fray&&k==o.snap&&!sn)for(let j=0;j<6;j++)line(x+(j%2?20:-20),690+j*8,x+(j%2?1:-1)*(40+j*7),660+j*20,6,'#fff')})}
  box(220,cy-30,640,90,20,'#5E6C88',12);for(let k=0;k<5;k++)circ(300+k*120,cy+14,22,'#C4CEDF',8);
  box(150,cy+70,780,1100,40,'#E8574A',14);box(230,cy+140,620,1000,30,grad(cy+140,cy+800,'#FFF6D8','#FFDFA0'),12);
  sv(()=>{X.beginPath();X.rect(236,cy+146,608,990);X.clip();man(540,cy+1090,1.75,{t,bags:0,shadow:0,...o.m})})}
SH[11]=(p,s,d,t)=>{const c=d*.62,q=eo(seg(s,c,c+.18)),k=s>c?Math.exp(-(s-c)*6)*30:Math.sin(s*60)*3;cam(540+Math.sin(s*95)*k,960+Math.cos(s*80)*k,lerp(1.02,1.1,p));ropeRoom(s,t,{bad:1,snap:2,q,fray:1,m:{face:'shock',lookY:-1.6,la:[.6,2.6],ra:[.6,2.6]}});if(q>0&&q<1||s>c&&s<c+.3)spark(540,690,s-c,18,-1.57)};
SH[12]=(p,s,d,t)=>{cam(540,lerp(1000,860,eio(p)),1.06);ropeRoom(s,t,{bad:0,snap:2,q:1,m:{face:'happy',lookY:-1,la:[.4,.1],ra:[.5,2.7]}});let n=0;[0,1,3,4].forEach((k,i)=>{const b=back(seg(s,.6+i*.22,.8+i*.22));if(b>0)sv(()=>{X.translate(300+k*120,640+(i%2)*120);X.scale(b,b);circ(0,0,52,YEL,9);word(AR(i+1),0,4,66,INK,0)})})};
SH[13]=(p,s,d,t)=>{cam(540+Math.sin(s*4)*8,940,1.08);ropeRoom(s,t,{bad:0,snap:2,q:1,solo:3,cy:Math.sin(s*5)*14,m:{face:'joy',la:[.5,.1],ra:[.7,2.6]}});const b=back(seg(s,.5,.8));if(b>0)sv(()=>{X.translate(840,520);X.scale(b,b);X.rotate(Math.sin(t*7)*.12);box(-150,-62,300,124,28,YEL,11);word('يكفي!',0,0,84,INK,0)})};
SH[14]=(p,s,d,t)=>{X.fillStyle=grad(0,H,'#6A3E8E','#E0526B');X.fillRect(0,0,W,H);for(let i=0;i<14;i++){X.fillStyle='rgba(20,10,60,.16)';X.fillRect(0,((i*170-s*2600)%2380+2380)%2380-200,W,40)}speed(s,26);
  const j=Math.sin(s*70)*7;cam(540+j,960+Math.cos(s*61)*7,1);const y=lerp(1180,1420,eo(seg(s,0,.5)));sv(()=>{X.translate(540,y+280);X.scale(2.15,2.15);X.translate(-CX,0);carBox(0,(x,yy)=>man(x,yy-34-Math.sin(s*8)*6,.6,{t,face:'shock',fly:1,shadow:0,la:[1.7,2.5],ra:[1.7,2.5]}),{});});
  sv(()=>{X.translate(850,640);X.scale(.95,.95);circ(0,0,160,'#fff',14);X.beginPath();X.arc(0,0,120,-.7,.5);X.lineWidth=34;X.strokeStyle=RED;X.stroke();X.beginPath();X.arc(0,0,120,2.6,5.5);X.strokeStyle='#5CCB74';X.stroke();const a=lerp(3.3,6.35,eo(seg(s,.1,1.1)))+Math.sin(s*50)*.05;line(0,0,Math.cos(a)*112,Math.sin(a)*112,18,INK);circ(0,0,22,INK,0)})};
SH[15]=(p,s,d,t)=>{const c=.95,q=eo(seg(s,.45,c)),on=s>c,k=on?Math.exp(-(s-c)*2.2)*22:3;X.fillStyle=grad(0,H,'#3E5FB0','#7FB2EE');X.fillRect(0,0,W,H);cam(540+Math.sin(s*88)*k,960+Math.cos(s*73)*k,lerp(1,1.1,p));
  const v=on?900*(1-Math.exp(-(s-c)*2.4))/2.4+c*1500:s*1500;for(let i=0;i<14;i++){X.fillStyle='rgba(20,10,60,.14)';X.fillRect(-200,((i*180-v)%2520+2520)%2520-300,1500,30)}
  box(450,-300,180,2600,0,gradx(450,630,'#8D9BB8','#F0F5FF','#8D9BB8'),14);for(let i=0;i<12;i++)circ(540,((i*230-v)%2760+2760)%2760-400,18,'#6B7896',7);
  if(on){glow(540,1010,420,'#FF8A1F',.75);spark(440,900,s-c,20,-2.3);spark(640,900,s-c,20,-.85)}
  [-1,1].forEach(k=>sv(()=>{X.translate(540+k*lerp(330,96,q),1010);X.scale(k,1);X.beginPath();X.moveTo(0,-190);for(let i=0;i<5;i++){X.lineTo(36,-152+i*76);X.lineTo(0,-114+i*76)}X.lineTo(60,230);X.lineTo(270,200);X.lineTo(270,-200);X.lineTo(60,-230);X.closePath();fs(gradx(0,270,'#FF7A5C','#E8453B'),13);circ(170,-70,40,'#fff',9);circ(158,-66,18,INK,0);line(120,-134,215,-112,16,INK);circ(170,110,28,'#5E6C88',9)}));
  X.fillStyle='#E8574A';box(-200,1330,1480,900,0,'#E8574A',14);box(-200,1330,1480,70,0,'#C23F37',12)};
SH[16]=(p,s,d,t)=>{X.fillStyle=grad(0,H,'#4F9FE8','#BDE9FF');X.fillRect(0,0,W,H);for(let i=0;i<12;i++){X.fillStyle='rgba(20,10,60,.1)';X.fillRect(0,i*190,W,16)}[250,830].forEach(x=>{line(x,0,x,H,54,INK);line(x,0,x,H,34,'#A9B6CF')});
  const k=Math.exp(-s*6)*40;cam(540,960+Math.cos(s*40)*k,lerp(1.1,1,eo(p)));sv(()=>{X.translate(540,1700);X.scale(2.3,2.3);X.translate(-CX,0);carBox(0,rider(t,s<.45?'shock':'relief',{bags:0,la:[.5,.1],ra:s<.45?[1.4,2.4]:[.6,-2.4],fly:Math.exp(-s*5)}));[-1,1].forEach(k=>box(CX+k*128-22,-90,44,72,10,YEL,8))});
  const b=back(seg(s,.4,.65));if(b>0)sv(()=>{X.translate(540,760);X.scale(b,b);X.rotate(-.05);box(-190,-80,380,150,36,'#2FB45A',12);word('أمان',0,-2,110,'#fff',0)})};
SH[17]=(p,s,d,t)=>{X.fillStyle=gradx(0,W,'#D5DEEC','#F5F9FF','#AEBBD1');X.fillRect(0,0,W,H);cam(540,960,lerp(1,1.08,p));box(190,480,700,1160,50,'#5E6C88',14);box(230,520,620,150,24,INK,0);const on=s>.62;word(on?'٢٠':'١',540,600,120,'#FF6B4A',0);
  let n=20;for(let r=0;r<4;r++)for(let c=0;c<3;c++){const x=350+c*190,y=790+r*205,v=n--,h=v==20&&on;if(h)glow(x,y,170,YEL,1);circ(x,y,h?70:74,h?YEL:'#fff',12);word(AR(v),x,y+4,66,INK,0)}
  const a=eio(seg(s,.1,.6)),bk=eio(seg(s,.85,1.3))*.5,q=a-bk,fx=lerp(900,370,q),fy=lerp(1900,830,q);limb([[fx+420,fy+900],[fx+130,fy+290]],150,TH);sv(()=>{X.translate(fx,fy);X.rotate(-.42);limb([[0,20],[0,170]],56,SKIN);box(-60,140,190,190,60,SKIN,12);line(-2,180,-2,230,7,SKD);[40,86].forEach(v=>line(v,170,v,230,8,SKD));ell(0,2,17,20,'#F7D2B4',5)})};
SH[18]=(p,s,d,t)=>{const y=lerp(FL*.2,-FL*1.72,p),m=((-y/FL)%1+1)%1;cam(400,y-190,2.0);shaft(y,t,{inner:rider(t,'happy',{look:-1}),magnets:1,nums:18,cw:-9999});
  box(SX+22+20,y-86,26,60,6,'#2FB45A',6);const near=Math.max(0,1-Math.min(m,1-m)*5);if(near>0){for(let i=0;i<3;i++){X.save();X.globalAlpha=near;X.beginPath();X.arc(SX+24,y-56,56+i*30,-1,1);X.lineWidth=11;X.strokeStyle=YEL;X.stroke();X.restore()}glow(SX+24,y-52,130,YEL,near)}};
SH[19]=(p,s,d,t)=>{cam(540,960,lerp(1.0,1.1,eio(p)));const a=eo(seg(s,0,.75)),op=eio(seg(s,.85,1.35)),dy=(1-a)*420;lobby({num:'٢٠',open:op,lit:s>.75,inside:()=>{man(540,1440+0*dy,1.5,{t,face:'joy',bags:1,la:[.42,.05],ra:[.42,.05]})}});
  if(s<.85){X.save();X.beginPath();X.roundRect(500,600,80,840,20);X.clip();X.fillStyle='#4A3B66';X.fillRect(480,600,120,900);X.fillStyle='#FFE9A8';X.fillRect(480,600+dy*2,120,840);X.restore();box(500,600,80,840,20,null,9)}
  if(s>.75){const b=back(seg(s,.75,1));sv(()=>{X.translate(540,1480);X.scale(b,1);line(-275,6,275,6,20,'#2FB45A')})}plant(110,1560,1.25)};
SH[20]=(p,s,d,t)=>{cam(540,960,lerp(1,1.06,p));X.fillStyle=grad(0,1500,'#FFD9CF','#FFC0AE');X.fillRect(-100,-100,1300,1700);for(let i=0;i<8;i++){X.fillStyle='rgba(255,255,255,.28)';X.fillRect(i*160-40,-100,70,1600)}X.fillStyle=grad(1500,1950,'#D9975E','#B9733F');X.fillRect(-100,1500,1300,600);line(-100,1500,1200,1500,12,INK);
  box(620,620,400,880,10,'#7A4B2C',12);const op=eo(seg(s,0,.35));sv(()=>{box(645,645,350,850,0,'#9FE0FF',8);glow(820,900,320,'#fff',.8);const w=lerp(350,70,op);box(645+350-w,645,w,850,6,'#E8704A',10)});word('٢٠',820,570,90,'#fff');
  box(60,640,330,260,14,'#8ED7FF',11);poly([[72,888],[160,760],[230,888]],'#C9A36B',6);poly([[170,888],[270,730],[378,888]],'#DDBB82',6);circ(320,700,28,YEL,5);
  ell(520,1640,440,70,'#5C7CEB',10);box(40,1220,330,150,50,'#35B6A6',11);box(10,1310,390,150,40,'#4FD0C0',11);
  const x=lerp(840,600,eo(seg(s,.15,.95)));man(x,1660,1.75,{t,face:'joy',bags:1,walk:s<.95?s*12:null,la:[.55+Math.sin(s*6)*.1,.3],ra:[.55+Math.sin(s*6)*.1,.3],look:-.6});
  for(let i=0;i<6;i++){const q=(s*.7+i*.17)%1;sv(()=>{X.globalAlpha=(1-q)*seg(s,.7,1);X.translate(330+i*105,900-q*330);X.rotate(q*2+i);star(0,0,34)})}};
SH[21]=(p,s,d,t)=>{const hit=.32,k=s>hit?Math.exp(-(s-hit)*7)*22:0;cam(540+Math.sin(s*90)*k,980+Math.cos(s*77)*k,lerp(1.04,1.2,eio(seg(s,.6,d))));lobby({num:'×'});plant(110,1560,1.25);const y=lerp(-420,560,eio(seg(s,0,hit)));brokenSign(540,y,s>hit?Math.sin((s-hit)*11)*.14*Math.exp(-(s-hit)*2):.1,1.15);
  man(540,1720,1.6,{t,face:'flat',look:s>1.05?0:0,lookY:s<1?-1.4:0,bags:1,tilt:s>1.1?.07:0,la:[.35,.05],ra:[.35,.05]})};
SH[22]=(p,s,d,t)=>{const sc=s*1.7+7;stairs(sc,t);man(470,1395,1.62,{t,face:'tired',look:.7,walk:s*11,bags:1,sweat:1,rot:.09,la:[.35,.05],ra:[.5,.1]});
  const b=back(seg(s,.1,.4)),pr=s>1.15?1-.12*Math.exp(-(s-1.15)*6):1,done=s>1.2;sv(()=>{X.translate(540,470);X.scale(b*pr*.92,b*pr*.92);box(-330,-100,660,200,100,done?'#2FB45A':RED,14);word(done?'مشترك':'اشترك',-40+(done?0:0),2,120,'#fff',0);sv(()=>{X.translate(230,0);X.rotate(done?Math.sin(s*26)*.3*Math.exp(-(s-1.2)*1.6):0);X.beginPath();X.arc(0,-8,42,Math.PI,0);X.lineTo(52,40);X.lineTo(-52,40);X.closePath();fs(YEL,8);circ(0,52,13,YEL,7)})});
  const h=eio(seg(s,.6,1.15));if(h>0&&s<2.1)sv(()=>{X.translate(lerp(1000,650,h),lerp(1100,540,h));X.rotate(-.35);X.scale(.75,.75);limb([[0,20],[0,150]],50,SKIN);box(-50,120,170,150,50,SKIN,11);box(-44,250,158,90,14,TH,11)})};
function drawCover(){const L=TL[1];X.setTransform(1,0,0,1,0,0);sv(()=>SH[1](.9,1.5,1.6,1));word('المصعد خربان؟',540,250,150,YEL)}
window.cover=()=>{CUR=TL[1];drawCover()};
