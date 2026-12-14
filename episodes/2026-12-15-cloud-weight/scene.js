/* Episode: كم تزن الغيمة؟ (a small cumulus of about 1 cubic km holds about 500 tonnes of water (~0.5 g per cubic metre), roughly 100 elephants; the water is in countless droplets each smaller than a grain of sand, spread through a huge volume; tiny droplets fall very slowly and rising warm air (updrafts) holds them up; when droplets collide and grow they become heavy and fall as rain. USGS Water Science School). Design time 0..30. */
const CLD='#F4F7FB',DROP='#8FD3FF',WARM='#FF8A1F',ELE='#9AA7BA',SANDC='#D9B26F',RAIN='#5BA8E8',SKYT='#2E7DD1';
window.HIGHLIGHT=[['غيمة',CLD],['الغيمة',CLD],['خمسمية',SP],['طن',SP],['مية',SP],['فيل',ELE],['قطنة',MU],['قطرات',DROP],['القطرات',DROP],['قطرة',DROP],['رمل',SANDC],['ضخمة',SP],['مكعب',SP],['خفيفة',D],['ببطء',D],['الدافي',WARM],['لفوق',WARM],['ثقيلة',SP],['مطر',RAIN],['الهوا',WARM],
 ['cloud',CLD],['500',SP],['tons',SP],['100',SP],['elephants',ELE],['cotton',MU],['droplets',DROP],['drops',DROP],['drop',DROP],['sand',SANDC],['huge',SP],['cubic',SP],['light',D],['slowly',D],['warm',WARM],['heavy',SP],['rain',RAIN],['air',WARM]];

function sky(a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.shadowColor='transparent';const g=X.createLinearGradient(0,410,0,1290);g.addColorStop(0,'#2E7DD1');g.addColorStop(1,'#9BD3FF');X.fillStyle=g;rr(90,410,900,880,30);X.fill();X.restore()}
function cloud(x,y,s,t,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x+Math.sin(t*.5)*10,y);X.scale(s,s);[[0,0,120],[-120,30,90],[120,30,95],[-60,-60,90],[70,-55,85],[-200,60,60],[200,60,60]].forEach(([u,v,r])=>{X.beginPath();X.arc(u,v,r,0,7);rfill(CLD,u,v,r)});X.restore()}
function elephant(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s*T(-1,1),s);X.fillStyle=ELE;X.beginPath();X.ellipse(0,0,60,40,0,0,7);X.fill();X.beginPath();X.arc(55,-15,28,0,7);X.fill();X.beginPath();X.ellipse(40,-15,18,26,0,0,7);X.fillStyle=shade(ELE,-.15);X.fill();X.strokeStyle=ELE;X.lineWidth=12;X.lineCap='round';X.beginPath();X.moveTo(78,-5);X.quadraticCurveTo(95,30,80,50);X.stroke();
  X.fillStyle=ELE;[-35,-10,20,40].forEach(u=>X.fillRect(u-7,25,14,30));X.restore()}
function drops(n,cx,cy,rx,ry,t,a=1,fall=0){if(a<=0)return;for(let i=0;i<n;i++){const x=cx-rx+rnd(i+1)*2*rx,y=cy-ry+((rnd(i+40)*2*ry+fall*t*40)%(2*ry));X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,4,0,7);X.fillStyle=DROP;X.fill();X.restore()}}

function S1(t){ // hook: ~500 tons, 100 elephants 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  sky(1);cloud(540,640,1.2,t,eo(seg(t,.1,.5)));
  const w=back(seg(t,1.5,1.9));if(w>0){X.save();X.translate(540,880);X.scale(w,w);stroked(T('حوالي ٥٠٠ طن','About 500 tons'),0,0,80,SP,'center',1,12);X.restore()}
  const e=seg(t,2.8,3.4);if(e>0){for(let i=0;i<10;i++)elephant(170+(i%5)*175,1060+Math.floor(i/5)*110,.55,seg(t,2.8+i*.04,3.1+i*.04));txt(T('× ١٠','× 10'),540,1270,40,ELE,900,'center',e)}
  X.restore()}
function S2(t){ // not cotton: countless tiny droplets, each smaller than a sand grain 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • قطرات','1 • Droplets'),DROP,1);sky(1);cloud(540,620,1.0,t,1-seg(t,6.2,6.8)*.6);
  const z=seg(t,6.4,7.0);if(z>0){X.save();X.globalAlpha*=z;X.beginPath();X.arc(540,820,280,0,7);X.fillStyle='rgba(230,240,255,.95)';X.fill();X.clip();drops(90,540,820,280,280,t,1,.2);X.restore();X.save();X.globalAlpha*=z;X.strokeStyle=WH;X.lineWidth=6;X.beginPath();X.arc(540,820,280,0,7);X.stroke();X.restore()}
  const s=seg(t,8.4,8.8);if(s>0){X.save();X.globalAlpha*=s;X.translate(T(820,260),1180);X.beginPath();X.moveTo(-30,-20);X.lineTo(25,-30);X.lineTo(40,10);X.lineTo(5,35);X.lineTo(-35,15);X.closePath();vfill(SANDC,-30,35);X.restore();X.save();X.globalAlpha*=s;X.beginPath();X.arc(T(620,460),1180,5,0,7);X.fillStyle=DROP;X.fill();X.restore();txt(T('رمل','Sand'),T(820,260),1250,36,SANDC,900,'center',s);txt(T('قطرة','Drop'),T(620,460),1250,36,DROP,900,'center',s)}
  X.restore()}
function S3(t){ // weight spread over ~1 cubic km, each drop super light 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • مساحة ضخمة','2 • A huge space'),SP,1);sky(1);
  const c=eo(seg(t,10.6,11.4));cloud(540,820,1.1,t,1);X.save();X.globalAlpha*=c;X.strokeStyle=SP;X.lineWidth=5;X.setLineDash([16,10]);X.strokeRect(260,560,520,520);X.beginPath();X.moveTo(260,560);X.lineTo(340,480);X.lineTo(860,480);X.lineTo(780,560);X.moveTo(860,480);X.lineTo(860,1000);X.lineTo(780,1080);X.stroke();X.restore();
  const k=seg(t,12.6,13.0);if(k>0)stroked(T('١ كم³','1 km³'),540,1170,70,SP,'center',k,10);
  const l=seg(t,14.6,15.0);if(l>0){drops(40,540,820,250,250,t,l,.3);txt(T('كل قطرة خفيفة','Each drop: feather-light'),540,1250,44,D,900,'center',l)}
  X.restore()}
function S4(t){ // tiny drops fall slowly; warm air rises and lifts them 17.0–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • الهوا يرفعها','3 • Air lifts them'),WARM,1);sky(1);cloud(540,600,1.0,t,1);
  drops(30,540,860,330,160,t,1,.15);for(let i=0;i<6;i++){const x=200+i*136;arrow(x,920,x,960,DROP,6,seg(t,17.2,17.6)*.8)}
  const w=seg(t,18.8,19.2);if(w>0){for(let i=0;i<5;i++){const x=220+i*160,o=(t*60+i*20)%60;arrow(x,1260-o,x,1100-o,WARM,14,w)}txt(T('هوا دافي','Warm air'),540,1290-10,44,WARM,900,'center',w)}
  const u=seg(t,20.8,21.2);if(u>0)stroked(T('يرفعها!','Lifts them!'),540,1050,70,WARM,'center',u,10);
  X.restore()}
function S5(t){ // drops grow and merge, get heavy, fall as rain 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • المطر','4 • Rain'),RAIN,1);X.save();X.globalAlpha*=1-seg(t,24.6,25.4)*.4;sky(1);X.restore();
  X.save();X.globalAlpha*=seg(t,24.6,25.4);X.fillStyle='rgba(40,50,70,.5)';rr(90,410,900,880,30);X.fill();X.restore();cloud(540,600,1.1,t,1);
  const m=eio(seg(t,23.2,24.8));for(let i=0;i<8;i++){const x=300+i*65;X.save();X.beginPath();X.arc(x,800,lerp(5,16,m),0,7);X.fillStyle=DROP;X.fill();X.restore()}
  const r=seg(t,25.0,25.4);if(r>0){for(let i=0;i<30;i++){const f=(t*1.6+rnd(i))%1;X.save();X.globalAlpha*=r;X.strokeStyle=RAIN;X.lineWidth=5;X.lineCap='round';const x=150+rnd(i+20)*780,y=760+f*500;X.beginPath();X.moveTo(x,y);X.lineTo(x-8,y+40);X.stroke();X.restore()}stroked(T('مطر!','Rain!'),540,1150,80,RAIN,'center',r,10)}
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);sky(1);cloud(540,760,1.15,t,1);for(let i=0;i<5;i++){const x=260+i*140,o=(t*50+i*20)%50;arrow(x,1180-o,x,1080-o,WARM,12,.8)}
  stroked(T('شايلها الهوا!','Held up by air!'),540,520,T(84,80),WH,'center',seg(t,27.1,27.5),12);
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1230);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1232,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);sky(1);cloud(540,700,1.2,1,1);for(let i=0;i<10;i++)elephant(170+(i%5)*175,1060+Math.floor(i/5)*110,.55,1);stroked(T('١٠٠ فيل!','100 elephants!'),540,330+60,T(124,96),SP,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
