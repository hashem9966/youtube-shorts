/* Episode: كيف النحل يسوي العسل؟ الجزء ٢ (payoff). House bees fan their wings to move air through the hive, evaporating water until the nectar is about 17–18% water: thick honey. They then cap each cell with beeswax. Honey keeps a very long time because it has little water and is acidic (gluconic acid from glucose oxidase, pH about 4), so microbes cannot grow. One teaspoon ≈ the lifetime work of 12 bees (1/12 tsp each). Sources: WSU 'Ask Dr. Universe' (2022, 2025), Smithsonian, BBC Science Focus, Discover, NC State (2013). */
const BEE='#F5B800',HON='#F2A516',NEC='#9ED8FF',WAX='#E8B84A',PET='#FF8FB8',LEAF='#3FAE6A',ENZ='#7CF0C8';
window.HIGHLIGHT=[['المراوح',SP],['يرفرف',BEE],['يتبخر',NEC],['١٨٪',SP],['ثقيل',HON],['بالشمع',WAX],['مقفولة',WAX],['يخرب',RED],['وحموضة',SP],['الجراثيم',RED],['الغيم',NEC],['مطر',NEC],['نحلة',BEE],['عمرها',SP],['١٢',SP],['ملعقة',SP],['العسل',HON],['عسل',HON],['رحيق',PET],['الزهور',PET],['٨٠٪',NEC],['ماء',NEC],['معدة',HON],['إنزيمات',ENZ],['السكر',WH],['لسكرين',WH],['للخلية',WAX],['فم',BEE],['شمع',WAX],['سداسية',WAX],['أخيرة',SP],['اشترك',RED]];

function bee(x,y,s,t,a=1,dir=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s*dir,s);
  X.save();X.globalAlpha*=.6;[-1,1].forEach(sd=>{X.beginPath();X.ellipse(-6,-30,22,36,sd*.5+Math.sin(t*40)*.3*sd,0,7);X.fillStyle='rgba(220,240,255,.8)';X.fill()});X.restore();
  X.beginPath();X.ellipse(0,0,46,30,0,0,7);rfill(BEE,-8,-8,46);X.save();X.beginPath();X.ellipse(0,0,46,30,0,0,7);X.clip();X.fillStyle='#2A1E10';[-22,0,22].forEach(bx=>X.fillRect(bx-6,-32,11,64));X.restore();
  X.beginPath();X.moveTo(-46,0);X.lineTo(-62,-4);X.lineTo(-46,6);X.fillStyle='#2A1E10';X.fill();
  X.beginPath();X.arc(48,-4,20,0,7);rfill('#2A1E10',44,-8,20);X.beginPath();X.arc(56,-8,5,0,7);X.fillStyle='#fff';X.fill();
  X.strokeStyle='#2A1E10';X.lineWidth=3;X.beginPath();X.moveTo(56,-20);X.quadraticCurveTo(66,-44,76,-46);X.stroke();X.restore()}
function flower(x,y,s,t,a=1,nec=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);
  X.strokeStyle=LEAF;X.lineWidth=14;X.beginPath();X.moveTo(0,30);X.quadraticCurveTo(20,200,0,360);X.stroke();X.beginPath();X.ellipse(40,220,50,20,-.5,0,7);X.fillStyle=LEAF;X.fill();
  for(let i=0;i<6;i++){X.save();X.rotate(i/6*6.283+Math.sin(t)*.03);X.beginPath();X.ellipse(0,-70,40,72,0,0,7);rfill(PET,-10,-90,72);X.restore()}
  X.beginPath();X.arc(0,0,44,0,7);rfill('#FFD23F',-8,-8,44);
  if(nec>0){X.save();X.globalAlpha*=nec;X.beginPath();X.arc(0,-4,22*nec,0,7);rfill(NEC,-6,-10,22);X.restore()}X.restore()}
function hex(x,y,r){X.beginPath();for(let i=0;i<6;i++){const an=i/6*6.283+Math.PI/6;i?X.lineTo(x+Math.cos(an)*r,y+Math.sin(an)*r):X.moveTo(x+Math.cos(an)*r,y+Math.sin(an)*r)}X.closePath()}
function comb(cx,cy,r,a=1,fill=null){if(a<=0)return;X.save();X.globalAlpha*=a;const w=r*Math.sqrt(3);
  for(let row=-3;row<=3;row++)for(let c=-3;c<=3;c++){const x=cx+c*w+(row%2?w/2:0),y=cy+row*r*1.5;if(x<120||x>960)continue;hex(x,y,r*.94);vfill(WAX,y-r,y+r);X.lineWidth=6;X.strokeStyle=shade(WAX,-.35);X.stroke();
    hex(x,y,r*.7);X.fillStyle=shade(WAX,-.5);X.fill();if(fill&&fill(row,c)>0){X.save();X.globalAlpha*=fill(row,c);hex(x,y,r*.66);vfill(NEC,y-r,y+r);X.restore()}}
  X.restore()}
function ndrop(x,y,r,col,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.moveTo(x,y-r*1.6);X.bezierCurveTo(x+r,y-r*.4,x+r,y+r,x,y+r);X.bezierCurveTo(x-r,y+r,x-r,y-r*.4,x,y-r*1.6);rfill(col,x-r*.3,y-r*.2,r*1.3);X.restore();shine(x-r*.3,y-r*.3,r*.2,r*.35,a)}
function spoon(x,y,s,a=1,fill=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);rr(60,-14,320,28,14);vfill('#C8D0DA',-14,14);X.beginPath();X.ellipse(0,0,90,60,0,0,7);rfill('#E9EEF5',-20,-20,90);
  if(fill>0){X.beginPath();X.ellipse(0,6,18,12,0,0,7);rfill(HON,-4,2,18)}X.restore()}
function molecule(x,y,s,split,t,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;const d=split*150;
  [[-1,'#FFFFFF'],[1,'#FFE7A0']].forEach(([sd,c])=>{const cx=x+sd*(70+d),cy=y+Math.sin(t*3+sd)*split*10;hex(cx,cy,70*s);vfill(c,cy-70,cy+70);X.lineWidth=6;X.strokeStyle='#C8B27A';X.stroke()});
  if(split<1){X.strokeStyle='#C8B27A';X.lineWidth=10;X.beginPath();X.moveTo(x-10-d,y);X.lineTo(x+10+d,y);X.stroke()}X.restore()}

function bigCell(x,y,r,t,a=1,lvl=.6,thick=0,cap=0){if(a<=0)return;X.save();X.globalAlpha*=a;hex(x,y,r);vfill(WAX,y-r,y+r);X.lineWidth=14;X.strokeStyle=shade(WAX,-.35);X.stroke();hex(x,y,r*.82);X.fillStyle=shade(WAX,-.55);X.fill();
  X.save();hex(x,y,r*.8);X.clip();const top=y+r*.8-lvl*r*1.6;const col=thick>0?HON:NEC;X.globalAlpha*=1;X.beginPath();X.moveTo(x-r,top+Math.sin(t*4)*10*(1-thick));for(let xx=x-r;xx<=x+r;xx+=20)X.lineTo(xx,top+Math.sin(t*4+xx/40)*12*(1-thick));X.lineTo(x+r,y+r);X.lineTo(x-r,y+r);X.closePath();
  if(thick>0){const g=X.createLinearGradient(0,top,0,y+r);g.addColorStop(0,shade(HON,.25));g.addColorStop(1,shade(HON,-.25));X.fillStyle=g;X.globalAlpha*=thick;X.fill();X.globalAlpha/=Math.max(thick,.01);X.globalAlpha*=1-thick;X.fillStyle=NEC;X.fill()}else{X.fillStyle=NEC;X.fill()}X.restore();
  if(thick>0)shine(x-r*.35,y+r*.1,r*.18,r*.08,thick);
  if(cap>0){X.save();hex(x,y,r*.82);X.clip();rr(x-r,y-r,r*2*cap,r*2,0);vfill('#F3D98A',y-r,y+r);X.restore()}X.restore()}
function microbe(x,y,s,t,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(t);X.scale(s,s);X.beginPath();X.ellipse(0,0,34,20,0,0,7);rfill('#6BD26B',-6,-6,34);for(let i=0;i<6;i++){const an=i/6*6.283;X.strokeStyle='#6BD26B';X.lineWidth=4;X.beginPath();X.moveTo(Math.cos(an)*30,Math.sin(an)*18);X.lineTo(Math.cos(an)*44,Math.sin(an)*28);X.stroke()}X.restore()}
function cloudRain(x,y,t,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;[[0,0,90],[-80,20,60],[80,20,64]].forEach(c=>{X.beginPath();X.arc(x+c[0],y+c[1],c[2],0,7);rfill('#C8D3E2',x+c[0]-20,y+c[1]-20,c[2])});
  for(let i=0;i<7;i++){const k=(t*1.6+i/7)%1;X.strokeStyle=NEC;X.lineWidth=5;X.beginPath();X.moveTo(x-90+i*30,y+70+k*70);X.lineTo(x-96+i*30,y+92+k*70);X.stroke()}X.restore()}

function S1(t){ // recap: nectar in the wax cell still has too much water; last step: fans 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  bigCell(540,800,280,t,eo(seg(t,0,.4)),.62,0,0);
  const w=seg(t,1.5,1.9);if(w>0){ndrop(840,470,40,NEC,w);stroked(T('ماء كثير!','Too much water!'),540,1230,64,NEC,'center',w*(1-seg(t,2.8,3.0)),10)}
  const f=back(seg(t,2.9,3.3));if(f>0){X.save();X.translate(540,1230);X.scale(f,f);stroked(T('المراوح!','The fans!'),0,0,84,SP,'center',1,12);X.restore()}
  X.restore()}
function S2(t){ // bees fan their wings; air flows; water evaporates bit by bit 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('النحل يرفرف','Bees fanning'),BEE,1);
  const lvl=lerp(.62,.48,seg(t,6.4,10.4));bigCell(540,880,230,t,1,lvl,0,0);
  [[260,520,1],[540,480,1],[820,520,-1]].forEach(([x,y,d],i)=>bee(x,y,1.2,t*1.6+i,eo(seg(t,4.4+i*.15,4.9+i*.15)),d));
  const ai=seg(t,4.6,5.0);if(ai>0)for(let i=0;i<5;i++){const k=(t*.8+i/5)%1;X.save();X.globalAlpha*=ai*(1-k)*.8;X.strokeStyle='rgba(220,240,255,.9)';X.lineWidth=5;X.beginPath();X.moveTo(150+k*780,600+i*20);X.quadraticCurveTo(300+k*780,640+i*20,420+k*600,610+i*20);X.stroke();X.restore()}
  const v=seg(t,6.4,6.8);if(v>0)for(let i=0;i<6;i++){const k=(t*.6+i/6)%1;X.save();X.globalAlpha*=v*(1-k)*.8;X.strokeStyle='rgba(158,216,255,.9)';X.lineWidth=10;X.lineCap='round';const sx=400+i*55;X.beginPath();X.moveTo(sx,780-k*160);X.bezierCurveTo(sx+25,750-k*160,sx-25,720-k*160,sx,690-k*160);X.stroke();X.restore()}
  if(seg(t,6.6,7.0)>0)txt(T('الماء يتبخر','Water evaporates'),540,1210,50,NEC,900,'center',seg(t,6.6,7.0));
  X.restore()}
function S3(t){ // down to about 18% water; thick honey; capped with wax 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  const k=seg(t,10.6,12.4);const pct=Math.round(lerp(80,18,eio(k)));
  rr(170,420,740,46,23);X.fillStyle='rgba(255,255,255,.12)';X.fill();rr(170,420,740*lerp(.8,.18,eio(k)),46,23);vfill(NEC,420,466);
  stroked(T('ماء: '+AR(pct)+'٪','Water: '+pct+'%'),540,540,62,k>=1?SP:NEC,'center',1,10);
  const th=seg(t,12.6,13.4);const cap=seg(t,14.6,15.6);bigCell(540,900,240,t,1,.45,th,cap);
  if(th>0&&cap<.3)stroked(T('عسل ثقيل!','Thick honey!'),540,1240,64,HON,'center',th,10);
  if(cap>0)stroked(T('غطا شمع','A wax cap'),540,1240,60,WAX,'center',cap,10);
  X.restore()}
function S4(t){ // sealed like a box; honey keeps: little water and acid, microbes can't live 16.8–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  const c=1-seg(t,18.6,19.0);if(c>0){X.save();X.globalAlpha*=c;comb(540,820,90,1,()=>0);for(let row=-3;row<=3;row++)for(let cc=-3;cc<=3;cc++){const w=90*Math.sqrt(3),x=540+cc*w+(row%2?w/2:0),y=820+row*135;if(x<120||x>960)continue;X.save();X.globalAlpha*=seg(t,17.0+((row+cc+6)%7)*.15,17.4+((row+cc+6)%7)*.15);hex(x,y,90*.66);vfill('#F3D98A',y-60,y+60);X.restore()}
    stroked(T('مقفولة!','Sealed!'),540,1250,72,WAX,'center',seg(t,17.2,17.6),12);X.restore()}
  const j=seg(t,18.8,19.2);if(j>0){X.save();X.globalAlpha*=j;rr(390,640,300,420,50);vfill(HON,640,1060);rr(410,600,260,60,20);vfill('#C98A2E',600,660);shine(450,760,30,110,1);X.restore();
    const m=seg(t,20.8,21.2);if(m>0){for(let i=0;i<5;i++){const an=i/5*6.283+.4;const d=lerp(420,260,seg(t,20.8,21.8))+Math.sin(t*3+i)*10;microbe(540+Math.cos(an)*d,850+Math.sin(an)*d*.9,1,t+i,m*(1-seg(t,22.0,22.8)))}
      txt(T('ماء قليل + حموضة','Little water + acid'),540,1220,48,SP,900,'center',m)}
    stroked(T('ما يخرب بسهولة','Keeps a long time'),540,420,64,HON,'center',j,10)}
  X.restore()}
function S5(t){ // one teaspoon = the work of 12 bees' whole lives 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  spoon(280,560,1.0,seg(t,23.1,23.4),1);X.save();X.globalAlpha*=seg(t,23.1,23.4);X.beginPath();X.ellipse(280,564,52,32,0,0,7);rfill(HON,272,556,52);X.restore();
  if(seg(t,23.4,23.7)>0)stroked('=',780,580,110,SP,'center',seg(t,23.4,23.7),10);
  for(let i=0;i<12;i++){const x=290+(i%4)*165,y=780+Math.floor(i/4)*150;bee(x,y+Math.sin(t*4+i)*6,.8,t+i,seg(t,23.5+i*.12,23.8+i*.12),1)}
  const q=back(seg(t,25.0,25.4));if(q>0){X.save();X.translate(540,1250);X.scale(q,q);stroked(T('تعب ١٢ نحلة!','12 bees\' lifetimes!'),0,0,T(70,60),SP,'center',1,12);X.restore()}
  X.restore()}
function S6(t){ // next series teaser + subscribe 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;cloudRain(540,1170,t,1);endCard(t,27.0,NEC,T('بكرة: سر المطر!','Tomorrow: rain!'));X.restore()}
function endCard(t,t0,col,headTxt){ // next series + subscribe
  const p=back(seg(t,t0,t0+.4));if(p>0){X.save();X.translate(540,560);X.scale(p,p);stroked(headTxt,0,0,80,col,'center',1,12);X.restore()}
  const s=back(seg(t,t0+.6,t0+1.0));if(s>0){X.save();X.translate(540,820);X.scale(s,s);const lab=T('اشترك','Subscribe');X.font='900 72px Cairo';const w=X.measureText(lab).width+200;
    rr(-w/2,-70,w,140,70);X.fillStyle='#FF0033';X.fill();X.restore();txt(lab,540+T(-40,40)*s,826,72,WH,900,'center',s);
    const bx=540+T(150,-170),by=820,sw=Math.sin(t*14)*.25*seg(t,t0+1.0,t0+1.3);X.save();X.globalAlpha*=s;X.translate(bx,by);X.rotate(sw);X.beginPath();X.moveTo(-26,18);X.quadraticCurveTo(-26,-30,0,-32);X.quadraticCurveTo(26,-30,26,18);X.closePath();X.fillStyle=WH;X.fill();X.beginPath();X.arc(0,24,8,0,7);X.fill();X.restore()}
  const h=seg(t,t0+1.3,t0+1.7);if(h>0)txt(T('سلسلة جديدة','A new series'),540,1010,48,WH,800,'center',h);
}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);bigCell(540,900,250,1,1,.5,1,.45);bee(300,560,1.4,.3,1,1);bee(780,560,1.4,1.1,1,-1);
  stroked(T('مروحة النحل','Bee fans'),540,380,T(110,96),SP,'center',1,16);rr(390,1180,300,90,45);X.fillStyle=RED;X.fill();txt(T('الجزء ٢','Part 2'),540,1227,52,WH,900,'center',1)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
