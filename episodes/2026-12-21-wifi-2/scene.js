/* Episode: الواي فاي الجزء ٢ (microwave ovens run at ~2.45 GHz, next to 2.4 GHz Wi-Fi; the door's metal mesh (Faraday shield) holds most of the waves in but a little leaks and interferes; fixes: use the 5 GHz band or keep the router away from the kitchen). Part 1 context: (Wi-Fi is radio: the router encodes data (ones and zeros) by changing the shape of radio waves in the 2.4 GHz and 5 GHz bands, ~2.4 billion oscillations per second; waves travel at the speed of light, pass through but are weakened by walls; the phone's antenna decodes them back to data; microwave ovens leak energy near 2.45 GHz and can interfere with 2.4 GHz Wi-Fi; 5 GHz is faster but has shorter range and passes walls less well. Sources: ScienceABC, Gizmodo, MetaGeek, SlashGear). Design time 0..30. */
const WV='#5EC8FF',DATA='#7CF0C8',PH='#2B3550',BRK='#B5654A',ROUT='#E3EAF3',MW='#FF6A3D',G5='#B98CFF';
window.HIGHLIGHT=[['راديو',WV],['٢٫٤',SP],['مليار',SP],['الواي',WV],['فاي',WV],['الراوتر',ROUT],['لأصفار',DATA],['وآحاد',DATA],['الموجة',WV],['الضوء',SP],['الجدران',BRK],['تضعفها',RED],['والميكروويف',MW],['يبطئ',RED],['الخمسة',G5],['أسرع',G5],['الميكروويف',MW],['جيران',SP],['يتسرب',MW],['المطبخ',D],['طباخ',FL],['اشترك',RED],['للأرقام',DATA],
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

function endCard(t,t0,col,headTxt){ // series end card: part 2 tomorrow + subscribe
  const p=back(seg(t,t0,t0+.4));if(p>0){X.save();X.translate(540,560);X.scale(p,p);stroked(headTxt,0,0,72,col,'center',1,12);X.restore()}
  const s=back(seg(t,t0+.6,t0+1.0));if(s>0){X.save();X.translate(540,820);X.scale(s,s);const lab=T('اشترك','Subscribe');X.font='900 72px Cairo';const w=X.measureText(lab).width+200;
    rr(-w/2,-70,w,140,70);X.fillStyle='#FF0033';X.fill();X.restore();txt(lab,540+T(-40,40)*s,826,72,WH,900,'center',s);
    // bell
    const bx=540+T(1,-1)*(-(X.measureText?0:0))+T(150,-170),by=820,sw=Math.sin(t*14)*.25*seg(t,t0+1.0,t0+1.3);X.save();X.globalAlpha*=s;X.translate(bx,by);X.rotate(sw);X.beginPath();X.moveTo(-26,18);X.quadraticCurveTo(-26,-30,0,-32);X.quadraticCurveTo(26,-30,26,18);X.closePath();X.fillStyle=WH;X.fill();X.beginPath();X.arc(0,24,8,0,7);X.fill();X.restore()}
  const h=seg(t,t0+1.3,t0+1.7);if(h>0)txt(T('عشان ما يفوتك','So you don\'t miss it'),540,1010,48,WH,800,'center',h);
}

function mesh(x,y,w,h,a){if(a<=0)return;X.save();X.globalAlpha*=a;X.strokeStyle='rgba(20,30,45,.85)';X.lineWidth=3;for(let i=0;i<=w;i+=18){X.beginPath();X.moveTo(x+i,y);X.lineTo(x+i,y+h);X.stroke()}for(let j=0;j<=h;j+=18){X.beginPath();X.moveTo(x,y+j);X.lineTo(x+w,y+j);X.stroke()}X.restore()}
function S1(t){ // recap + reveal: the microwave 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  const r=seg(t,1.5,2.0);
  if(r<1){X.save();X.globalAlpha*=1-r;phone(540,820,1,1,0,t);X.strokeStyle=RED;X.lineWidth=14;X.lineCap='round';X.beginPath();X.arc(540,780,60,t*6,t*6+4.5);X.stroke();X.restore()}
  if(r>0){oven(540,820,1.2,r);stroked(T('الميكروويف!','The microwave!'),540,480,76,MW,'center',r,12)}
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(540,1240);X.scale(q,q);stroked(T('ليش؟','Why?'),0,0,80,SP,'center',1,12);X.restore()}
  X.restore()}
function S2(t){ // 2.4 vs 2.45 GHz: neighbours 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('نفس الشارع','Same street'),SP,1);
  const w1=seg(t,4.4,4.9);wave(120,960,640,60,180,-t*10,WV,8,w1);txt(T('واي فاي ٢٫٤','Wi-Fi 2.4'),T(820,260),540,44,WV,900,'center',w1);
  const w2=seg(t,6.4,6.9);wave(120,960,900,60,176,-t*10.2,MW,8,w2);txt(T('ميكروويف ٢٫٤٥','Microwave 2.45'),T(800,280),800,44,MW,900,'center',w2);
  const h=seg(t,8.4,8.9);if(h>0){X.save();X.globalAlpha*=h;[[330,WV],[750,MW]].forEach(([x,c])=>{X.beginPath();X.moveTo(x-90,1200);X.lineTo(x-90,1110);X.lineTo(x,1040);X.lineTo(x+90,1110);X.lineTo(x+90,1200);X.closePath();vfill(c,1040,1200)});X.restore();txt(T('جيران!','Neighbours!'),540,1270,52,SP,900,'center',h)}
  X.restore()}
function S3(t){ // metal mesh holds the waves in, a little leaks 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الشبك المعدني','The metal mesh'),ROUT,1);
  oven(500,820,1.35,1);mesh(500-1.35*200,820-1.35*110,1.35*290,1.35*220,seg(t,10.6,11.2));
  for(let i=0;i<6;i++){const f=(t*.9+i/6)%1;const x=lerp(260,640,(Math.sin(f*6.283*2+i)+1)/2),y=lerp(700,940,(Math.cos(f*6.283*1.5+i*2)+1)/2);X.save();X.globalAlpha*=seg(t,12.6,13.0);X.beginPath();X.arc(x,y,12,0,7);rfill(MW,x,y,12);X.restore()}
  const l=seg(t,14.6,15.0);if(l>0){for(let i=0;i<4;i++){const f=(t*.5+i/4)%1;X.save();X.globalAlpha*=l*(1-f);X.beginPath();X.arc(lerp(700,960,f),820+(i-1.5)*50,10,0,7);rfill(MW,lerp(700,960,f),820+(i-1.5)*50,10);X.restore()}stroked(T('يتسرّب شوي','A little leaks'),540,1250,54,MW,'center',l,9)}
  X.restore()}
function S4(t){ // leak mixes with Wi-Fi → slow 16.8–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('تداخل','Interference'),RED,1);router(220,900,.45,1,t);phone(860,880,.6,1,0,t);
  const m=seg(t,17.0,18.6);wave(300,760,800,40,110,-t*12,WV,7,1,x=>40*(1-m*.5)+Math.sin(x*.13+t*20)*m*22);wave(420,700,700,30,90,-t*15,MW,6,m);
  const s=seg(t,19.0,19.4);if(s>0){X.save();X.globalAlpha*=s;X.strokeStyle=RED;X.lineWidth=12;X.lineCap='round';X.beginPath();X.arc(860,1130,38,t*6,t*6+4.5);X.stroke();X.restore();stroked(T('النت بطيء','Slow Wi-Fi'),860,1250,48,RED,'center',s,8)}
  const q=back(seg(t,21.0,21.4));if(q>0){X.save();X.translate(540,500);X.scale(q,q);stroked(T('الحل؟','The fix?'),0,0,80,SP,'center',1,12);X.restore()}
  X.restore()}
function S5(t){ // fix: 5 GHz or move the router 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  const s1=1-seg(t,24.9,25.3);
  if(s1>0){X.save();X.globalAlpha*=s1;chip(T('الحل ١','Fix 1'),G5,1);router(540,860,.7,1,t);const b=back(seg(t,23.3,23.7));if(b>0){X.save();X.translate(540,560);X.scale(b,b);rr(-170,-60,340,120,60);X.fillStyle=G5;X.fill();X.restore();txt(T('٥ جيجا','5 GHz'),540,566,60,WH,900,'center',b)}
    wave(120,960,1150,35,70,-t*14,G5,7,seg(t,23.6,24.0));X.restore()}
  const s2=seg(t,25.0,25.4);if(s2>0){X.save();X.globalAlpha*=s2;chip(T('الحل ٢','Fix 2'),D,1);oven(260,900,.55,1);const k=eo(seg(t,25.1,26.2));router(lerp(480,820,k),880,.45,1,t);arrow(480,1060,lerp(500,820,k),1060,D,10,1);txt(T('بعّده عن المطبخ','Away from the kitchen'),540,1250,48,D,900,'center',seg(t,25.6,26.0));X.restore()}
  X.restore()}
function S6(t){ // next series teaser + subscribe 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;flames(540,1220,180,t,.9);endCard(t,27.0,FL,T('بكرة: طبّاخ بلا نار!','Tomorrow: cooking without fire!'));X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);oven(320,880,.7,1);router(780,900,.5,1,1);wave(470,640,780,40,90,0,MW,8,1);stroked(T('جار مزعج!','Noisy neighbour!'),540,380,T(96,84),SP,'center',1,16);rr(390,1160,300,90,45);X.fillStyle=RED;X.fill();txt(T('الجزء ٢','Part 2'),540,1207,52,WH,900,'center',1)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
