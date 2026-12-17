/* Episode 07: Why countries can't just print more money. Each beat draws from S (see longlib.js). */
const ORANGE='#FF9F43',PAPER='#E9E2C8';
function dim(a){if(a<=0)return;X.save();X.globalAlpha*=a;X.fillStyle='rgba(6,20,15,.95)';X.fillRect(-300,-300,W+600,H+600);X.restore()}
function note(x,y,s,lab,col='#3C9A6E',rot=0,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(rot);X.scale(s,s);rr(-130,-60,260,120,10);X.fillStyle=col;X.fill();X.lineWidth=5;X.strokeStyle='rgba(255,255,255,.55)';rr(-118,-48,236,96,8);X.stroke();X.fillStyle='rgba(255,255,255,.25)';X.beginPath();X.arc(0,0,34,0,7);X.fill();X.fillStyle=WH;X.font='900 34px Cairo';X.textAlign='center';X.textBaseline='middle';X.fillText(lab,0,2);X.restore()}
function press(x,y,s,t,run=1){X.save();X.translate(x,y);X.scale(s,s);rr(-170,-150,340,250,18);X.fillStyle='#2C4A3E';X.fill();rr(-150,-130,300,40,8);X.fillStyle='#456B5C';X.fill();
  [-60,60].forEach((cx,i)=>{X.save();X.translate(cx,-20);X.rotate(t*6*run*(i?1:-1));X.fillStyle='#8FA89D';X.beginPath();X.arc(0,0,46,0,7);X.fill();X.strokeStyle=INK;X.lineWidth=6;for(let k=0;k<4;k++){X.rotate(Math.PI/2);X.beginPath();X.moveTo(0,0);X.lineTo(40,0);X.stroke()}X.restore()});
  X.fillStyle='#1B2328';X.fillRect(-120,60,240,26);X.restore();
  if(run>0)for(let k=0;k<5;k++){const p=((t*.9+k/5)%1);note(x+lerp(0,260*s,p),y+90*s+p*40*s,.55*s,'$','#3C9A6E',p*.4,run*cl((1-p)*3))}}
function loaf(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.fillStyle='#C98A3E';X.beginPath();X.ellipse(0,0,46,30,0,Math.PI,0);X.lineTo(46,18);X.lineTo(-46,18);X.closePath();X.fill();X.strokeStyle='#8A5A22';X.lineWidth=4;for(let i=-1;i<=1;i++){X.beginPath();X.moveTo(i*18-6,-22);X.lineTo(i*18+6,-8);X.stroke()}X.restore()}
function dial(x,y,r,v,a=1,lab=''){if(a<=0)return;X.save();X.globalAlpha*=a;X.lineWidth=26;[[GREEN,0,.33],[GOLD,.33,.66],[RED,.66,1]].forEach(([c,s0,s1])=>{X.strokeStyle=c;X.beginPath();X.arc(x,y,r,Math.PI+s0*Math.PI,Math.PI+s1*Math.PI);X.stroke()});
  const an=Math.PI+cl(v)*Math.PI;X.strokeStyle=WH;X.lineWidth=10;X.beginPath();X.moveTo(x,y);X.lineTo(x+Math.cos(an)*(r-20),y+Math.sin(an)*(r-20));X.stroke();X.fillStyle=WH;X.beginPath();X.arc(x,y,16,0,7);X.fill();X.restore();if(lab)txt(lab,x,y+60,34,WH,800,'center',a)}
function country(name,year,a){if(a<=0)return;txt(name,W/2,150,64,GOLD,900,'center',a);txt(year,W/2,215,36,MU,800,'center',a)}
function bars(x,y,vals,cols,maxH,p,labs,a=1){vals.forEach((v,i)=>{const h=maxH*v*eo(cl(p*1.4-i*.25));X.save();X.globalAlpha*=a;rr(x+i*220-70,y-h,140,h,12);X.fillStyle=cols[i];X.fill();X.restore();if(labs)txt(labs[i],x+i*220,y+40,30,WH,800,'center',a)})}
const BEATS={
hook(S){const {lt,L,ap}=S;
  if(ap(4)<=0){const a=1-ap(4);X.save();X.globalAlpha*=a;press(760,470,1.5,lt,1);X.restore();txt('Why not just print more?',W/2,170,64,WH,900,'center',a*ap(0));
    if(ap(2)>0)['Debts','Roads','Checks'].forEach((s,i)=>label(s,1380,330+i*110,[RED,BLUE,GREEN][i],38,seg(lt,L[2]+i*.5,L[2]+i*.5+.5)*a));
    if(ap(3)>0)label('Some countries tried it',W/2,880,GOLD,38,ap(3)*a)}
  if(ap(4)>0&&ap(6)<=0){const a=ap(4)*(1-ap(6));bigNumber('×2',560,420,220,RED,a);txt('every ~15 hours',560,580,44,WH,800,'center',a);
    if(ap(5)>0){note(1340,440,2.1,'100 TRILLION','#7A4FB0',-.05,ap(5)*a);txt('one banknote',1340,620,36,MU,800,'center',ap(5)*a)}}
  if(ap(6)>0){bigNumber('Print → ?',W/2,420,140,GOLD,ap(6));label('…and why even the US is careful',W/2,620,BLUE,40,ap(6))}
},
idea(S){const {lt,L,ap}=S;
  if(ap(6)<=0){const a=1-ap(6);X.save();X.globalAlpha*=a;press(560,450,1.3,lt,ap(1));X.restore();
    if(ap(1)>0){label('No tax rise',1280,320,GREEN,40,ap(1)*a);label('No lender needed',1280,420,GREEN,40,ap(1)*a)}
    if(ap(3)>0){const s=1+.06*Math.sin(lt*5);X.save();X.globalAlpha*=ap(3)*a;X.translate(1280,620);X.scale(s,s);X.fillStyle=RED;X.beginPath();X.arc(0,0,90,0,7);X.fill();X.restore();txt('PRINT',1280,622,40,WH,900,'center',ap(3)*a)}
    if(ap(5)>0)for(let i=0;i<5;i++)person(1080+i*100,860,.6,[BLUE,GREEN,PURPLE,GOLD,BLUE][i])}
  if(ap(6)>0){const p=eo(seg(lt,L[6],L[6]+3));X.strokeStyle=RED;X.lineWidth=10;X.beginPath();for(let i=0;i<=40;i++){const xx=lerp(400,1500,i/40*p),yy=lerp(760,300,Math.pow(i/40*p,2.2));i?X.lineTo(xx,yy):X.moveTo(xx,yy)}X.stroke();txt('PRICES',1560,260,46,RED,900,'center',ap(6));
    if(ap(7)>0){txt('A hidden tax',W/2,880,52,GOLD,900,'center',ap(7))}
    if(ap(8)>0){note(700,560,1.4,'$10','#3C9A6E',0,ap(8));arrowLine(860,560,1050,560,MU,8,ap(8),seg(lt,L[8],L[8]+1));txt('buys less',1200,560,44,WH,800,'center',ap(8))}}
},
auction(S){const {lt,L,ap}=S;
  const doubled=ap(3)>0,a=1-ap(8);
  if(a>0){txt('The island',W/2,140,48,GOLD,900,'center',ap(1)*a);for(let i=0;i<20;i++)loaf(380+(i%10)*60,330+Math.floor(i/10)*70,.7,ap(1)*a);txt('100 loaves',650,470,34,WH,800,'center',ap(1)*a);
    for(let i=0;i<(doubled?20:10);i++){const ap2=i<10?ap(1):seg(lt,L[3]+(i-10)*.12,L[3]+(i-10)*.12+.4);note(1180+(i%5)*110,330+Math.floor(i/5)*80,.45,'$10','#3C9A6E',0,ap2*a)}
    txt(doubled?'$200':'$100',1400,170,64,doubled?RED:GREEN,900,'center',ap(1)*a);
    if(ap(2)>0){loaf(800,700,1.5,a);txt(ap(6)>0?'$2':'$1',960,700,90,ap(6)>0?RED:GREEN,900,'left',ap(2)*a)}
    if(ap(4)>0)label('Same bread',500,860,MU,36,ap(4)*a);if(ap(5)>0)label('Twice the money',1400,860,GOLD,36,ap(5)*a);
    if(ap(7)>0)label('Nobody is richer',W/2,960,RED,36,ap(7)*a)}
  if(ap(8)>0&&ap(10)<=0){const b=ap(8)*(1-ap(10));for(let i=0;i<14;i++){const ph=(lt*.5+i/14)%1;note(lerp(300,1100,ph),300+rnd(i)*400,.5,'$','#3C9A6E',ph*2,b*(1-ph))}loaf(1350,520,1.8,b);loaf(1500,540,1.8,b);txt('too much money, too few goods',W/2,860,46,GOLD,900,'center',b)}
  if(ap(10)>0){const b=ap(10);bars(780,760,[.35,1],['#3C9A6E',RED],420,seg(lt,L[10],L[10]+2),['slow money growth','too fast'],b);txt('vs. the things it can buy',W/2,200,46,WH,800,'center',b);X.strokeStyle=GREEN;X.setLineDash([14,10]);X.lineWidth=5;X.beginPath();X.moveTo(560,760-420*.38);X.lineTo(1100,760-420*.38);X.stroke();X.setLineDash([]);txt('economy',1170,760-420*.38,30,GREEN,800,'left',b)}
},
germany(S){const {lt,L,ap}=S;country('GERMANY','1923',1);
  if(ap(3)<=0){const a=1-ap(3);press(600,520,1.2,lt,ap(1));label('War debts & reparations',1250,400,RED,38,ap(1)*a);if(ap(2)>0)bigNumber('Prices out of control',1250,560,56,ORANGE,ap(2)*a)}
  if(ap(3)>0&&ap(4)<=0){const a=ap(3)*(1-ap(4));note(560,500,1.5,'$1','#3C9A6E',0,a);txt('=',860,500,100,WH,900,'center',a);const v=lerp(1,4.2,eo(seg(lt,L[3],L[3]+2.5)));bigNumber(v.toFixed(1)+' TRILLION',1300,470,90,GOLD,a);txt('marks (Nov 1923)',1300,570,36,MU,800,'center',a)}
  if(ap(4)>0&&ap(7)<=0){const a=ap(4)*(1-ap(7));for(let i=0;i<5;i++)person(500+i*120,700,.9,[BLUE,GREEN,PURPLE,GOLD,BLUE][i]);label('Paid twice a day',650,880,GOLD,36,a);
    if(ap(5)>0){X.save();X.globalAlpha*=ap(5)*a;rr(1180,380,360,300,20);X.fillStyle=PANEL;X.fill();X.restore();txt('SAVINGS',1360,450,40,WH,900,'center',ap(5)*a);const p=eo(seg(lt,L[5],L[5]+2));X.save();X.globalAlpha*=ap(5)*a;rr(1240,620-170*(1-p),240,170*(1-p)+2,10);X.fillStyle=GREEN;X.fill();X.restore();label('≈ worthless',1360,740,RED,34,ap(5)*a*p)}
    if(ap(6)>0)label('New currency. Presses stopped.',W/2,960,GREEN,36,ap(6)*a)}
  if(ap(7)>0){const a=ap(7);[['Savers',RED,'lost'],['Owners of land & factories',GREEN,'held up']].forEach(([s,c,r],i)=>{const x=i?1320:600;X.save();X.globalAlpha*=a;rr(x-260,360,520,300,24);X.fillStyle=PANEL;X.fill();X.restore();txt(s,x,440,40,WH,900,'center',a);bigNumber(r,x,560,80,c,a)});
    if(ap(9)>0)label('Wealth moves from savers to owners of real things',W/2,800,GOLD,36,ap(9))}
},
hungary(S){const {lt,L,ap}=S;country('HUNGARY','1946',1);
  if(ap(2)<=0){const a=1-ap(2);bigNumber('Not Germany…',W/2,520,110,WH,a*(1-ap(1,.25)));if(ap(1)>0)pop(ap(1),W/2,560,()=>note(0,0,2.2,'PENGŐ','#B0784F',0,1))}
  if(ap(2)>0&&ap(4)<=0){const a=1-ap(4);txt('Worst on record',W/2,290,44,RED,900,'center',ap(1)*a);
    if(ap(2)>0){const cx=700,cy=580,r=170;X.save();X.globalAlpha*=ap(2)*a;X.fillStyle=PANEL;X.beginPath();X.arc(cx,cy,r,0,7);X.fill();X.strokeStyle=WH;X.lineWidth=8;X.stroke();X.lineWidth=10;const an=lt*1.4;X.beginPath();X.moveTo(cx,cy);X.lineTo(cx+Math.cos(an)*130,cy+Math.sin(an)*130);X.stroke();X.lineWidth=14;X.beginPath();X.moveTo(cx,cy);X.lineTo(cx+Math.cos(an/12)*90,cy+Math.sin(an/12)*90);X.stroke();X.restore();
      txt('15 hours',700,820,48,GOLD,900,'center',ap(2)*a);bigNumber('PRICE ×2',1300,560,110,RED,ap(2)*a)}
    if(ap(3)>0){coin(1180,760,40,ap(3)*a);txt('→',1260,760,60,WH,900,'center',ap(3)*a);coin(1340,760,40,ap(3)*a);coin(1400,760,40,ap(3)*a);txt('breakfast → next morning',1290,840,30,MU,800,'center',ap(3)*a)}}
  if(ap(4)>0){const a=ap(4)*(1-ap(6));note(W/2,430,2.3,'PENGŐ','#B0784F',0,a);txt('100,000,000,000,000,000,000',W/2,640,64,GOLD,900,'center',a);txt('100 quintillion pengő: a 1 with 20 zeros',W/2,720,36,WH,800,'center',a);
    if(ap(5)>0)label('Pengő → Forint (Aug 1946)',W/2,840,GREEN,40,ap(5)*a)}
  if(ap(6)>0){const a=ap(6);note(700,480,2,'FORINT','#3C9A6E',0,a);label('Strict limits on new money',1280,420,GREEN,38,a);if(ap(7)>0)bigNumber('TRUST',1280,580,120,GOLD,ap(7))}
},
zimbabwe(S){const {lt,L,ap}=S;country('ZIMBABWE','2008',1);
  if(ap(2)<=0){const a=1-ap(2);press(700,520,1.2,lt,ap(1));label('Printing to cover spending',1300,500,RED,38,ap(1)*a)}
  if(ap(2)>0&&ap(4)<=0){const a=ap(2)*(1-ap(4));const v=lerp(0,79.6,eo(seg(lt,L[2],L[2]+3)));bigNumber('≈ '+v.toFixed(1)+' BILLION %',W/2,450,110,RED,a);txt('monthly inflation, Nov 2008 (Hanke estimate)',W/2,580,38,WH,800,'center',a);if(ap(3)>0)label('Estimate: official data had stopped',W/2,720,MU,34,ap(3)*a)}
  if(ap(4)>0&&ap(6)<=0){const a=ap(4)*(1-ap(6));pop(ap(4),W/2,470,()=>note(0,0,2.6,'100 TRILLION','#4F6FB0',0,1));txt('Z$ note, January 2009',W/2,680,40,WH,800,'center',a);
    if(ap(5)>0){note(1500,820,.8,'US$','#3C9A6E',.1,ap(5)*a);note(420,820,.8,'RAND','#B08A4F',-.1,ap(5)*a);label('April 2009: own currency dropped',W/2,820,GOLD,36,ap(5)*a)}}
  if(ap(6)>0){const a=ap(6);store(620,520,1.8);label('Prices in US$',620,740,GREEN,38,a);if(ap(6)>0)note(1300,460,1.6,'100 TRILLION','#4F6FB0',.15,a);txt('souvenir',1300,620,44,GOLD,900,'center',a);if(ap(7)>0)label('When people refuse the money, it went too far',W/2,880,RED,36,ap(7))}
},
venezuela(S){const {lt,L,ap}=S;country('VENEZUELA','2018',1);
  if(ap(2)<=0){const a=1-ap(2);X.save();X.globalAlpha*=a;rr(520,380,160,300,16);X.fillStyle='#1B2328';X.fill();const lv=1-eo(seg(lt,L[1],L[1]+2));rr(530,670-280*lv,140,280*lv,10);X.fillStyle='#2B2B2B';X.fill();X.restore();txt('OIL',600,720,40,WH,900,'center',a);
    if(ap(1)>0){X.save();X.globalAlpha*=ap(1)*a;press(1250,520,1.1,lt,1);X.restore();label('Central bank funds spending',1250,780,RED,36,ap(1)*a)}}
  if(ap(2)>0&&ap(5)<=0){const a=ap(2)*(1-ap(5));bars(760,820,[.1,1],[ORANGE,RED],440,seg(lt,L[2],L[3]+1.5),['',''],a);txt('130,060%',760,330,52,ORANGE,900,'center',ap(2)*a);txt('central bank',760,870,32,WH,800,'center',ap(2)*a);
    if(ap(3)>0){txt('≈ 1.37 MILLION %',980,330,52,RED,900,'left',ap(3)*a);txt('IMF estimate',980,870,32,WH,800,'left',ap(3)*a)}
    if(ap(4)>0)label('Salaries ≈ worthless in a year',1450,560,GOLD,34,ap(4)*a)}
  if(ap(5)>0){const a=ap(5);note(700,480,1.6,'US$','#3C9A6E',0,a);label('Everyday shopping in dollars',700,660,GREEN,36,a);if(ap(6)>0){for(let i=0;i<6;i++){const p=(lt*.25+i/6)%1;X.save();X.globalAlpha*=ap(6)*(1-p);person(lerp(1150,1700,p),640,.7,[BLUE,GREEN,PURPLE][i%3]);X.restore()}label('Millions left',1400,800,RED,36,ap(6))}}
},
spiral(S){const {lt,L,ap}=S;
  const steps=['Prices rise','Spend cash fast','Raises & price hikes','Imports cost more','Govt prints more'];const cx=W/2,cy=520,R=290;
  if(ap(0)>0){X.save();X.globalAlpha*=ap(0);X.strokeStyle='rgba(255,90,95,.35)';X.lineWidth=10;X.beginPath();for(let i=0;i<=120;i++){const an=i/120*Math.PI*4+lt*.6,r=60+i*1.9;i?X.lineTo(cx+Math.cos(an)*r*.95,cy+Math.sin(an)*r*.7):X.moveTo(cx+Math.cos(an)*r*.95,cy+Math.sin(an)*r*.7)}X.stroke();X.restore()}
  if(ap(1)>0&&ap(2)<=0)bigNumber('People learn',cx,cy,100,GOLD,ap(1)*(1-ap(2)));
  steps.forEach((s,i)=>{const li=[2,3,4,5,6][i];const an=-Math.PI/2+i/5*Math.PI*2;label(s,cx+Math.cos(an)*R*1.45,cy+Math.sin(an)*R*1.05,[RED,ORANGE,GOLD,BLUE,PURPLE][i],34,ap(li))});
  if(ap(7)>0)bigNumber('LOOP',cx,cy,120,RED,ap(7)*(1-ap(9)));
  if(ap(9)>0){bigNumber('CONFIDENCE',cx,cy-20,90,GOLD,ap(9));txt('is what gives paper money value',cx,cy+60,34,WH,800,'center',ap(9))}
  if(ap(8)>0)label('Broken trust takes years to rebuild',cx,960,MU,32,ap(8));
},
fed(S){const {lt,L,ap}=S;country('UNITED STATES','2020-2022',1);
  if(ap(1)<=0){const a=1-ap(1);for(let i=0;i<8;i++)note(560+i*110,520+Math.sin(lt*2+i)*20,.8,'$','#3C9A6E',(i-4)*.05,a*seg(lt,i*.2,i*.2+.4));bigNumber('Trillions?',W/2,760,90,GOLD,a)}
  if(ap(3)<=0){const a=1-ap(3);if(ap(1)>0){X.save();X.globalAlpha*=ap(1)*a;rr(300,360,380,260,20);X.fillStyle='#1B2328';X.fill();X.restore();txt('$ + click',490,490,56,GREEN,900,'center',ap(1)*a);label('new money, electronic',490,680,BLUE,32,ap(1)*a)}
    if(ap(2)>0){bars(1100,800,[4.2/8.9,1],['#3C9A6E',GOLD],440,seg(lt,L[2],L[2]+2.5),['before pandemic','2022'],ap(2)*a);txt('$4.2T',1100,800-440*4.2/8.9-30,44,WH,900,'center',ap(2)*a);txt('$8.9T',1320,330,44,GOLD,900,'center',ap(2)*a*seg(lt,L[2]+1.5,L[2]+2.5));txt('Fed balance sheet',1210,250,36,MU,800,'center',ap(2)*a)}}
  if(ap(3)>0&&ap(7)<=0){const a=ap(3)*(1-ap(7));bigNumber('≈ 27%',600,460,150,GOLD,a);txt('money supply (M2) growth, Feb 2021',600,580,32,WH,800,'center',a);
    if(ap(4)>0){arrowLine(860,470,1060,470,MU,8,ap(4)*a,seg(lt,L[4],L[4]+1))}
    if(ap(5)>0){bigNumber('9.1%',1320,460,170,RED,ap(5)*a);txt('US inflation, June 2022',1320,590,32,WH,800,'center',ap(5)*a);txt('highest in about 40 years',1320,640,30,MU,800,'center',ap(5)*a)}
    if(ap(6)>0)label('Even the dollar follows the rule',W/2,820,GOLD,36,ap(6)*a)}
  if(ap(7)>0){const a=ap(7);[['Supply problems',ORANGE],['Energy shock',RED],['More money',GOLD]].forEach(([s,c],i)=>{X.save();X.globalAlpha*=a;rr(380+i*400,380,340,220,20);X.fillStyle=PANEL;X.fill();X.restore();txt(s,550+i*400,490,38,c,900,'center',seg(lt,L[7]+i*.4,L[7]+i*.4+.5))});if(ap(8)>0)label('a big part of the story',1350,680,GOLD,34,ap(8))}
},
limits(S){const {lt,L,ap}=S;
  if(ap(0)>0){dial(W/2,470,200,ap(0)>0&&ap(1)<=0?lerp(.05,.3,seg(lt,L[0],L[0]+1.5)):.3,ap(0)*(1-ap(1)),'9% ≠ hyperinflation')}
  const items=[['1','Real things to chase',GREEN,1],['2','Independent Fed',BLUE,2],['3','The world wants dollars',GOLD,4]];
  if(ap(1)>0)items.forEach(([n,s,c,li],i)=>{const a=ap(li);if(a<=0)return;const x=380+i*580;X.save();X.globalAlpha*=a;rr(x-250,300,500,340,26);X.fillStyle=PANEL;X.fill();X.restore();bigNumber(n,x,400,110,c,a);txt(s,x,540,36,WH,900,'center',a)});
  if(ap(1)>0&&ap(1)>0){if(ap(3)>0){label('Rates up, balance sheet down',960,730,BLUE,34,ap(3))}}
  if(ap(5)>0)label('Most countries have no such cushion',W/2,840,RED,36,ap(5));if(ap(6)>0)label('A privilege, not a guarantee',W/2,930,GOLD,32,ap(6));
},
rules(S){const {lt,L,ap}=S;
  if(ap(3)<=0){const a=1-ap(0)*0+(-ap(3));const b=ap(1)*(1-ap(3));bank(560,520,1.5);label('Creates money',560,720,GREEN,36,b);
    if(ap(2)>0){const p=lt-L[2];X.strokeStyle=GOLD;X.lineWidth=8;X.beginPath();for(let i=0;i<=40;i++){const xx=1000+i*16,yy=700-i*8-Math.sin(i*.5+p)*6;i?X.lineTo(xx,yy):X.moveTo(xx,yy)}X.stroke();X.strokeStyle=GREEN;X.beginPath();for(let i=0;i<=40;i++){const xx=1000+i*16,yy=720-i*8;i?X.lineTo(xx,yy):X.moveTo(xx,yy)}X.stroke();txt('money',1700,380,32,GOLD,800,'left',ap(2)*(1-ap(3)));txt('output',1700,420,32,GREEN,800,'left',ap(2)*(1-ap(3)))}}
  if(ap(3)>0&&ap(4)<=0){const a=ap(3)*(1-ap(4));dial(W/2,560,230,.2,a);bigNumber('≈ 2%',W/2,330,120,GREEN,a);txt('a year: not 0%, not 20%',W/2,700,40,WH,800,'center',a)}
  if(ap(4)>0&&ap(7)<=0){const a=ap(4)*(1-ap(7));label('Taxes',620,420,GREEN,44,a);label('Borrowing',620,540,GREEN,44,a);if(ap(5)>0){X.save();X.globalAlpha*=ap(5)*a;press(1300,470,1,lt,1);X.restore();label('the shortcut',1300,720,RED,38,ap(5)*a)}if(ap(6)>0)txt('Money isn\'t the wealth. Bread, homes and work are.',W/2,880,40,GOLD,900,'center',ap(6)*a)}
  if(ap(7)>0){bigNumber('More money…',W/2,400,110,WH,ap(7));bigNumber('to buy what?',W/2,560,120,GOLD,ap(8))}
},
outro(S){const {lt,ap}=S;
  press(560,480,1.2,lt,0);X.strokeStyle=RED;X.lineWidth=16;X.beginPath();X.moveTo(380,300);X.lineTo(740,680);X.stroke();label('Not a shortcut',560,780,GOLD,36,ap(0));
  if(ap(1)>0){const s=1+.05*Math.sin(lt*6);X.save();X.translate(1360,480);X.scale(s,s);rr(-220,-50,440,100,50);X.fillStyle=RED;X.fill();X.restore();txt('SUBSCRIBE',1360,482,44,WH,900,'center',ap(1));txt('How Money Moves',1360,570,40,GOLD,900,'center',ap(1))}
  txt('Educational content only. Not financial advice.',1360,640,28,MU,700,'center',ap(2));
}};
function drawCover(){bg(0);glow(560,540,460,'rgba(255,90,95,.3)');press(520,520,1.9,1.3,0);note(860,330,1.3,'100 TRILLION','#4F6FB0',-.12,1);note(300,780,1,'$','#3C9A6E',.2,1);
  bigNumber('JUST',1450,330,170,WH,1);bigNumber('PRINT',1450,510,190,GOLD,1);bigNumber('MORE?',1450,700,170,RED,1)}
window.BEATS=BEATS;window.drawCover=drawCover;
