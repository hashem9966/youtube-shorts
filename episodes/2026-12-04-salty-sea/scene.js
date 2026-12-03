/* Episode: لماذا البحر مالح والنهر عذب؟ (rain dissolves salts from rocks; rivers carry tiny amounts; sun evaporates only water; salt accumulates over millions of years; ~35 g per liter). Design time 0..30. */
const RIV='#5FB8F5',SEA='#1F6FB2',SALT='#FFFFFF',ROCK='#7A6A5A',SUNC='#FFD23F',VAP='#BFE6FF';
window.HIGHLIGHT=[['نهر',RIV],['النهر',RIV],['ملحًا',SALT],['الملح',SALT],['أملاحًا',SALT],['البحر',SEA],['مالحًا',SALT],['المطر',RIV],['الصخور',ROCK],['عذبًا',RIV],['الشمس',SUNC],['تبخر',VAP],['٣٥',SP],['غرامًا',SP],['ملايين',SP],
 ['river',RIV],['Rivers',RIV],['salt',SALT],['salts',SALT],['sea',SEA],['seawater',SEA],['salty',SALT],['Rain',RIV],['rocks',ROCK],['fresh',RIV],['sun',SUNC],['water',VAP],['35',SP],['grams',SP],['millions',SP]];

function sunS(x,y,s,t,a=1){if(a<=0)return;glow(x,y,150*s,'rgba(255,210,63,.5)',a);X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(t*.3);X.strokeStyle=SUNC;X.lineWidth=9*s;X.lineCap='round';
  for(let i=0;i<10;i++){const an=i*Math.PI/5;X.beginPath();X.moveTo(Math.cos(an)*72*s,Math.sin(an)*72*s);X.lineTo(Math.cos(an)*98*s,Math.sin(an)*98*s);X.stroke()}X.beginPath();X.arc(0,0,56*s,0,7);X.fillStyle=SUNC;X.fill();X.restore()}
function cloud(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.fillStyle='#8A97AD';[[-70,0,60],[0,-30,75],[75,0,58],[0,15,60]].forEach(([u,v,r])=>{X.beginPath();X.arc(u,v,r,0,7);X.fill()});X.restore()}
function crystal(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(.5);X.fillStyle=SALT;X.fillRect(-s,-s,2*s,2*s);X.restore()}
/* a winding river from top-left to the sea at the bottom */
const RP=t=>[lerp(150,600,t)+Math.sin(t*6)*90,lerp(460,1000,t)];
function river(a=1,w=46){if(a<=0)return;X.save();X.globalAlpha*=a;X.strokeStyle=RIV;X.lineWidth=w;X.lineCap='round';X.lineJoin='round';X.beginPath();for(let i=0;i<=40;i++){const [x,y]=RP(i/40);i?X.lineTo(x,y):X.moveTo(x,y)}X.stroke();X.restore()}
function riverSalt(t,a=1,n=6){if(a<=0)return;for(let i=0;i<n;i++){const f=(t*.15+i/n)%1;const [x,y]=RP(f);crystal(x+Math.sin(i)*8,y,5,a)}}
function seaBox(y0,a=1,t=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.moveTo(90,y0);for(let x=90;x<=990;x+=20)X.lineTo(x,y0+Math.sin(x*.02+t*2)*8);X.lineTo(990,1280);X.lineTo(90,1280);X.closePath();const g=X.createLinearGradient(0,y0,0,1280);g.addColorStop(0,'#3D8BD0');g.addColorStop(1,SEA);X.fillStyle=g;X.fill();X.restore()}
function seaSalt(y0,n,t,a=1){for(let i=0;i<n;i++){const x=110+rnd(i+1)*830,y=y0+30+rnd(i+50)*(1250-y0-40)+Math.sin(t+i)*5;crystal(x,y,4.5,a)}}
function rocks(a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.fillStyle=ROCK;[[120,560,150],[300,600,110],[230,520,90]].forEach(([x,y,r])=>{X.beginPath();X.moveTo(x-r,y+40);X.lineTo(x-r*.5,y-r*.6);X.lineTo(x+r*.4,y-r*.7);X.lineTo(x+r,y+40);X.closePath();X.fill()});X.restore()}
function cup(x,y,s,a=1,salty=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.beginPath();X.moveTo(-70,-90);X.lineTo(70,-90);X.lineTo(55,90);X.lineTo(-55,90);X.closePath();X.save();X.clip();X.fillStyle=RIV;X.globalAlpha*=.8;X.fillRect(-80,-50,160,150);X.restore();
  X.lineWidth=6;X.strokeStyle='rgba(255,255,255,.85)';X.stroke();X.restore();for(let i=0;i<salty;i++)crystal(x-40*s+rnd(i+3)*80*s,y-30*s+rnd(i+9)*100*s,4,a)}

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  seaBox(1000,eo(seg(t,0,.4)),t);river(eo(seg(t,0,.6)));riverSalt(t,seg(t,.5,.9),8);
  const c=back(seg(t,1.7,2.1));if(c>0){cup(T(800,280),620,c,1,0);stroked(T('عذب؟','Fresh?'),T(800,280),470,64,RIV,'center',c,9)}
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(T(280,800),620);X.scale(q*(1+.06*Math.sin(t*8)),q);stroked('?',0,0,150,SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // rain dissolves salts from rocks; rivers carry a tiny bit 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • من الصخور','1 • From the rocks'),ROCK,1);
  cloud(260,480,1,eo(seg(t,4.4,4.8)));X.save();X.translate(0,120);rocks(eo(seg(t,4.4,4.9)));X.restore();
  const r=seg(t,4.8,5.2);if(r>0){X.save();X.globalAlpha*=r;X.strokeStyle=RIV;X.lineWidth=4;for(let i=0;i<10;i++){const ph=(t*1.4+i/10)%1;const x=170+i*22;X.beginPath();X.moveTo(x,540+ph*120);X.lineTo(x-5,562+ph*120);X.stroke()}X.restore();
    for(let i=0;i<5;i++){const ph=(t*.6+i/5)%1;crystal(180+i*30+ph*60,660+ph*60,5,r*(1-ph*.3))}}
  const rv=eo(seg(t,6.4,7.0));river(rv);riverSalt(t,rv,5);
  const c=back(seg(t,8.4,8.8));if(c>0){cup(T(800,800),640,c,1,2);stroked(T('عذب ✓','Fresh ✓'),T(800,800),490,60,D,'center',c,9)}
  X.restore()}
function S3(t){ // river pours in; sun lifts only water; salt stays 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • الشمس تفرز','2 • The sun sorts'),SUNC,1);
  seaBox(820,1,t);seaSalt(820,30,t,1);
  X.save();X.strokeStyle=RIV;X.lineWidth=40;X.lineCap='round';X.beginPath();X.moveTo(T(940,140),500);X.quadraticCurveTo(T(860,220),700,T(780,300),830);X.stroke();X.restore();
  for(let i=0;i<4;i++){const f=(t*.4+i/4)%1;crystal(lerp(T(940,140),T(780,300),f),lerp(500,830,f),5,seg(t,10.6,11.0))}
  sunS(T(260,820),450,.9,t,eo(seg(t,12.6,13.0)));
  const ev=seg(t,12.8,13.2);if(ev>0){for(let i=0;i<9;i++){const ph=(t*.5+i/9)%1;const x=200+i*80;X.save();X.globalAlpha*=ev*(1-ph);X.beginPath();X.arc(x+Math.sin(t*3+i)*10,lerp(830,520,ph),9,0,7);X.fillStyle=VAP;X.fill();X.restore()}}
  const st=seg(t,14.6,15.0);if(st>0){glow(540,1050,170,'rgba(255,255,255,.35)',st*(.6+.4*Math.sin(t*5)));stroked(T('الملح يبقى','Salt stays'),540,1080,64,SALT,'center',st,10)}
  X.restore()}
function S4(t){ // millions of years: salt accumulates 17.0–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • ملايين السنين','3 • Millions of years'),SP,1);
  const k=eio(seg(t,17.4,22.4));seaBox(720,1,t);seaSalt(720,Math.round(lerp(25,260,k)),t,1);
  stroked(T('ملايين السنين…','Millions of years…'),540,540,T(70,62),SP,'center',seg(t,17.0,17.4),10);
  const m=seg(t,20.8,21.2);if(m>0)stroked(T('مالح!','Salty!'),540,980,90,SALT,'center',m,12);
  X.restore()}
function S5(t){ // ~35 g per liter 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • لتر واحد','4 • One liter'),RIV,1);
  const BX=T(720,360),PX=T(340,740);
  const b=eo(seg(t,23.2,23.7));X.save();X.globalAlpha*=b;X.translate(BX,820);rr(-110,-200,220,400,40);X.fillStyle='rgba(61,139,208,.85)';X.fill();X.lineWidth=7;X.strokeStyle='rgba(255,255,255,.85)';X.stroke();rr(-40,-260,80,70,14);X.fillStyle='#C9D3E2';X.fill();X.restore();
  txt(T('١ لتر','1 L'),BX,820,64,WH,900,'center',b);
  const g=eio(seg(t,25.0,26.4));if(g>0){X.save();X.beginPath();X.moveTo(PX-150*g-20,1020);X.quadraticCurveTo(PX,1020-210*g,PX+150*g+20,1020);X.closePath();X.fillStyle='#F4F7FB';X.fill();X.restore();
    const n=Math.round(35*g);stroked(T(AR(n)+' غرامًا','~'+n+' g'),PX,1120,70,SP,'center',1,10)}
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);
  seaBox(860,1,t);seaSalt(860,40,t,1);sunS(T(760,320),520,.8,t,1);
  arrow(T(220,860),560,T(380,700),820,RIV,10,seg(t,27.0,27.3));txt(T('ملح ⬇','Salt ⬇'),T(220,860),500,48,SALT,900,'center',seg(t,27.0,27.3));
  for(let i=0;i<4;i++){const ph=(t*.6+i/4)%1;X.save();X.globalAlpha*=(1-ph)*seg(t,27.3,27.6);X.beginPath();X.arc(T(700,380)+i*30,lerp(840,640,ph),9,0,7);X.fillStyle=VAP;X.fill();X.restore()}
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1130);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1132,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);seaBox(820,1,1);seaSalt(820,120,1,1);river(1);sunS(T(820,260),480,.9,1,1);stroked(T('من أين الملح؟','Where\'s it from?'),540,330,T(104,92),SALT,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
