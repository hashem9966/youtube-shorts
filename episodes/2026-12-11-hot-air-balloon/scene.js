/* Episode: ليش يطير المنطاد؟ (burner heats envelope air to ~100 C; hot air expands, molecules move faster and spread, some air leaves through the open bottom; the envelope holds less air so it is lighter than the same volume of cooler outside air; the cooler air pushes it up (buoyancy); letting the air cool brings it down). Design time 0..30. */
const ENV1='#FF5A4E',ENV2='#FFC94D',BASK='#8A5A33',FIRE='#FF8A1F',HOTC='#FF6A4D',COLD='#6EC3FF',SKY='#7FC8F8',UP='#5BE37D';
window.HIGHLIGHT=[['منطاد',ENV1],['المنطاد',ENV1],['محرك',MU],['للسما',SKY],['الهوا',COLD],['هوا',COLD],['الشعلة',FIRE],['مية',SP],['درجة',SP],['الحار',HOTC],['يتمدد',HOTC],['جزيئاته',HOTC],['تتباعد',HOTC],['أقل',SP],['أخف',SP],['البارد',COLD],['لفوق',UP],['بالحرارة',FIRE],
 ['balloon',ENV1],['engine',MU],['sky',SKY],['air',COLD],['flame',FIRE],['100',SP],['degrees',SP],['Hot',HOTC],['hot',HOTC],['expands',HOTC],['molecules',HOTC],['less',SP],['lighter',SP],['cold',COLD],['up',UP],['Heat',FIRE],['heat',FIRE]];

function cloud(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a*.9;X.shadowColor='transparent';X.fillStyle='#EAF4FF';[[0,0,60],[50,-20,50],[100,0,55],[-50,5,45]].forEach(([u,v,r])=>{X.beginPath();X.arc(x+u*s,y+v*s,r*s,0,7);X.fill()});X.restore()}
function sky(a=1,t=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.shadowColor='transparent';const g=X.createLinearGradient(0,260,0,1300);g.addColorStop(0,'#2E7DD1');g.addColorStop(1,'#9BD3FF');X.fillStyle=g;rr(90,300,900,990,30);X.fill();X.restore();
  X.save();rr(90,300,900,990,30);X.clip();cloud(220+((t*20)%900),520,1,a*.8);cloud(700+((t*14)%600)-300,820,.8,a*.7);cloud(420+((t*10)%500),1120,1.1,a*.6);X.restore()}
function balloon(x,y,s,t,a=1,flame=0,inside=0,heat=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);
  X.strokeStyle='#5B3A20';X.lineWidth=4;X.beginPath();X.moveTo(-70,150);X.lineTo(-45,260);X.moveTo(70,150);X.lineTo(45,260);X.stroke();
  X.beginPath();X.rect(-55,260,110,80);vfill(BASK,260,340);X.strokeStyle=shade(BASK,-.3);X.lineWidth=3;for(let i=1;i<4;i++){X.beginPath();X.moveTo(-55+i*27,262);X.lineTo(-55+i*27,338);X.stroke()}
  X.beginPath();X.moveTo(0,-240);X.bezierCurveTo(220,-240,240,40,80,150);X.lineTo(-80,150);X.bezierCurveTo(-240,40,-220,-240,0,-240);X.closePath();
  X.save();X.clip();for(let i=-4;i<=4;i++){X.beginPath();X.rect(i*52-26,-250,52,410);X.fillStyle=i%2?ENV1:ENV2;X.fill()}
  const g=X.createLinearGradient(-220,0,220,0);g.addColorStop(0,'rgba(0,0,0,.35)');g.addColorStop(.4,'rgba(255,255,255,.12)');g.addColorStop(1,'rgba(0,0,0,.4)');X.fillStyle=g;X.fillRect(-250,-260,500,420);
  if(inside>0){X.fillStyle=`rgba(10,20,40,${.75*inside})`;X.fillRect(-250,-260,500,420);const n=Math.round(lerp(40,18,heat));for(let i=0;i<n;i++){const sp=lerp(4,14,heat);const u=Math.sin(t*sp*.3+i*2.1)*150*(.4+rnd(i)*.6),v=-90+Math.cos(t*sp*.27+i*1.3)*140*(.4+rnd(i+9)*.6);X.beginPath();X.arc(u,v,9,0,7);X.fillStyle=heat>.5?HOTC:COLD;X.globalAlpha=a*inside;X.fill()}X.globalAlpha=a}
  X.restore();shine(-90,-150,40,70,1);
  if(flame>0){X.save();X.globalAlpha*=flame;flames(0,150,70,t,1);glow(0,120,120,'rgba(255,170,40,.8)',flame*(.6+.4*Math.sin(t*12)));X.restore()}
  X.restore()}
function mol(x,y,col,a=1){X.save();X.globalAlpha*=a;X.beginPath();X.arc(x,y,12,0,7);rfill(col,x,y,12);X.restore()}

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  sky(1,t);const rise=eio(seg(t,.2,3.8));balloon(540,lerp(930,640,rise),1.0,t,1,seg(t,1.4,1.7)*(1-seg(t,2.6,3)),0);
  const x=seg(t,.4,.8);if(x>0){X.save();X.globalAlpha*=x;txt(T('بدون محرك','No engine'),T(820,260),1180,46,WH,900,'center',1);X.restore()}
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(T(240,840),470);X.scale(q*(1+.06*Math.sin(t*8)),q);stroked('?',0,0,150,SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // the air inside, heated to ~100 C, expands 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • الهوا الحار','1 • Hot air'),HOTC,1);
  const h=seg(t,6.4,7.4);balloon(540,800,1.25,t,eo(seg(t,4.4,4.9)),seg(t,6.4,6.6),h,seg(t,6.6,8.4));
  if(h>0){X.save();X.translate(T(880,200),620);const r=back(seg(t,6.6,7.0));X.scale(r,r);X.beginPath();X.rect(-22,-130,44,200);X.fillStyle='#E8EEF6';X.fill();X.beginPath();X.arc(0,90,40,0,7);rfill(RED,0,90,40);X.beginPath();X.rect(-12,lerp(60,-110,h),24,lerp(30,200,h));X.fillStyle=RED;X.fill();X.restore();
    stroked(T('حوالي ١٠٠ درجة','About 100°'),T(800,280),430,54,SP,'center',seg(t,7.0,7.4),10)}
  const e=seg(t,8.4,8.8);if(e>0){for(let i=0;i<6;i++){const an=i/6*7;arrow(540+Math.cos(an)*250,700+Math.sin(an)*230,540+Math.cos(an)*320,700+Math.sin(an)*290,HOTC,10,e)}}
  X.restore()}
function S3(t){ // molecules speed up and spread; some leave the bottom; less air inside 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • جزيئات الهوا','2 • Air molecules'),HOTC,1);
  balloon(540,800,1.25,t,1,1,1,.6+.4*eio(seg(t,10.6,12.4)));
  const o=seg(t,12.6,13.0);if(o>0){for(let i=0;i<4;i++){const f=((t*.7+i*.25)%1);mol(540+(i-1.5)*40+Math.sin(i+t)*10,lerp(980,1220,f),HOTC,o*(1-f))}txt(T('يطلع من تحت','Escapes below'),540,1250,44,HOTC,900,'center',o)}
  const l=seg(t,14.6,15.0);if(l>0)stroked(T('هوا أقل = أخف','Less air = lighter'),540,470,70,SP,'center',l,10);
  X.restore()}
function S4(t){ // lighter than the cold air around; cold air pushes it up 17.0–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • الهوا البارد','3 • The cold air'),COLD,1);
  for(let i=0;i<46;i++){const u=110+rnd(i+200)*860,v=330+rnd(i+300)*940;if(Math.hypot(u-540,(v-760)*.8)<330)continue;mol(u+Math.sin(t+i)*4,v+Math.cos(t*.8+i)*4,COLD,.85)}
  const up=seg(t,20.8,23);balloon(540,lerp(780,700,eio(up)),1.05,t,1,0,0);
  const c=seg(t,18.8,19.2);if(c>0){txt(T('بارد وثقيل','Cold & heavy'),T(820,260),1240,44,COLD,900,'center',c);txt(T('حار وخفيف','Hot & light'),T(260,820),1240,44,HOTC,900,'center',c)}
  if(up>0){for(let i=0;i<4;i++){const x=300+i*160,o=(t*60+i*15)%40;arrow(x,1180-o,x,1080-o,UP,12,seg(t,20.8,21.2))}stroked(T('يدفعه لفوق!','Pushes it up!'),540,400,72,UP,'center',seg(t,21,21.4),10)}
  X.restore()}
function S5(t){ // to come down, the pilot lets the air cool 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • النزول','4 • Coming down'),COLD,1);
  sky(1,t);const d=eio(seg(t,25.0,26.6));balloon(540,lerp(700,880,d),1.0,t,1,1-seg(t,23.2,23.6),0);
  if(d>0){arrow(T(860,220),700,T(860,220),900,COLD,14,seg(t,25,25.4));txt(T('يبرد وينزل','Cools & sinks'),T(860,220),980,44,WH,900,'center',seg(t,25,25.4))}
  X.restore()}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);
  sky(1,t);balloon(540,760,1.0,t,1,1,0);
  stroked(T('يطير بالحرارة!','Flies on heat!'),540,450,84,FIRE,'center',seg(t,27.1,27.5),12);
  const f=back(seg(t,28.4,28.8));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1210);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1212,44,WH,900,'center',f)}
  X.restore()}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);sky(1,0);balloon(540,820,1.15,1,1,0,0);stroked(T('نار بس!','Just fire!'),540,420,T(124,108),FIRE,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
