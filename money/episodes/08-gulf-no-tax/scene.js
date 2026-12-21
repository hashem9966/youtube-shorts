/* Episode 08: How Gulf countries fund themselves with no income tax. Each beat draws from S (see longlib.js). */
const ORANGE='#FF9F43',OIL='#1C1C1C',SAND='#D9B36C';
function dim(a){if(a<=0)return;X.save();X.globalAlpha*=a;X.fillStyle='rgba(6,20,15,.95)';X.fillRect(-300,-300,W+600,H+600);X.restore()}
function payslip(x,y,s,a,taxA=0,tax0=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);rr(-170,-210,340,420,18);X.fillStyle='#F3F1EA';X.fill();X.fillStyle=INK;X.font='900 34px Cairo';X.textAlign='center';X.fillText('PAY SLIP',0,-150);
  X.font='800 26px Cairo';X.textAlign='left';X.fillText('Salary',-140,-80);X.fillText('Tax',-140,-20);X.fillText('Take home',-140,100);X.textAlign='right';X.fillText('$5,000',140,-80);X.fillStyle=tax0?GREEN:RED;X.fillText(tax0?'$0':'-$1,100',140,-20);X.fillStyle=INK;X.fillRect(-140,40,280,4);X.font='900 30px Cairo';X.fillText(tax0?'$5,000':'$3,900',140,100);X.restore()}
function derrick(x,y,s,t,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.strokeStyle='#8FA89D';X.lineWidth=8;X.beginPath();X.moveTo(-70,100);X.lineTo(0,-140);X.lineTo(70,100);X.moveTo(-45,20);X.lineTo(45,20);X.moveTo(-25,-60);X.lineTo(25,-60);X.stroke();
  const b=Math.sin(t*3)*0.25;X.save();X.translate(110,-10);X.rotate(b);X.fillStyle=GOLD;rr(-110,-12,220,24,8);X.fill();X.fillStyle=ORANGE;X.beginPath();X.arc(105,0,26,0,7);X.fill();X.restore();X.fillStyle='#456B5C';X.fillRect(90,-10,40,110);X.restore()}
function barrel(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);rr(-40,-55,80,110,12);const g=X.createLinearGradient(-40,0,40,0);g.addColorStop(0,'#2A2A2A');g.addColorStop(.5,'#4A4A4A');g.addColorStop(1,'#1A1A1A');X.fillStyle=g;X.fill();X.fillStyle=GOLD;X.fillRect(-40,-25,80,7);X.fillRect(-40,20,80,7);X.restore()}
function gov(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;bank(x,y,s,GOLD);X.restore()}
function pie(cx,cy,r,fr,c1,c2,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.beginPath();X.moveTo(cx,cy);X.arc(cx,cy,r,-Math.PI/2,-Math.PI/2+fr*Math.PI*2);X.closePath();X.fillStyle=c1;X.fill();X.beginPath();X.moveTo(cx,cy);X.arc(cx,cy,r,-Math.PI/2+fr*Math.PI*2,Math.PI*1.5);X.closePath();X.fillStyle=c2;X.fill();X.restore()}
function receipt(x,y,s,rows,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.fillStyle='#F3F1EA';X.beginPath();X.moveTo(-150,-200);X.lineTo(150,-200);for(let i=0;i<=10;i++)X.lineTo(150-i*30,200+(i%2?12:0));X.lineTo(-150,-200);X.fill();X.font='800 26px Cairo';rows.forEach(([l,v,c],i)=>{X.fillStyle=c||INK;X.textAlign='left';X.fillText(l,-125,-140+i*60);X.textAlign='right';X.fillText(v,125,-140+i*60)});X.restore()}
function stamp(s,x,y,col,rot,a){if(a<=0)return;const k=1+1.2*(1-eo(cl(a*2)));X.save();X.globalAlpha*=cl(a*2);X.translate(x,y);X.rotate(rot);X.scale(k,k);X.strokeStyle=col;X.lineWidth=7;X.font='900 40px Cairo';const w=X.measureText(s).width+50;rr(-w/2,-38,w,76,12);X.stroke();X.fillStyle=col;X.textAlign='center';X.textBaseline='middle';X.fillText(s,0,3);X.restore()}
function tile(name,x,y,col,a,sub){if(a<=0)return;X.save();X.globalAlpha*=a;rr(x-150,y-70,300,140,20);X.fillStyle=PANEL;X.fill();X.lineWidth=5;X.strokeStyle=col;X.stroke();X.restore();txt(name,x,y-6,38,WH,900,'center',a);if(sub)txt(sub,x,y+42,28,col,900,'center',a)}
const BEATS={
hook(S){const {lt,L,ap}=S;
  if(ap(3)<=0){const a=1-ap(3);payslip(560,500,1.3,ap(0)*a,0,1);
    if(ap(1)>0){['Saudi Arabia','UAE','Qatar','Kuwait','Bahrain'].forEach((s,i)=>label(s,1300,300+i*90,[GREEN,GOLD,PURPLE,BLUE,RED][i],34,seg(lt,L[1]+i*.4,L[1]+i*.4+.4)*a))}
    if(ap(2)>0){['Highways','Airports','Hospitals','New cities'].forEach((s,i)=>label(s,1600,300+i*90,MU,30,seg(lt,L[2]+i*.4,L[2]+i*.4+.4)*a))}}
  if(ap(3)>0&&ap(4)<=0){bigNumber('Who pays?',W/2,460,160,GOLD,ap(3)*(1-ap(4)))}
  if(ap(4)>0){const a=ap(4)*(1-ap(6));derrick(700,520,1.6,lt,a);bigNumber('OIL',1300,440,200,GOLD,a);if(ap(5)>0)label('…but not the whole story',1300,620,ORANGE,38,ap(5)*a)}
  if(ap(6)>0)bigNumber('Follow the money',W/2,H/2-40,120,GOLD,ap(6));
},
map(S){const {lt,L,ap}=S;
  const C=[['Kuwait',560,300,BLUE],['Bahrain',960,300,RED],['Qatar',1360,300,PURPLE],['Saudi Arabia',760,500,GREEN],['UAE',1160,500,GOLD],['Oman',960,700,ORANGE]];
  if(ap(8)<=0||true){const a0=1-ap(8)*.0;C.forEach(([n,x,y,c],i)=>{const isOman=n==='Oman';const a=(isOman?ap(4):ap(1))*a0;tile(n,x,y,c,a,isOman?(ap(5)>0?'5% from 2028':''):'0% income tax')})}
  if(ap(2)>0&&ap(4)<=0)label('Most countries: income tax is a top revenue source',W/2,860,MU,32,ap(2)*(1-ap(4)));
  if(ap(3)>0&&ap(4)<=0)label('No tax line on the pay slip',W/2,940,GREEN,32,ap(3)*(1-ap(4)));
  if(ap(6)>0)label('Only above OMR 42,000/yr (≈ $109k)',960,850,ORANGE,34,ap(6));
  if(ap(7)>0)label('First personal income tax in the Gulf',960,930,GOLD,32,ap(7)*(1-ap(8)));
  if(ap(8)>0)label('Business still pays: zakat or corporate tax',960,930,BLUE,32,ap(8));
},
oil(S){const {lt,L,ap}=S;
  if(ap(3)<=0){const a=1-ap(3);txt('Saudi government revenue, 2024',W/2,170,44,WH,900,'center',ap(0)*a);
    if(ap(1)>0){const v=lerp(0,1.26,eo(seg(lt,L[1],L[1]+2)));bigNumber('SAR '+v.toFixed(2)+' TRILLION',W/2,280,70,GOLD,ap(1)*a)}
    if(ap(2)>0){const fr=.6*eo(seg(lt,L[2],L[2]+2));pie(W/2,600,220,fr,OIL,'#3C9A6E',ap(2)*a);X.save();X.globalAlpha*=ap(2)*a;X.strokeStyle=GOLD;X.lineWidth=5;X.beginPath();X.arc(W/2,600,220,0,7);X.stroke();X.restore();label('Oil ≈ 60%',W/2-420,560,GOLD,44,ap(2)*a);label('Non-oil ≈ 40%',W/2+420,640,GREEN,40,ap(2)*a)}}
  if(ap(3)>0&&ap(5)<=0){const a=ap(3)*(1-ap(5));txt('KUWAIT, 2024',W/2,170,52,BLUE,900,'center',a);const fr=.93*eo(seg(lt,L[4],L[4]+2));pie(W/2,560,230,fr,OIL,'#3C9A6E',ap(4)*a);if(ap(4)>0)label('Oil > 90% of revenue (IMF data)',W/2,880,GOLD,38,ap(4)*a)}
  if(ap(5)>0){const a=ap(5);person(360,600,1.3,BLUE);person(470,620,1.1,GREEN);arrowLine(540,560,700,560,GREEN,10,a,seg(lt,L[5],L[5]+1));gov(800,560,1,a);txt('Most countries: taxes from people',580,780,32,WH,800,'center',a);
    if(ap(6)>0){gov(1180,560,1,ap(6));for(let i=0;i<5;i++){const p=(lt*.35+i/5)%1;barrel(lerp(1700,1290,p),560,.7,ap(6)*Math.min(1,(1-p)*4))}txt('Gulf: the world buys the oil',1450,780,32,GOLD,900,'center',ap(6))}
    if(ap(7)>0)label('People keep more of what they earn',700,930,GREEN,32,ap(7));if(ap(8)>0)label('Budget rides a global price',1350,930,RED,32,ap(8))}
},
owner(S){const {lt,L,ap}=S;
  X.save();X.fillStyle='#2A1F12';X.globalAlpha*=ap(1);X.fillRect(200,640,1520,220);X.restore();
  for(let i=0;i<7;i++){X.save();X.globalAlpha*=ap(1)*.9;X.fillStyle=OIL;X.beginPath();X.ellipse(330+i*210,750,70+rnd(i)*30,40,0,0,7);X.fill();X.restore()}
  derrick(520,520,1,lt,ap(0));gov(1380,500,1.3,ap(1));label('Belongs to the state',1380,660,GOLD,34,ap(1));
  if(ap(2)>0){const p=eo(seg(lt,L[2],L[2]+2));arrowLine(700,500,1180,500,GOLD,10,ap(2),p);['Royalties','Taxes','Dividends'].forEach((s,i)=>label(s,940,300+i*70,[GREEN,BLUE,PURPLE][i],30,seg(lt,L[2]+.6+i*.4,L[2]+1+i*.4)))}
  if(ap(3)>0&&ap(6)<=0){X.save();X.globalAlpha*=ap(3)*(1-ap(6));rr(760,140,400,90,20);X.fillStyle=PANEL;X.fill();X.restore();txt('ARAMCO: mostly state-owned',960,190,32,WH,900,'center',ap(3)*(1-ap(6)))}
  if(ap(4)>0&&ap(6)<=0)stamp('OWNER, NOT TAX COLLECTOR',960,940,GOLD,-.03,ap(4)*(1-ap(6)));
  if(ap(6)>0)label('Elsewhere: private owners pay tax on it',960,190,MU,34,ap(6)*(1-ap(7)));if(ap(7)>0)bigNumber('Country = shareholder',960,190,70,GOLD,ap(7));
},
deal(S){const {lt,L,ap}=S;
  if(ap(2)<=0){const a=1-ap(2);bigNumber('RENTIER STATE',W/2,380,120,GOLD,ap(0)*a);if(ap(1)>0)txt('lives on resource income, not taxes',W/2,520,44,WH,800,'center',ap(1)*a)}
  if(ap(2)>0){const a=ap(2);gov(560,460,1.2,a);for(let i=0;i<4;i++)person(1250+i*110,560,.9,[BLUE,GREEN,PURPLE,GOLD][i]);
    if(ap(3)>0){['Public jobs','Cheap energy','Healthcare & school','Housing'].forEach((s,i)=>{const p=seg(lt,L[3]+i*.6,L[3]+i*.6+1);label(s,lerp(720,1000,eo(p)),300+i*80,[GREEN,ORANGE,BLUE,PURPLE][i],30,cl(p*3))})}
    if(ap(4)>0)label('Little or no tax',1420,720,GOLD,36,ap(4));
    if(ap(5)>0){barrel(560,760,.9,ap(5));barrel(660,760,.9,ap(5));barrel(760,760,.9,ap(5));txt('lots of oil, fewer people',660,870,30,MU,800,'center',ap(5))}
    if(ap(6)>0)stamp('THE CATCH?',W/2,930,RED,.04,ap(6)*(1-ap(7)));if(ap(7)>0)label('Works only while oil money keeps up',W/2,940,RED,34,ap(7))}
},
breakeven(S){const {lt,L,ap}=S;
  const x0=300,x1=1620,y0=780,y1=260;X.save();X.globalAlpha*=ap(0);X.strokeStyle=MU;X.lineWidth=4;X.beginPath();X.moveTo(x0,y1);X.lineTo(x0,y0);X.lineTo(x1,y0);X.stroke();X.restore();
  const pts=[110,105,60,45,50,65,60,40,70,100,80,75,68];const p=eo(seg(lt,L[1],L[2]+2));
  X.save();X.globalAlpha*=ap(1);X.strokeStyle=GOLD;X.lineWidth=8;X.beginPath();pts.forEach((v,i)=>{const fr=i/(pts.length-1);if(fr>p)return;const xx=lerp(x0,x1,fr),yy=y0-(v/120)*(y0-y1);i?X.lineTo(xx,yy):X.moveTo(xx,yy)});X.stroke();X.restore();txt('Oil price ($/barrel, illustration)',x0+20,y1-30,28,MU,800,'left',ap(1));
  if(ap(2)>0){label('2014 crash',lerp(x0,x1,2/12),y0-(55/120)*(y0-y1)+70,RED,28,ap(2));label('2020: US contract < $0',lerp(x0,x1,7/12),y0+40,RED,28,ap(2))}
  if(ap(3)>0){const by=y0-(92/120)*(y0-y1);X.save();X.globalAlpha*=ap(3);X.setLineDash([18,12]);X.strokeStyle=RED;X.lineWidth=6;X.beginPath();X.moveTo(x0,by);X.lineTo(x1,by);X.stroke();X.setLineDash([]);X.restore();label('Breakeven',x1-120,by-40,RED,32,ap(3))}
  if(ap(5)>0&&ap(7)<=0)label('Saudi Arabia: above $90 (IMF & other estimates)',W/2,160,RED,34,ap(5)*(1-ap(7)));
  if(ap(6)>0&&ap(7)<=0){const uy=y0-(55/120)*(y0-y1);X.save();X.globalAlpha*=ap(6)*(1-ap(7));X.setLineDash([18,12]);X.strokeStyle=GREEN;X.lineWidth=6;X.beginPath();X.moveTo(x0,uy);X.lineTo(x1,uy);X.stroke();X.setLineDash([]);X.restore();label('UAE: much lower',x1-150,uy+40,GREEN,30,ap(6)*(1-ap(7)))}
  if(ap(7)>0&&ap(9)<=0)label('Below the line → spending > earning',W/2,160,ORANGE,36,ap(7)*(1-ap(9)));
  if(ap(8)>0&&ap(9)<=0){dim(ap(8)*.85*(1-ap(9)));bigNumber('≈ SAR 116 BILLION',W/2,460,110,RED,ap(8)*(1-ap(9)));txt('Saudi budget deficit, 2024',W/2,580,40,WH,800,'center',ap(8)*(1-ap(9)))}
  if(ap(9)>0){dim(ap(9)*.85);label('Borrow (sell bonds)',700,480,BLUE,44,ap(9));label('Use savings',1220,480,GREEN,44,ap(9));if(ap(10)>0)txt("…but not forever",W/2,640,48,GOLD,900,'center',ap(10))}
},
funds(S){const {lt,L,ap}=S;
  if(ap(2)<=0){const a=1-ap(2);barrel(600,520,1.6,a*ap(0));arrowLine(720,520,1100,520,GOLD,10,a*ap(1),seg(lt,L[1],L[1]+1));X.save();X.globalAlpha*=a*ap(1);rr(1150,380,360,300,30);X.fillStyle='#2C4A3E';X.fill();X.strokeStyle=GOLD;X.lineWidth=8;X.beginPath();X.arc(1330,530,70,0,7);X.stroke();X.restore();txt('Wealth fund',1330,720,40,GOLD,900,'center',a*ap(1))}
  if(ap(2)>0&&ap(4)<=0){const a=ap(2)*(1-ap(4));bigNumber('1953',W/2,380,180,GOLD,a);txt('Kuwait: the world\'s oldest sovereign wealth fund',W/2,520,40,WH,800,'center',a);if(ap(3)>0)label('Estimated ≈ $1 trillion (not disclosed)',W/2,650,GREEN,38,ap(3)*a)}
  if(ap(4)>0&&ap(7)<=0){const a=ap(4)*(1-ap(7));['Kuwait','Abu Dhabi','Qatar','Saudi Arabia'].forEach((s,i)=>tile(s,360+i*400,330,[BLUE,GOLD,PURPLE,GREEN][i],a,''));
    if(ap(5)>0){['Shares','Property','Companies'].forEach((s,i)=>{const p=(lt*.35+i/3)%1;label(s,lerp(400,1500,p),560+i*80,[GREEN,BLUE,ORANGE][i],32,ap(5)*a*Math.sin(p*Math.PI))});txt('all over the world',W/2,830,36,MU,800,'center',ap(5)*a)}
    if(ap(6)>0)label('Oil that runs out → investments that keep paying',W/2,930,GOLD,34,ap(6)*a)}
  if(ap(7)>0){label('Norway does it too',W/2,300,BLUE,40,ap(7));if(ap(8)>0){bars2(lt,L[8],ap(8))}}
},
vat(S){const {lt,L,ap}=S;
  if(ap(1)<=0)bigNumber('No income tax ≠ no tax',W/2,460,100,GOLD,ap(0)*(1-ap(1)));
  if(ap(1)>0&&ap(4)<=0){const a=ap(1)*(1-ap(4));const r15=ap(2)>0;receipt(620,500,1.3,[['Shopping','$100'],['VAT',r15?'$15':'$5',RED],['TOTAL',r15?'$115':'$105']],a);if(ap(1)>0)label('2018: Saudi & UAE VAT 5%',1350,380,GREEN,36,a);if(r15){stamp('15%',1350,560,RED,-.1,ap(2)*a);txt('Saudi Arabia, July 2020',1350,680,34,WH,800,'center',ap(2)*a)}if(ap(3)>0)label('Higher than most US state sales taxes',1350,800,GOLD,32,ap(3)*a)}
  if(ap(4)>0&&ap(6)<=0){const a=ap(4)*(1-ap(6));payslip(520,500,1.1,a,0,1);label('Earn: $0 tax',520,800,GREEN,36,a);card(1350,460,1.2,-.08);label('Spend: you pay',1350,800,RED,36,a);if(ap(5)>0)label('+ excise: tobacco, sugary drinks',W/2,920,ORANGE,32,ap(5)*a)}
  if(ap(6)>0&&ap(7)<=0){const a=ap(6)*(1-ap(7));store(700,520,1.6);bigNumber('9%',1300,440,200,BLUE,a);txt('UAE corporate tax, from June 2023',1300,600,36,WH,800,'center',a);txt('on profits above AED 375,000',1300,650,32,MU,800,'center',a)}
  if(ap(7)>0){const a=ap(7);terminal(760,520,1.3,Math.sin(lt*8)>0?1:0);label('Built into every receipt',1300,440,GREEN,38,a);if(ap(8)>0)label('Everyone who spends pays it, visitors too',1300,560,GOLD,34,ap(8))}
},
fees(S){const {lt,L,ap}=S;
  if(ap(2)<=0){const a=1-ap(2);for(let i=0;i<10;i++)person(380+i*130,600,.9,i<8?ORANGE:GREEN);X.save();X.globalAlpha*=ap(1)*a;X.restore();if(ap(1)>0)label('Most workers are foreign',W/2,820,ORANGE,38,ap(1)*a);if(ap(0)>0)bigNumber('FEES',W/2,320,140,GOLD,ap(0)*a)}
  if(ap(2)>0&&ap(4)<=0){const a=ap(2)*(1-ap(4));person(560,600,1.4,ORANGE);person(700,640,1,BLUE);person(800,660,.8,PURPLE);stamp('SAR 400 / month',1320,420,RED,-.06,ap(2)*a);txt('per family member (Saudi Arabia)',1320,520,34,WH,800,'center',ap(2)*a);
    if(ap(3)>0){stamp('SAR 800 / month',1320,680,ORANGE,.05,ap(3)*a);txt('employer levy per foreign worker*',1320,780,30,WH,800,'center',ap(3)*a);txt('*when foreigners outnumber Saudis',1320,830,26,MU,700,'center',ap(3)*a)}}
  if(ap(4)>0){const a=ap(4);['VISA','RESIDENCY','LICENCE','SERVICES'].forEach((s,i)=>stamp(s,420+i*360,420+(i%2)*80,[GOLD,BLUE,GREEN,PURPLE][i],(i%2?.06:-.06),seg(lt,L[4]+i*.4,L[4]+i*.4+.6)));
    if(ap(5)>0)label('Not called income tax. Still budget money.',W/2,720,GOLD,36,ap(5));if(ap(6)>0)label('For many families, it feels like a tax',W/2,820,ORANGE,34,ap(6))}
},
why(S){const {lt,L,ap}=S;
  if(ap(4)<=0){const a=1-ap(4);bigNumber('Why not tax income?',W/2,200,80,WH,ap(0)*a);
    if(ap(2)>0){const k=1+.04*Math.sin(lt*6);X.save();X.globalAlpha*=ap(2)*a;X.translate(W/2,520);X.scale(k,k);X.strokeStyle=RED;X.lineWidth=60;X.beginPath();X.arc(0,0,130,Math.PI,0);X.stroke();X.fillStyle=WH;X.fillRect(-160,-10,60,50);X.fillRect(100,-10,60,50);X.restore();txt('0% income tax',W/2,560,34,GOLD,900,'center',ap(2)*a);
      ['Talent','Companies','Investment'].forEach((s,i)=>{const p=eo(cl((lt-L[2])/2.5-i*.15));const sx=[300,1620,300][i],sy=[400,420,760][i];label(s,lerp(sx,W/2+(i-1)*260,p*.7),lerp(sy,700,p*.7),[BLUE,GREEN,PURPLE][i],32,ap(2)*a)})}
    if(ap(3)>0)label('Dubai · Riyadh',W/2,860,GOLD,34,ap(3)*a)}
  if(ap(4)>0){const a=ap(4);[['The deal','Politically sensitive',ORANGE,4],['No tax machine','Never needed to build one',BLUE,5],['Tax spending first','VAT · corporate · fees',GREEN,6]].forEach(([h,s,c,li],i)=>{const b=ap(li);if(b<=0)return;const x=420+i*540;X.save();X.globalAlpha*=b;rr(x-240,330,480,300,24);X.fillStyle=PANEL;X.fill();X.restore();txt(h,x,440,40,c,900,'center',b);txt(s,x,520,30,WH,800,'center',b)});
    if(ap(7)>0)label('Tax what you buy and what firms earn, before salaries',W/2,760,GOLD,34,ap(7))}
},
future(S){const {lt,L,ap}=S;
  if(ap(2)<=0){const a=1-ap(2);const v=1-.5*eo(seg(lt,L[1],L[1]+3));barrel(560,560,2.2*v+.4,a);for(let i=0;i<6;i++)person(1150+i*100,600,.8+(ap(1)*.2*i/6),[BLUE,GREEN,PURPLE,GOLD,ORANGE,BLUE][i]);label('Populations grow',1400,760,BLUE,34,ap(1)*a);label('Oil won\'t last forever',560,820,RED,34,ap(1)*a)}
  if(ap(2)>0&&ap(3)<=0){const a=ap(2)*(1-ap(3));['Tourism','Finance','Logistics','Technology','Entertainment'].forEach((s,i)=>{const an=-Math.PI/2+i/5*Math.PI*2;label(s,W/2+Math.cos(an)*420,520+Math.sin(an)*250,[GOLD,GREEN,BLUE,PURPLE,ORANGE][i],36,seg(lt,L[2]+i*.4,L[2]+i*.4+.5)*a)});bigNumber('Beyond oil',W/2,520,80,WH,a)}
  if(ap(3)>0&&ap(4)<=0){const a=ap(3)*(1-ap(4));pie(W/2,540,220,.4,'#3C9A6E',OIL,a);label('Non-oil ≈ SAR 500 billion (≈ 40%)',W/2,850,GREEN,38,a);txt('Saudi Arabia, 2024',W/2,240,40,WH,800,'center',a)}
  if(ap(4)>0){const a=ap(4)*(1-ap(6));tile('Oman',700,500,ORANGE,a,'5% from 2028');arrowLine(880,500,1150,500,MU,8,a,seg(lt,L[4],L[4]+1.5));tile('The region?',1330,500,MU,a,'slowly');if(ap(5)>0)label('Oil pays most of the bill today. What pays next?',W/2,760,GOLD,34,ap(5)*a)}
  if(ap(6)>0){payslip(620,500,1.1,ap(6),0,1);label('Tax-free salary: real',620,820,GREEN,34,ap(6));gov(1320,470,1.2,ap(6));label('The bill: paid another way',1320,700,GOLD,34,ap(6))}
},
outro(S){const {lt,ap}=S;
  ['Oil','State ownership','Spending taxes','Fees'].forEach((s,i)=>label(s,560,320+i*100,[GOLD,GREEN,RED,ORANGE][i],38,ap(0)));
  if(ap(1)>0){const s=1+.05*Math.sin(lt*6);X.save();X.translate(1360,480);X.scale(s,s);rr(-220,-50,440,100,50);X.fillStyle=RED;X.fill();X.restore();txt('SUBSCRIBE',1360,482,44,WH,900,'center',ap(1));txt('How Money Moves',1360,570,40,GOLD,900,'center',ap(1))}
  txt('Educational content only. Not financial advice.',1360,640,28,MU,700,'center',ap(2));
}};
function bars2(lt,l0,a){['Small fund','Big fund'].forEach((s,i)=>{const h=[120,380][i]*eo(seg(lt,l0+i*.3,l0+i*.3+1.2));X.save();X.globalAlpha*=a;rr(720+i*360,800-h,200,h,14);X.fillStyle=[MU,GOLD][i];X.fill();X.restore();txt(s,820+i*360,850,30,WH,800,'center',a)});txt('less tied to this year\'s oil price',W/2,930,32,GOLD,800,'center',a)}
function drawCover(){bg(0);glow(560,560,460,'rgba(245,197,66,.28)');payslip(470,560,1.5,1,0,1);derrick(790,640,1.0,0.6,1);
  bigNumber('$0',1450,330,220,GREEN,1);bigNumber('INCOME TAX.',1450,520,110,WH,1);bigNumber('WHO PAYS?',1450,690,130,GOLD,1)}
window.BEATS=BEATS;window.drawCover=drawCover;
