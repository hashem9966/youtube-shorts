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
window.HIGHLIGHT=[['2%',GREEN],['Fed',BLUE],['quarter',RED],['third',RED],['1929',GOLD],['1933',GOLD],['fall,',RED],['buffer',GREEN],['wait.',RED],['jobs',RED],['debts',RED]];
function drawScenes(t){
  let a=on(t,0,3);if(a>0){X.save();X.globalAlpha*=a;pop2(ap(t,0),540,560,()=>bank(0,0,1.9,BLUE));pill('The Fed',540,800,BLUE,48,ap(t,0));
    if(ap(t,1)>0){const u=eo(seg(t,LS(1),LS(1)+1));X.save();X.globalAlpha*=ap(t,1);X.strokeStyle=GREEN;X.lineWidth=18;X.lineCap='round';X.beginPath();X.moveTo(300,1180);X.lineTo(300+u*480,1180-u*200);X.stroke();X.restore();big('+2% a year',540,980,96,GREEN,ap(t,1))}
    if(ap(t,2)>0)big('WHY?',540,330,130,GOLD,ap(t,2));X.restore()}
  a=on(t,3,7);if(a>0){X.save();X.globalAlpha*=a;big('USA 1929 → 1933',540,330,80,GOLD,ap(t,3));
    const g1=eo(seg(t,LS(4),LS(4)+1.2));rr(190,500,280,620*(1-g1*.24),16);X.fillStyle=BLUE;X.fill();txt('Prices',330,1200,46,WH,800,'center',1);big('−¼',330,580,90,WH,g1);
    if(ap(t,5)>0&&ap(t,6)<=0)pill('Sounds great?',780,800,GREEN,44,ap(t,5));
    if(ap(t,6)>0){const g2=eo(seg(t,LS(6),LS(6)+1.2));rr(610,500,280,620*(1-g2*.32),16);X.fillStyle=RED;X.globalAlpha=a*ap(t,6);X.fill();X.globalAlpha=a;txt('Real output',750,1200,46,WH,800,'center',ap(t,6));big('−⅓',750,580,90,WH,ap(t,6)*g2)}X.restore()}
  a=on(t,7,11);if(a>0){X.save();X.globalAlpha*=a;const cx=540,cy=760,R=300,rot=(t-LS(7))*.3;X.strokeStyle=MU;X.lineWidth=8;X.beginPath();X.arc(cx,cy,R*.62,rot,rot+Math.PI*1.7);X.stroke();
    const st=[['People wait',BLUE],['Sales fall',GOLD],['Jobs cut',RED],['Debts heavier',PURPLE]];st.forEach(([s,c],i)=>{const an=-Math.PI/2+i*Math.PI/2+rot;pill(s,cx+Math.cos(an)*R*.95,cy+Math.sin(an)*R,c,40,ap(t,7+i))});X.restore()}
  a=on(t,11,13);if(a>0){X.save();X.globalAlpha*=a;X.fillStyle='rgba(255,77,77,.18)';X.fillRect(90,930,850,260);txt('BELOW 0%: DEFLATION',540,1060,46,RED,900,'center',1);
    const y=lerp(900,650,eo(seg(t,LS(11),LS(11)+1.2)));X.strokeStyle=GREEN;X.lineWidth=10;X.setLineDash([24,16]);X.beginPath();X.moveTo(90,y);X.lineTo(940,y);X.stroke();X.setLineDash([]);txt('2%',140,y-40,48,GREEN,900,'center',1);pill('Safety buffer',540,(y+930)/2,GOLD,46,ap(t,11));
    if(ap(t,12)>0){const p=(t-LS(12))*120%850;carIcon(90+p,y-20,1,BLUE)}big('2% = buffer',540,380,110,GREEN,ap(t,11));X.restore()}
  endCard(t,13);
}
function drawCover(){bg(0);bank(540,700,2.2,BLUE);big('THE FED',540,300,140,WH,1);big('WANTS +2%',540,1080,130,GREEN,1)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
