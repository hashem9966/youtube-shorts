/* ===== the moon rocket, side view, base at 0,0, about 1440 tall. Realistic look: lit cylinders, soft outline, shine, shadow ===== */
const ORG='#E8792B',WHT='#ECEFF4',STL='#A9B4C4',DRK='#3A3F4C';
function cyl(x0,x1,y0,y1,base,o={}){const g=gradx(x0,x1,shade(base,-.5),shade(base,-.12),shade(base,.38),base,shade(base,-.42));X.beginPath();X.rect(x0,y0,x1-x0,y1-y0);X.fillStyle=g;X.fill();
  if(o.bands)o.bands.forEach(v=>{X.fillStyle='rgba(0,0,0,.13)';X.fillRect(x0,v,x1-x0,5)});
  if(o.foam){X.save();X.globalAlpha=.08;for(let v=y0+18;v<y1;v+=22){X.fillStyle=v%44<22?'#fff':'#000';X.fillRect(x0,v,x1-x0,3)}X.restore()}
  X.save();X.globalAlpha=.55;X.fillStyle='#fff';X.fillRect(lerp(x0,x1,.36),y0+6,(x1-x0)*.06,y1-y0-12);X.restore();
  X.lineWidth=4;X.strokeStyle=shade(base,-.65);X.strokeRect(x0,y0,x1-x0,y1-y0)}
function cone(cx,yb,wb,yt,wt,base){X.beginPath();X.moveTo(cx-wb/2,yb);X.lineTo(cx-wt/2,yt);if(wt>0)X.lineTo(cx+wt/2,yt);X.lineTo(cx+wb/2,yb);X.closePath();X.fillStyle=gradx(cx-wb/2,cx+wb/2,shade(base,-.5),shade(base,-.1),shade(base,.4),base,shade(base,-.45));X.fill();X.lineWidth=4;X.strokeStyle=shade(base,-.65);X.stroke()}
function nose(cx,yb,w,h,base){X.beginPath();X.moveTo(cx-w/2,yb);X.quadraticCurveTo(cx-w/2,yb-h*.75,cx,yb-h);X.quadraticCurveTo(cx+w/2,yb-h*.75,cx+w/2,yb);X.closePath();X.fillStyle=gradx(cx-w/2,cx+w/2,shade(base,-.5),shade(base,.1),shade(base,.45),base,shade(base,-.45));X.fill();X.lineWidth=4;X.strokeStyle=shade(base,-.65);X.stroke()}
function bell(cx,y,wt,wb,h,dim=0){X.beginPath();X.moveTo(cx-wt/2,y);X.quadraticCurveTo(cx-wt/2,y+h*.5,cx-wb/2,y+h);X.lineTo(cx+wb/2,y+h);X.quadraticCurveTo(cx+wt/2,y+h*.5,cx+wt/2,y);X.closePath();X.fillStyle=gradx(cx-wb/2,cx+wb/2,shade('#6B5A4A',-.55-dim),shade('#B08A60',-dim),'#E8C894',shade('#8A6E52',-dim),shade('#5A4A3C',-.5-dim));X.fill();X.lineWidth=3;X.strokeStyle='#2A2220';X.stroke();X.beginPath();X.ellipse(cx,y+h,wb/2,wb*.12,0,0,7);X.fillStyle='#1E1A1A';X.fill()}
function flame(x,y,w,len,t,a=1){if(a<=0)return;sv(()=>{X.globalAlpha*=a;const f=1+Math.sin(t*40+x)*.07+Math.sin(t*23)*.05,L=len*f;glow(x,y+L*.25,w*2.2,'rgba(255,200,90,.9)',.6);
  X.beginPath();X.moveTo(x-w/2,y);X.quadraticCurveTo(x-w*.75,y+L*.45,x,y+L);X.quadraticCurveTo(x+w*.75,y+L*.45,x+w/2,y);X.closePath();X.fillStyle=grad(y,y+L,'#FFFFFF','#FFF2A8','#FFB13B','rgba(255,90,30,0)');X.fill();
  X.beginPath();X.moveTo(x-w*.25,y);X.quadraticCurveTo(x-w*.3,y+L*.25,x,y+L*.45);X.quadraticCurveTo(x+w*.3,y+L*.25,x+w*.25,y);X.fillStyle='rgba(255,255,255,.9)';X.fill()})}
function puff(x,y,r,a){if(a<=0)return;sv(()=>{X.globalAlpha*=a;const g=X.createRadialGradient(x-r*.3,y-r*.4,r*.1,x,y,r);g.addColorStop(0,'#FFFFFF');g.addColorStop(.7,'#E6EAF0');g.addColorStop(1,'rgba(200,208,220,.0)');X.fillStyle=g;X.beginPath();X.arc(x,y,r,0,7);X.fill()})}
function billow(x,y,s,n=14,w=700){for(let i=0;i<n;i++){const q=(s*.6+rnd(i))%1,k=i%2?1:-1;puff(x+k*(60+q*w*rnd(i+3)),y-rnd(i+7)*80-q*60,90+q*150+rnd(i+5)*60,(1-q)*.95)}}
/* parts (drawing order: back to front) */
const P={};
P.bl={id:'bl',off:[-330,120,-.32],piv:[-118,-480],r:300,draw(){booster(-118)}};
P.br={id:'br',off:[330,120,.32],piv:[118,-480],r:300,draw(){booster(118)}};
function booster(cx){bell(cx,-24,40,66,62);cyl(cx-34,cx+34,-860,-24,WHT,{bands:[-760,-640,-520,-400,-280,-160]});nose(cx,-860,68,120,WHT);
  X.fillStyle='rgba(30,30,40,.18)';X.fillRect(cx-34,-860,68,10);[-800,-120].forEach(v=>{line(cx+(cx<0?34:-34),v,cx+(cx<0?44:-44),v,10,STL)})}
P.eng={id:'eng',off:[0,280,0],piv:[0,40],r:220,draw(o){engines(0,-2,1,o)}};
function engines(x,y,s,o={}){sv(()=>{X.translate(x,y);X.scale(s,s);[[-24,0,.25],[24,0,.25]].forEach(([q,_,d])=>bell(q,0,28,48,74,d));[[-56,0],[56,0]].forEach(([q])=>bell(q,4,30,54,80,0));
  if(o.fire){[-56,-24,24,56].forEach((q,i)=>flame(q,84,48,o.fire*(i%3?1:1.1),(o.t||0)+i))}})}
P.core={id:'core',off:[0,0,0],piv:[0,-520],r:420,draw(){box(-80,-64,160,64,6,grad(-64,0,'#5A606E','#2E323C'),4,'#1E2128');cyl(-75,75,-1000,-64,ORG,{foam:1,bands:[-880,-430]});
  X.fillStyle='rgba(255,255,255,.5)';X.fillRect(-75,-1000,150,8)}};
P.up={id:'up',off:[250,-140,.22],piv:[0,-1080],r:200,draw(){cone(0,-1000,150,-1060,104,WHT);cyl(-52,52,-1150,-1060,'#DADFE7',{bands:[-1100]});bell(0,-1062,14,30,26,.2)}};
P.cap={id:'cap',off:[-240,-210,-.18],piv:[0,-1210],r:190,draw(o){capsule(0,-1150,1,o)}};
function capsule(x,y,s,o={}){sv(()=>{X.translate(x,y);X.scale(s,s);cyl(-48,48,-52,0,STL,{bands:[-26]});cone(0,-52,100,-120,40,'#F4F6F9');
  if(o.win){[-14,14].forEach(q=>{X.beginPath();X.ellipse(q,-80,9,12,0,0,7);X.fillStyle='#1B2A44';X.fill();X.strokeStyle='#8A94A6';X.lineWidth=3;X.stroke()})}})}
P.las={id:'las',off:[-150,-390,-.3],piv:[0,-1330],r:160,draw(){cone(0,-1145,104,-1280,30,'#F7F8FA');cyl(-12,12,-1400,-1280,'#D8DCE3');cyl(-20,20,-1360,-1320,'#C4CAD4');nose(0,-1400,24,40,RED);
  [-1,1].forEach(k=>{X.beginPath();X.moveTo(k*20,-1328);X.lineTo(k*36,-1316);X.lineTo(k*20,-1318);X.fill()})}};
const PARTS=[P.bl,P.br,P.eng,P.core,P.up,P.cap,P.las];
function rocket(x,y,s,o={}){sv(()=>{X.translate(x,y);if(o.shadow!==0)shadow(0,8,260*s,.28);X.scale(s,s);machine(PARTS,o)})}
/* places */
const BX=540,BY=1500;
function pad(t,o={}){X.fillStyle=grad(-700,1400,'#3FA4EE','#8ED3FF','#DDF3FF');X.fillRect(-1600,-1600,4300,3200);cloud(((t*14)%2600)-900,240,1.3);cloud(((900+t*10)%2600)-900,520,1);cloud(((1800+t*8)%2600)-900,-120,1.5);
  X.fillStyle=grad(1320,1420,'#3B8BD1','#5FB2E8');X.fillRect(-1600,1320,4300,100);X.fillStyle='#9CCB7A';X.fillRect(-1600,1400,4300,40);
  X.fillStyle=grad(1430,2400,'#D9DEE6','#AEB7C6');X.fillRect(-1600,1430,4300,1400);line(-1600,1432,2700,1432,6,'#8A94A6');
  box(300,1490,480,60,8,grad(1490,1550,'#8E97A6','#5E6675'),5,'#3E4450');
  if(!o.notower){const tx=o.tx||860;X.fillStyle=grad(0,0,'#C9302A','#9E2420');X.fillRect(tx-40,-60,80,1550);X.strokeStyle='rgba(255,255,255,.35)';X.lineWidth=5;for(let v=-40;v<1490;v+=70){X.beginPath();X.moveTo(tx-40,v);X.lineTo(tx+40,v+70);X.moveTo(tx+40,v);X.lineTo(tx-40,v+70);X.stroke()}X.strokeStyle='#5E1A17';X.lineWidth=5;X.strokeRect(tx-40,-60,80,1550);
    [200,560,900].forEach(v=>{box(tx-170,v,130,22,4,'#8E97A6',4,'#3E4450')})}}
function sea(t,y=1250){X.fillStyle=grad(-800,y,'#4DB2F5','#BFE8FF');X.fillRect(-1600,-1600,4300,y+1600);X.fillStyle=grad(y,y+1400,'#2E8FD6','#1A5FA8');X.fillRect(-1600,y,4300,1800);
  X.strokeStyle='rgba(255,255,255,.45)';X.lineWidth=7;for(let r=0;r<8;r++){const yy=y+40+r*r*16+r*40;for(let c=-3;c<9;c++){const x=c*220+((t*60*(r%2?1:-1))%220);X.beginPath();X.arc(x,yy,40+r*6,Math.PI*1.15,Math.PI*1.85);X.stroke()}}}
function space(t){X.fillStyle=grad(-600,2500,'#1E2C7A','#3B4FC4','#6C7FE6');X.fillRect(-1600,-1600,4300,4300);for(let i=0;i<70;i++){const x=rnd(i)*1400-160,y=rnd(i+9)*1700-100;circ(x,y,2+rnd(i+3)*4,'rgba(255,255,255,'+(.5+.5*Math.sin(t*3+i))+')',0)}
  X.beginPath();X.arc(540,3300,1900,0,7);X.fillStyle=grad(1400,2000,'#7FD6FF','#2C88D9','#1F5FB0');X.fill();X.save();X.clip();X.fillStyle='#5BBE6A';[[200,1500,260],[820,1560,200],[520,1700,320]].forEach(([a,b,r])=>{X.beginPath();X.ellipse(a,b,r,r*.35,0,0,7);X.fill()});X.restore();glow(540,1420,900,'rgba(170,225,255,.55)',.7)}
/* astronaut helmet, front */
function astro(x,y,s,face='happy'){sv(()=>{X.translate(x,y);X.scale(s,s);X.beginPath();X.ellipse(0,0,70,72,0,0,7);fs(gradx(-70,70,'#C9D1DD','#FFFFFF','#B8C2D0'),7);X.beginPath();X.roundRect(-52,-34,104,64,26);fs('#2B3F66',6);
  if(face=='joy'){[-20,20].forEach(k=>{X.beginPath();X.arc(k,-2,11,Math.PI,0);X.lineWidth=6;X.strokeStyle='#fff';X.stroke()})}else[-20,20].forEach(k=>{circ(k,-4,11,'#fff',0);circ(k,-4,5,INK,0)});X.save();X.globalAlpha=.5;line(-40,-22,-14,-28,8,'#fff');X.restore();box(-34,60,68,22,8,'#fff',5)})}
function stopwatch(x,y,s,v,label){sv(()=>{X.translate(x,y);X.scale(s,s);box(-30,-236,60,56,10,'#C4CEDF',8);circ(0,0,190,'#fff',14);for(let i=0;i<12;i++){const a=i*Math.PI/6;line(Math.cos(a)*150,Math.sin(a)*150,Math.cos(a)*168,Math.sin(a)*168,8,INK)}const a=v*Math.PI*2-Math.PI/2;X.beginPath();X.moveTo(0,0);X.arc(0,0,140,-Math.PI/2,a);X.closePath();X.fillStyle='rgba(255,208,46,.6)';X.fill();line(0,0,Math.cos(a)*140,Math.sin(a)*140,14,RED);circ(0,0,16,INK,0);word(label,0,92,72,INK,0)})}
function chute(x,y,s,t){sv(()=>{X.translate(x,y);X.scale(s,s);[-170,0,170].forEach((k,i)=>{const yy=-470-(i==1?40:0)+Math.sin(t*2+i)*8;line(0,-60,k,yy+70,3,'#6B7280');X.beginPath();X.arc(k,yy+70,120,Math.PI,0);X.closePath();fs(i%2?'#FFFFFF':'#F28C28',6);[-60,0,60].forEach(q=>line(k+q,yy-40+Math.abs(q)*.4,k+q*1.2,yy+70,2,'rgba(0,0,0,.25)'))});capsule(0,60,1.3,{win:1})})}
const SCR=(f)=>sv(()=>{X.setTransform(1,0,0,1,0,0);f()});
/* which parts are already gone */
const G1={bl:1,br:1},G2={...G1},G3={...G1,eng:1};
function off(ids,gone,s,d,t,f,ex={}){const h=at(ex.w??1,-.05),q=seg(s,h-.12,h+.42),z=eio(seg(s,0,.45));cam(lerp(540,f[0],z),lerp(840,f[1],z),lerp(.78,f[2],z)*(1+.04*seg(s,.4,d)));pad(t);
  const e={};ids.forEach(i=>e[i]=q);rocket(BX,BY,1,{t,gone,e,glow:q>0?ids[0]:null});if(ex.after)ex.after(s,q)}

SH[0]=(p,s,d,t)=>{const k=shake(s,.05,14,3);cam(540+Math.sin(s*70)*k,lerp(1250,840,eio(seg(s,0,1.4))),lerp(1.25,.78,eio(seg(s,0,1.4))));pad(t);
  const b=pop(s,at(4)-.1);if(b>0)sv(()=>{X.globalAlpha=b;const h=1040*b,x0=60,w=170;box(x0,1490-h,w,h,6,grad(1490-h,1490,'#F4E3C3','#D7BF95'),5,'#8A7454');for(let r=0;r<30;r++){const v=1490-h+r*(h/30);if(r%3==0)line(x0,v,x0+w,v,2,'rgba(0,0,0,.18)');[0,1,2].forEach(c=>box(x0+18+c*50,v+8,34,h/30-14,3,'#8ED7FF',0))}});
  rocket(BX,BY,1,{t});SCR(()=>{man(860,1560,1.25,{t,face:s<at(4)?'happy':'shock',look:-.8,lookY:-1,la:[2.4,2.9],ra:s<at(4)?[.4,.2]:[2.4,2.9]})});
  if(b>0)SCR(()=>{sv(()=>{X.translate(250,560);X.scale(b,b);box(-150,-70,300,140,30,YEL,10);word('٣٠ دور',0,4,84,INK,0)})})};
SH[1]=(p,s,d,t)=>{cam(540,840,lerp(.8,.84,p));pad(t);const f=eo(seg(s,at(1),at(3)+.2))*.9;rocket(BX,BY,1,{t});
  sv(()=>{X.translate(BX,BY);X.beginPath();X.rect(-75,-1000,150,936);X.rect(-152,-860,68,836);X.rect(84,-860,68,836);X.clip();X.globalAlpha=.78;const top=-64-936*f,tb=-24-836*f;X.fillStyle=grad(-1000,0,'#7FE3FF','#2E9BE8');X.fillRect(-75,top,150,-64-top);X.fillStyle=grad(-860,0,'#FFD36A','#F28C28');X.fillRect(-152,tb,68,-24-tb);X.fillRect(84,tb,68,-24-tb);
    X.globalAlpha=.6;for(let i=0;i<8;i++){const q=(s*.8+i/8)%1;circ(-40+rnd(i)*80,lerp(-64,top,q),6+rnd(i+2)*6,'#fff',0)}});
  SCR(()=>{man(860,1560,1.25,{t,face:s<at(3)?'happy':'shock',look:-.8,la:[2.4,2.9],ra:[2.4,2.9]});const b=pop(s,at(3));if(b>0)sv(()=>{X.translate(250,560);X.scale(b,b);X.rotate(-.05);box(-170,-80,340,160,34,YEL,12);word('٩٠٪ وقود',0,4,80,INK,0)})})};
SH[2]=(p,s,d,t)=>{const h=at(3),e=seg(s,h-.05,h+.6)*.35;cam(540,840,lerp(.8,.72,eio(seg(s,h,d))));pad(t);rocket(BX,BY,1,{t,e});
  SCR(()=>{man(860,1560,1.25,{t,face:s<h?'flat':'joy',look:-.6,lookY:-1,la:[2.6,2.9],ra:s<h?[2.2,3.0]:[.4,.2]});if(s<h){qmark(700,860,130,t);qmark(980,820,110,t+1)}else{wrench(700,1180,1.1,-.8+Math.sin(s*16)*.3)}})};
function wrench(x,y,s,r){sv(()=>{X.translate(x,y);X.rotate(r);X.scale(s,s);line(0,0,0,-150,40,INK);line(0,0,0,-150,24,'#C4CEDF');X.beginPath();X.arc(0,-190,46,-1.1,Math.PI+1.1);X.lineWidth=44;X.strokeStyle=INK;X.stroke();X.lineWidth=26;X.strokeStyle='#C4CEDF';X.stroke()})}
SH[3]=(p,s,d,t)=>off(['bl','br'],{},s,d,t,[540,1000,.9],{w:2});
SH[4]=(p,s,d,t)=>{const k=shake(s,.1,10,1.5)*Math.sin(s*60);sky('#3E9FEA','#8ED3FF','#E8F6FF');cloud(((-s*400)%1600+1600)%1600-200,1500-s*300,1.4);cloud(((600-s*300)%1600+1600)%1600-200,1800-s*300,1.1);speed(s,18,'rgba(255,255,255,.55)',1800);
  cam(540+k,900,.6);sv(()=>{X.translate(BX,1500);[-118,118].forEach(q=>flame(q,40,90,900,t+q,1));flame(0,80,140,600,t,1)});rocket(BX,1500,1,{t,shadow:0});
  SCR(()=>{const v=seg(s,.1,d-.1)*(1/30)*4;stopwatch(840,640,.95,Math.min(1,seg(s,.05,at(4)+.3)),AR(Math.round(Math.min(2,seg(s,.05,at(4)+.3)*2)))+' د');
    const b=pop(s,at(2));if(b>0)sv(()=>{X.translate(820,1000);X.scale(b,b);X.rotate(-.05);box(-190,-80,380,160,34,YEL,12);word('أغلب الدفعة',0,4,62,INK,0)})})};
SH[5]=(p,s,d,t)=>{const h=at(3),q=eio(seg(s,.05,h+.1));sea(t,1150);cam(540,960,1);
  sv(()=>{X.translate(540,lerp(820,560,seg(s,0,d)));X.scale(.42,.42);flame(0,80,130,520,t,1);rocket(0,0,1,{t,gone:G1,shadow:0})});
  [-1,1].forEach(k=>sv(()=>{const x=540+k*(50+q*330),y=lerp(560,1180,q*q);X.translate(x,y);X.rotate(k*(.25+q*1.3));X.scale(.42,.42);X.translate(0,440);booster(0)}));
  if(s>h){const r=seg(s,h,h+.8);[-1,1].forEach(k=>{for(let i=0;i<10;i++){const a=-Math.PI/2+(rnd(i)-.5)*1.6;X.save();X.globalAlpha=1-r;circ(540+k*380+Math.cos(a)*r*260,1190+Math.sin(a)*r*300+r*r*200,10+rnd(i+3)*10,'#DFF3FF',0);X.restore()}});billowSea(s-h)}};
function billowSea(s){[-1,1].forEach(k=>puff(540+k*380,1180,80+s*120,Math.max(0,.9-s*.9)))}
SH[6]=(p,s,d,t)=>{cam(540,lerp(1000,960,p),lerp(1.1,1.16,p));pad(t);rocket(BX,BY,1,{t,gone:G1,glow:s>at(2)-.1?'core':null});SCR(()=>{man(870,1560,1.25,{t,face:'happy',look:-1,la:[.4,.2],ra:[1.9,1.6]});arrow(300+Math.sin(t*6)*12,900,1,YEL,.6)})};
SH[7]=(p,s,d,t)=>{stage(t,'#E4F6FF','#A9DCF5','#5EA9D6');cam(540,960,lerp(1,1.05,p));const a=pop(s,.02);
  sv(()=>{X.translate(430,1480);X.scale(1,1);cyl(-230,230,-1000,0,ORG,{foam:1});X.beginPath();X.rect(-200,-980,400,960);X.clip();X.fillStyle='rgba(240,248,255,.92)';X.fillRect(-200,-980,400,960);
    const hx=eo(seg(s,at(1)-.1,at(1)+.3)),ox=eo(seg(s,at(2)-.1,at(2)+.3));X.fillStyle=grad(-980,-660,'#9BD9FF','#4AA8F0');X.fillRect(-200,-980+320*(1-ox),400,320*ox);if(ox>.3)word('أكسجين',0,-820,70,'#fff',12);
    X.fillStyle=grad(-640,-20,'#C6F1FF','#7FCFF5');X.fillRect(-200,-640+620*(1-hx),400,620*hx);if(hx>.3)word('هيدروجين',0,-330,70,'#fff',12);line(-200,-650,200,-650,12,STL);
    for(let i=0;i<14;i++){const q=(s*.7+rnd(i))%1;X.save();X.globalAlpha=(1-q)*.9;star(-180+rnd(i+5)*360,-60-q*900,10+rnd(i)*8,'#fff');X.restore()}});
  const b=pop(s,at(3));if(b>0){sv(()=>{X.translate(830,880);X.scale(b,b);box(-34,-330,68,500,34,'#fff',10);box(-16,-300+400*(1-.15),32,400*.15+30,16,'#4AA8F0',0);circ(0,190,62,'#4AA8F0',10);word('-٢٥٣°',0,-400,76,'#2E7BD1',12)});
    for(let i=0;i<6;i++){const q=(s*1.2+i/6)%1;sv(()=>{X.globalAlpha=1-q;X.translate(760+rnd(i)*160,1250-q*300);star(0,0,14,'#DFF3FF')})}}};
SH[8]=(p,s,d,t)=>{const z=eio(seg(s,0,.5));cam(540,lerp(1300,1540,z),lerp(.9,2.3,z));pad(t);rocket(BX,BY,1,{t,gone:G1});
  sv(()=>{X.translate(BX,BY);[-56,-24,24,56].forEach((q,i)=>{const b=pop(s,at(1)+i*.18);if(b>0)glow(q,40,60,YEL,.9*b)})});
  SCR(()=>{[0,1,2,3].forEach(i=>{const b=pop(s,at(1)+i*.18);if(b>0)sv(()=>{X.translate(270+i*180,1300);X.scale(b,b);circ(0,0,62,YEL,9);word(AR(i+1),0,6,84,INK,0)})})})};
SH[9]=(p,s,d,t)=>{stage(t,'#FFE9D6','#FFC79C','#E8792B');cam(540,960,lerp(1,1.05,p));sv(()=>{X.translate(400,960);X.scale(4.2,4.2);bell(0,0,30,54,80,0);X.translate(0,0)});
  sv(()=>{X.translate(400,930);X.scale(4.2,4.2);box(-24,-30,48,32,6,'#5E6675',2,'#2E323C');line(-16,-30,-30,-60,4,STL);line(16,-30,30,-60,4,STL)});shadow(400,1310,200,.25);
  man(870,1580,1.5,{t,face:s<at(4)?'happy':'shock',look:-1,la:[2.3,2.9],ra:[2.3,2.9]});price(430,640,pop(s,at(3)),'٣٠٠ مليون',{t,pre:'فوق',size:120,s:.9})};
SH[10]=(p,s,d,t)=>{const h=at(4);if(s<h-.1){off(['up'],G3,s,d,t,[620,700,1.05],{w:1});return}const q=seg(s,h-.1,d);space(t);cam(540,960,1);
  sv(()=>{X.translate(540,lerp(1550,1150,eio(q)));X.scale(1.7,1.7);X.translate(0,1060);flame(0,-1035,30,180,t,1);sv(()=>{X.translate(0,0);P.up.draw({});P.cap.draw({});P.las.draw({})})});speed(s,14,'rgba(255,255,255,.35)',900)};
SH[11]=(p,s,d,t)=>{stage(t,'#EAF0FF','#B9C8F5','#5C7CEB');cam(540,960,lerp(1,1.05,p));const o=eio(seg(s,at(2)-.1,at(2)+.4));
  sv(()=>{X.translate(540,1450);X.scale(5.2,5.2);capsule(0,0,1,{win:1})});
  if(o>0)sv(()=>{X.globalAlpha=o;X.beginPath();X.ellipse(540,960,420,270,0,0,7);fs(grad(690,1230,'#5C80C4','#2E4A86'),12);X.clip();glow(540,900,380,'rgba(200,225,255,.9)',.7);box(140,1120,800,140,0,'#24375F',0);[-1.5,-.5,.5,1.5].forEach(k=>{box(540+k*180-70,1010,140,150,30,'#E8792B',6,'#7A3A10');box(540+k*180-60,1140,120,40,12,'#C25E1C',5,'#7A3A10')});[[-1.5],[-.5],[.5],[1.5]].forEach(([k],i)=>{const b=pop(s,at(4)+i*.12);if(b>0)astro(540+k*180,1000-Math.abs(k)*14,b*1.2,s>at(5)?'joy':'happy')})})};
SH[12]=(p,s,d,t)=>{stage(t,'#EAF0FF','#B9C8F5','#5C7CEB');cam(540,960,lerp(1,1.05,p));rays(380,1000,t);sv(()=>{X.translate(380,1400);X.scale(3.6,3.6);capsule(0,0,1,{win:1})});shadow(380,1420,220,.25);
  man(880,1600,1.5,{t,face:s<at(4)?'joy':'shock',look:-1,la:[2.3,2.9],ra:[2.3,2.9]});price(430,560,pop(s,at(3)),'٣ مليار',{t,pre:'فوق',s:.95})};
SH[13]=(p,s,d,t)=>{const h=at(5);cam(540,lerp(700,560,seg(s,h,d)),.82);pad(t);const q=seg(s,h-.05,d);
  const rest={...{},las:1,cap:1};rocket(BX,BY,1,{t,gone:{...G1,las:1,cap:1}});if(q>0){smoke(BX,BY-1000,q,9,1);smoke(BX,BY-1000,q,9,-1)}
  sv(()=>{X.translate(BX+eo(q)*260,BY-eo(q)*900);X.rotate(eo(q)*.35);if(q>0){[-1,1].forEach(k=>flame(k*30,-1320,26,150,t+k,1))}P.las.draw({});P.cap.draw({})});
  const b=pop(s,at(2));SCR(()=>{if(b>0&&s<h)sv(()=>{X.translate(250,760);X.scale(b,b);arrow(0,0,1,YEL,.7)});if(s>at(4)&&s<h)for(let i=0;i<6;i++)spark(540,1100,s,8,-1.57)})};
SH[14]=(p,s,d,t)=>{sky('#2F6FD6','#73B9F5','#C9ECFF');speed(s,20,'rgba(255,255,255,.5)',1600);cam(540,lerp(900,700,p),.6);const h=at(5);
  const e1=seg(s,h-.2,h+.5),e2=seg(s,h+.4,h+1.1),e3=seg(s,h+1.0,h+1.6);sv(()=>{X.translate(BX,1500);if(e1<.2)[-118,118].forEach(q=>flame(q,40,90,500,t+q,1));if(e2<.2)flame(0,80,130,500,t,1)});
  rocket(BX,1500,1,{t,shadow:0,e:{bl:e1*1.4,br:e1*1.4,eng:e2*1.2,core:e2*1.2,up:e3}});
  if(e1>0)SCR(()=>{[-1,1].forEach(k=>{const b=pop(s,h-.1+(k+1)*.08);sv(()=>{X.translate(540+k*300,1180);X.scale(b,b);word('!',0,0,160,YEL)})})})};
P.core.off=[0,900,.05];
SH[15]=(p,s,d,t)=>{space(t);cam(540,960,lerp(1,1.08,p));const f=seg(s,.05,.6);sv(()=>{X.translate(540,lerp(1500,1050,eio(f)));X.scale(2.2,2.2);X.rotate(Math.sin(t)*.04);capsule(0,0,1,{win:1})});
  sv(()=>{X.globalAlpha=1-seg(s,.2,1.2);X.translate(540,lerp(1550,2100,f));X.scale(1.6,1.6);P.up.draw({})});
  SCR(()=>{stopwatch(270,560,.75,Math.min(1,seg(s,.05,at(2)+.2)),AR(Math.round(8*Math.min(1,seg(s,.05,at(2)+.2))))+' د')})};
const ROWS=[['محرك واحد','+٣٠٠ مليون'],['الكبسولة','+٣ مليار'],['الصاروخ','+٨ مليار'],['الرحلة كاملة','+١٥ مليار','#2F6BD8']];
SH[16]=(p,s,d,t)=>{pad(t);cam(540,840,lerp(.78,.8,p));const e=1-seg(s,.02,.7);P.core.off=[0,0,0];rocket(BX,BY,1,{t,e:e>0?{bl:e,br:e,eng:e,up:e,cap:e,las:e}:0});P.core.off=[0,900,.05];if(s>.6&&s<1)spark(540,500,s-.6,18,-1.57);
  SCR(()=>{const n=s<.6?0:Math.min(3,(s-.6)*3.2)+(s>at(7)-.1?seg(s,at(7)-.1,at(7)+.2):0);const b=pop(s,.5);if(b>0)sv(()=>{X.translate(540,400);X.scale(b,b);bill(0,0,ROWS,n,{rot:.015,w:680})});if(s>at(7))money(s,16)})};
SH[17]=(p,s,d,t)=>{const h=at(3);sea(t,1100);cam(540,960,1);const q=seg(s,.0,h+.1);
  [[-1,.7],[1,.75],[0,1]].forEach(([k,z],i)=>{const y=lerp(150,1150,eio(seg(q,i*.15,1)));sv(()=>{X.translate(540+k*330,y);X.rotate(k*1.2*q);X.scale(.42*z,.42*z);i==2?P.core.draw({}):booster(0)})});
  if(s>h)puff(540,1120,120+(s-h)*120,Math.max(0,1-(s-h)));const c=seg(s,at(5)-.2,d);if(c>0)chute(820,lerp(300,700,c),.75,t);
  if(s>at(6))SCR(()=>{man(220,1600,1.2,{t,face:'joy',look:.8,la:[2.4,2.9],ra:[2.4,2.9]})})};
function sat(x,y,s,t){sv(()=>{X.translate(x,y);X.rotate(Math.sin(t*1.5)*.1);X.scale(s,s);[-1,1].forEach(k=>{box(k>0?60:-260,-50,200,100,6,grad(-50,50,'#3D63D6','#21409E'),5,'#122660');for(let i=1;i<4;i++)line(k>0?60+i*50:-260+i*50,-50,k>0?60+i*50:-260+i*50,50,3,'rgba(255,255,255,.4)');line(k*40,0,k*60,0,8,STL)});box(-50,-70,100,140,10,gradx(-50,50,'#C79A3A','#FFE08A','#B8862A'),5,'#6A4E14');circ(0,-100,34,'#fff',5)})}
SH[18]=(p,s,d,t)=>{pad(t,{notower:1});cam(540,960,1);rocket(330,1500,.55,{t});man(820,1600,1.4,{t,face:'joy',look:-.4,la:[2.4,2.9],ra:[.5,.2]});subscribe(s,.02,.7,{y:520});const b=pop(s,at(3));if(b>0)sat(560,820,.8*b,t)};
window.cover=()=>{X.setTransform(1,0,0,1,0,0);sv(()=>{CUR=TL[0];SH[0](.9,3,3.3,3)});word('فين الرواد؟',540,250,170,YEL)};
