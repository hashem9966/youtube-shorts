/* Episode: كيف يشتغل المغناطيس؟ (iron is made of tiny magnetic domains, each a little magnet; in ordinary iron they point randomly and cancel; in a magnet they are aligned so their fields add up; near a magnet, a nail's domains line up and it is attracted. Britannica: magnetic domain / ferromagnetism). Design time 0..30. */
const MN='#E8473B',MS='#3B7BE8',IRONC='#9AA7BA',DOM='#FFD23F',FIELD='#7FE3FF',FRIDGE='#E9EEF5';
window.HIGHLIGHT=[['مغناطيس',MN],['المغناطيس',MN],['مغناطيسات',DOM],['الثلاجة',FRIDGE],['حديد',IRONC],['مناطق',DOM],['مناطقه',DOM],['المسمار',IRONC],['مسمار',IRONC],['عشوائية',MU],['فتلغي',MU],['نفس',SP],['الاتجاه',SP],['قوية',SP],['ينجذب',FIELD],['وينجذب',FIELD],['مصففة',DOM],
 ['magnet',MN],['magnets',DOM],['fridge',FRIDGE],['iron',IRONC],['zones',DOM],['nail',IRONC],['way',SP],['same',SP],['strong',SP],['sticks',FIELD],['pulls',FIELD],['lined',DOM]];

function fridge(a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.rect(250,330,580,940);vfill(FRIDGE,330,1270);X.fillStyle='rgba(0,0,0,.12)';X.fillRect(250,700,580,8);X.beginPath();X.rect(T(290,750),420,26,220);vfill('#B9C3D0',420,640);X.beginPath();X.rect(T(290,750),760,26,300);vfill('#B9C3D0',760,1060);X.restore()}
function barMagnet(x,y,s,rot=0,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(rot);X.scale(s,s);X.beginPath();X.rect(-160,-45,160,90);vfill(MS,-45,45);X.beginPath();X.rect(0,-45,160,90);vfill(MN,-45,45);
  txt('S',-80,0,56,WH,900,'center',1);txt('N',80,0,56,WH,900,'center',1);shine(-60,-28,50,8,1);X.restore()}
function fridgeMag(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.beginPath();X.arc(0,0,70,0,7);rfill(MN,0,0,70);X.beginPath();X.arc(0,0,40,0,7);X.fillStyle=DOM;X.fill();txt('★',0,2,48,MN,900,'center',1);X.restore()}
function nailH(x,y,s,rot=0,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(rot);X.scale(s,s);X.beginPath();X.rect(-160,-12,300,24);vfill(IRONC,-12,12);X.beginPath();X.moveTo(140,-12);X.lineTo(185,0);X.lineTo(140,12);X.closePath();X.fillStyle=shade(IRONC,-.2);X.fill();X.beginPath();X.ellipse(-165,0,12,38,0,0,7);rfill(IRONC,-165,0,38);X.restore()}
/* grid of domains inside a circle; k=0 random, k=1 aligned (angle 'to') */
function domains(cx,cy,R,k,t,a=1,to=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.arc(cx,cy,R,0,7);X.fillStyle='#1B2433';X.fill();X.clip();
  const n=6,sz=2*R/n;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=cx-R+sz*(i+.5),y=cy-R+sz*(j+.5);const r0=rnd(i*7+j*13)*6.283,ang=r0+(((to-r0+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI)*k+Math.sin(t*2+i+j)*.05*(1-k);
    X.save();X.translate(x,y);X.strokeStyle='rgba(255,255,255,.08)';X.lineWidth=2;X.strokeRect(-sz/2,-sz/2,sz,sz);X.rotate(ang);X.beginPath();X.rect(-sz*.36,-sz*.12,sz*.36,sz*.24);X.fillStyle=MS;X.fill();X.beginPath();X.rect(0,-sz*.12,sz*.36,sz*.24);X.fillStyle=MN;X.fill();X.restore()}
  X.restore();X.save();X.globalAlpha*=a;X.lineWidth=8;X.strokeStyle=WH;X.beginPath();X.arc(cx,cy,R,0,7);X.stroke();X.restore()}
function fieldLines(x,y,s,a,t){if(a<=0)return;X.save();X.globalAlpha*=a*.8;X.strokeStyle=FIELD;X.lineWidth=4;X.setLineDash([14,10]);X.lineDashOffset=-t*60;for(let i=1;i<=3;i++){X.beginPath();X.ellipse(x,y,170*s+i*60*s,40*s+i*55*s,0,0,7);X.stroke()}X.restore()}

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  fridge(1);const st=eo(seg(t,.2,.5));fridgeMag(T(640,440),lerp(300,600,st),1.1,1);
  const z=seg(t,1.5,2.0);if(z>0){X.save();X.strokeStyle=WH;X.lineWidth=4;X.setLineDash([10,8]);X.globalAlpha*=z;X.beginPath();X.moveTo(T(640,440),670);X.lineTo(540,900);X.stroke();X.restore();domains(540,1040,190,0,t,z)}
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(T(260,820),470);X.scale(q*(1+.06*Math.sin(t*8)),q);stroked('?',0,0,150,SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // zoom into iron: tiny zones, each a tiny magnet 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • داخل الحديد','1 • Inside iron'),IRONC,1);
  const z=eio(seg(t,4.4,5.6));X.save();X.beginPath();X.rect(lerp(340,140,z),lerp(760,520,z),lerp(400,800,z),lerp(80,640,z));vfill(IRONC,500,1200);X.restore();
  const d=seg(t,6.4,6.9);if(d>0)domains(540,840,300,0,t,d);
  const m=back(seg(t,8.4,8.8));if(m>0){X.save();X.translate(540,840);X.scale(m,m);X.beginPath();X.arc(0,0,90,0,7);X.fillStyle='rgba(255,210,63,.18)';X.fill();X.restore();barMagnet(540,1230,.5,0,m)}
  X.restore()}
function S3(t){ // ordinary nail: random, they cancel, attracts nothing 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • مسمار عادي','2 • An ordinary nail'),IRONC,1);
  nailH(540,1180,1.3,0,1);domains(540,760,280,0,t,1);
  const c=seg(t,14.6,15.0);if(c>0){X.save();X.globalAlpha*=c;X.strokeStyle=RED;X.lineWidth=14;X.lineCap='round';X.beginPath();X.moveTo(400,620);X.lineTo(680,900);X.moveTo(680,620);X.lineTo(400,900);X.stroke();X.restore();txt(T('تلغي بعضها','They cancel out'),540,1080,48,WH,900,'center',c)}
  X.restore()}
function S4(t){ // in a magnet they all align; strength adds up 17.0–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • داخل المغناطيس','3 • Inside a magnet'),MN,1);
  const k=eio(seg(t,18.8,20.4));domains(540,780,260,k,t,1,T(Math.PI,0));
  barMagnet(540,1170,.9,0,1);const s=seg(t,20.8,21.2);fieldLines(540,1170,.7,s,t);
  if(s>0)stroked(T('قوة وحدة كبيرة!','One big force!'),540,455,64,SP,'center',s,10);
  X.restore()}
function S5(t){ // near a nail, its zones line up and it sticks 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • الجذب','4 • The pull'),FIELD,1);
  const pull=eio(seg(t,25.0,25.4));const mx=T(800,280),nx=lerp(T(330,750),T(520,560),pull);
  barMagnet(mx,1150,.8,0,1);nailH(nx,1150,.8,0,1);fieldLines(mx,1150,.8,1,t);
  domains(540,700,230,seg(t,23.4,24.8),t,1,T(Math.PI,0));
  if(pull>=1)stroked(T('طق!','Clack!'),540,1010,70,SP,'center',seg(t,25.4,25.7),10);
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);
  fridgeMag(540,640,1.1,1);domains(540,960,190,1,t,1,T(Math.PI,0));
  stroked(T('كلها لنفس الاتجاه!','All lined up!'),540,470,T(74,80),DOM,'center',seg(t,27.1,27.5),12);
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1230);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1232,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);domains(540,820,330,1,0,1,T(Math.PI,0));barMagnet(540,1220,.9,0,1);stroked(T('جيش صغير!','Tiny army!'),540,380,T(124,108),DOM,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
