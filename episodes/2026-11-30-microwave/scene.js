/* Episode: كيف يسخّن الميكروويف الطعام؟ (microwaves flip polar water molecules ~2.45 billion times/s; friction -> heat). Scene functions take DESIGN time t (0..30). */
const BODY='#D9DEE7',DARK='#2A3346',WAVE='#7FD4FF',HOTF='#FF7A3A',COOLP='#9FD3FF',OXY='#FF5A5A',HYD='#F4F7FB',PLUS='#FFB020',MINUS='#4FB3FF',STEAM='rgba(230,240,255,.8)';
window.HIGHLIGHT=[['الميكروويف',WAVE],['الطبق',COOLP],['الماء',WAVE],['طعامك',HOTF],['الطعام',HOTF],['موجات',WAVE],['الموجات',WAVE],['مشحونان',PLUS],['ملياري',G],['حرارة',HOTF],['يسخن',HOTF],['فيسخن',HOTF],['يرقّص',G],['المعدنية',MU],
 ['microwave',WAVE],['plate',COOLP],['water',WAVE],['food',HOTF],['waves',WAVE],['microwaves',WAVE],['charged',PLUS],['billion',G],['heat',HOTF],['heating',HOTF],['dance',G],['metal',MU]];

function oven(x,y,s,t,a=1,on=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);
  rr(-380,-230,760,460,36);X.fillStyle=BODY;X.fill();rr(-340,-190,520,380,22);X.fillStyle=DARK;X.fill();
  if(on>0){X.save();X.globalAlpha*=on*.35;X.fillStyle='#FFD580';rr(-340,-190,520,380,22);X.fill();X.restore()}
  rr(210,-190,130,380,18);X.fillStyle='#C3CAD6';X.fill();X.fillStyle='#2A3346';rr(235,-160,80,40,8);X.fill();X.fillStyle=G;X.font='900 26px Cairo';X.textAlign='center';X.textBaseline='middle';X.fillText('0:30',275,-139);
  X.fillStyle='#9AA6B8';[0,1].forEach(i=>{X.beginPath();X.arc(275,-40+i*90,26,0,7);X.fill()});X.restore()}
function plate(x,y,w,a=1,warm=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.ellipse(x,y,w,w*.22,0,0,7);X.fillStyle=warm>0?`rgb(${Math.round(lerp(159,255,warm*.5))},${Math.round(lerp(211,190,warm*.5))},${Math.round(lerp(255,170,warm*.5))})`:COOLP;X.fill();
  X.beginPath();X.ellipse(x,y-4,w*.7,w*.14,0,0,7);X.strokeStyle='rgba(255,255,255,.6)';X.lineWidth=3;X.stroke();X.restore()}
function food(x,y,w,a=1,hot=0,t=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.ellipse(x,y,w,w*.45,0,Math.PI,0);X.closePath();X.fillStyle=hot>0?`rgb(255,${Math.round(lerp(176,110,hot))},${Math.round(lerp(32,50,hot))})`:'#FFB020';X.fill();X.restore();
  if(hot>.2)for(let i=0;i<3;i++){const ph=(t*.6+i/3)%1;X.save();X.globalAlpha*=a*hot*(1-ph);X.strokeStyle=STEAM;X.lineWidth=7;X.lineCap='round';X.beginPath();for(let k=0;k<60;k+=4)X.lineTo(x-w*.4+i*w*.4+Math.sin(k*.15+t*4+i)*8,y-w*.4-ph*90-k);X.stroke();X.restore()}}
function waterMol(x,y,rot,s=1,a=1,signs=false){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(rot);X.scale(s,s);
  [-.92,.92].forEach(an=>{X.beginPath();X.arc(Math.sin(an)*44,-Math.cos(an)*44,20,0,7);X.fillStyle=HYD;X.fill()});X.beginPath();X.arc(0,0,36,0,7);X.fillStyle=OXY;X.fill();
  if(signs){X.fillStyle='#0b1020';X.font='900 40px Cairo';X.textAlign='center';X.textBaseline='middle';X.fillText('−',0,4);X.font='900 30px Cairo';[-.92,.92].forEach(an=>X.fillText('+',Math.sin(an)*44,-Math.cos(an)*44+2))}X.restore()}
function zigzag(x0,y0,x1,y1,t,a=1,col=WAVE,amp=18,wl=60){if(a<=0)return;const L=Math.hypot(x1-x0,y1-y0),an=Math.atan2(y1-y0,x1-x0);X.save();X.globalAlpha*=a;X.translate(x0,y0);X.rotate(an);X.strokeStyle=col;X.lineWidth=6;X.beginPath();
  for(let s=0;s<=L;s+=4)X.lineTo(s,Math.sin((s/wl)*Math.PI*2-t*12)*amp);X.stroke();X.restore()}

function S1(t){ // hook 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  const ti=eo(seg(t,0,.5));X.save();X.translate(0,lerp(-60,0,ti));X.globalAlpha*=ti;stroked(T('الطبق بارد؟','Cool plate?'),540,340,110,COOLP,'center',1,12);X.restore();
  oven(540,780,1.05,t,eo(seg(t,0,.5)),.6+.2*Math.sin(t*6));
  const hot=seg(t,1.7,2.6);plate(430,920,190,1,0);food(430,900,120,1,hot,t);
  txt(T('بارد','Cool'),430,1080,44,COOLP,900,'center',seg(t,.8,1.2));txt(T('ساخن','Hot'),430,760,44,HOTF,900,'center',hot);
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(850,520);X.scale(q*(1+.06*Math.sin(t*8)),q);stroked('?',0,0,170,SP,'center',1,14);X.restore()}
  X.restore();
}
function S2(t){ // magnetron fires microwaves that bounce off metal walls 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('١ • موجات دقيقة','1 • Microwaves'),WAVE,1);
  // cavity box
  X.save();rr(130,480,820,660,30);X.fillStyle='#1E2638';X.fill();X.lineWidth=12;X.strokeStyle='#9AA6B8';X.stroke();X.restore();
  const m=eo(seg(t,4.4,5.0));X.save();X.globalAlpha*=m;rr(820,500,110,120,16);X.fillStyle=G;X.fill();X.restore();txt(T('مصدر الموجات','Wave source'),770,450,38,G,900,'center',m);
  const w=seg(t,5.6,6.2);if(w>0){const pts=[[820,560],[180,760],[880,980],[220,1110]];const p=eio(seg(t,5.6,9.4))*3;
    for(let i=0;i<3;i++){const f=cl(p-i);if(f<=0)break;const [x0,y0]=pts[i],[x1,y1]=pts[i+1];zigzag(x0,y0,lerp(x0,x1,f),lerp(y0,y1,f),t,w)}}
  const wl=seg(t,8.2,8.6);if(wl>0){[[160,760],[900,980]].forEach(p=>burst(p[0],p[1],22,wl*(.5+.5*Math.sin(t*10))));txt(T('جدار معدني','Metal wall'),300,1190,38,MU,900,'center',wl)}
  plate(540,1060,150,1,0);food(540,1045,90,1,0,t);
  X.restore();
}
function S3(t){ // polar molecule flips ~2.45e9 /s 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٢ • جزيء الماء','2 • A water molecule'),OXY,1);
  const fld=seg(t,12.8,13.2),flip=Math.sin(t*9)*fld;
  // field arrows that flip direction
  if(fld>0){const dir=flip>=0?1:-1;for(let i=0;i<3;i++){const y=560+i*300;X.save();X.globalAlpha*=fld*.7;arrow(dir>0?170:910,y,dir>0?910:170,y,WAVE,6,1);X.restore()}}
  const s=back(seg(t,10.6,11.2));waterMol(540,860,flip*1.3,2.4*s,s>0?1:0,seg(t,11.4,11.8)>0);
  const lb=seg(t,11.4,11.8);if(lb>0){txt(T('طرف موجب','Positive end'),540,620,40,PLUS,900,'center',lb*(1-fld));txt(T('طرف سالب','Negative end'),540,1090,40,MINUS,900,'center',lb*(1-fld))}
  const cn=seg(t,14.8,15.2);if(cn>0){const n=Math.round(lerp(0,2450,eio(seg(t,14.8,16.2))))*1000000;X.save();X.globalAlpha*=cn;rr(180,1150,720,110,30);X.fillStyle='rgba(255,255,255,.08)';X.fill();X.restore();
    stroked(T(AR(n.toLocaleString('en-US'))+' /ث',n.toLocaleString('en-US')+' /s'),540,1205,56,G,'center',cn,9)}
  X.restore();
}
function S4(t){ // jiggling molecules collide -> heat -> food heats 16.8–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٣ • الحركة تصير حرارة','3 • Motion becomes heat'),HOTF,1);
  const zm=1-seg(t,20.6,21.0);
  if(zm>0){X.save();X.globalAlpha*=zm;const heat=seg(t,18.8,20.4);X.save();X.globalAlpha*=heat*.35;X.fillStyle=HOTF;rr(130,480,820,700,40);X.fill();X.restore();
    for(let i=0;i<16;i++){const bx=200+(i%4)*200,by=560+Math.floor(i/4)*160,j=(5+heat*12);waterMol(bx+Math.sin(t*20+i*1.7)*j,by+Math.cos(t*17+i)*j,Math.sin(t*9+i)*1.2,.7,1)}
    const sp=seg(t,17.2,17.6);if(sp>0)for(let i=0;i<5;i++){const ph=(t*1.5+i/5)%1;burst(280+rnd(i+70)*520,560+rnd(i+80)*500,16,sp*(1-ph))}
    X.restore()}
  const fa=seg(t,20.8,21.2);if(fa>0){X.save();X.globalAlpha*=fa;plate(540,1050,240,1,0);food(540,1030,160,1,eio(seg(t,21.0,22.6)),t);
    const th=eio(seg(t,21.0,22.6));rr(860,620,40,360,20);X.fillStyle='rgba(255,255,255,.15)';X.fill();rr(860,980-340*th,40,340*th,20);X.fillStyle=HOTF;X.fill();X.restore()}
  X.restore();
}
function S5(t){ // plate has no water; warms only from food 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('٤ • والطبق؟','4 • And the plate?'),COOLP,1);
  const warm=eio(seg(t,25.0,26.6));plate(540,1000,300,1,warm);food(540,975,170,1,1,t);
  for(let i=0;i<10;i++){waterMol(450+rnd(i+90)*180,890+rnd(i+95)*70,Math.sin(t*9+i),.35,1)}
  const nw=seg(t,23.2,23.6);if(nw>0){txt(T('لا ماء','No water'),300,1110,44,COOLP,900,'center',nw);X.save();X.globalAlpha*=nw;X.strokeStyle=RED;X.lineWidth=8;X.beginPath();X.moveTo(240,1050);X.lineTo(360,1170);X.stroke();X.restore()}
  const hf=seg(t,25.0,25.4);if(hf>0){[[460,1000,360,1040],[620,1000,720,1040]].forEach(p=>arrow(p[0],p[1],p[2],p[3],HOTF,8,hf));txt(T('حرارة من الطعام','Heat from the food'),540,1180,44,HOTF,900,'center',hf)}
  X.restore();
}
function S6(t){ // payoff 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('الخلاصة','Summary'),WH,1);
  for(let i=0;i<6;i++){const bx=230+(i%3)*310,by=640+Math.floor(i/3)*250;waterMol(bx+Math.sin(t*20+i)*12,by+Math.cos(t*16+i)*12,Math.sin(t*9+i)*1.2,1.0,back(seg(t,26.9+i*.08,27.3+i*.08)))}
  txt(T('ماء يرقص = طعام ساخن','Dancing water = hot food'),540,1080,52,G,900,'center',seg(t,27.3,27.7));
  const f=back(seg(t,28.6,29.0));if(f>0){const lab=T('تابع للمزيد','Follow for more');X.save();X.translate(540,1200);X.scale(f,f);X.font='900 44px Cairo';const w=X.measureText(lab).width+90;
    rr(-w/2,-38,w,76,38);X.fillStyle=RED;X.fill();X.restore();txt(lab,540,1202,44,WH,900,'center',f)}
  X.restore();
}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);oven(540,820,1.05,2,1,.6);plate(430,960,190,1,0);food(430,940,120,1,1,2);
  waterMol(780,520,.4,1.2,1);stroked(T('ماء يرقص!','Water dances!'),540,340,T(120,110),WAVE,'center',1,16)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
