/* Episode: كيف تتكوّن اللؤلؤة؟ (the grain-of-sand story is a myth; natural pearls usually start when a parasite or an injury moves shell-forming mantle cells to the wrong place; they form a pearl sac and coat the intruder with nacre (aragonite + conchiolin), layer after layer, thousands of thin layers over years). Design time 0..30. */
const SHELL='#B9A58A',SHIN='#EDE3F2',MANT='#E7A6B0',PARA='#7A5A33',SANDC='#D9B26F',PRL='#F4EEF8',SEAD='#0E3A66';
window.HIGHLIGHT=[['اللؤلؤة',PRL],['رمل',SANDC],['خرافة',RED],['المحارة',SHELL],['الوشاح',MANT],['الصدفة',SHELL],['لامعة',PRL],['اللؤلؤ',PRL],['طفيلي',PARA],['تنجرح',RED],['خلايا',MANT],['غلط',RED],['الدخيل',PARA],['طبقة',PRL],['طبقات',PRL],['بالآلاف',SP],['سنين',SP],['جرح',RED],['يلمع',PRL],
 ['pearl',PRL],['sand',SANDC],['myth',RED],['oyster',SHELL],['mantle',MANT],['shell',SHELL],['nacre',PRL],['parasite',PARA],['hurt',RED],['cells',MANT],['wrong',RED],['intruder',PARA],['layer',PRL],['layers',PRL],['Thousands',SP],['years',SP],['wound',RED],['shiny',PRL]];

function pearlBall(x,y,r,t,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,r,0,7);rfill(PRL,x,y,r);
  const g=X.createLinearGradient(x-r,y-r,x+r,y+r);g.addColorStop(0,'rgba(255,190,230,.25)');g.addColorStop(.5,'rgba(170,220,255,.2)');g.addColorStop(1,'rgba(255,240,180,.25)');X.fillStyle=g;X.beginPath();X.arc(x,y,r,0,7);X.fill();shine(x-r*.35,y-r*.4,r*.25,r*.12,1);X.restore();glow(x,y,r*2,'rgba(255,255,255,.35)',a*(.6+.4*Math.sin(t*3)))}
function oyster(x,y,s,open,t,a=1,mantle=1,lining=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);
  X.save();X.rotate(-open*.9);X.translate(0,0);X.beginPath();X.moveTo(-260,0);X.quadraticCurveTo(-200,-170,0,-180);X.quadraticCurveTo(220,-170,260,0);X.closePath();vfill(SHELL,-180,0);X.strokeStyle=shade(SHELL,-.25);X.lineWidth=4;for(let i=1;i<5;i++){X.beginPath();X.moveTo(-260+i*20,-4);X.quadraticCurveTo(0,-180+i*30,260-i*20,-4);X.stroke()}
  if(lining>0){X.globalAlpha*=lining;X.beginPath();X.moveTo(-230,-6);X.quadraticCurveTo(0,-150,230,-6);X.closePath();const g=X.createLinearGradient(-230,0,230,0);g.addColorStop(0,'#F7D9EE');g.addColorStop(.5,'#DDEFFF');g.addColorStop(1,'#FFF2C8');X.fillStyle=g;X.fill()}X.restore();
  X.beginPath();X.moveTo(-260,0);X.quadraticCurveTo(-200,170,0,180);X.quadraticCurveTo(220,170,260,0);X.closePath();vfill(SHELL,0,180);
  if(lining>0){X.save();X.globalAlpha*=lining;X.beginPath();X.moveTo(-235,6);X.quadraticCurveTo(0,160,235,6);X.closePath();const g=X.createLinearGradient(-230,0,230,0);g.addColorStop(0,'#F7D9EE');g.addColorStop(.5,'#DDEFFF');g.addColorStop(1,'#FFF2C8');X.fillStyle=g;X.fill();X.restore()}
  if(mantle>0){X.save();X.globalAlpha*=mantle;X.beginPath();X.ellipse(0,40,170,70,0,0,7);vfill(MANT,-30,110);X.strokeStyle=shade(MANT,-.25);X.lineWidth=5;X.beginPath();for(let u=-160;u<=160;u+=10)X.lineTo(u,40-62+Math.sin(u*.1+t*3)*5);X.stroke();X.restore()}
  X.restore()}
function worm(x,y,s,t,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.strokeStyle=PARA;X.lineWidth=14*s;X.lineCap='round';X.beginPath();for(let i=0;i<8;i++){const u=x-i*12*s,v=y+Math.sin(t*8+i)*8*s;i?X.lineTo(u,v):X.moveTo(u,v)}X.stroke();X.fillStyle=PARA;X.beginPath();X.arc(x+4*s,y,10*s,0,7);X.fill();X.restore()}
function cross(cx,cy,R,n,t,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;for(let i=n;i>=1;i--){const r=18+(R-18)*i/Math.max(n,1);X.beginPath();X.arc(cx,cy,r,0,7);X.fillStyle=i%2?'#F4EEF8':'#E4DCEE';X.fill();X.strokeStyle='rgba(180,160,200,.6)';X.lineWidth=2;X.stroke()}
  X.beginPath();X.arc(cx,cy,18,0,7);X.fillStyle=PARA;X.fill();X.restore()}

function S1(t){ // hook: grain of sand? myth! 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  const g=back(seg(t,.2,.6));if(g>0){X.save();X.translate(540,800);X.scale(g,g);X.beginPath();X.moveTo(-60,-40);X.lineTo(50,-60);X.lineTo(80,20);X.lineTo(10,70);X.lineTo(-70,30);X.closePath();vfill(SANDC,-60,70);X.restore();txt(T('حبة رمل؟','A grain of sand?'),540,1020,56,SANDC,900,'center',g)}
  particles('sand',120,600,960,1100,30,t,.5);
  const x=back(seg(t,1.5,1.9));if(x>0){X.save();X.translate(540,800);X.scale(x,x);X.strokeStyle=RED;X.lineWidth=22;X.lineCap='round';X.beginPath();X.moveTo(-170,-170);X.lineTo(170,170);X.moveTo(170,-170);X.lineTo(-170,170);X.stroke();X.restore();stroked(T('خرافة!','Myth!'),540,500,110,RED,'center',x,12)}
  X.restore()}
function S2(t){ // inside the oyster: the mantle builds the shell with nacre 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • داخل المحارة','1 • Inside the oyster'),SHELL,1);particles('bubble',110,420,970,1280,16,t,.6);
  oyster(540,900,1.4,eo(seg(t,4.4,5.4))*.5,t,1,seg(t,5.2,5.6),seg(t,8.4,9.2));
  const m=seg(t,6.4,6.8);if(m>0)txt(T('الوشاح','The mantle'),540,1130,52,MANT,900,'center',m);
  const n=seg(t,8.4,8.8);if(n>0)stroked(T('عرق اللؤلؤ','Nacre'),540,520,74,PRL,'center',n,10);
  X.restore()}
function S3(t){ // a parasite gets in or an injury; mantle cells end up in the wrong place 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • الدخيل','2 • The intruder'),PARA,1);
  oyster(540,900,1.4,.5,t,1,1,1);
  const w=seg(t,10.6,12.4);worm(lerp(T(980,100),540,eio(w)),lerp(620,950,eio(w)),1.4,t,w>0?1:0);
  const h=seg(t,12.6,13.0);if(h>0){burst(560,950,60*h,h*(1-seg(t,13.4,14)));}
  const c=seg(t,14.6,15.6);if(c>0){for(let i=0;i<12;i++){const an=i/12*6.28;const r=lerp(200,40,eio(c));X.save();X.beginPath();const px=540+Math.cos(an)*r*1.3,py=950+Math.sin(an)*r*.5;X.arc(px,py,12,0,7);rfill(MANT,px,py,12);X.restore()}txt(T('خلايا بمكان غلط','Cells in the wrong place'),540,1240,46,MANT,900,'center',c)}
  X.restore()}
function S4(t){ // they build a sac and wrap it, layer after layer 17.0–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • طبقة بعد طبقة','3 • Layer after layer'),PRL,1);
  const n=Math.floor(lerp(0,14,seg(t,18.6,23)));const sac=seg(t,17.0,17.6);
  if(sac>0){X.save();X.globalAlpha*=sac;X.beginPath();X.arc(540,800,lerp(60,320,n/14)+20,0,7);X.strokeStyle=MANT;X.lineWidth=12;X.setLineDash([18,10]);X.stroke();X.restore()}
  cross(540,800,lerp(30,320,n/14),Math.max(n,0),t,1);if(n<1)worm(560,800,1.2,t,1);
  if(n>0)txt(T(`طبقة ${AR(n)}`,`Layer ${n}`),540,1210,52,PRL,900,'center',1);
  X.restore()}
function S5(t){ // thousands of thin layers over years 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • سنين','4 • Years'),SP,1);
  const g=eio(seg(t,23.2,26.4));pearlBall(540,800,lerp(120,260,g),t,1);
  const yr=Math.max(1,Math.ceil(g*3));txt(T(`سنة ${AR(yr)}`,`Year ${yr}`),540,1170,56,SP,900,'center',1);
  const k=seg(t,25.0,25.4);if(k>0)stroked(T('آلاف الطبقات!','Thousands of layers!'),540,470,T(72,66),PRL,'center',k,10);
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);
  oyster(540,960,1.3,.55,t,1,0,1);pearlBall(540,900,90,t,1);
  stroked(T('جرح صار جوهرة!','A wound turned gem!'),540,520,T(78,72),PRL,'center',seg(t,27.1,27.5),12);
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1230);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1232,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);oyster(540,960,1.35,.55,1,1,0,1);pearlBall(540,900,100,1,1);stroked(T('مو رمل!','Not sand!'),540,400,T(124,108),PRL,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
