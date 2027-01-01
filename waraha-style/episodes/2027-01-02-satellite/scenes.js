/* ===== the space telescope (low-orbit satellite), side view, centre 0,0, about 760 long. Realistic look: lit metal, foil, shine, soft outline ===== */
const FOIL='#C9CED6',PAN='#2F56C8',GOLD='#D9A53A';
function cylH(x0,x1,y0,y1,base,o={}){X.beginPath();X.rect(x0,y0,x1-x0,y1-y0);X.fillStyle=grad(y0,y1,shade(base,-.45),shade(base,.45),base,shade(base,-.15),shade(base,-.5));X.fill();
  if(o.bands)o.bands.forEach(v=>{X.fillStyle='rgba(0,0,0,.14)';X.fillRect(v,y0,5,y1-y0)});
  if(o.foil){X.save();X.globalAlpha=.16;for(let i=0;i<18;i++){const x=lerp(x0,x1,rnd(i)),w=20+rnd(i+4)*60;X.fillStyle=i%2?'#fff':'#000';X.fillRect(x,y0,w,y1-y0)}X.restore()}
  X.save();X.globalAlpha=.6;X.fillStyle='#fff';X.fillRect(x0+6,lerp(y0,y1,.25),x1-x0-12,(y1-y0)*.05);X.restore();X.lineWidth=4;X.strokeStyle=shade(base,-.65);X.strokeRect(x0,y0,x1-x0,y1-y0)}
function panel(x,y0,y1,w,o={}){sv(()=>{X.beginPath();X.rect(x-w/2,Math.min(y0,y1),w,Math.abs(y1-y0));X.fillStyle=gradx(x-w/2,x+w/2,'#1B3A96',PAN,'#5C86F0',PAN,'#1B3A96');X.fill();X.save();X.clip();X.strokeStyle='rgba(255,255,255,.35)';X.lineWidth=3;
  for(let v=Math.min(y0,y1);v<Math.max(y0,y1);v+=34){X.beginPath();X.moveTo(x-w/2,v);X.lineTo(x+w/2,v);X.stroke()}[-1,0,1].forEach(k=>{X.beginPath();X.moveTo(x+k*w/4,y0);X.lineTo(x+k*w/4,y1);X.stroke()});
  if(o.lit){X.globalAlpha=o.lit*.6;X.fillStyle=gradx(x-w/2,x+w/2,'rgba(255,255,255,0)','rgba(255,250,210,.9)','rgba(255,255,255,0)');X.fillRect(x-w/2,Math.min(y0,y1),w,Math.abs(y1-y0))}X.restore();
  X.lineWidth=5;X.strokeStyle='#0E1E52';X.strokeRect(x-w/2,Math.min(y0,y1),w,Math.abs(y1-y0))})}
function dish(x,y,r,rot){sv(()=>{X.translate(x,y);X.rotate(rot);line(0,0,0,-r*1.6,8,'#8A94A6');X.beginPath();X.ellipse(0,-r*1.6,r,r*.35,0,0,7);X.fillStyle=grad(-r*1.6-r*.35,-r*1.6+r*.35,'#FFFFFF','#B8C0CC');X.fill();X.lineWidth=4;X.strokeStyle='#5E6675';X.stroke()})}
const P={};
P.pu={id:'pu',off:[0,-260,-.15],piv:[60,-340],r:260,draw(o){line(60,-130,60,-170,12,'#8A94A6');panel(60,-170,-560,170,o)}};
P.pd={id:'pd',off:[0,260,.15],piv:[60,340],r:260,draw(o){line(60,130,60,170,12,'#8A94A6');panel(60,170,560,170,o)}};
P.ant={id:'ant',off:[120,-140,.3],piv:[220,-150],r:160,draw(){dish(220,-128,48,-.25);dish(220,128,48,Math.PI+.25)}};
P.tube={id:'tube',off:[0,0,0],piv:[0,0],r:420,draw(o){cylH(-120,380,-140,140,FOIL,{foil:1,bands:[40,240]});cylH(-400,-120,-120,120,'#DDE2E9',{bands:[-260]});box(380,-110,40,220,8,grad(-110,110,'#6B7280','#3A3F4C'),4,'#22252C');
  if(o.cut){X.save();X.globalAlpha=o.cut;box(-390,-100,760,200,6,'#1A2344',0);glow(300,0,140,'rgba(200,220,255,.9)',.6);sv(()=>{X.translate(300,0);X.beginPath();X.ellipse(0,0,26,92,0,0,7);X.fillStyle=gradx(-26,26,'#DDE6F5','#FFFFFF','#9AA8C4');X.fill();X.lineWidth=4;X.strokeStyle='#5E6C88';X.stroke()});X.restore()}}};
P.door={id:'door',off:[-120,-200,-.6],piv:[-400,-120],r:140,draw(o){const a=o.open||0;sv(()=>{X.translate(-400,-122);X.rotate(-a*1.7);box(-10,0,20,244,6,grad(0,244,'#E9ECF1','#AEB6C2'),4,'#5E6675')})}};
const PARTS=[P.ant,P.pu,P.pd,P.tube,P.door];
function hubble(x,y,s,o={}){sv(()=>{X.translate(x,y);X.rotate(o.rot||0);X.scale(s,s);machine(PARTS,o)})}
/* places */
function roof(t,o={}){X.fillStyle=grad(-400,1500,'#5C9BE8','#A7CDF5','#FFD9B0');X.fillRect(-1400,-1400,3900,3300);glow(900,1250,500,'rgba(255,220,160,.8)',.7);
  for(let i=0;i<14;i++){const x=-200+i*110,h=180+rnd(i)*340;X.fillStyle=i%2?'#8EA6C9':'#7A93BB';X.fillRect(x,1440-h,100,h+20);for(let r=0;r<h/70-1;r++)for(let c=0;c<2;c++)if(rnd(i*9+r*3+c)>.45)box(x+16+c*44,1440-h+26+r*70,26,32,3,'#FFE9A8',0)}
  X.fillStyle=grad(1440,2400,'#E3D2BC','#C2AD92');X.fillRect(-1400,1440,3900,1300);line(-1400,1442,2500,1442,8,'#8F7A60');box(-200,1380,1500,70,6,grad(1380,1450,'#EADBC6','#CBB79C'),5,'#8F7A60')}
function space(t,o={}){X.fillStyle=grad(-600,2500,'#22318A','#4258C9','#7386EA');X.fillRect(-1600,-1600,4300,4300);for(let i=0;i<70;i++){const x=rnd(i)*1400-160,y=rnd(i+9)*1900-200;circ(x,y,2+rnd(i+3)*4,'rgba(255,255,255,'+(.5+.5*Math.sin(t*3+i))+')',0)}
  if(o.earth!==0){const ey=o.ey??3300,er=o.er??1900;X.beginPath();X.arc(540,ey,er,0,7);X.fillStyle=grad(ey-er,ey-er+700,'#8BDCFF','#2C88D9','#1F5FB0');X.fill();X.save();X.clip();X.fillStyle='#5BBE6A';[[200,ey-er+100,260],[820,ey-er+160,200],[520,ey-er+300,320]].forEach(([a,b,r])=>{X.beginPath();X.ellipse(a+((t*20)%200),b,r,r*.35,0,0,7);X.fill()});X.restore();glow(540,ey-er,900,'rgba(170,225,255,.55)',.6)}}
function sun(x,y,r,t){glow(x,y,r*3.2,'rgba(255,236,150,.9)',.9);circ(x,y,r,grad(y-r,y+r,'#FFF6C8','#FFC93C'),0)}
function battery(x,y,s,lv){sv(()=>{X.translate(x,y);X.scale(s,s);box(-50,-80,100,160,14,grad(-80,80,'#5E6675','#2E323C'),6,'#1A1D24');box(-20,-98,40,22,6,'#8A94A6',5,'#1A1D24');box(-36,62-120*lv,72,120*lv,8,lv>.9?'#4BD66B':'#F2C94C',0)})}
function carBat(x,y,s){sv(()=>{X.translate(x,y);X.scale(s,s);box(-60,-40,120,80,10,grad(-40,40,'#3A3F4C','#1E2128'),5,'#111');box(-44,-54,22,16,4,RED,3);box(22,-54,22,16,4,'#2B2B2B',3)})}
function gyro(x,y,r,t){sv(()=>{X.translate(x,y);circ(0,0,r,gradx(-r,r,'#8A94A6','#E9ECF1','#6B7280'),5);X.rotate(t*30);for(let i=0;i<3;i++){X.rotate(Math.PI*2/3);line(0,0,r*.8,0,6,'#3A3F4C')}circ(0,0,r*.2,YEL,4)})}
function truck(x,y,s){sv(()=>{X.translate(x,y);X.scale(s,s);box(-300,-330,460,200,20,grad(-330,-130,'#FFD54A','#E0A81E'),9);box(170,-300,140,170,16,grad(-300,-130,'#FFD54A','#D99A14'),9);box(200,-280,80,70,8,'#8ED7FF',6);box(-320,-130,660,40,8,'#5E6675',7);[-200,200].forEach(v=>{circ(v,-20,110,'#2B2638',10);circ(v,-20,48,'#C4CEDF',7)})})}
const SCR=(f)=>sv(()=>{X.setTransform(1,0,0,1,0,0);f()});
function off(ids,gone,s,d,t,f,ex={}){const h=at(ex.w??1,-.05),q=seg(s,h-.12,h+.42),z=eio(seg(s,0,.45));cam(lerp(540,f[0],z),lerp(900,f[1],z),lerp(1,f[2],z)*(1+.04*seg(s,.4,d)));space(t);
  const e={};ids.forEach(i=>e[i]=q);hubble(540,900,1,{t,gone,e,glow:q>0?ids[0]:null,...(ex.o||{})})}

SH[0]=(p,s,d,t)=>{cam(540,lerp(1100,960,eio(seg(s,0,1.2))),lerp(1.15,1,eio(seg(s,0,1.2))));roof(t);hubble(470,lerp(560,620,p),.68,{t,rot:-.12});
  SCR(()=>{man(850,1700,1.2,{t,face:s<at(3)?'happy':'shock',look:-.5,lookY:-1,la:[2.4,2.9],ra:[.4,.2]});const b=pop(s,at(4));if(b>0)sv(()=>{X.translate(250,1050);X.scale(b,b);X.rotate(-.05);box(-150,-70,300,140,30,YEL,10);word('بحجم باص',0,4,62,INK,0)})})};
SH[1]=(p,s,d,t)=>{const k=shake(s,at(2),18,5);cam(540+Math.sin(s*70)*k,960,1);roof(t);const f=eio(seg(s,0,d));hubble(470,lerp(620,800,f),.68,{t,rot:-.12-.25*f});
  for(let i=0;i<6;i++){const q=(s*2+i/6)%1;line(440+i*45,300-q*200,440+i*45,420-q*200,8,'rgba(255,255,255,.7)')}SCR(()=>{arrow(470,1180,1,RED,.5*pop(s,.1));man(850,1700,1.2,{t,face:'shock',look:-.5,lookY:-1,la:[2.4,2.9],ra:[2.4,2.9]})})};
SH[2]=(p,s,d,t)=>{cam(540,960,1);roof(t);hubble(470,640+Math.sin(s*3)*10,.68,{t,rot:-.2});SCR(()=>{const x=pop(s,.05);if(x>0)sv(()=>{X.translate(470,1180);X.scale(x,x);X.strokeStyle=RED;X.lineWidth=18;X.lineCap='round';X.beginPath();X.moveTo(-60,-60);X.lineTo(60,60);X.moveTo(60,-60);X.lineTo(-60,60);X.stroke()});
  man(850,1700,1.2,{t,face:'flat',look:-.5,lookY:-1,la:[2.6,2.9],ra:[2.2,3.0]});if(s>at(4)-.1){qmark(330,900,140,t);qmark(900,780,110,t+1)}})};
SH[3]=(p,s,d,t)=>off(['pu','pd'],{},s,d,t,[540,900,.9],{w:4});
SH[4]=(p,s,d,t)=>{space(t,{earth:0});cam(540,960,lerp(1,1.05,p));sun(880,420,90,t);for(let i=0;i<6;i++){const q=(s*1.5+i/6)%1;line(lerp(820,420,q),lerp(470,760,q),lerp(790,390,q),lerp(490,780,q),10,'rgba(255,240,170,.8)')}
  sv(()=>{X.translate(360,980);X.rotate(-.5);panel(0,-380,380,200,{lit:.5+.5*Math.sin(s*5)})});const b=seg(s,at(4)-.1,d);
  for(let i=0;i<6;i++){const bb=pop(s,at(4)-.1+i*.08);if(bb>0)sv(()=>{X.translate(620+(i%3)*130,1020+Math.floor(i/3)*210);X.scale(bb,bb);battery(0,0,.9,Math.min(1,b*1.3))})}};
SH[5]=(p,s,d,t)=>{stage(t,'#E7F8EC','#A9E4BB','#2F9E6B');cam(540,960,lerp(1,1.05,p));for(let i=0;i<20;i++){const b=pop(s,.05+i*.045);if(b>0)sv(()=>{X.translate(160+(i%5)*130,760+Math.floor(i/5)*120);X.scale(b,b);carBat(0,0,.85)})}
  man(880,1600,1.45,{t,face:s<at(2)?'happy':'shock',look:-1,la:[2.3,2.9],ra:[2.3,2.9]});const b=pop(s,at(2));if(b>0)sv(()=>{X.translate(430,560);X.scale(b,b);X.rotate(-.05);box(-210,-80,420,160,34,YEL,12);word('٢٠ بطارية',0,4,80,INK,0)})};
SH[6]=(p,s,d,t)=>{space(t,{earth:0});cam(540,960,lerp(1,1.05,p));for(let i=0;i<6;i++){const b=pop(s,.05+i*.07);if(b>0)sv(()=>{X.translate(250+(i%3)*290,760+Math.floor(i/3)*300);X.scale(b,b);gyro(0,0,110,t+i)})}
  const f=s>at(6)-.05&&s<at(6)+.25;if(f){X.fillStyle='rgba(255,255,255,'+(1-seg(s,at(6)-.05,at(6)+.25))+')';X.fillRect(-300,-300,1700,2600)}};
SH[7]=(p,s,d,t)=>{stage(t,'#E9EEFF','#B9C6F5','#5C7CEB');cam(540,960,lerp(1,1.05,p));const b=pop(s,.05);sv(()=>{X.translate(420,1020);X.scale(b,b);X.beginPath();X.arc(0,0,360,0,7);const g=X.createRadialGradient(-120,-140,30,0,0,360);g.addColorStop(0,'#FFFFFF');g.addColorStop(.5,'#D3DCEC');g.addColorStop(1,'#8996B0');X.fillStyle=g;X.fill();X.lineWidth=10;X.strokeStyle='#5E6C88';X.stroke();circ(0,0,60,'#1A2344',6)});
  man(880,1600,1.45,{t,face:s<at(3)?'happy':'shock',look:-1,la:[.4,.2],ra:[1.9,1.6]});const q=pop(s,at(3));if(q>0)sv(()=>{X.translate(420,560);X.scale(q,q);box(-190,-70,380,140,30,YEL,10);word('مترين ونص',0,4,70,INK,0)})};
SH[8]=(p,s,d,t)=>{space(t,{earth:0});cam(540,960,1);hubble(560,980,1.05,{t,cut:1,e:{door:0},open:1});for(let i=0;i<8;i++){const q=(s*1.2+i/8)%1,y=880+(i-3.5)*26;X.save();X.globalAlpha=1-q;line(-100+q*900,y,-20+q*900,y,6,'#FFF3B0');X.restore()}
  for(let i=0;i<6;i++)star(80+rnd(i)*180,400+rnd(i+4)*300,14+Math.sin(t*4+i)*4,'#FFF7C2')};
SH[9]=(p,s,d,t)=>{space(t,{ey:2600,er:1500});cam(540,960,lerp(1,1.04,p));hubble(560,620,.55,{t,rot:-.1});SCR(()=>{man(780,1620,1.45,{t,face:'flat',look:-.6,lookY:-1,la:[2.6,2.9],ra:[2.2,3.0]});qmark(320,900,150,t);qmark(980,820,110,t+1)})};
SH[10]=(p,s,d,t)=>{roof(t);cam(540,960,1);const h=at(4),q=seg(s,.1,h+.2);const bx=lerp(760,780+q*140,1),by=1120+q*q*330;circ(bx,by,26,RED,6);
  SCR(()=>{man(850,1700,1.2,{t,face:'happy',look:.6,la:[.4,.2],ra:s<.2?[2.4,2.6]:[1.6,1.2]});if(s>h){const a=pop(s,h);sv(()=>{X.translate(560,700);X.scale(a,a);X.rotate(-Math.PI/2);arrow(0,0,1,YEL,.7)});sv(()=>{X.translate(420,560);hubble(0,0,.4,{t})})}})};
SH[11]=(p,s,d,t)=>{space(t,{ey:2800,er:1700});speed(s,22,'rgba(255,255,255,.55)',2600);cam(540,960,1);sv(()=>{X.translate(540,820);X.rotate(-Math.PI/2);for(let i=0;i<10;i++){const q=(s*3+i/10)%1;line(-300+q*0,-700+q*1400,-300,-640+q*1400,0,'#fff')}});hubble(560,820,.75,{t,rot:0});
  for(let i=0;i<8;i++){const q=(s*2.5+i/8)%1;line(900-q*1100,700+i*30,1000-q*1100,700+i*30,8,'rgba(255,255,255,.75)')}const b=pop(s,at(1));if(b>0)SCR(()=>{sv(()=>{X.translate(540,1250);X.scale(b,b);X.rotate(-.04);box(-290,-80,580,160,34,YEL,12);word('٢٧ ألف كم/س',0,4,80,INK,0)})})};
SH[12]=(p,s,d,t)=>{space(t,{ey:2400,er:1300});cam(540,960,1);const q=seg(s,.05,d);X.save();X.setLineDash([24,18]);X.strokeStyle='#FFE27A';X.lineWidth=10;X.beginPath();for(let i=0;i<=40;i++){const u=i/40*q,x=lerp(100,1000,u),y=700+u*u*260;i?X.lineTo(x,y):X.moveTo(x,y)}X.stroke();X.restore();
  const u=q,x=lerp(100,1000,u),y=700+u*u*260;hubble(x,y,.3,{t});const g=seg(s,at(3),d);if(g>0){X.save();X.globalAlpha=g;X.strokeStyle='rgba(255,255,255,.8)';X.lineWidth=8;X.beginPath();X.arc(540,2400,1300,-Math.PI/2-.5,-Math.PI/2+.5);X.stroke();X.restore()}};
SH[13]=(p,s,d,t)=>{space(t,{ey:1150,er:360});cam(540,960,1);const q=seg(s,0,d);X.save();X.strokeStyle='#FFE27A';X.lineWidth=10;X.setLineDash([24,18]);X.beginPath();X.arc(540,1150,560,-Math.PI/2,-Math.PI/2+q*Math.PI*2*.8);X.stroke();X.restore();
  const a=-Math.PI/2+q*Math.PI*2*.8;hubble(540+Math.cos(a)*560,1150+Math.sin(a)*560,.28,{t,rot:a+Math.PI/2})};
SH[14]=(p,s,d,t)=>{space(t,{ey:1150,er:360});cam(540,960,1);const q=seg(s,0,d);X.save();X.strokeStyle='#FFE27A';X.lineWidth=10;X.beginPath();X.arc(540,1150,560,0,7);X.stroke();X.restore();const a=-Math.PI/2+q*Math.PI*2;hubble(540+Math.cos(a)*560,1150+Math.sin(a)*560,.28,{t,rot:a+Math.PI/2});
  const b=pop(s,at(4)-.1);if(b>0)SCR(()=>{sv(()=>{X.translate(540,420);X.scale(b,b);box(-260,-80,520,160,34,YEL,12);word('ساعة ونص',0,4,84,INK,0)})})};
SH[15]=(p,s,d,t)=>{space(t,{ey:2800,er:1700});cam(540,960,lerp(1,1.04,p));const e=1-seg(s,.02,.6);hubble(430,1000,.8,{t,e:e>0?e:0});if(s>.55&&s<.9)spark(430,1000,s-.55,16,-1.57);
  SCR(()=>{man(880,1620,1.4,{t,face:s<at(7)?'joy':'shock',look:-1,la:[2.3,2.9],ra:[2.3,2.9]});price(430,560,pop(s,at(6)),'٥ مليار',{t,pre:'فوق',s:.95});if(s>at(7))money(s,14)})};
SH[16]=(p,s,d,t)=>{roof(t);cam(540,960,1);hubble(260,930,.32,{t,rot:-.1});man(820,1620,1.4,{t,face:'joy',look:-.4,la:[2.4,2.9],ra:[.5,.2]});subscribe(s,.02,.7,{y:520});const b=pop(s,at(4));if(b>0)truck(420,1380,.75*b)};
window.cover=()=>{X.setTransform(1,0,0,1,0,0);sv(()=>{CUR=TL[0];SH[0](.9,3,3.3,3)});word('ليش ما يطيح؟',540,250,160,YEL)};
