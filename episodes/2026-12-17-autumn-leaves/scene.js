/* Episode: لماذا تصفرّ أوراق الشجر؟ (USDA Forest Service "Science of Fall Colors", Harvard Forest: green chlorophyll makes the tree's food from sunlight and masks the yellow/orange carotenoids that are in the leaf all season; as nights lengthen in autumn the tree stops making chlorophyll and it breaks down, revealing yellow and orange; reds (anthocyanins) are mostly made new in autumn from sugars trapped in the leaf, favoured by sunny days and cool nights). Design time 0..30. */
const GRN='#3FAE4A',YEL='#F5C518',ORG='#F28C28',RD='#D7263D',SUN='#FFD23F',SKY='#6FB7E8',BARK='#6B4428',SUG='#F4F7FB';
window.HIGHLIGHT=[['أخضر',GRN],['الأخضر',GRN],['خضراء',GRN],['ثلاث',SP],['كلوروفيل',GRN],['الشمس',SUN],['شمس',SUN],['أصفر',YEL],['الأصفر',YEL],['وبرتقالي',ORG],['الليالي',SKY],['الخريف',ORG],['يتكسر',RED],['والأحمر',RD],['السكر',SUG],['يكشفها',YEL],
 ['green',GRN],['3',SP],['chlorophyll',GRN],['sunlight',SUN],['sunny',SUN],['yellow',YEL],['orange',ORG],['nights',SKY],['autumn',ORG],['breaks',RED],['red',RD],['sugar',SUG],['reveals',YEL]];

function leafPath(){X.beginPath();X.moveTo(0,-260);X.bezierCurveTo(190,-170,200,120,0,260);X.bezierCurveTo(-200,120,-190,-170,0,-260);X.closePath()}
function leaf(x,y,s,rot,col,a=1,veins=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(rot);X.scale(s,s);
  leafPath();vfill(col,-260,260);
  if(veins){X.strokeStyle='rgba(255,255,255,.35)';X.lineWidth=7;X.lineCap='round';X.beginPath();X.moveTo(0,-240);X.lineTo(0,330);X.stroke();X.lineWidth=4;
    for(let i=0;i<5;i++){const yy=-150+i*80;X.beginPath();X.moveTo(0,yy+30);X.quadraticCurveTo(70,yy,120-i*8,yy-30);X.moveTo(0,yy+30);X.quadraticCurveTo(-70,yy,-120+i*8,yy-30);X.stroke()}}
  shine(-60,-110,24,70,1);X.restore()}
// pigment dots inside a leaf (local coords of leaf scale 1)
function dots(x,y,s,col,n,t,a,seed=0,r=13){if(a<=0)return;X.save();X.translate(x,y);X.scale(s,s);leafPath();X.clip();
  for(let i=0;i<n;i++){const px=(rnd(i+seed)-.5)*340+Math.sin(t*2+i)*4,py=(rnd(i+seed+50)-.5)*500+Math.cos(t*2+i)*4;X.save();X.globalAlpha*=a;X.beginPath();X.arc(px,py,r,0,7);rfill(col,px,py,r);X.restore()}X.restore()}
function sunIcon(x,y,r,t,a){if(a<=0)return;glow(x,y,r*3,'rgba(255,210,63,.5)',a);X.save();X.globalAlpha*=a;X.strokeStyle=SUN;X.lineWidth=8;X.lineCap='round';for(let i=0;i<10;i++){const an=i/10*6.283+t*.3;X.beginPath();X.moveTo(x+Math.cos(an)*r*1.3,y+Math.sin(an)*r*1.3);X.lineTo(x+Math.cos(an)*r*1.7,y+Math.sin(an)*r*1.7);X.stroke()}
  X.beginPath();X.arc(x,y,r,0,7);rfill(SUN,x,y,r);X.restore()}
function moonIcon(x,y,r,a){if(a<=0)return;X.save();X.globalAlpha*=a;glow(x,y,r*2.4,'rgba(200,220,255,.35)',1);X.beginPath();X.arc(x,y,r,0,7);rfill('#E6ECF7',x,y,r);X.globalCompositeOperation='destination-out';X.beginPath();X.arc(x+r*.45,y-r*.2,r*.85,0,7);X.fill();X.restore()}
function sugar(x,y,s,a){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);rr(-30,-30,60,60,8);vfill(SUG,-30,30);X.strokeStyle='rgba(150,170,200,.6)';X.lineWidth=3;X.stroke();shine(-10,-12,8,12,1);X.restore()}
function mixCol(a,b,k){const p=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];const A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(lerp(v,B[i],cl(k))).toString(16).padStart(2,'0')).join('')}

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  particles('dust',90,260,990,1300,20,t,.6);
  const s=eo(seg(t,0,.6));leaf(540,780,1.25*s,Math.sin(t*1.5)*.06,GRN,s);
  [[GRN,250],[YEL,540],[ORG,830]].forEach(([c,x],i)=>{const k=back(seg(t,1.6+i*.25,2.0+i*.25));if(k>0){X.save();X.translate(x,1180);X.scale(k,k);X.beginPath();X.arc(0,0,70,0,7);rfill(c,0,0,70);X.restore()}});
  const q=back(seg(t,1.6,2.0));if(q>0){X.save();X.translate(540,440);X.scale(q,q);stroked(T('٣ ألوان!','3 colours!'),0,0,84,SP,'center',1,12);X.restore()}
  const w=seg(t,2.9,3.3);if(w>0){X.save();X.globalAlpha*=w;[540,830].forEach(x=>{X.beginPath();X.arc(x,1180,72,0,7);X.fillStyle='rgba(10,18,36,.75)';X.fill();txt('?',x,1182,70,WH,900,'center',1)});X.restore()}
  X.restore()}
function S2(t){ // chlorophyll makes food from sunlight and covers everything 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('كلوروفيل','Chlorophyll'),GRN,1);
  leaf(600,860,1.1,.12,mixCol(GRN,'#2E7D3A',seg(t,8.4,9.6)),1);
  dots(600,860,1.1,'#2E9E3E',Math.floor(lerp(6,90,seg(t,4.4,9.8))),t,1,3,15);
  const r=seg(t,6.4,6.9);sunIcon(220,520,60,t,r);
  if(r>0){for(let i=0;i<4;i++){const f=(t*.8+i/4)%1;X.save();X.globalAlpha*=r*(1-f);X.strokeStyle=SUN;X.lineWidth=6;X.setLineDash([18,14]);X.beginPath();X.moveTo(260+i*20,580+i*10);X.lineTo(lerp(260,520,f)+i*30,lerp(580,780,f)+i*20);X.stroke();X.restore()}
    for(let i=0;i<4;i++){const f=(t*.5+i/4)%1;sugar(560+i*60,lerp(900,1150,f),.6,r*Math.sin(f*Math.PI))}}
  const l=seg(t,8.6,9.0);if(l>0)stroked(T('يغطي الكل','Covers everything'),540,1270,56,GRN,'center',l,9);
  X.restore()}
function S3(t){ // yellow and orange hide underneath all summer 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('مخبّى طول الصيف','Hidden all summer'),YEL,1);
  leaf(540,840,1.2,0,'#E9B54A',1);dots(540,840,1.2,YEL,30,t,1,11,14);dots(540,840,1.2,ORG,22,t,1,31,14);
  // green layer sliding away like a curtain
  const k=eio(seg(t,10.8,12.4)),sl=k*.55;
  X.save();X.translate(540,840);X.scale(1.2,1.2);leafPath();X.clip();X.translate(sl*-420,0);leafPath();X.clip();leafPath();vfill(GRN,-260,260);for(let i=0;i<40;i++){const px=(rnd(i+3)-.5)*340,py=(rnd(i+53)-.5)*500;X.beginPath();X.arc(px,py,15,0,7);rfill('#2E9E3E',px,py,15)}X.restore();
  const m=seg(t,12.6,13.0);if(m>0){X.save();X.globalAlpha*=m;X.strokeStyle=WH;X.lineWidth=5;X.setLineDash([10,10]);X.beginPath();X.arc(700,840,110,0,7);X.stroke();X.restore();stroked(T('كانت هنا!','Always here!'),760,640,54,YEL,'center',m,9)}
  const sm=seg(t,14.6,15.0);if(sm>0){sunIcon(840,1150,46,t,sm);txt(T('صيف','Summer'),840,1260,40,SUN,800,'center',sm)}
  X.restore()}
function S4(t){ // longer nights: the tree stops making green and it breaks down 16.8–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخريف','Autumn'),ORG,1);
  // day/night bar: night grows
  const n=eio(seg(t,17.0,18.8));const nx=lerp(540,330,n);X.save();rr(150,450,780,70,35);X.clip();X.fillStyle=SKY;X.fillRect(150,450,780,70);X.fillStyle='#1B2547';X.fillRect(nx+0,450,930-nx,70);X.restore();
  sunIcon(lerp(345,240,n),485,24,t,1);moonIcon(lerp(735,630,n)+120,485,24,1);txt(T('ليل أطول','Longer nights'),lerp(735,630,n),560,38,'#C9D6F2',800,'center',seg(t,17.6,18.0));
  const g=seg(t,19.0,22.0);leaf(540,920,1.05,-.1,mixCol(GRN,YEL,g),1);
  dots(540,920,1.05,'#2E9E3E',Math.floor(lerp(60,0,g)),t,1,3,15);dots(540,920,1.05,ORG,18,t,g,31,13);
  const x=seg(t,18.9,19.3)*(1-seg(t,20.6,21.0));if(x>0)stroked(T('وقف الأخضر ✗','Green stops ✗'),540,1270,54,RED,'center',x,9);
  const y=seg(t,20.9,21.3);if(y>0){glow(540,920,320,'rgba(245,197,24,.35)',y);stroked(T('ظهر الأصفر!','Yellow appears!'),540,1270,56,YEL,'center',y,9)}
  X.restore()}
function S5(t){ // red is made new from trapped sugar, sunny days + cold nights 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الأحمر جديد','Red is new'),RD,1);
  const k=seg(t,23.6,25.6);leaf(540,860,1.05,.08,mixCol(ORG,RD,k),1);dots(540,860,1.05,'#B0122C',Math.floor(lerp(0,60,k)),t,1,61,14);
  for(let i=0;i<5;i++){const f=seg(t,23.2+i*.3,24.4+i*.3);if(f>0&&f<1)sugar(lerp(180+i*30,520,f),lerp(560+i*40,860,f),.7,1-f*.6)}
  const s=seg(t,25.0,25.4);sunIcon(220,1180,44,t,s);moonIcon(860,1180,46,s);
  if(s>0){txt('+',540,1185,80,WH,900,'center',s);txt(T('نهار مشمس','Sunny day'),220,1280,36,SUN,800,'center',s);txt(T('ليل بارد','Cold night'),860,1280,36,'#C9D6F2',800,'center',s)}
  X.restore()}
function S6(t){ // payoff: autumn reveals 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  const cols=[YEL,ORG,RD,YEL,ORG,RD,YEL,ORG];
  for(let i=0;i<8;i++){const f=((t-26.8)*.18+rnd(i+5))%1;const x=150+rnd(i+1)*780+Math.sin(t*1.6+i)*50,y=lerp(380,1180,f);leaf(x,y,.28,Math.sin(t*2+i)*.8,cols[i],.95,0)}
  stroked(T('الخريف يكشفها!','Autumn reveals it!'),540,640,T(84,72),YEL,'center',seg(t,27.1,27.5),12);
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1270);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1272,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);
  X.save();X.translate(540,900);X.scale(1.3,1.3);leafPath();X.clip();X.fillStyle=YEL;X.fillRect(-300,-300,600,600);X.fillStyle=GRN;X.fillRect(-300,-300,300,600);X.restore();
  dots(540,900,1.3,ORG,20,1,1,31,14);
  stroked(T('سر الخريف!','Autumn\'s secret!'),540,380,T(110,90),YEL,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
