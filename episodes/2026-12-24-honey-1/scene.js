/* Episode: كيف النحل يسوي العسل؟ الجزء ١. A worker honeybee makes only about 1/12 teaspoon of honey in her life (Indiana DNR, Maine IPM, UC ANR). Foragers suck up flower nectar, which can be up to ~80% water, and carry it in the honey stomach (crop). They add the enzyme invertase, which splits sucrose into glucose and fructose. Back at the hive they pass the nectar mouth to mouth to house bees, which add more enzymes and deposit it in hexagonal wax cells. It is not honey yet: the last step (fanning off water to ~18% and capping with wax) is Part 2. Sources: NC State University (2013), University of Sussex LASI, MSU Extension, HowStuffWorks. Design time 0..30. */
const BEE='#F5B800',HON='#F2A516',NEC='#9ED8FF',WAX='#E8B84A',PET='#FF8FB8',LEAF='#3FAE6A',ENZ='#7CF0C8';
window.HIGHLIGHT=[['نحلة',BEE],['عمرها',SP],['١٢',SP],['ملعقة',SP],['العسل',HON],['عسل',HON],['رحيق',PET],['الزهور',PET],['٨٠٪',NEC],['ماء',NEC],['معدة',HON],['إنزيمات',ENZ],['السكر',WH],['لسكرين',WH],['للخلية',WAX],['فم',BEE],['شمع',WAX],['سداسية',WAX],['أخيرة',SP],['اشترك',RED]];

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

function S1(t){ // hook 0–4.2: one bee makes only 1/12 teaspoon in her whole life
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;particles('rgba(255,230,150,.5)',120,300,960,1250,8,t,.7);
  bee(540+Math.sin(t*1.7)*160,720+Math.sin(t*3.1)*60,1.9,t,eo(seg(t,0,.4)),Math.cos(t*1.7)>0?1:-1);
  const sp=seg(t,1.5,1.9);if(sp>0){spoon(380,1080,1.2,sp,1);X.save();X.globalAlpha*=sp;arrow(500,1000,395,1060,SP,6,1);X.restore();stroked(T('١/١٢ ملعقة!','1/12 teaspoon!'),720,1240,60,SP,'center',sp,10)}
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(540,420);X.scale(q,q);stroked(T('كيف يصير العسل؟','How is honey made?'),0,0,T(76,66),HON,'center',1,12);X.restore()}
  X.restore()}
function S2(t){ // nectar (up to ~80% water) sucked up into the honey stomach 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  const f=1-seg(t,8.2,8.6);if(f>0){X.save();X.globalAlpha*=f;chip(T('رحيق الزهور','Flower nectar'),PET,1);flower(540,800,1.6,t,eo(seg(t,4.4,4.9)),seg(t,4.8,5.4)*(1-seg(t,7.4,8.2)));
    const land=eo(seg(t,4.9,5.8));bee(lerp(900,600,land),lerp(420,690,land),1.1,t,1,-1);
    const w=seg(t,6.4,6.8);if(w>0){ndrop(250,560,46,NEC,w);stroked(T('٨٠٪ ماء','80% water'),250,700,54,NEC,'center',w,8)}X.restore()}
  const c=seg(t,8.4,8.8);if(c>0){X.save();X.globalAlpha*=c;chip(T('معدة العسل','Honey stomach'),HON,1);bee(540,760,4.2,t,1,1);
    X.save();X.globalAlpha*=.85;X.beginPath();X.ellipse(540,760,90,60,0,0,7);X.fillStyle='rgba(15,25,45,.9)';X.fill();X.beginPath();X.ellipse(540,760+60*(1-seg(t,8.6,10)),80,52*seg(t,8.6,10),0,0,7);vfill(NEC,700,820);X.restore();X.restore();
    txt(T('معدة خاصة للرحيق','A special stomach'),540,1180,48,HON,800,'center',c)}
  X.restore()}
function S3(t){ // enzymes split the sugar into two smaller sugars; back to the hive 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  const m=1-seg(t,14.4,14.8);if(m>0){X.save();X.globalAlpha*=m;chip(T('إنزيمات','Enzymes'),ENZ,1);
    const sp=eio(seg(t,12.6,13.6));molecule(540,780,1,sp,t,eo(seg(t,10.6,11.0)));
    for(let i=0;i<10;i++){const an=i/10*6.283+t*1.5;const r=lerp(320,90,seg(t,10.8,12.6));X.save();X.globalAlpha*=seg(t,10.7,11.1)*(1-sp*.8);X.beginPath();X.arc(540+Math.cos(an)*r,780+Math.sin(an)*r,12,0,7);X.fillStyle=ENZ;X.shadowColor=ENZ;X.shadowBlur=12;X.fill();X.restore()}
    txt(T('سكر','Sucrose'),540,1000,48,WH,900,'center',1-sp);if(sp>.5){txt(T('جلوكوز','Glucose'),320,1000,44,WH,800,'center',sp);txt(T('فركتوز','Fructose'),760,1000,44,'#FFE7A0',800,'center',sp)}X.restore()}
  const h=seg(t,14.6,15.0);if(h>0){X.save();X.globalAlpha*=h;chip(T('للخلية','To the hive'),WAX,1);
    X.save();X.translate(760,820);rr(-150,-200,300,380,140);vfill('#C98A2E',-200,180);for(let i=0;i<5;i++){X.strokeStyle=shade('#C98A2E',-.3);X.lineWidth=6;X.beginPath();X.moveTo(-140,-140+i*70);X.lineTo(140,-140+i*70);X.stroke()}X.beginPath();X.ellipse(0,120,40,26,0,0,7);X.fillStyle='#2A1E10';X.fill();X.restore();
    const k=eo(seg(t,14.7,16.6));bee(lerp(200,700,k),lerp(600,930,k)+Math.sin(t*6)*20,1.1,t,1,1);X.restore()}
  X.restore()}
function S4(t){ // mouth to mouth to a house bee, more enzymes, into a hexagonal wax cell 16.8–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  const p=1-seg(t,20.6,21.0);if(p>0){X.save();X.globalAlpha*=p;chip(T('من فم لفم','Mouth to mouth'),BEE,1);bee(360,780,2,t,1,1);bee(720,780,2,t,1,-1);
    const k=seg(t,17.2,18.6);ndrop(lerp(470,610,k),770,18,NEC,1);
    const e=seg(t,18.8,19.2);if(e>0){particles(ENZ,420,640,660,900,10,t,e);txt(T('إنزيمات أكثر','More enzymes'),540,1120,48,ENZ,800,'center',e)}X.restore()}
  const c=seg(t,20.8,21.2);if(c>0){X.save();X.globalAlpha*=c;chip(T('عين شمع سداسية','A hexagonal wax cell'),WAX,1);comb(540,800,80,1,(r,cc)=>(r===0&&cc===0)?seg(t,21.4,22.4):((r+cc)%3===0?.8:0));
    const k=eo(seg(t,21.0,21.6));bee(lerp(300,470,k),lerp(560,720,k),1.1,t,1,1);X.restore()}
  X.restore()}
function S5(t){ // still not honey: one last step. What is it? 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  X.save();hex(540,800,260);vfill(WAX,540,1060);X.lineWidth=14;X.strokeStyle=shade(WAX,-.35);X.stroke();hex(540,800,210);X.fillStyle=shade(WAX,-.5);X.fill();hex(540,830,200);X.save();X.clip();X.fillStyle=NEC;X.globalAlpha*=.85;X.beginPath();X.moveTo(300,800+Math.sin(t*4)*10);for(let x=300;x<=780;x+=20)X.lineTo(x,800+Math.sin(t*4+x/40)*12);X.lineTo(780,1100);X.lineTo(300,1100);X.fill();X.restore();X.restore();
  const n=seg(t,23.3,23.7);if(n>0){stroked(T('مو عسل!','Not honey!'),540,420,96,RED,'center',n*(1-seg(t,24.8,25.0)),12);txt(T('سايل ومليان ماء','Runny and watery'),540,1180,46,NEC,800,'center',n)}
  const q=back(seg(t,25.0,25.4));if(q>0){X.save();X.translate(540,420);X.scale(q,q);stroked(T('الخطوة الأخيرة؟','The last step?'),0,0,T(84,72),SP,'center',1,12);X.restore()}
  X.restore()}
function S6(t){ // part 2 tomorrow + subscribe 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;bee(540+Math.sin(t*2)*120,1220+Math.sin(t*5)*16,1,t,1,Math.cos(t*2)>0?1:-1);endCard(t,27.0,HON);X.restore()}
function endCard(t,t0,col){ // series end card: part 2 tomorrow + subscribe
  const p=back(seg(t,t0,t0+.4));if(p>0){X.save();X.translate(540,560);X.scale(p,p);stroked(T('الجزء ٢ بكرة','Part 2 tomorrow'),0,0,T(92,80),col,'center',1,12);X.restore()}
  const s=back(seg(t,t0+.6,t0+1.0));if(s>0){X.save();X.translate(540,820);X.scale(s,s);const lab=T('اشترك','Subscribe');X.font='900 72px Cairo';const w=X.measureText(lab).width+200;
    rr(-w/2,-70,w,140,70);X.fillStyle='#FF0033';X.fill();X.restore();txt(lab,540+T(-40,40)*s,826,72,WH,900,'center',s);
    const bx=540+T(150,-170),by=820,sw=Math.sin(t*14)*.25*seg(t,t0+1.0,t0+1.3);X.save();X.globalAlpha*=s;X.translate(bx,by);X.rotate(sw);X.beginPath();X.moveTo(-26,18);X.quadraticCurveTo(-26,-30,0,-32);X.quadraticCurveTo(26,-30,26,18);X.closePath();X.fillStyle=WH;X.fill();X.beginPath();X.arc(0,24,8,0,7);X.fill();X.restore()}
  const h=seg(t,t0+1.3,t0+1.7);if(h>0)txt(T('عشان ما يفوتك','So you don\'t miss it'),540,1010,48,WH,800,'center',h);
}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);comb(540,880,90,.55);bee(540,820,2.6,.3,1,1);
  stroked(T('مصنع صغير','Tiny factory'),540,380,T(110,96),SP,'center',1,16);rr(390,1160,300,90,45);X.fillStyle=RED;X.fill();txt(T('الجزء ١','Part 1'),540,1207,52,WH,900,'center',1)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
