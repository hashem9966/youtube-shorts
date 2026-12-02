window.__NL=14;
/* How Money Moves Short: money palette on the Shorts engine (1080x1920). Design time 0-30 s. */
const GOLD='#F5C542',GOLD2='#C9931E',GREEN='#1FD68A',BLUE='#4DA3FF',PURPLE='#9B7BFF',INK='#06140F',PANEL='#0F2A1F';
function bg(t){const g=X.createRadialGradient(W*.5,H*.38,100,W*.5,H*.45,H*.8);g.addColorStop(0,'#0F2E22');g.addColorStop(1,INK);X.fillStyle=g;X.fillRect(0,0,W,H);
  X.strokeStyle='rgba(31,214,138,.05)';X.lineWidth=2;for(let x=(-t*8)%90;x<=W;x+=90){X.beginPath();X.moveTo(x,0);X.lineTo(x,H);X.stroke()}for(let y=0;y<=H;y+=90){X.beginPath();X.moveTo(0,y);X.lineTo(W,y);X.stroke()}
  for(let i=0;i<30;i++){const x=rnd(i)*W,y=(rnd(i+50)*H-t*(10+rnd(i+3)*14))%H;X.fillStyle=`rgba(245,197,66,${.05+rnd(i+9)*.08})`;X.beginPath();X.arc(x,y<0?y+H:y,2+rnd(i+4)*3,0,7);X.fill()}}
const NL=window.__NL;const LS=i=>i*30/NL;const ap=(t,i,d=.45)=>eo(seg(t,LS(i)-.1,LS(i)-.1+d));const on=(t,a,b)=>sceneAlpha(t,LS(a)-.05,b>=NL?30.5:LS(b)+.05);
function pill(s,x,y,col,size=44,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.font=`800 ${size}px Cairo`;const w=X.measureText(s).width+56;rr(x-w/2,y-size*.85,w,size*1.7,size*.85);X.fillStyle='rgba(6,20,15,.85)';X.fill();X.lineWidth=4;X.strokeStyle=col;X.stroke();X.restore();txt(s,x,y+3,size,col,800,'center',a)}
function big(s,x,y,size,col,a=1){if(a<=0)return;stroked(s,x,y,size,col,'center',a,size*.09)}
function pop2(a,x,y,fn){if(a<=0)return;const s=back(cl(a));X.save();X.globalAlpha*=cl(a*1.5);X.translate(x,y);X.scale(s,s);fn();X.restore()}
function coin(x,y,r,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;const g=X.createLinearGradient(x-r,y-r,x+r,y+r);g.addColorStop(0,'#FFE38A');g.addColorStop(1,GOLD2);X.beginPath();X.arc(x,y,r,0,7);X.fillStyle=g;X.fill();X.font=`900 ${r*1.2}px Cairo`;X.textAlign='center';X.textBaseline='middle';X.fillStyle='#7A520C';X.fillText('$',x,y+r*.05);X.restore()}
function bill(x,y,s,rot=0,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(rot);X.scale(s,s);rr(-80,-40,160,80,8);X.fillStyle='#3C9A6E';X.fill();X.lineWidth=3;X.strokeStyle='#A6E3C4';X.stroke();X.fillStyle='#A6E3C4';X.beginPath();X.arc(0,0,22,0,7);X.fill();X.fillStyle='#1E5A40';X.font='900 30px Cairo';X.textAlign='center';X.textBaseline='middle';X.fillText('$',0,2);X.restore()}
function person(x,y,s,col=BLUE){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle=col;X.beginPath();X.arc(0,-62,34,0,7);X.fill();rr(-52,-22,104,96,40);X.fill();X.restore()}
function bank(x,y,s,col=GOLD){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle=col;X.beginPath();X.moveTo(-110,-50);X.lineTo(0,-110);X.lineTo(110,-50);X.closePath();X.fill();X.fillRect(-110,-48,220,16);for(let i=0;i<5;i++)X.fillRect(-92+i*42,-26,22,86);X.fillRect(-120,62,240,20);X.restore()}
function store(x,y,s){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#2C4A3E';rr(-90,-60,180,130,10);X.fill();for(let i=0;i<6;i++){X.fillStyle=i%2?WH:RED;X.beginPath();X.moveTo(-100+i*33.3,-60);X.lineTo(-100+(i+1)*33.3,-60);X.lineTo(-100+(i+1)*33.3,-30);X.arc(-100+(i+.5)*33.3,-30,16.6,0,Math.PI);X.closePath();X.fill()}X.fillStyle='#8FD3FF';rr(-70,-5,60,50,6);X.fill();X.fillStyle='#7A5232';rr(15,-5,50,75,6);X.fill();X.restore()}
function card(x,y,s,rot=0){X.save();X.translate(x,y);X.rotate(rot);X.scale(s,s);const g=X.createLinearGradient(-170,-105,170,105);g.addColorStop(0,'#1A6E52');g.addColorStop(1,'#0D3B2C');rr(-170,-105,340,210,22);X.fillStyle=g;X.fill();X.lineWidth=3;X.strokeStyle='rgba(255,255,255,.25)';X.stroke();rr(-130,-45,62,48,8);X.fillStyle=GOLD;X.fill();X.fillStyle='rgba(255,255,255,.8)';X.font='700 28px Cairo';X.textAlign='left';X.fillText('•••• •••• •••• 2048',-130,50);X.restore()}
function carIcon(x,y,s,col=BLUE){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle=col;rr(-90,-30,180,50,16);X.fill();X.beginPath();X.moveTo(-50,-30);X.lineTo(-25,-65);X.lineTo(35,-65);X.lineTo(60,-30);X.closePath();X.fill();X.fillStyle='#BFE3FF';X.fillRect(-30,-58,30,24);X.fillRect(8,-58,32,24);X.fillStyle='#111';[-50,50].forEach(v=>{X.beginPath();X.arc(v,22,20,0,7);X.fill()});X.restore()}
function endCard(t,i){const a=ap(t,i);if(a<=0)return;X.save();X.globalAlpha*=a;X.fillStyle='rgba(6,20,15,.9)';X.fillRect(0,0,W,1330);X.restore();coin(540,560,110,a);big('FULL VIDEO',540,800,96,GOLD,a);big('on the channel',540,900,60,WH,a);pill('How Money Moves',540,1040,GREEN,46,a)}
window.HIGHLIGHT=[['$100',GREEN],['$97.70',GREEN],['2.3%',RED],['swipe',RED],['fee',RED],['bank',BLUE],['rewards',GOLD],['cash',GREEN],['profit?',GOLD]];
function drawScenes(t){
  let a=on(t,0,3);if(a>0){X.save();X.globalAlpha*=a;const ci=eo(seg(t,0,.9));card(lerp(-200,540,ci),620,1.4,lerp(-.4,-.1,ci));pill('PAID IN FULL',540,880,GREEN,50,ap(t,0));
    big('$0 interest',540,1010,90,GREEN,ap(t,1));if(ap(t,2)>0)big('?',540,370,200,GOLD,ap(t,2));X.restore()}
  a=on(t,3,5);if(a>0){X.save();X.globalAlpha*=a;pop2(ap(t,3),540,880,()=>store(0,0,2));const p=eo(seg(t,LS(3)+.3,LS(3)+1.5));bill(lerp(140,540,p),lerp(420,700,p),1.5,0,ap(t,3));big('$100',540,380,130,GREEN,ap(t,3));
    if(ap(t,4)>0){X.save();X.globalAlpha*=ap(t,4);X.strokeStyle=RED;X.lineWidth=16;X.beginPath();X.moveTo(360,340);X.lineTo(720,420);X.stroke();X.restore()}X.restore()}
  a=on(t,5,8);if(a>0){X.save();X.globalAlpha*=a;const cx=540,cy=700,R=280,sh=.0236*6,cut=eo(seg(t,LS(5)+.2,LS(5)+1));
    X.beginPath();X.moveTo(cx,cy);X.arc(cx,cy,R,-Math.PI/2+sh*Math.PI*2,Math.PI*1.5);X.closePath();X.fillStyle=GREEN;X.fill();
    X.save();X.translate(Math.cos(-Math.PI/2+sh*Math.PI)*cut*70,Math.sin(-Math.PI/2+sh*Math.PI)*cut*70);X.beginPath();X.moveTo(cx,cy);X.arc(cx,cy,R,-Math.PI/2,-Math.PI/2+sh*Math.PI*2);X.closePath();X.fillStyle=RED;X.fill();X.restore();
    pill('Swipe fee',780,330,RED,44,ap(t,5));big('≈ 2.3%',540,1100,120,RED,ap(t,6)*(1-ap(t,7)));txt('(merchant groups’ estimate, 2025)',540,1200,32,MU,700,'center',ap(t,6)*(1-ap(t,7)));
    if(ap(t,7)>0){big('$97.70',540,cy,110,INK,ap(t,7));big('kept by the store',540,1100,64,WH,ap(t,7))}X.restore()}
  a=on(t,8,10);if(a>0){X.save();X.globalAlpha*=a;pop2(ap(t,8),540,1000,()=>bank(0,0,1.6,BLUE));pop2(ap(t,8),540,420,()=>store(0,0,1.3));
    for(let k=0;k<6;k++){const ph=((t-LS(8))*.6+k/6)%1;coin(540+Math.sin(ph*Math.PI)*120,lerp(520,880,ph),24,ap(t,8))}pill('Your bank',540,1210,BLUE,46,ap(t,9));X.restore()}
  a=on(t,10,13);if(a>0){X.save();X.globalAlpha*=a;
    pop2(ap(t,10),300,520,()=>{rr(-110,-90,220,180,16);X.fillStyle=PURPLE;X.fill();X.fillStyle=GOLD;X.fillRect(-18,-90,36,180);X.fillRect(-110,-18,220,36)});txt('Rewards',300,680,44,GOLD,800,'center',ap(t,10));
    pop2(ap(t,11),780,520,()=>store(0,0,1.2));if(ap(t,11)>0){const v=lerp(10,10.25,eo(seg(t,LS(11),LS(11)+1)));pill('$'+v.toFixed(2),780,690,GOLD,46,ap(t,11))}
    if(ap(t,12)>0){person(540,1060,1.3,MU);bill(700,1030,.9,.2,ap(t,12));txt('Pays cash. Still pays.',540,1240,46,WH,800,'center',ap(t,12))}X.restore()}
  endCard(t,13);
}
function drawCover(){bg(0);card(540,700,1.8,-.12);big('THEY',540,300,150,WH,1);big('STILL',540,450,150,WH,1);big('PROFIT',540,1060,170,GOLD,1)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
