/* Episode: كيف يعمل الواي فاي؟ (Wi-Fi is radio: the router encodes data (ones and zeros) by changing the shape of radio waves in the 2.4 GHz and 5 GHz bands, ~2.4 billion oscillations per second; waves travel at the speed of light, pass through but are weakened by walls; the phone's antenna decodes them back to data; microwave ovens leak energy near 2.45 GHz and can interfere with 2.4 GHz Wi-Fi; 5 GHz is faster but has shorter range and passes walls less well. Sources: ScienceABC, Gizmodo, MetaGeek, SlashGear). Design time 0..30. */
const WV='#5EC8FF',DATA='#7CF0C8',PH='#2B3550',BRK='#B5654A',ROUT='#E3EAF3',MW='#FF6A3D',G5='#B98CFF';
window.HIGHLIGHT=[['راديو',WV],['٢٫٤',SP],['مليار',SP],['الواي',WV],['فاي',WV],['الراوتر',ROUT],['لأصفار',DATA],['وآحاد',DATA],['الموجة',WV],['الضوء',SP],['الجدران',BRK],['تضعفها',RED],['والميكروويف',MW],['يبطئ',RED],['الخمسة',G5],['أسرع',G5],['للأرقام',DATA],
 ['radio',WV],['2.4',SP],['billion',SP],['Wi-Fi',WV],['router',ROUT],['ones',DATA],['zeros',DATA],['wave',WV],['light',SP],['walls',BRK],['weaken',RED],['microwaves',MW],['slow',RED],['5',G5],['faster',G5],['data',DATA]];

function phone(x,y,s,a=1,scr=0,t=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);groundShadow(0,230,130,.6);
  rr(-110,-210,220,420,34);vfill(PH,-210,210);rr(-96,-186,192,372,22);X.fillStyle='#0E1A30';X.fill();shine(-50,-120,14,70,1);
  if(scr>0){X.save();X.globalAlpha*=scr;rr(-80,-120,160,170,14);vfill('#4A7BD0',-120,50);X.beginPath();X.moveTo(-80,40);X.lineTo(-20,-30);X.lineTo(20,10);X.lineTo(45,-15);X.lineTo(80,40);X.closePath();X.fillStyle='#3FAE4A';X.fill();X.beginPath();X.arc(40,-80,18,0,7);X.fillStyle=SP;X.fill();X.restore()}
  // wifi icon
  X.strokeStyle=WV;X.lineWidth=10;X.lineCap='round';for(let i=0;i<3;i++){X.globalAlpha=a*(.4+.6*((Math.sin(t*4-i)+1)/2));X.beginPath();X.arc(0,150,20+i*24,-2.4,-.74);X.stroke()}X.restore()}
function router(x,y,s,a=1,t=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);groundShadow(0,70,210,1);
  [-110,0,110].forEach((ax,i)=>{X.save();X.translate(ax,-40);X.rotate((i-1)*.25);rr(-10,-170,20,170,10);vfill('#9AA8BC',-170,0);X.restore()});
  rr(-200,-50,400,110,26);vfill(ROUT,-50,60);for(let i=0;i<5;i++){X.beginPath();X.arc(-120+i*45,20,8,0,7);X.fillStyle=(Math.sin(t*6+i*1.3)>0)?DATA:'#4A5A70';X.fill()}shine(-120,-30,40,10,1);X.restore()}
function wave(x0,x1,y,amp,len,ph,col,w=8,a=1,ampF){if(a<=0)return;X.save();X.globalAlpha*=a;X.strokeStyle=col;X.lineWidth=w;X.lineCap='round';X.shadowColor=col;X.shadowBlur=14;X.beginPath();
  for(let x=x0;x<=x1;x+=4){const k=(x-x0)/len*6.283+ph;const A=ampF?ampF(x):amp;const yy=y-Math.sin(k)*A;x==x0?X.moveTo(x,yy):X.lineTo(x,yy)}X.stroke();X.restore()}
function wall(x,y,h,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;for(let r=0;r<h/40;r++){const off=r%2?20:0;for(let c=0;c<2;c++){rr(x-40+c*40-off+ (r%2?20:0),y+r*40,38,36,4);vfill(BRK,y+r*40,y+r*40+36)}}X.restore()}
function bits(x,y,t,a,n=8){if(a<=0)return;for(let i=0;i<n;i++){const b=(Math.floor(t*3+i*1.7)%2);txt(b?'1':'0',x+i*46,y,52,DATA,900,'center',a)}}
function oven(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);groundShadow(0,150,230,1);rr(-230,-140,460,280,24);vfill('#C9D3E2',-140,140);rr(-200,-110,290,220,14);X.fillStyle='#1B2A44';X.fill();glow(-55,0,160,'rgba(255,210,120,.45)',1);rr(110,-110,90,220,10);vfill('#9AA8BC',-110,110);X.restore()}

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  phone(540,860,1.15,eo(seg(t,0,.4)),0,t);
  wave(120,960,470,70,140,-t*14,WV,8,seg(t,.3,.7));
  const n=back(seg(t,1.6,2.0));if(n>0){X.save();X.translate(540,1240);X.scale(n,n);stroked(T('٢٫٤ مليار/ث','2.4 billion/sec'),0,0,66,SP,'center',1,10);X.restore()}
  const w=seg(t,2.9,3.3);if(w>0){glow(540,860,300,'rgba(94,200,255,.35)',w)}
  X.restore()}
function S2(t){ // router = radio station; data → 0/1 → wave shape 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('محطة راديو','A radio station'),WV,1);router(540,760,1,eo(seg(t,4.4,4.9)),t);
  for(let i=0;i<3;i++){const f=(t*.6+i/3)%1;X.save();X.globalAlpha*=seg(t,4.6,5)*(1-f);X.strokeStyle=WV;X.lineWidth=6;X.beginPath();X.arc(540,560,60+f*300,-2.6,-.54);X.stroke();X.restore()}
  const b=seg(t,6.4,6.8);if(b>0){X.save();X.globalAlpha*=b;rr(150,920,130,110,12);vfill('#4A7BD0',920,1030);X.restore();arrow(300,975,360,975,DATA,8,b);bits(400,975,t,b,8)}
  const m=seg(t,8.4,8.8);if(m>0){const amp=x=>Math.floor((x-120)/105+t*3)%2?70:25;wave(120,960,1170,0,120,-t*10,WV,8,m,amp);txt(T('الواحد موجة عالية، والصفر واطية','1 = tall · 0 = short'),540,1290,36,DATA,800,'center',seg(t,8.8,9.2))}
  X.restore()}
function S3(t){ // flies at light speed through walls to the phone 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('بسرعة الضوء','At light speed'),SP,1);
  router(230,920,.5,1,t);wall(540,620,520,1);phone(860,880,.7,1,seg(t,14.6,15.4),t);
  const k=seg(t,10.6,12.0);wave(260,lerp(260,820,k),760,50,110,-t*16,WV,7,1,x=>x>560?32:50);
  particles('spark',540,620,600,1140,6,t,seg(t,12.6,13.0)*.6);
  if(seg(t,12.7,13.1)>0)stroked(T('تخترق!','Through!'),540,560,52,WV,'center',seg(t,12.7,13.1),8);
  X.restore()}
function S4(t){ // walls weaken it; microwave nearby frequency can slow Wi-Fi 16.8–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  const s1=1-seg(t,18.8,19.2);
  if(s1>0){X.save();X.globalAlpha*=s1;chip(T('الجدران','Walls'),BRK,1);[340,540,740].forEach(x=>wall(x,640,400,1));wave(120,960,840,80,110,-t*12,WV,8,1,x=>x<340?80:x<540?55:x<740?32:16);X.restore()}
  const s2=seg(t,19.0,19.4);if(s2>0){X.save();X.globalAlpha*=s2;chip(T('الميكروويف','The microwave'),MW,1);oven(300,900,.75,1);phone(820,880,.6,1,0,t);
    wave(440,720,800,40,110,-t*12,WV,7,1);wave(440,720,800,40,97,-t*15,MW,7,seg(t,19.4,19.8));
    const sp=seg(t,21.0,21.4);if(sp>0){X.save();X.globalAlpha*=sp;X.strokeStyle=RED;X.lineWidth=10;X.lineCap='round';X.beginPath();X.arc(820,1140,40,t*6,t*6+4.5);X.stroke();X.restore();stroked(T('أبطأ!','Slower!'),820,1250,52,RED,'center',sp,8)}X.restore()}
  X.restore()}
function S5(t){ // 5 GHz: faster but shorter range 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢٫٤ ضد ٥ جيجا','2.4 vs 5 GHz'),G5,1);router(540,860,.55,1,t);
  const k=eo(seg(t,23.2,24.2));X.save();X.globalAlpha*=.8;X.strokeStyle=WV;X.lineWidth=8;X.setLineDash([16,12]);X.beginPath();X.arc(540,820,380*k,0,7);X.stroke();X.strokeStyle=G5;X.lineWidth=14;X.setLineDash([]);X.beginPath();X.arc(540,820,200*k,0,7);X.stroke();X.restore();
  txt(T('٢٫٤: أبعد','2.4: farther'),540,420+0,40,WV,900,'center',seg(t,23.6,24.0));txt(T('٥: أسرع','5: faster'),540,600,40,G5,900,'center',seg(t,25.0,25.4));
  for(let i=0;i<3;i++){const f=(t*1.4+i/3)%1;arrow(540+40,820-30+i*30,540+40+f*150,820-30+i*30,G5,6,seg(t,25.0,25.4)*(1-f))}
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  router(300,820,.55,1,t);phone(800,800,.65,1,1,t);wave(420,700,700,40,100,-t*12,WV,7,1);bits(330,560,t,1,9);
  stroked(T('راديو للأرقام!','Radio for data!'),540,440,T(80,72),SP,'center',seg(t,27.1,27.5),12);
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1270);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1272,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);router(300,900,.6,1,1);phone(800,880,.7,1,1,1);wave(430,700,760,45,100,0,WV,8,1);stroked(T('راديو خفي','Hidden radio'),540,380,T(110,96),SP,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
