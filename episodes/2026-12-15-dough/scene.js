/* Episode: ليش ينتفخ العجين؟ (yeast are living single-celled fungi, billions per spoon, dormant until warm water; they ferment sugars from the flour and release carbon dioxide; gluten forms a stretchy network that traps the gas like balloons; in the oven the gas expands more and leaves the holes in bread). Design time 0..30. */
const DOUGH='#F3D6A4',YEAST='#C9A24A',CO2='#BFE6FF',GLU='#E8C27A',BREAD='#C8742E',BOWL='#5B7FB5',SUG='#FFFFFF',OVEN='#3B4A66';
window.HIGHLIGHT=[['عجينك',DOUGH],['العجين',DOUGH],['الضعف',SP],['منفاخ',MU],['الخميرة',YEAST],['حية',D],['مليارات',SP],['دافية',RED],['السكر',SUG],['الطحين',DOUGH],['غاز',CO2],['الكربون',CO2],['النفس',CO2],['مطاطية',GLU],['الغلوتين',GLU],['الفقاعات',CO2],['البالونات',CO2],['الفرن',RED],['الفتحات',SP],['خبزك',BREAD],['بأنفاس',CO2],
 ['dough',DOUGH],['doubles',SP],['pump',MU],['Yeast',YEAST],['yeast',YEAST],['living',D],['billions',SP],['warm',RED],['sugar',SUG],['flour',DOUGH],['gas',CO2],['dioxide',CO2],['breathe',CO2],['breath',CO2],['stretchy',GLU],['gluten',GLU],['bubbles',CO2],['balloons',CO2],['oven',RED],['holes',SP],['bread',BREAD]];

function bowl(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);groundShadow(0,150,260,1);X.beginPath();X.moveTo(-260,-20);X.lineTo(260,-20);X.quadraticCurveTo(230,150,0,150);X.quadraticCurveTo(-230,150,-260,-20);X.closePath();vfill(BOWL,-20,150);shine(-150,30,60,12,1);X.restore()}
function doughBall(x,y,r,t,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.ellipse(x,y,r*1.2,r,0,Math.PI,0);X.lineTo(x+r*1.2,y);X.closePath();vfill(DOUGH,y-r,y);X.fillStyle='rgba(200,160,100,.35)';for(let i=0;i<8;i++){X.beginPath();X.arc(x-r*.8+rnd(i+2)*r*1.6,y-r*.15-rnd(i+7)*r*.6,4+rnd(i)*5,0,7);X.fill()}X.restore()}
function yeastCell(x,y,s,t,awake,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x+Math.sin(t*6)*4*awake,y);X.rotate(Math.sin(t*3+x)*.2*awake);X.scale(s,s);X.beginPath();X.ellipse(0,0,40,30,0,0,7);rfill(YEAST,0,0,40);X.beginPath();X.ellipse(30,-20,14,11,0,0,7);rfill(YEAST,30,-20,14);
  if(awake<.5){txt('z',30,-50,30,WH,900,'center',1-awake*2)}else{X.fillStyle='#0B1020';X.beginPath();X.arc(-10,-4,4,0,7);X.arc(10,-4,4,0,7);X.fill()}X.restore()}
function bubble(x,y,r,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,r,0,7);X.fillStyle='rgba(191,230,255,.25)';X.fill();X.strokeStyle=CO2;X.lineWidth=3;X.stroke();X.beginPath();X.arc(x-r*.35,y-r*.35,r*.2,0,7);X.fillStyle='rgba(255,255,255,.6)';X.fill();X.restore()}
function loaf(x,y,s,a=1,cut=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);groundShadow(0,110,260,1);X.beginPath();X.moveTo(-240,100);X.bezierCurveTo(-260,-120,260,-120,240,100);X.closePath();vfill(BREAD,-100,100);
  X.strokeStyle=shade(BREAD,-.3);X.lineWidth=6;for(let i=-1;i<=1;i++){X.beginPath();X.moveTo(i*90-30,-50);X.lineTo(i*90+30,-10);X.stroke()}
  if(cut>0){X.save();X.globalAlpha*=cut;X.beginPath();X.ellipse(0,40,200,60,0,0,7);X.fillStyle='#F6E3C2';X.fill();X.fillStyle='#E2C08E';for(let i=0;i<16;i++){X.beginPath();X.ellipse(-170+rnd(i+1)*340,40+(rnd(i+9)-.5)*80,6+rnd(i)*12,4+rnd(i+3)*8,0,0,7);X.fill()}X.restore()}X.restore()}

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  const g=eio(seg(t,0,2.8));bowl(540,980,1.2,1);doughBall(540,955,lerp(140,240,g),t,1);
  const p=seg(t,1.5,1.9);if(p>0){X.save();X.globalAlpha*=p;X.translate(T(840,240),560);X.beginPath();X.rect(-30,-90,60,130);vfill('#8A97AB',-90,40);X.beginPath();X.rect(-50,-110,100,24);X.fillStyle='#5B6B85';X.fill();X.strokeStyle=RED;X.lineWidth=12;X.lineCap='round';X.beginPath();X.moveTo(-80,-120);X.lineTo(80,60);X.moveTo(80,-120);X.lineTo(-80,60);X.stroke();X.restore();txt(T('×٢','×2'),T(240,840),560,90,SP,900,'center',p)}
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(540,500);X.scale(q*(1+.06*Math.sin(t*8)),q);stroked('?',0,0,150,SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // yeast: tiny living things, billions per spoon, asleep until warm water 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • الخميرة','1 • Yeast'),YEAST,1);
  X.save();X.translate(T(780,300),1120);X.rotate(T(-.3,.3));X.beginPath();X.rect(-14,-60,28,200);vfill('#C9D3E2',-60,140);X.beginPath();X.ellipse(0,-90,70,50,0,0,7);vfill('#C9D3E2',-140,-40);X.fillStyle=YEAST;for(let i=0;i<30;i++){X.beginPath();X.arc(-50+rnd(i+1)*100,-110+rnd(i+5)*40,5,0,7);X.fill()}X.restore();
  const z=eo(seg(t,4.6,5.4));if(z>0){X.save();X.globalAlpha*=z;X.beginPath();X.arc(540,700,250,0,7);X.fillStyle='rgba(10,20,40,.85)';X.fill();X.strokeStyle=WH;X.lineWidth=6;X.stroke();X.clip();
    const aw=seg(t,8.6,9.4);for(let i=0;i<9;i++)yeastCell(400+(i%3)*140,560+Math.floor(i/3)*140,.9,t,aw,1);X.restore();txt(T('مليارات!','Billions!'),540,1000,56,SP,900,'center',seg(t,6.4,6.8))}
  const w=seg(t,8.4,8.8);if(w>0){for(let i=0;i<6;i++){const f=(t*1.2+i/6)%1;X.save();X.globalAlpha*=w*(1-f);X.beginPath();X.arc(T(300,780)+(i-3)*20,lerp(1040,1240,f),10,0,7);X.fillStyle='#FF8A6B';X.fill();X.restore()}txt(T('موية دافية','Warm water'),T(300,780),1000,40,RED,900,'center',w)}
  X.restore()}
function S3(t){ // they eat sugar and release CO2, like we breathe out 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • تاكل وتتنفس','2 • Eat & breathe'),CO2,1);
  yeastCell(540,800,3.2,t,1,1);
  const e=seg(t,10.6,12.4);for(let i=0;i<4;i++){const f=Math.min(1,e*1.3-i*.15);if(f<=0)continue;X.save();X.globalAlpha*=1-Math.max(0,f-.9)*10;X.beginPath();X.rect(lerp(T(940,140),540,f)-18,620+i*60-18,36,36);vfill(SUG,600+i*60,640+i*60);X.restore()}
  if(e>0)txt(T('سكر','Sugar'),T(900,180),560,42,SUG,900,'center',e);
  const b=seg(t,12.6,13.0);if(b>0){for(let i=0;i<8;i++){const f=(t*.6+i/8)%1;bubble(540+T(160,-160)+Math.sin(f*6+i)*40+T(f*200,-f*200),800-f*360,14+f*26,b*(1-f*.5))}txt('CO2',T(820,260),460,52,CO2,900,'center',b)}
  const br=seg(t,14.6,15.0);if(br>0)txt(T('مثل نفَسك!','Like your breath!'),540,1180,56,CO2,900,'center',br);
  X.restore()}
function S4(t){ // gluten: stretchy net traps bubbles like balloons 17.0–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • الغلوتين','3 • Gluten'),GLU,1);
  const g=eio(seg(t,18.8,22.4));X.save();X.beginPath();X.arc(540,800,330,0,7);X.fillStyle='rgba(243,214,164,.25)';X.fill();X.clip();
  X.strokeStyle=GLU;X.lineWidth=6;for(let i=-6;i<=6;i++){X.beginPath();for(let k=0;k<=20;k++){const yy=470+k*33,xx=540+i*60*(1+g*.25)+Math.sin(k*.6+i)*16;k?X.lineTo(xx,yy):X.moveTo(xx,yy)}X.stroke()}
  for(let i=0;i<10;i++){const bx=400+(i%4)*95+(Math.floor(i/4)%2)*40,by=640+Math.floor(i/4)*110;bubble(bx,by,lerp(10,40,g)*(.7+rnd(i)*.5),seg(t,17.2,17.6))}X.restore();
  X.save();X.strokeStyle=GLU;X.lineWidth=8;X.beginPath();X.arc(540,800,330,0,7);X.stroke();X.restore();
  const b=seg(t,20.8,21.2);if(b>0)stroked(T('مثل البالونات!','Like balloons!'),540,1210,66,CO2,'center',b,10);
  X.restore()}
function S5(t){ // in the oven bubbles grow more, become the holes in bread 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • الفرن','4 • The oven'),RED,1);
  X.save();X.beginPath();X.rect(170,440,740,560);vfill(OVEN,440,1000);X.beginPath();X.rect(210,480,660,480);X.fillStyle='#1B1208';X.fill();X.restore();glow(540,900,300,'rgba(255,140,40,.6)',.7+.3*Math.sin(t*5));
  const r=eio(seg(t,23.2,24.8));loaf(540,840,lerp(.8,1.15,r),1,0);
  const c=seg(t,25.0,25.6);if(c>0){loaf(540,1180,.75,c,1);txt(T('الفتحات = فقاعات!','Holes = bubbles!'),540,1290,44,SP,900,'center',c)}
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);loaf(540,880,1.2,1,0);for(let i=0;i<5;i++){const f=(t*.4+i/5)%1;bubble(440+i*50,760-f*260,10+f*14,1-f)}
  stroked(T('أنفاس الخميرة!','Yeast breath!'),540,480,T(84,84),YEAST,'center',seg(t,27.1,27.5),12);
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1210);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1212,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);bowl(540,1000,1.2,1);doughBall(540,975,240,1,1);for(let i=0;i<4;i++)bubble(470+i*45,760-i*40,16+i*4,1);stroked(T('مين نفخه؟','Who puffed it?'),540,420,T(120,100),SP,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
