/* ===== the Formula car, side view, nose to the left. ground y=0, x -500..500 ===== */
const CAR='#7A4BD6',CARD='#5A33AE',CARL='#A27CF0';
function wheelS(x,y,r,rot,o={}){circ(x,y,r,'#2B2638',10);circ(x,y,r*.93,null,5,'#4A4460');
  X.beginPath();X.arc(x,y,r*.8,-.9,.5);X.lineWidth=r*.07;X.strokeStyle=o.tc||RED;X.stroke();X.beginPath();X.arc(x,y,r*.8,2.2,3.7);X.stroke();
  circ(x,y,r*.62,'#C4CEDF',7);circ(x,y,r*.5,'#8D9BB8',4);for(let i=0;i<5;i++){const a=rot+i*Math.PI*.4;line(x,y,x+Math.cos(a)*r*.52,y+Math.sin(a)*r*.52,r*.13,INK);line(x,y,x+Math.cos(a)*r*.52,y+Math.sin(a)*r*.52,r*.07,'#EEF3FB')}circ(x,y,r*.14,YEL,5)}
const P={};
P.fl={id:'fl',off:[0,60,0],draw(){box(-215,-48,520,24,8,'#3A3550',7);poly([[300,-48],[400,-92],[400,-60],[312,-24]],'#3A3550',7)}};
P.tub={id:'tub',off:[0,0,0],piv:[-90,-110],r:330,draw(o){X.beginPath();X.moveTo(-332,-122);X.quadraticCurveTo(-230,-176,-138,-186);X.lineTo(-118,-150);X.lineTo(8,-150);X.lineTo(20,-214);X.lineTo(92,-196);X.lineTo(92,-46);X.lineTo(-250,-46);X.quadraticCurveTo(-322,-60,-332,-122);X.closePath();fs(grad(-200,-46,CARL,CAR,CARD),9);
  line(-300,-124,-150,-164,8,'rgba(255,255,255,.55)');X.beginPath();X.moveTo(-318,-92);X.lineTo(84,-92);X.lineWidth=12;X.strokeStyle=YEL;X.stroke();
  X.beginPath();X.moveTo(-118,-152);X.lineTo(8,-152);X.lineTo(2,-120);X.lineTo(-106,-120);X.closePath();fs('#2B2638',6)}};
P.drv={id:'drv',off:[-60,-560,0],piv:[-40,-210],draw(o){if(o.nodrv)return;helmet(-42,-204,1,o)}};
function helmet(x,y,s,o={}){sv(()=>{X.translate(x,y);X.scale(s,s);box(-34,26,76,34,14,'#FFFFFF',7);X.beginPath();X.ellipse(0,0,47,45,0,0,7);fs(YEL,8);X.beginPath();X.moveTo(-46,-14);X.quadraticCurveTo(-20,-22,14,-16);X.lineTo(10,12);X.quadraticCurveTo(-22,16,-44,10);X.closePath();fs('#2B3F66',7);line(-34,-6,-14,-9,7,'rgba(255,255,255,.8)');line(-26,-38,24,-36,9,RED)})}
P.st={id:'st',off:[-250,-430,-.3],piv:[-118,-176],r:150,draw(){sv(()=>{X.translate(-118,-176);X.rotate(.5);box(-8,-30,17,60,7,'#2B2638',6);line(8,0,26,8,9,INK)})}};
P.eng={id:'eng',off:[70,-470,.06],piv:[170,-120],r:260,draw(o){engine(170,-120,.42,o.t||0,{still:1});box(262,-150,104,86,12,'#8D9BB8',8);[280,304,328].forEach(v=>line(v,-140,v,-76,5,'#5E6C88'));line(360,-108,396,-100,14,INK)}};
P.cov={id:'cov',off:[330,-250,.22],piv:[200,-150],r:300,draw(){X.beginPath();X.moveTo(26,-262);X.quadraticCurveTo(60,-276,84,-262);X.quadraticCurveTo(230,-226,404,-138);X.lineTo(404,-96);X.lineTo(262,-52);X.lineTo(-40,-50);X.quadraticCurveTo(-78,-54,-78,-106);X.quadraticCurveTo(-76,-150,-30,-152);X.lineTo(18,-152);X.closePath();fs(grad(-262,-50,CARL,CAR,CARD),9);
  X.beginPath();X.ellipse(34,-240,12,24,.1,0,7);fs('#2B2638',6);X.beginPath();X.ellipse(-62,-108,15,36,0,0,7);fs('#2B2638',6);line(100,-238,330,-152,8,'rgba(255,255,255,.5)');X.beginPath();X.moveTo(-30,-72);X.quadraticCurveTo(200,-80,396,-112);X.lineWidth=12;X.strokeStyle=YEL;X.stroke();circ(150,-140,40,'#fff',7);word('٧',150,-136,58,INK,0)}};
P.fw={id:'fw',off:[-70,-330,-.25],piv:[-440,-70],r:230,draw(){X.beginPath();X.moveTo(-326,-126);X.quadraticCurveTo(-420,-104,-478,-70);X.quadraticCurveTo(-484,-54,-460,-52);X.lineTo(-322,-58);X.closePath();fs(grad(-126,-52,CARL,CAR),9);
  poly([[-520,-34],[-400,-46],[-392,-30],[-516,-20]],YEL,7);poly([[-506,-54],[-398,-70],[-390,-54],[-500,-42]],YEL,7);X.beginPath();X.moveTo(-430,-96);X.lineTo(-384,-96);X.quadraticCurveTo(-370,-60,-376,-16);X.lineTo(-436,-16);X.closePath();fs(RED,8)}};
P.rw={id:'rw',off:[80,-190,.3],piv:[440,-220],r:200,draw(){line(420,-130,430,-250,18,INK);line(420,-130,430,-250,8,'#5E6C88');poly([[372,-292],[492,-306],[494,-286],[378,-270]],YEL,7);X.beginPath();X.moveTo(386,-300);X.lineTo(500,-306);X.lineTo(496,-160);X.lineTo(420,-160);X.quadraticCurveTo(384,-220,386,-300);X.closePath();fs(grad(-300,-160,CARL,CARD),9);line(404,-276,484,-280,9,YEL)}};
P.ha={id:'ha',off:[40,-640,.12],piv:[-60,-250],r:230,draw(){const p=()=>{X.beginPath();X.moveTo(-150,-176);X.lineTo(-138,-232);X.quadraticCurveTo(-120,-268,-60,-268);X.quadraticCurveTo(0,-268,34,-232)};X.lineJoin='round';X.lineCap='round';p();X.lineWidth=34;X.strokeStyle=INK;X.stroke();p();X.lineWidth=20;X.strokeStyle='#C4CEDF';X.stroke();X.beginPath();X.moveTo(-122,-258);X.quadraticCurveTo(-60,-280,0,-262);X.lineWidth=5;X.strokeStyle='#fff';X.stroke()}};
P.w1={id:'w1',off:[-150,330,-1.6],piv:[-270,-92],r:210,draw(o){wheelS(-270,-92,92,-(o.roll||0))}};
P.w2={id:'w2',off:[150,330,1.6],piv:[304,-98],r:210,draw(o){wheelS(304,-98,98,-(o.roll||0))}};
P.w0={id:'w0',off:[0,0,0],draw(o){if(o.gone?.w1||o.e)return;[[-226,-100,84],[346,-104,90]].forEach(q=>{circ(...q,'#1F1A2C',8)})}};
const PARTS=[P.w0,P.fl,P.st,P.tub,P.drv,P.eng,P.rw,P.cov,P.fw,P.ha,P.w1,P.w2];
function car(x,y,s,o={}){sv(()=>{X.translate(x,y);if(o.shadow!==0)shadow(0,6,520*s,.25);X.scale(s,s);X.translate(0,o.bob||0);if(o.gone?.w1)[-150,250].forEach(v=>{poly([[v-46,0],[v+46,0],[v+16,-46],[v-16,-46]],RED,8)});machine(PARTS,o)})}
/* gone parts so far */
const G1={w1:1,w2:1,w0:1},G2={...G1,fw:1},G3={...G2,st:1},G4={...G3,ha:1},G5={...G4,tub:1,drv:1,fl:1};
/* engine, centre 0,0, about 520 wide */
function engine(x,y,s,t,o={}){sv(()=>{X.translate(x,y);X.scale(s,s);const v=o.still?0:t*14;
  box(-250,60,500,120,24,'#5E6C88',11);
  [[-1],[1]].forEach(([k])=>{});
  for(let i=0;i<3;i++){const xx=-165+i*165,py=Math.sin(v+i*2.1)*34;box(xx-62,-150,124,220,16,'#E4EAF4',10);X.save();X.beginPath();X.rect(xx-52,-140,104,200);X.clip();const f=Math.max(0,Math.sin(v+i*2.1));glow(xx,-118,110,'#FF8A1F',o.still?.3:f);line(xx,py-20,xx+Math.cos(v+i*2.1)*20,110,20,INK);line(xx,py-20,xx+Math.cos(v+i*2.1)*20,110,10,'#C4CEDF');box(xx-46,-62+py,92,58,8,'#8D9BB8',8);line(xx-40,-42+py,xx+40,-42+py,6,INK);X.restore();box(xx-70,-190,140,48,12,RED,9)}
  X.beginPath();X.moveTo(-250,-90);X.quadraticCurveTo(-330,-90,-330,10);X.lineWidth=46;X.strokeStyle=INK;X.stroke();X.lineWidth=28;X.strokeStyle='#F2B56C';X.stroke();circ(-325,60,72,'#C4CEDF',10);circ(-325,60,46,'#8D9BB8',6);for(let i=0;i<6;i++){const a=v+i*Math.PI/3;line(-325,60,-325+Math.cos(a)*40,60+Math.sin(a)*40,9,'#fff')}circ(-325,60,12,YEL,5);
  [-190,-60,70,200].forEach(q=>circ(q,120,16,'#C4CEDF',6));circ(262,120,48,'#C4CEDF',9);line(262,120,262+Math.cos(v)*34,120+Math.sin(v)*34,10,INK)})}
/* steering wheel, centre 0,0, about 760 wide */
const BT=[[-255,-120],[-255,-50],[-175,-150],[-95,-168],[95,-168],[175,-150],[255,-120],[255,-50],[-215,40],[215,40],[-160,100],[160,100],[-95,60],[95,60],[-60,130],[60,130],[0,60],[-250,110],[250,110],[0,150],[-300,-10],[300,-10],[-130,170],[130,170]],BC=[RED,YEL,'#35B6A6','#5C7CEB','#fff','#FF9A2E','#6CCB7E'];
function steer(x,y,s,rot,o={}){sv(()=>{X.translate(x,y);X.rotate(rot);X.scale(s,s);
  X.beginPath();X.moveTo(-210,-215);X.lineTo(210,-215);X.quadraticCurveTo(330,-215,350,-110);X.lineTo(370,70);X.quadraticCurveTo(372,190,300,200);X.quadraticCurveTo(250,205,235,160);X.lineTo(150,215);X.lineTo(-150,215);X.lineTo(-235,160);X.quadraticCurveTo(-250,205,-300,200);X.quadraticCurveTo(-372,190,-370,70);X.lineTo(-350,-110);X.quadraticCurveTo(-330,-215,-210,-215);X.closePath();fs(grad(-215,215,'#5A5273','#2B2638'),13);
  [-1,1].forEach(k=>{X.beginPath();X.moveTo(k*338,-120);X.quadraticCurveTo(k*372,40,k*318,150);X.lineWidth=44;X.strokeStyle=CARD;X.lineCap='round';X.stroke()});
  box(-150,-128,300,160,16,'#12303A',9);if(o.on){word(o.gear||'٨',0,-52,130,'#7CF5C6',0);for(let i=0;i<9;i++)circ(-120+i*30,-108,9,i<(o.led||0)?(i<3?'#6CCB7E':i<6?YEL:RED):'#24505C',0)}
  BT.forEach(([a,b],i)=>{const q=(o.n??99)-i,lit=q>0&&q<1.4;if(lit)glow(a,b,80,'#fff',.9);const r=(i==16||i>21)?25:21,z=q>0?1+.35*Math.max(0,1-q/1.4):1;circ(a,b,r*z,q>0?BC[i%7]:'#5E5878',6);if(i%4==0&&q>0)line(a,b,a+Math.cos(i)*13,b+Math.sin(i)*13,5,INK)})})}
function bus(x,y,s,t){sv(()=>{X.translate(x,y);X.scale(s,s);box(-330,-420,660,390,34,grad(-420,-30,'#FF6A5E',RED,'#C9302A'),13);X.fillStyle='#fff';X.fillRect(-322,-232,644,26);[[-390,5],[-196,4]].forEach(([yy,n],r)=>{for(let i=0;i<5;i++){if(r==1&&i==4){box(202,-190,96,150,10,'#8ED7FF',8);line(250,-186,250,-44,6,INK);continue}box(-300+i*124,yy,100,128,12,'#8ED7FF',8);if(rnd(i+r*5)>.35){circ(-250+i*124,yy+82,26,SKIN,6);X.beginPath();X.arc(-250+i*124,yy+76,28,Math.PI,0);X.fillStyle='#3A2A2A';X.fill()}}});[-200,190].forEach(v=>{circ(v,-26,58,'#2B2638',10);circ(v,-26,26,'#C4CEDF',7)});circ(-318,-72,16,YEL,6)})}
function sedan(x,y,s){sv(()=>{X.translate(x,y);X.scale(s,s);shadow(0,4,230);X.beginPath();X.moveTo(-230,-50);X.quadraticCurveTo(-232,-104,-150,-112);X.quadraticCurveTo(-100,-186,-20,-188);X.quadraticCurveTo(80,-190,120,-114);X.quadraticCurveTo(228,-108,230,-50);X.closePath();fs(grad(-190,-50,'#7FE0D3','#35B6A6'),9);poly([[-122,-116],[-84,-166],[-22,-170],[-22,-116]],'#D6F3FF',7);poly([[0,-116],[0,-170],[66,-160],[92,-116]],'#D6F3FF',7);[-136,136].forEach(v=>{circ(v,-46,46,'#2B2638',8);circ(v,-46,20,'#C4CEDF',6)});circ(-218,-78,12,YEL,5)})}
function wrench(x,y,s,r){sv(()=>{X.translate(x,y);X.rotate(r);X.scale(s,s);line(0,0,0,-150,40,INK);line(0,0,0,-150,24,'#C4CEDF');X.beginPath();X.arc(0,-190,46,-1.1,Math.PI+1.1);X.lineWidth=44;X.strokeStyle=INK;X.stroke();X.lineWidth=26;X.strokeStyle='#C4CEDF';X.stroke()})}
function track(s,v=2400,o={}){sky();cloud(((-s*120)%1500+1500)%1500-200,430,1.1);cloud(((700-s*90)%1500+1500)%1500-200,560,.8);
  for(let i=0;i<7;i++){const x=((i*260+s*v*.25)%1820)-300;box(x,800,250,330,0,i%2?'#8FA6D8':'#7A93CC',8);for(let r=0;r<5;r++)for(let c=0;c<6;c++)circ(x+26+c*40,840+r*58+Math.sin(s*9+c*2+r)*5,14,[RED,YEL,'#fff','#35B6A6','#FF9A2E'][(c+r*2+i)%5],4)}
  X.fillStyle='#7ED07A';X.fillRect(-600,1130,2300,150);for(let i=-1;i<12;i++){const x=((i*160+s*v)%1920)-320;X.fillStyle=i%2?RED:'#fff';X.fillRect(x,1262,162,38)}line(-600,1262,1700,1262,8,INK);X.fillStyle=grad(1300,1920,'#7C86A0','#5A6482');X.fillRect(-600,1300,2300,1200);line(-600,1300,1700,1300,9,INK);for(let i=0;i<6;i++){const x=((i*380+s*v*1.25)%2280)-400;X.fillStyle='rgba(255,255,255,.75)';X.fillRect(x,1590,210,20)}}
const X0=540,GY=1580;
/* a part leaves the car: camera goes to it, it flies out and glows */
function off(ids,gone,s,d,t,f,ex={}){const h=at(ex.w??1,-.05),q=seg(s,h-.12,h+.42),z=eio(seg(s,0,.45));cam(lerp(540,f[0],z),lerp(960,f[1]+140,z),lerp(1.02,f[2],z)*(1+.05*seg(s,.4,d)));garage();
  const e={};ids.forEach(i=>e[i]=q);car(X0,GY,1.02,{t,gone,e,glow:q>0&&!ex.noglow?ids[0]:null,...ex.car});if(ex.after)ex.after(s,q)}

SH[0]=(p,s,d,t)=>{const x=lerp(1500,X0,eo(seg(s,-.22,.62))),k=shake(s,.5,22,6);cam(540+Math.sin(s*80)*k,955+Math.cos(s*71)*k,lerp(1.0,1.05,eio(seg(s,.5,d))));garage();
  man(850,1490,1.55,{t,face:s<at(3)?'joy':'shock',look:s<.5?.9:-.9,la:[2.5,2.8],ra:s<at(4)?[.6,2.7]:[2.4,2.9]});
  if(s<.75)for(let i=0;i<9;i++)line(x+420+rnd(i)*500,1180+i*34,x+760+rnd(i+4)*700,1180+i*34,10,'rgba(255,255,255,.8)');
  sv(()=>{X.translate(0,0);car(x,1580,.99,{t,roll:s<.62?s*30:18.6,bob:s>.4?-Math.abs(Math.sin((s-.5)*16))*10*Math.exp(-(s-.5)*5):0})});smoke(x+330,1540,s-.05,11);smoke(x-260,1540,s-.1,8);
  price(365,735+Math.sin(t*3)*6,pop(s,at(4)),'٥٠ مليون',{t,pre:'فوق',size:140,rot:-.06,s:.88})};
SH[1]=(p,s,d,t)=>{const h=at(2),e=seg(s,h-.05,h+.6);cam(540,lerp(1100,1000,eio(e)),lerp(1.1,.84,eio(e)));garage();
  if(e<1)man(900+eio(e)*700,1500,1.45,{t,face:'joy',look:-.8,la:[1.9+Math.sin(s*16)*.3,2.5],ra:[.4,.2]});
  car(X0,lerp(GY,1240,eio(e)),1.02,{t,e:e,shadow:e>.05?0:1});if(s<h+.1)wrench(700,1180,1,-.8+Math.sin(s*16)*.3)};
SH[2]=(p,s,d,t)=>off(['w1','w2'],{w0:s>at(2)},s,d,t,[300,1330,1.35],{w:2,noglow:1});
SH[3]=(p,s0,d,t)=>{const c=at(4,-.06);if(s0<c){track(s0,2600);cam(540,1200,lerp(1.05,1.16,s0/c));sv(()=>{X.translate(560,1610);X.rotate(Math.sin(s0*5)*.05);car(420,60,2.3,{t,roll:s0*36})});for(let i=0;i<3;i++){const q=(s0*4+i/3)%1;line(90+i*60,1690,40+i*60-q*50,1690+q*30,14,YEL)}smoke(480,1660,s0-.05,9,1);return}const s=s0-c;garage({a:'#FFE9BF',b:'#FFD48C'});const h=at(7)-c,T0=Math.min(2.5,seg(s,.1,h+.1)*2.5);cam(540,1010,lerp(1,1.06,p));
  sv(()=>{X.translate(1150,1560);X.scale(2.1,2.1);machine([P.fl,P.tub,P.drv,P.cov,P.fw,P.ha],{t})});
  const q1=eio(seg(s,.2,.6)),q2=eio(seg(s,.6,1.05)),y=1370;box(560,y-20,60,40,8,'#5E6C88',8);
  if(q2>0)wheelS(lerp(-260,585,q2),y,195,q2*7);if(q1<1)wheelS(lerp(585,1500,q1),y-q1*120,195,-q1*9);
  crew(210,1600,1.45,{t,flip:1,la:[1.25,1.5+Math.sin(s*30)*.04],gun:1,kneel:1});crew(900,1650,1.35,{t,col:'#35B6A6',la:[1.4,2.1],ra:[1.2,.6]});
  if(s<.25||s>1.05&&s<1.4)spark(460,y,s,12,Math.PI);
  sv(()=>{const b=pop(s,.05);X.translate(790,620);X.scale(b,b);box(-34,-236,68,60,10,'#C4CEDF',9);circ(0,0,190,'#fff',14);for(let i=0;i<12;i++){const a=i*Math.PI/6;line(Math.cos(a)*150,Math.sin(a)*150,Math.cos(a)*168,Math.sin(a)*168,8,INK)}const a=T0/2.5*Math.PI*1.6-Math.PI/2;X.beginPath();X.moveTo(0,0);X.arc(0,0,140,-Math.PI/2,a);X.closePath();X.fillStyle='rgba(255,208,46,.6)';X.fill();line(0,0,Math.cos(a)*140,Math.sin(a)*140,14,RED);word(AR(T0.toFixed(1)).replace('.','٫'),0,92,80,T0>=2.5?'#2FB45A':INK,0);circ(0,0,16,INK,0)})};
SH[4]=(p,s,d,t)=>{stage(t);cam(540,960,lerp(1,1.05,p));const k=i=>eo(seg(s,.02+i*.09,.3+i*.09));
  [0,1,2,3].forEach(i=>{const y=1460-i*150-(1-k(i))*900;box(170,y-70,420,146,60,'#2B2638',12);X.save();X.globalAlpha=.8;for(let c=0;c<5;c++)line(230+c*75,y-50,230+c*75,y+54,7,'#4A4460');X.restore();line(210,y+42,550,y+42,9,RED)});
  man(840,1560,1.7,{t,face:'happy',look:-.8,la:[1.5,2.2],ra:[.3,.1]});price(400,690,pop(s,at(2)),'١٠ آلاف',{t})};
SH[5]=(p,s,d,t)=>off(['fw'],G1,s,d,t,[170,1290,1.75],{w:1});
SH[6]=(p,s,d,t)=>{const h=at(3),q=eio(seg(s,h-.1,h+.2));track(s,2600);cam(lerp(400,350,p),lerp(1190,1220,p),lerp(1.3,1.45,p));
  const cy=1500+q*16+Math.sin(s*50)*(1-q)*5;car(560,cy,1.15,{t,roll:s*34});
  for(let i=0;i<7;i++){const yy=1130+i*50,q0=((s*1.7+i*.17)%1),x0=lerp(-260,310,q0);X.beginPath();X.moveTo(x0-150,yy);X.bezierCurveTo(x0-60,yy,x0-20,yy+(i>2?22:0),x0+70,yy+(i>2?-28:0));X.lineWidth=11;X.lineCap='round';X.strokeStyle='rgba(255,255,255,.9)';X.stroke()}
  const b=Math.sin(s*11)*14,a=pop(s,at(1)-.05);if(a>0){[[75,1,0],[250,.8,1]].forEach(([x,z,i])=>arrow(x,1235+b+q*30,1,RED,a*z*1.05))}
  if(q>0)for(let i=0;i<4;i++){const xx=[-10,250,300,860][i];X.save();X.globalAlpha=q*.9;line(xx-60,1512,xx-100,1540,12,YEL);line(xx+60,1512,xx+100,1540,12,YEL);X.restore()}};
SH[7]=(p,s,d,t)=>{stage(t,'#DDF4FF','#8FD5F5','#5C7CEB');cam(540,960,lerp(1,1.06,p));box(150,1400,620,120,18,'#fff',11);box(210,1330,500,80,16,'#E4EAF4',10);sv(()=>{X.translate(1500,1450);X.scale(2.4,2.4);P.fw.draw({})});
  man(870,1580,1.75,{t,face:'shock',look:-1,la:[2.3,2.9],ra:[2.3,2.9]});price(400,720,pop(s,at(2)),'٥٠٠ ألف',{t})};
SH[8]=(p,s,d,t)=>{const q=eio(seg(s,.05,.55));cam(lerp(420,540,q),lerp(1380,960,q),lerp(1.7,1,q));garage();if(q<1){sv(()=>{X.globalAlpha=1-q*.75;car(X0,GY,1.02,{t,gone:G3})})}glow(540,1000,620,'#fff',q*.8);steer(lerp(420,540,q),lerp(1400,1010,q),lerp(.1,1.18,q),(1-q)*-2+Math.sin(Math.max(0,s-.5)*7)*.42*seg(s,.5,.7),{n:0,on:0})};
const hands=(t,s,r=0)=>[-1,1].forEach(k=>sv(()=>{X.translate(540,1010);X.rotate(r);X.scale(k,1);limb([[620,820],[470,330],[415,120]],108,CAR);line(470,330,455,280,124,YEL);X.beginPath();X.roundRect(330,-60,136,210,54);fs('#fff',12);[0,1,2].forEach(i=>line(338,-10+i*46,392,-10+i*46,8,'#B9C4D8'))}));
SH[9]=(p,s,d,t)=>{garage({a:'#CDBBFF',b:'#9B82EE'});cam(540,980,lerp(1.02,1.1,p));const h=at(2),n=seg(s,.05,h+.25)*24,on=s>at(5)-.1;rays(540,1010,t);steer(540,1010,1.18,Math.sin(s*3)*.05,{n,on:1,gear:on?'١':AR(1+Math.floor(s*3)%8),led:Math.floor(s*9)%10});hands(t,s,Math.sin(s*3)*.05);
  const b=pop(s,.02);sv(()=>{X.translate(540,560);X.scale(b,b);box(-150,-74,300,148,34,YEL,12);word('+'+AR(Math.min(20,Math.floor(n))),0,4,120,INK,0)});
  if(on)for(let i=0;i<10;i++){const q=(s*1.3+i*.1)%1;word(i%2?'١':'٠',120+rnd(i)*840,1560-q*760,64,'rgba(255,255,255,.85)',8)}};
SH[10]=(p,s,d,t)=>{stage(t,'#EDE3FF','#C3AEF7','#7A4BD6');cam(540,960,lerp(1,1.06,p));steer(600,1290,.92,-.12+Math.sin(t*2)*.05,{n:99,on:1});man(190,1600,1.5,{t,face:'shock',look:1,la:[2.3,2.9],ra:[1.7,2.4]});price(560,700,pop(s,at(2)),'١٩٠ ألف',{t,rot:.05})};
/* halo close-up, front three-quarter: rim posts and driver behind */
function haloBig(x,y,s,o={}){sv(()=>{X.translate(x,y);X.scale(s,s);const arc=(w,c)=>{X.beginPath();X.moveTo(-330,250);X.bezierCurveTo(-340,-150,340,-150,330,250);X.lineWidth=w;X.strokeStyle=c;X.lineCap='round';X.stroke()};
  sv(()=>{X.beginPath();X.rect(-700,-600,1400,900);X.clip();helmetF(0,150,2.1,o)});
  X.beginPath();X.moveTo(-470,300);X.quadraticCurveTo(-420,210,-300,220);X.quadraticCurveTo(0,300,300,220);X.quadraticCurveTo(420,210,470,300);X.lineTo(560,640);X.lineTo(-560,640);X.closePath();fs(grad(220,640,CARL,CAR,CARD),13);line(-430,420,430,420,18,YEL);
  arc(74,INK);arc(50,'#C4CEDF');X.beginPath();X.moveTo(-250,20);X.quadraticCurveTo(0,-90,250,20);X.lineWidth=9;X.strokeStyle='#fff';X.stroke();
  limb([[0,-50],[0,262]],40,'#C4CEDF')})}
function helmetF(x,y,s,o={}){sv(()=>{X.translate(x,y);X.scale(s,s);X.beginPath();X.ellipse(0,0,68,66,0,0,7);fs(YEL,6);line(0,-62,0,-34,16,RED);X.beginPath();X.roundRect(-56,-28,112,46,20);fs(o.eyes?'#DDF4FF':'#2B3F66',6);if(o.eyes)[-24,24].forEach(k=>{X.beginPath();if(o.eyes=='joy'){X.arc(k,2,13,Math.PI,0);X.lineWidth=7;X.strokeStyle=INK;X.stroke()}else{circ(k,-4,14,'#fff',4);circ(k,-7,6,INK,0)}});box(-30,34,60,22,8,'#fff',5)})}
SH[11]=(p,s,d,t)=>{const h=at(2);track(s,300);X.fillStyle='rgba(255,255,255,.18)';X.fillRect(0,0,W,H);const k=shake(s,h,30,7);cam(540+Math.sin(s*90)*k,980+Math.cos(s*77)*k,lerp(1,1.08,p));if(s<h+.5)glow(540,1010,560,YEL,seg(s,.1,.4)*.8);haloBig(540,1080,1.12,{eyes:s<h?'up':'joy'});
  const q=seg(s,h-.42,h),r=seg(s,h,h+.55);let x=lerp(1180,700,q),y=lerp(330,850,q);if(r>0){x=lerp(700,1350,r);y=850-Math.sin(r*2.6)*520}wheelS(x,y,120,s*14);if(r>0&&r<.5)spark(650,950,s-h,16,-.8)};
SH[12]=(p,s,d,t)=>{const h=at(2),q=seg(s,h-.35,h),k=shake(s,h,34,6);sky();cloud(100,480,1.2);cloud(820,380,1);X.fillStyle='#7ED07A';X.fillRect(-600,1500,2300,900);cam(540+Math.sin(s*90)*k,1010+Math.cos(s*77)*k,1);haloBig(540,1160,1.0,{eyes:s<h?'up':'joy'});
  bus(540,lerp(-200,1068,q*q)+(s>h?-Math.abs(Math.sin((s-h)*13))*26*Math.exp(-(s-h)*6):0),1.12,t);if(s>h)smoke(880,1090,s-h,6,1),smoke(200,1090,s-h,6,-1);
  const b=pop(s,h+.12);if(b>0)sv(()=>{X.translate(540,1560);X.scale(b,b);X.rotate(-.04);box(-150,-70,300,140,30,YEL,12);word('١٢ طن',0,2,92,INK,0)})};
SH[13]=(p,s,d,t)=>{stage(t,'#FFE3DC','#FFB7A4','#F2453D');cam(540,960,lerp(1,1.06,p));sv(()=>{X.translate(420,1330);X.scale(1.05,1.05);const arc=(w,c)=>{X.beginPath();X.moveTo(-300,190);X.bezierCurveTo(-320,-170,320,-170,300,190);X.lineWidth=w;X.strokeStyle=c;X.lineCap='round';X.stroke()};arc(74,INK);arc(50,'#C4CEDF');limb([[0,-72],[0,190]],40,'#C4CEDF')});box(60,1530,720,60,16,'#fff',11);man(900,1600,1.55,{t,face:'happy',look:-.9,la:[1.6,2.4],ra:[.4,.1]});price(430,740,pop(s,at(2)),'٦٠ ألف',{t})};
SH[14]=(p,s,d,t)=>{const k=P.drv.off;P.drv.off=P.tub.off;off(['tub','drv'],G4,s,d,t,[450,1290,1.6],{w:0});P.drv.off=k};
P.tub.off=[-20,-150,-.05];
function tubBig(x,y,s,o={}){sv(()=>{X.translate(x,y);X.scale(s,s);X.translate(120,46);if(o.drv)helmet(-42,-204,1,o);P.tub.draw({});if(o.weave){X.save();X.globalAlpha=.3;X.beginPath();X.rect(-320,-90,410,44);X.clip();for(let i=-340;i<120;i+=16){line(i,-90,i+44,-46,4,'#fff');line(i+44,-90,i,-46,4,INK)}X.restore()}})}
SH[15]=(p,s,d,t)=>{const h=at(2),h2=at(5);garage({a:'#FFF0C9',b:'#FFDB91'});cam(540,980,lerp(1,1.05,p));const up=eio(seg(s,h-.25,h+.1)),hit=s>h2;
  // steel block, cracked floor
  box(700,1330,270,240,14,grad(1330,1570,'#A9B6CF','#5E6C88'),13);word('حديد',835,1450,84,'#fff',14);if(up>0)[[700,1575],[970,1575],[830,1580]].forEach(([x,y],i)=>line(x,y,x+(i-1)*50+20,y+56,8,INK));
  const by=lerp(1330,905,up),kk=hit?shake(s,h2,18,8)*Math.sin(s*90):0;const M=()=>man(330,1600,1.75,{t,face:up>.5?'joy':'happy',look:.2,la:up>.1?[2.5,2.9]:[.9,.6],ra:up>.1?[2.5,2.9]:[.9,.6]});if(up<.5)M();tubBig(350+kk,by-10,1.45,{weave:1});if(up>=.5)M();
  if(s>at(4)){const a=hit?-.35+.9*eo(seg(s,h2+.03,h2+.35)):lerp(1.0,-.35,seg(s,h2-.22,h2));sv(()=>{X.translate(760,820);X.rotate(a);line(0,0,-10,-260,40,INK);line(0,0,-10,-260,24,'#C9824A');box(-120,-350,220,110,18,'#5E6C88',12)});if(hit&&s<h2+.35)spark(560,700,s-h2,14,-1.57)}
  };
SH[16]=(p,s,d,t)=>{stage(t,'#DFF7EA','#9FE3BE','#2F9E6B');cam(540,960,lerp(1,1.06,p));box(90,1500,900,60,16,'#fff',11);tubBig(540,1500,1.95,{drv:1,t,weave:1});price(500,700,pop(s,at(1)),'٢٫٥ مليون',{t})};
SH[17]=(p,s,d,t)=>{const h=at(3);const q=eio(seg(s,.1,.55));cam(lerp(620,700,q),lerp(1200,1400,q),lerp(1.1,1.75+.12*seg(s,h,d),q));garage({a:'#6A3E8E',b:'#C2478A'});const o=seg(s,h-.2,h+.2);if(o>0){rays(715,1440,t,'rgba(255,240,170,.35)',14);glow(715,1450,480,YEL,o)}
  car(X0,GY,1.02,{t,gone:{...G5,w0:1,fl:1},e:{cov:o,eng:0},bob:Math.sin(s*40)*(o<.2?2:0)});if(o<.3){qmark(560,1210,130,t);qmark(850,1170,110,t+1)}};
SH[18]=(p,s,d,t)=>{garage({a:'#FFE9BF',b:'#FFCE80'});cam(540,980,lerp(1,1.04,p));const h=at(3),q=eio(seg(s,at(4)-.1,at(4)+.3));engine(590,lerp(1100,920,q),lerp(1.45,1.12,q),t);const b=pop(s,at(1)-.05);sv(()=>{X.translate(540,570);X.scale(b,b);box(-270,-78,540,156,34,YEL,12);word('١٦٠٠ سي سي',0,2,92,INK,0)});
  if(q>0){sedan(lerp(1500,560,q),1590,1.65);word('=',540,1215,150,'#fff',26)}};
SH[19]=(p,s,d,t)=>{X.fillStyle=grad(0,H,'#2E3F8F','#5C7CEB');X.fillRect(-300,-300,1700,2600);rays(540,1000,t,'rgba(255,255,255,.1)');cam(540,980,lerp(1,1.08,p));const h=at(4),on=s>h-.1;engine(560,1000,1.25,t);
  box(190,1370,700,190,30,'#35B6A6',13);for(let i=0;i<6;i++){const f=s*7>i;box(226+i*106,1404,84,122,12,f?'#7CF5C6':'#1F7A6E',8);if(f&&on)glow(268+i*106,1465,90,'#fff',.5)}
  [[300,1370],[780,1370]].forEach(([x,y],i)=>{for(let k=0;k<3;k++){const q=(s*2.2+k/3+i*.2)%1;sv(()=>{X.globalAlpha=1-Math.abs(q-.5)*1.2;X.translate(x+Math.sin(q*9)*24,y-q*230);bolt(.75)})}});
  if(on){const b=pop(s,h-.1);sv(()=>{X.translate(540,600);X.scale(b*1.7,b*1.7);X.rotate(Math.sin(t*14)*.05);bolt(1.4)})}};
function bolt(s){sv(()=>{X.scale(s,s);poly([[14,-74],[-44,12],[-6,12],[-18,74],[44,-18],[6,-18]],YEL,9)})}
SH[20]=(p,s,d,t)=>{const h=at(3);X.fillStyle=grad(0,H,'#8CF0B0','#2FB45A');X.fillRect(-300,-300,1700,2600);rays(540,760,t,'rgba(255,255,255,.25)');const k=shake(s,h,30,6);cam(540+Math.sin(s*88)*k,970+Math.cos(s*71)*k,lerp(1,1.05,p));if(s>h-.1)money(s,24);X.fillStyle='#1F8A46';X.fillRect(-300,1540,1700,900);line(-300,1540,1700,1540,12,INK);
  sv(()=>engine(640,1360,.95,t));man(210,1610,1.5,{t,face:s<h?'happy':'shock',look:.9,la:[2.3,2.9],ra:[2.3,2.9],fly:s>h?.7:0,rot:s>h?-.08:0});price(560,740,pop(s,h),'٣٠ مليون',{t,pre:'فوق',s:1.2})};
const ROWS=[['الكفرات','١٠ آلاف'],['الجناح','٥٠٠ ألف'],['الدركسون','١٩٠ ألف'],['القوس','٦٠ ألف'],['الهيكل','٢٫٥ مليون'],['المحرك','+٣٠ مليون'],['السواق','؟؟؟','#7A4BD6']];
SH[21]=(p,s,d,t)=>{garage();cam(540,980,lerp(1,1.05,p));const e=1-seg(s,.02,.62);car(X0,1590,.98,{t,e:e>0?e:0,nodrv:0,bob:s>.62?-Math.abs(Math.sin((s-.62)*14))*14*Math.exp(-(s-.62)*5):0});if(s>.6&&s<1)spark(540,1500,s-.6,18,-1.57);
  const n=s<.5?0:Math.min(6,(s-.5)*9)+(s>at(5)-.05?seg(s,at(5)-.05,at(5)+.15):0);const b=pop(s,.42);if(b>0)sv(()=>{X.translate(540,415);X.scale(b,b);bill(0,0,ROWS,n,{rot:.015,w:660})})};
SH[22]=(p,s,d,t)=>{const h=at(3)-.1,q=eio(seg(s,h-.25,h+.35));sky(q>.5?'#58BDF7':'#58BDF7');cloud(130,820,1);cloud(840,980,1.2);X.fillStyle='#7ED07A';X.fillRect(-300,1480,1700,900);X.fillStyle='#8C98AE';X.fillRect(-300,1560,1700,800);line(-300,1480,1700,1480,10,INK);cam(540,960,1);
  const ry=lerp(2700,1500,q);sv(()=>{X.translate(560,ry+Math.sin(s*60)*(q>.9?3:0));rocket(1.35,t)});if(q>.6){smoke(700,1540,s-h,10,1);smoke(420,1540,s-h,10,-1)}
  car(lerp(X0,-900,eio(seg(s,.15,.95))),1650,.95,{t,roll:s*30});man(850,1690,1.45,{t,face:'joy',look:-.5,la:[2.4,2.9],ra:[.5,.2]});subscribe(s,.02,.72,{y:560})};
function rocket(s,t){sv(()=>{X.scale(s,s);[[-1],[1]].forEach(([k])=>{X.beginPath();X.moveTo(k*78,-170);X.lineTo(k*170,-10);X.lineTo(k*78,-40);X.closePath();fs(RED,9)});poly([[-50,-30],[50,-30],[70,20],[-70,20]],'#5E6C88',9);X.beginPath();X.moveTo(-84,-30);X.lineTo(-84,-430);X.quadraticCurveTo(-70,-600,0,-660);X.quadraticCurveTo(70,-600,84,-430);X.lineTo(84,-30);X.closePath();fs(gradx(-84,84,'#FFFFFF','#FFFFFF','#CFD9EA'),10);X.save();X.clip();X.fillStyle=RED;X.fillRect(-90,-700,180,170);X.fillRect(-90,-150,180,34);X.restore();circ(0,-420,40,'#8ED7FF',10);line(-52,-120,-52,-420,9,'rgba(255,255,255,.9)')})}
window.cover=()=>{X.setTransform(1,0,0,1,0,0);sv(()=>{CUR=TL[0];SH[0](.9,3,3.3,3)});word('كم قيمتها؟',540,250,170,YEL)};
