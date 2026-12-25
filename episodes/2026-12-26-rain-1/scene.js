/* Episode: كيف الغيم يسوي مطر؟ الجزء ١. One typical raindrop (~2 mm) holds about a million cloud droplets. The Sun warms the sea; water evaporates into invisible vapour that rises and cools. Vapour needs a surface to condense on: tiny condensation nuclei such as dust or sea-salt particles. Each cloud droplet is about 0.02 mm (20 µm) across, light enough to stay aloft. Cliffhanger: how do they become heavy raindrops (collision–coalescence, Part 2). Sources: Penn State METEO 300 'Cloud Physics'; University of Hawaii 'Precipitation processes'; LibreTexts 7.02 'Cloud Droplets'; USGS Water Science School 'Raindrops are different sizes'. Design time 0..30. */
const SEA='#2F6FB5',VAP='rgba(200,230,255,.55)',DRP='#7CC8FF',CLD='#DCE5F0',DUST='#C9A16B',SALT='#F4F7FB',SUNC='#FFD23F';
window.HIGHLIGHT=[['مطر',DRP],['مليون',SP],['سحاب',CLD],['الشمس',SUNC],['البحر',SEA],['بخار',VAP],['يبرد',DRP],['غبار',DUST],['ملح',SALT],['قطرة',DRP],['٠٫٠٢',SP],['ملم',SP],['تطفو',SP],['ثقيلة',RED],['اشترك',RED]];

function rdrop(x,y,r,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.moveTo(x,y-r*1.6);X.bezierCurveTo(x+r,y-r*.4,x+r,y+r,x,y+r);X.bezierCurveTo(x-r,y+r,x-r,y-r*.4,x,y-r*1.6);rfill(DRP,x-r*.3,y-r*.2,r*1.3);X.restore();shine(x-r*.3,y-r*.3,r*.2,r*.35,a)}
function sea(t,a=1,y0=1120){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.moveTo(90,y0);for(let x=90;x<=990;x+=20)X.lineTo(x,y0+Math.sin(x/60+t*2)*12);X.lineTo(990,1300);X.lineTo(90,1300);X.closePath();vfill(SEA,y0,1300);X.restore()}
function sun(x,y,r,t,a=1){if(a<=0)return;glow(x,y,r*2.4,'rgba(255,210,63,.5)',a);X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,r,0,7);rfill(SUNC,x-r*.3,y-r*.3,r);X.restore()}
function cloud(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);[[0,0,110],[-120,30,80],[120,30,86],[-60,-40,80],[70,-50,86]].forEach(c=>{X.beginPath();X.arc(c[0],c[1],c[2],0,7);rfill(CLD,c[0]-30,c[1]-30,c[2])});X.restore()}
function vapour(x0,y0,x1,y1,n,t,a=1,rise=0){if(a<=0)return;X.save();X.globalAlpha*=a;for(let i=0;i<n;i++){let x=x0+rnd(i)*(x1-x0)+Math.sin(t*2+i)*14;let y=y1-((rnd(i+7)*(y1-y0)+t*rise*120)%(y1-y0));X.beginPath();X.arc(x,y,5,0,7);X.fillStyle=VAP;X.fill()}X.restore()}

function S1(t){ // hook 0–4.2: one raindrop holds a million cloud droplets
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  const f=eo(seg(t,0,.8));const z=eio(seg(t,1.5,2.4));
  if(z<1)rdrop(540,lerp(380,800,f),lerp(70,220,z),1-z);
  if(z>0){X.save();X.globalAlpha*=z;X.beginPath();X.moveTo(540,800-352);X.bezierCurveTo(760,712,760,1020,540,1020);X.bezierCurveTo(320,1020,320,712,540,448);X.save();X.clip();
    for(let i=0;i<500;i++){const x=320+rnd(i)*440,y=440+rnd(i+3)*590;X.beginPath();X.arc(x+Math.sin(t*3+i)*3,y,5,0,7);X.fillStyle=i%3?DRP:'#B8E2FF';X.fill()}X.restore();X.strokeStyle=DRP;X.lineWidth=6;X.stroke();X.restore();
    stroked(T('مليون قطرة!','A million droplets!'),540,1230,70,SP,'center',seg(t,1.9,2.3)*(1-seg(t,2.8,3.0)),10)}
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(540,1230);X.scale(q,q);stroked(T('كيف؟','How?'),0,0,110,SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // the Sun warms the sea; invisible vapour rises and cools 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  sun(800,460,90,t,eo(seg(t,4.4,4.8)));sea(t,1);
  const h=seg(t,4.6,5.2);if(h>0)for(let i=0;i<4;i++){const k=(t*.8+i/4)%1;X.save();X.globalAlpha*=h*(1-k)*.6;X.strokeStyle=SUNC;X.lineWidth=5;X.setLineDash([12,10]);X.beginPath();X.moveTo(760-i*30,540);X.lineTo(500-i*90+k*40,1100);X.stroke();X.restore()}
  vapour(150,500,930,1110,60,t,seg(t,6.4,7.0),1);
  if(seg(t,6.6,7.0)>0)txt(T('بخار ما تشوفه','Invisible vapour'),400,1000,46,WH,800,'center',seg(t,6.6,7.0)*(1-seg(t,8.2,8.4)));
  const c=seg(t,8.4,8.8);if(c>0){X.save();X.globalAlpha*=c*.6;const g=X.createLinearGradient(0,300,0,700);g.addColorStop(0,'rgba(124,200,255,.55)');g.addColorStop(1,'rgba(124,200,255,0)');X.fillStyle=g;X.fillRect(90,300,900,400);X.restore();
    txt(T('فوق: الجو يبرد','Up high it cools'),400,420,50,DRP,900,'center',c)}
  X.restore()}
function S3(t){ // vapour needs something to hold onto: a speck of dust or salt; it sticks and becomes a droplet 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('تكبير ×١٠٠٠٠','Zoom ×10,000'),DRP,1);
  const st=seg(t,14.6,16.0);
  for(let i=0;i<34;i++){const an=rnd(i)*6.283,r0=200+rnd(i+4)*260;const ax=540+Math.cos(an+t*.3)*r0,ay=800+Math.sin(an+t*.3)*r0*.9;const tx=540+Math.cos(an)*lerp(40,130,rnd(i+9)),ty=800+Math.sin(an)*lerp(40,130,rnd(i+9));
    const x=lerp(ax,tx,st),y=lerp(ay,ty,st);X.save();X.globalAlpha*=seg(t,10.6,11.0);X.beginPath();X.arc(x,y,9,0,7);rfill('#BFE4FF',x-3,y-3,9);X.restore()}
  const d=back(seg(t,12.6,13.0));if(d>0){X.save();X.translate(540,800);X.scale(d,d);X.rotate(.3);X.beginPath();X.moveTo(-36,-20);X.lineTo(10,-40);X.lineTo(40,-6);X.lineTo(20,34);X.lineTo(-30,28);X.closePath();rfill(DUST,-10,-10,44);X.restore();
    if(st<.3){txt(T('غبار','Dust'),400,1150,48,DUST,900,'center',d);txt(T('أو ملح','or salt'),680,1150,48,SALT,900,'center',d)}}
  if(st>0){X.save();X.globalAlpha*=st*.85;X.beginPath();X.arc(540,800,lerp(60,160,st),0,7);rfill(DRP,500,760,160);X.restore();shine(490,740,30,16,st);if(seg(t,15.6,16.0)>0)stroked(T('قطرة!','A droplet!'),540,1190,64,DRP,'center',seg(t,15.6,16.0),10)}
  if(seg(t,10.8,11.2)>0&&t<12.6)txt(T('البخار يحتاج شي يمسكه','Vapour needs something to grab'),540,430,46,WH,800,'center',seg(t,10.8,11.2));
  X.restore()}
function S4(t){ // tiny: 0.02 mm; light enough to float 16.8–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  const r=seg(t,17.0,17.4);if(r>0&&t<20.8){X.save();X.globalAlpha*=r;rr(160,880,760,70,10);vfill('#E9D9A8',880,950);for(let i=0;i<=10;i++){const x=180+i*72;X.fillStyle='#5A4A2A';X.fillRect(x,880,4,i%5?26:44)}X.restore();txt(T('١ ملم','1 mm'),540,1010,44,WH,800,'center',r);
    glow(182,850,40,'rgba(124,200,255,.8)',r);X.save();X.globalAlpha*=r;X.beginPath();X.arc(182,850,4,0,7);X.fillStyle='#E8F6FF';X.fill();X.strokeStyle=SP;X.lineWidth=3;X.beginPath();X.arc(182,850,26,0,7);X.stroke();X.restore();arrow(300,700,195,830,SP,6,seg(t,19.0,19.4));txt(T('قطرة الغيم','Cloud droplet'),360,670,44,DRP,800,'center',seg(t,19.0,19.4))}
  if(seg(t,18.9,19.3)>0&&t<20.8)stroked(T('٠٫٠٢ ملم بس!','Only 0.02 mm!'),540,460,80,SP,'center',seg(t,18.9,19.3),12);
  const f=seg(t,20.8,21.2);if(f>0){for(let i=0;i<20;i++){const x=150+rnd(i)*780,y=500+rnd(i+5)*650+Math.sin(t*1.5+i)*20;X.save();X.globalAlpha*=f;X.beginPath();X.arc(x,y,8,0,7);rfill(DRP,x-2,y-2,8);X.restore()}
    for(let i=0;i<5;i++){const k=(t*.6+i/5)%1;arrow(200+i*170,1200-k*40,200+i*170,1120-k*200,'rgba(255,255,255,.6)',6,f*(1-k))}stroked(T('تطفو!','They float!'),540,420,90,SP,'center',f,12)}
  X.restore()}
function S5(t){ // so how does it become a heavy raindrop that falls on your head? 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  cloud(540,640,1.2,1);for(let i=0;i<40;i++){const x=360+rnd(i)*360,y=590+rnd(i+3)*110;X.save();X.globalAlpha*=.5;X.beginPath();X.arc(x+Math.sin(t*2+i)*4,y,4,0,7);X.fillStyle=DRP;X.fill();X.restore()}
  const q=seg(t,23.3,24.6);rdrop(540,lerp(700,1080,eio(q)),lerp(14,60,q),seg(t,23.3,23.5));
  if(seg(t,24.6,24.9)>0){X.save();X.globalAlpha*=seg(t,24.6,24.9);X.beginPath();X.arc(540,1210,110,Math.PI,0);X.fillStyle='#E85D3A';X.fill();X.strokeStyle='#2A1E10';X.lineWidth=8;X.beginPath();X.moveTo(540,1210);X.lineTo(540,1290);X.stroke();X.restore()}
  const s=back(seg(t,25.0,25.4));if(s>0){X.save();X.translate(540,880);X.scale(s,s);stroked('?',0,0,180,SP,'center',1,14);X.restore();stroked(T('كيف تصير ثقيلة؟','How do they get heavy?'),540,390,T(70,58),SP,'center',Math.min(1,s),12)}
  X.restore()}
function S6(t){ // part 2 tomorrow + subscribe 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;cloud(540,1190,.7,1);for(let i=0;i<6;i++){const k=(t*1.4+i/6)%1;rdrop(470+i*28,1250+k*60,6,1-k)}endCard(t,27.0,DRP);X.restore()}
function endCard(t,t0,col){ // series end card: part 2 tomorrow + subscribe
  const p=back(seg(t,t0,t0+.4));if(p>0){X.save();X.translate(540,560);X.scale(p,p);stroked(T('الجزء ٢ بكرة','Part 2 tomorrow'),0,0,T(92,80),col,'center',1,12);X.restore()}
  const s=back(seg(t,t0+.6,t0+1.0));if(s>0){X.save();X.translate(540,820);X.scale(s,s);const lab=T('اشترك','Subscribe');X.font='900 72px Cairo';const w=X.measureText(lab).width+200;
    rr(-w/2,-70,w,140,70);X.fillStyle='#FF0033';X.fill();X.restore();txt(lab,540+T(-40,40)*s,826,72,WH,900,'center',s);
    const bx=540+T(150,-170),by=820,sw=Math.sin(t*14)*.25*seg(t,t0+1.0,t0+1.3);X.save();X.globalAlpha*=s;X.translate(bx,by);X.rotate(sw);X.beginPath();X.moveTo(-26,18);X.quadraticCurveTo(-26,-30,0,-32);X.quadraticCurveTo(26,-30,26,18);X.closePath();X.fillStyle=WH;X.fill();X.beginPath();X.arc(0,24,8,0,7);X.fill();X.restore()}
  const h=seg(t,t0+1.3,t0+1.7);if(h>0)txt(T('عشان ما يفوتك','So you don\'t miss it'),540,1010,48,WH,800,'center',h);
}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);cloud(540,640,1.3,1);rdrop(540,980,90,1);for(let i=0;i<60;i++){const x=470+rnd(i)*140,y=880+rnd(i+3)*170;X.beginPath();X.arc(x,y,4,0,7);X.fillStyle='#E8F6FF';X.globalAlpha=.6;X.fill();X.globalAlpha=1}
  stroked(T('مليون قطرة','A million drops'),540,380,T(104,88),SP,'center',1,16);rr(390,1180,300,90,45);X.fillStyle=RED;X.fill();txt(T('الجزء ١','Part 1'),540,1227,52,WH,900,'center',1)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
