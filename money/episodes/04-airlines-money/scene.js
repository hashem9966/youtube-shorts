/* Episode 04: How airlines really make money. Each beat draws from S (see longlib.js). */
function plane(x,y,s,rot=0,col=WH){X.save();X.translate(x,y);X.rotate(rot);X.scale(s,s);X.fillStyle=col;
  X.beginPath();X.ellipse(0,0,170,30,0,0,7);X.fill();X.beginPath();X.moveTo(-20,0);X.lineTo(-90,-120);X.lineTo(-50,-120);X.lineTo(50,0);X.closePath();X.fill();
  X.beginPath();X.moveTo(-20,0);X.lineTo(-90,120);X.lineTo(-50,120);X.lineTo(50,0);X.closePath();X.fill();X.beginPath();X.moveTo(-150,0);X.lineTo(-190,-60);X.lineTo(-165,-60);X.lineTo(-120,0);X.closePath();X.fill();
  X.fillStyle=BLUE;for(let i=0;i<7;i++){X.beginPath();X.arc(70-i*28,-8,6,0,7);X.fill()}X.restore()}
function mile(x,y,r,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;const g=X.createLinearGradient(x-r,y-r,x+r,y+r);g.addColorStop(0,'#C9B8FF');g.addColorStop(1,'#6A4FD8');X.beginPath();X.arc(x,y,r,0,7);X.fillStyle=g;X.fill();
  X.lineWidth=r*.1;X.strokeStyle='rgba(255,255,255,.5)';X.beginPath();X.arc(x,y,r*.78,0,7);X.stroke();X.font=`900 ${r*.9}px Cairo`;X.textAlign='center';X.textBaseline='middle';X.fillStyle=WH;X.fillText('M',x,y+r*.05);X.restore()}
function seat(x,y,w,col,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;rr(x-w/2,y-w/2,w,w*.9,w*.2);X.fillStyle=col;X.fill();rr(x-w/2,y-w*.75,w,w*.35,w*.15);X.fill();X.restore()}
function bag(x,y,s,col=GOLD){X.save();X.translate(x,y);X.scale(s,s);X.strokeStyle='#3A4B57';X.lineWidth=10;X.beginPath();X.moveTo(-30,-90);X.lineTo(-30,-120);X.lineTo(30,-120);X.lineTo(30,-90);X.stroke();
  rr(-80,-90,160,190,18);X.fillStyle=col;X.fill();X.fillStyle='rgba(0,0,0,.15)';X.fillRect(-40,-90,14,190);X.fillRect(26,-90,14,190);X.fillStyle='#22303A';[-50,50].forEach(v=>{X.beginPath();X.arc(v,108,12,0,7);X.fill()});X.restore()}
function phoneCase(x,y,s){X.save();X.translate(x,y);X.scale(s,s);rr(-70,-140,140,280,26);X.fillStyle=PURPLE;X.fill();rr(-50,-120,46,60,14);X.fillStyle='#22303A';X.fill();X.restore()}
function vault(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);rr(-130,-130,260,260,20);X.fillStyle='#3A4B57';X.fill();X.lineWidth=8;X.strokeStyle=MU;X.beginPath();X.arc(0,0,80,0,7);X.stroke();for(let i=0;i<6;i++){const an=i*Math.PI/3;X.beginPath();X.moveTo(Math.cos(an)*30,Math.sin(an)*30);X.lineTo(Math.cos(an)*80,Math.sin(an)*80);X.stroke()}X.restore()}
function giftCard(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);rr(-170,-105,340,210,22);X.fillStyle=RED;X.fill();X.fillStyle=GOLD;X.fillRect(-170,-18,340,36);X.fillRect(-18,-105,36,210);X.fillStyle=WH;X.font='900 34px Cairo';X.textAlign='center';X.textBaseline='middle';X.fillText('GIFT',100,-60);X.restore()}
function axes(x0,y0,w,h,a){if(a<=0)return;X.save();X.globalAlpha*=a;X.strokeStyle='rgba(243,247,245,.35)';X.lineWidth=3;X.beginPath();X.moveTo(x0,y0-h);X.lineTo(x0,y0);X.lineTo(x0+w,y0);X.stroke();X.restore()}
function dim(a){if(a<=0)return;X.save();X.globalAlpha*=a;X.fillStyle='rgba(6,20,15,.95)';X.fillRect(-300,-300,W+600,H+600);X.restore()}

const BEATS={
hook(S){const {t,lt,L,ap}=S;
  const fx=lerp(-300,W+300,((lt*.12)%1));plane(fx,200,.8,0,'rgba(243,247,245,.18)');
  if(ap(0)>0&&ap(3)<=0){X.save();X.globalAlpha*=ap(0);rr(500,300,920,300,24);X.fillStyle='#E9F1EC';X.fill();X.fillStyle=BLUE;X.fillRect(500,300,920,60);X.restore();txt('BOARDING PASS',960,332,34,WH,900,'center',ap(0));txt('Profit kept per passenger?',960,450,48,INK,900,'center',ap(0));
    if(ap(1)>0){bigNumber('≈ $7.90',960,540,90,GREEN,ap(1));txt('worldwide, 2025 (IATA)',960,650,30,MU,700,'center',ap(1))}
    if(ap(2)>0){phoneCase(1600,520,1.1);label('less than many phone cases',1600,760,PURPLE,30,ap(2))}}
  if(ap(3)>0&&ap(6)<=0){const a=ap(3)*(1-ap(6));X.save();X.globalAlpha*=a;card(560,480,1.2,-.1);X.restore();
    const v=lerp(0,2,eo(seg(lt,L[3]+1,L[3]+3)));bigNumber('$'+v.toFixed(1)+'B',1350,420,130,GOLD,a);txt('American Express → Delta, Oct–Dec 2024',1350,520,32,WH,800,'center',a);
    if(ap(4)>0){for(let i=0;i<9;i++){const ph=((lt-L[4])*.5+i/9)%1;mile(lerp(700,1250,ph),700-Math.sin(ph*Math.PI)*90,26,ap(4)*a)}label('for MILES',1350,640,PURPLE,40,ap(4)*a)}
    if(ap(5)>0)bigNumber('What business are airlines in?',W/2,860,60,WH,ap(5)*a)}
  if(ap(6)>0&&ap(7)<=0){plane(W/2,420,1.6,0,WH);mile(W/2,420,70,ap(6));label('The hidden business',W/2,700,GOLD,44,ap(6))}
  if(ap(7)>0)bigNumber('Follow the money',W/2,H/2-40,120,GOLD,ap(7));
},
thin(S){const {lt,L,ap}=S;
  if(ap(0)>0&&ap(4)<=0){const a=1-ap(4);const g=eo(seg(lt,L[1],L[1]+2));X.save();X.globalAlpha*=a;rr(300,700-520*g,360,520*g,16);X.fillStyle=BLUE;X.fill();X.restore();
    bigNumber('≈ $1T',480,700-520*g-60,90,BLUE,ap(1)*a);txt('Revenue, 2025 (IATA)',480,760,32,MU,800,'center',ap(1)*a);
    if(ap(2)>0){const h=520*.0395*eo(seg(lt,L[2],L[2]+1.5));X.save();X.globalAlpha*=a;rr(1260,700-h,360,Math.max(h,4),8);X.fillStyle=GREEN;X.fill();X.restore();bigNumber('≈ $39.5B',1440,560,90,GREEN,ap(2)*a);txt('Net profit, 2025 (IATA, Dec 2025)',1440,760,32,MU,800,'center',ap(2)*a)}
    if(ap(3)>0)label('Net margin ≈ 3.9%',W/2,250,GOLD,46,ap(3)*a)}
  if(ap(4)>0){const a=ap(4);txt('Out of every $100…',W/2,190,52,WH,900,'center',a);
    const items=[['Fuel',RED],['Aircraft',BLUE],['Staff',PURPLE],['Maintenance',MU],['Airports',GOLD],['Interest',RED]];
    for(let i=0;i<100;i++){const x=440+(i%20)*52,y=300+Math.floor(i/20)*70;const keep=i>=96;const eaten=!keep&&ap(5)>0&&seg(lt,L[5]+i*.02,L[5]+i*.02+.3)>.5;
      X.save();X.globalAlpha*=a*(eaten?.18:1);X.fillStyle=keep?GREEN:'#3C9A6E';rr(x-20,y-24,40,48,6);X.fill();X.restore()}
    label('≈ $4 left',1500,700,GREEN,40,a);
    if(ap(5)>0)items.forEach(([s,c],i)=>label(s,300+i*265,760,c,28,seg(lt,L[5]+i*.3,L[5]+i*.3+.4)));
    if(ap(6)>0){dim(ap(6)*.9);bigNumber('2020',W/2,380,140,RED,ap(6));label('Travel stopped: huge industry losses',W/2,560,RED,40,ap(6))}}
},
hard(S){const {t,lt,L,ap}=S;
  if(ap(0)>0&&ap(3)<=0){const a=1-ap(3);plane(700,450,1.8,0,WH);
    if(ap(1)>0){label('Tens of millions of dollars',700,720,GOLD,36,ap(1)*a)}
    if(ap(2)>0){for(let i=0;i<4;i++)person(1300+i*130,520,.8,[BLUE,PURPLE,GREEN,GOLD][i]);label('Years of training',1500,720,BLUE,34,ap(2)*a)}}
  if(ap(3)>0&&ap(5)<=0){const a=ap(3)*(1-ap(5));X.save();X.globalAlpha*=a;rr(560,240,800,560,40);X.fillStyle=PANEL;X.fill();X.restore();
    for(let r=0;r<5;r++)for(let c=0;c<6;c++){const x=660+c*110+(c>2?60:0),y=320+r*100;const empty=(r*6+c)%7===3;seat(x,y,70,empty&&ap(4)>0?RED:BLUE,a)}
    if(ap(4)>0){label('Door closes → empty seat = $0 forever',W/2,880,RED,36,ap(4))}}
  if(ap(5)>0){const a=ap(5);const shocks=[['Fuel price ↑',RED,5],['Fare war',GOLD,6],['Pandemic 2020',PURPLE,7]];
    shocks.forEach(([s,c,i],k)=>{const aa=ap(i);if(aa<=0)return;const x=420+k*540;pop(aa,x,460,()=>{rr(-200,-150,400,300,24);X.fillStyle=PANEL;X.fill();X.lineWidth=5;X.strokeStyle=c;X.stroke()});
      const sh=Math.sin(lt*20)*4*cl(1-(lt-S.L[i]));txt(s,x+sh,460,44,c,900,'center',aa)});
    if(ap(8)>0)label('They needed money that doesn’t depend on every flight',W/2,820,GOLD,38,ap(8))}
},
pricing(S){const {lt,L,ap}=S;
  if(ap(0)>0&&ap(5)<=0){const a=1-ap(5);txt('Same cabin, different prices',W/2,190,52,WH,900,'center',ap(0)*a);
    const prices=[89,129,159,199,249,319,399,489];for(let i=0;i<8;i++){const x=460+i*140,show=ap(2)>0?seg(lt,L[2]+i*.2,L[2]+i*.2+.4):ap(1);seat(x,420,90,i<3?GREEN:i<6?GOLD:RED,a*Math.max(.3,show));txt('$'+prices[i],x,520,32,WH,800,'center',a*show)}
    txt('(example prices)',W/2,580,28,MU,700,'center',ap(1)*a);if(ap(1)>0&&ap(2)<=0)label('Half… or double what you paid',W/2,660,GOLD,38,ap(1)*a);
    if(ap(3)>0)label('Early, quiet day → cheap',660,680,GREEN,34,ap(3)*a);if(ap(4)>0)label('Late, holiday → expensive',1260,680,RED,34,ap(4)*a)}
  if(ap(5)>0&&ap(7)<=0){const a=ap(5)*(1-ap(7));seat(400,480,160,BLUE,a);txt('Basic fare',400,640,40,WH,800,'center',a);
    const add=[['Seat choice',GOLD],['Legroom',GREEN],['Early boarding',PURPLE],['Checked bag',RED]];add.forEach(([s,c],i)=>{const aa=ap(6)>0?seg(lt,L[6]+i*.5,L[6]+i*.5+.5):0;label('+ '+s,1050+(i%2)*420,380+Math.floor(i/2)*170,c,38,aa*a)})}
  if(ap(7)>0){const a=ap(7);for(let i=0;i<6;i++)seat(560+i*160,420,100,BLUE,a);const tix=Math.min(8,6+Math.floor(eo(seg(lt,L[7],L[7]+2))*2));
    for(let i=0;i<tix;i++){X.save();X.globalAlpha*=a;rr(480+i*130,620,110,60,8);X.fillStyle=i>=6?GOLD:'#E9F1EC';X.fill();X.restore()}txt('6 seats · '+tix+' tickets',W/2,260,48,WH,900,'center',a);
    if(ap(8)>0)label('Some passengers never show up',W/2,780,MU,34,ap(8)*(1-ap(9)));if(ap(9)>0)label('Too many show up? Vouchers for volunteers',W/2,780,GOLD,34,ap(9))}
},
bags(S){const {lt,L,ap}=S;
  if(ap(0)>0){const n=Math.floor(eo(seg(lt,0,4))*8);for(let i=0;i<n;i++){const x=200+((lt*120+i*230)%1500);X.save();X.globalAlpha*=1-ap(1);bag(x,860,.5,[GOLD,RED,BLUE,GREEN][i%4]);X.restore()}X.save();X.globalAlpha*=ap(0)*(1-ap(1));X.fillStyle='#3A4B57';X.fillRect(120,930,1680,20);X.restore()}
  if(ap(1)>0){const g=eo(seg(lt,L[1],L[1]+2));const h=440;rr(480,760-h*g,300,h*g,16);X.fillStyle=GOLD;X.globalAlpha=ap(1);X.fill();X.globalAlpha=1;bigNumber('$7.3B',630,760-h*g-60,80,GOLD,ap(1));txt('Bag fees, US airlines 2024',630,800,28,WH,800,'center',ap(1));txt('(BTS)',630,830,24,MU,700,'center',ap(1))}
  if(ap(3)>0){const g=eo(seg(lt,L[3],L[3]+2));const h=440*6.7/7.3;rr(1140,760-h*g,300,h*g,16);X.fillStyle=GREEN;X.globalAlpha=ap(3);X.fill();X.globalAlpha=1;bigNumber('$6.7B',1290,760-h*g-60,80,GREEN,ap(3));txt('Net profit, US airlines 2024',1290,800,28,WH,800,'center',ap(3));txt('(BTS)',1290,830,24,MU,700,'center',ap(3))}
  if(ap(2)>0&&ap(3)<=0)label('Same agency…',1290,500,MU,36,ap(2));
  if(ap(4)>0)label('Bags > the whole industry’s profit',W/2,900,GOLD,44,ap(4)*(1-ap(5)));
  if(ap(5)>0)label('…and that’s not the biggest secret',W/2,900,PURPLE,44,ap(5));
},
miles(S){const {lt,L,ap}=S;
  if(ap(0)>0&&ap(5)<=0){const a=1-ap(5);bigNumber('The loyalty program',W/2,200,80,PURPLE,ap(0)*a);
    if(ap(1)>0){pop(ap(1),W/2,500,()=>mile(0,0,160,1))}
    if(ap(2)>0){X.save();X.globalAlpha*=a;press2(lt,W/2+420,520);X.restore();for(let i=0;i<6;i++){const ph=((lt-L[2])*.6+i/6)%1;mile(W/2+520+ph*300,520-ph*200,30,ap(2)*a*(1-ph))}label('A private currency',W/2-450,480,PURPLE,38,ap(2)*a)}
    if(ap(3)>0)label('Costs almost nothing to create',W/2-450,580,GREEN,34,ap(3)*a);
    if(ap(4)>0)label('The airline sets the price',W/2,820,GOLD,38,ap(4)*a)}
  if(ap(5)>0){const a=ap(5);plane(W/2,240,1,0,WH);txt('SELLS MILES TO',W/2,460,44,WH,900,'center',a);
    const buyers=[['Hotels',BLUE,6],['Car rentals',GREEN,7],['Shopping',GOLD,7],['Dining',RED,7],['BANKS',PURPLE,8]];
    buyers.forEach(([s,c,i],k)=>{const aa=ap(i);if(aa<=0)return;const x=360+k*300,big=s==='BANKS';const sc=big?1+ap(9)*.5:1;X.save();X.translate(x,620);X.scale(sc,sc);label(s,0,0,c,big?42:32,aa);X.restore();
      for(let m=0;m<(big?4+ap(9)*6:2);m++){const ph=((lt*.5)+m/(big?10:2)+k*.13)%1;mile(lerp(W/2,x,ph),lerp(340,580,ph),big?16:11,aa*.9)}})}
},
cards(S){const {lt,L,ap}=S;const P={you:[360,520],bank:[960,520],air:[1560,520]};
  if(ap(0)>0&&ap(6)<=0){const a=1-ap(6);pop(ap(0,.6),...P.you,()=>person(0,20,1.2,BLUE));txt('You',P.you[0],680,36,BLUE,800,'center',ap(0,.6)*a);
    if(ap(1)>0){X.save();X.globalAlpha*=a;card(P.you[0]+160,P.you[1]-80,.5,-.2);X.restore()}
    pop(ap(1),...P.bank,()=>bank(0,0,1.1,GOLD));txt('Card bank',P.bank[0],680,36,GOLD,800,'center',ap(1)*a);
    pop(ap(2),...P.air,()=>plane(0,0,.8,0,WH));txt('Airline',P.air[0],680,36,WH,800,'center',ap(2)*a);
    if(ap(2)>0){const ph=((lt-L[2])*.5)%1;coin(lerp(P.bank[0]+120,P.air[0]-140,ph),440,22,ap(2)*a);mile(lerp(P.air[0]-140,P.bank[0]+120,ph),600,22,ap(2)*a);label('$ → airline   miles → bank',W/2+300,300,MU,30,ap(2)*a*(1-ap(3)))}
    if(ap(1)>0){const ph=((lt-L[1])*.5+.5)%1;mile(lerp(P.bank[0]-120,P.you[0]+100,ph),600,20,ap(1)*a)}
    if(ap(3)>0)label('Paid for by swipe fees (see our credit card video)',W/2,300,GOLD,32,ap(3)*a*(1-ap(5)));
    if(ap(5)>0){['You: rewards','Bank: loyal customer','Airline: cash today'].forEach((s,i)=>label(s,[P.you,P.bank,P.air][i][0],800,[BLUE,GOLD,GREEN][i],30,seg(lt,L[5]+i*.8,L[5]+i*.8+.5)*a))}}
  if(ap(6)>0){const a=ap(6);txt('American Express → Delta',W/2,200,52,WH,900,'center',a);
    const qs=eo(seg(lt,L[6],L[6]+1.5));rr(420,760-440*(2/7.4)*qs,260,440*(2/7.4)*qs,14);X.fillStyle=GOLD;X.globalAlpha=a;X.fill();X.globalAlpha=1;bigNumber('≈ $2B',550,760-440*(2/7.4)-60,70,GOLD,a);txt('Q4 2024 (Delta)',550,800,30,MU,800,'center',a);
    if(ap(7)>0){const g=eo(seg(lt,L[7],L[7]+2));rr(1240,760-440*g,260,440*g,14);X.fillStyle=PURPLE;X.globalAlpha=ap(7);X.fill();X.globalAlpha=1;bigNumber('≈ $7.4B',1370,760-440*g-60,70,PURPLE,ap(7));txt('Full year 2024 (industry reports)',1370,800,30,MU,800,'center',ap(7))}
    if(ap(8)>0)label('Cash every month, even with half-empty planes',W/2,900,GREEN,34,ap(8))}
},
flywheel(S){const {lt,L,ap}=S;const cx=W/2,cy=520,R=290,rot=(lt-L[0])*.25*(1+ap(6));
  const st=[['Fly the airline',BLUE,1],['Earn status',GOLD,2],['Get its card',GREEN,3],['Every purchase = miles',PURPLE,4],['Fly it again',RED,5]];
  X.save();X.globalAlpha*=ap(0);X.strokeStyle=MU;X.lineWidth=8;X.beginPath();X.arc(cx,cy,R*.62,rot,rot+Math.PI*1.8);X.stroke();X.restore();
  st.forEach(([s,c,i],k)=>{const an=-Math.PI/2+k*Math.PI*2/5+rot;label(s,cx+Math.cos(an)*R*1.45,cy+Math.sin(an)*R*1.02,c,32,ap(i))});
  pop(ap(0,.6),cx,cy,()=>mile(0,0,80,1));
  if(ap(6)>0){for(let i=0;i<8;i++){const an=rot*2+i*Math.PI/4;coin(cx+Math.cos(an)*R*.4,cy+Math.sin(an)*R*.4,16,ap(6))}}
  if(ap(7)>0)label('Loyalty > one ticket',W/2,900,GOLD,38,ap(7));
},
collateral(S){const {lt,L,ap}=S;
  if(ap(0)>0&&ap(5)<=0){const a=1-ap(5);txt('2020: planes on the ground',W/2,190,52,WH,900,'center',ap(1)*a);for(let i=0;i<4;i++)plane(420+i*360,420,.6,0,'rgba(243,247,245,.5)');
    if(ap(1)>0)label('United needs to borrow',W/2,600,GOLD,40,ap(1)*a*(1-ap(2)));
    if(ap(2)>0){pop(ap(2),W/2,640,()=>mile(0,0,90,1));label('MileagePlus as collateral',W/2,800,PURPLE,38,ap(2)*a)}}
  if(ap(3)>0&&ap(5)<=0){}
  if(ap(3)>0){const a=ap(3);if(ap(5)<=0){dim(a*.95);const v=lerp(0,21.9,eo(seg(lt,L[3],L[3]+2.5)));bigNumber('$'+v.toFixed(1)+'B',W/2,380,150,PURPLE,a);txt('United’s own valuation of MileagePlus',W/2,500,36,WH,800,'center',a);if(ap(4)>0)label('= 12 × the program’s 2019 earnings',W/2,620,GOLD,36,ap(4))}}
  if(ap(5)>0){const a=ap(5);vault(560,480,1.3,a);for(let i=0;i<5;i++)mile(500+(i%3)*60,470+Math.floor(i/3)*60,24,a);bigNumber('$5B loan',1350,400,110,GREEN,a);
    if(ap(6)>0){['Miles','Customer data','The brand'].forEach((s,i)=>label(s,1350,540+i*80,PURPLE,32,seg(lt,L[6]+i*.5,L[6]+i*.5+.5)));X.save();X.globalAlpha*=ap(6);plane(560,800,.5,0,MU);X.strokeStyle=RED;X.lineWidth=10;X.beginPath();X.moveTo(440,760);X.lineTo(680,840);X.stroke();X.restore()}
    if(ap(7)>0)label('Other big airlines did similar deals',1350,820,GOLD,30,ap(7)*(1-ap(8)));if(ap(8)>0)label('Lenders bet on miles, even in a crisis',1350,820,GREEN,30,ap(8))}
},
breakage(S){const {lt,L,ap}=S;
  if(ap(0)>0&&ap(4)<=0){const a=1-ap(4);txt('Why miles are so profitable',W/2,190,52,WH,900,'center',ap(0)*a);
    const R=[['1','Paid now, seat later',GREEN,1],['2','Fills seats that might fly empty',BLUE,2],['3','The airline sets the price',GOLD,3]];
    R.forEach(([n,s,c,i],k)=>{const aa=ap(i);if(aa<=0)return;const y=330+k*170;pop(aa,520,y,()=>{X.fillStyle=c;X.beginPath();X.arc(0,0,55,0,7);X.fill()});txt(n,520,y+3,60,INK,900,'center',aa*a);txt(s,620,y,46,WH,800,'left',aa*a)});
    if(ap(3)>0){const p=eo(seg(lt,L[3]+1,L[3]+3));txt('Seat: '+Math.round(lerp(25000,35000,p)).toLocaleString()+' miles',1480,700,32,RED,800,'center',ap(3)*a)}}
  if(ap(4)>0){const a=ap(4);txt('4. Breakage',W/2,190,56,PURPLE,900,'center',a);
    for(let i=0;i<20;i++){const used=i<14;const fade=!used&&ap(5)>0?seg(lt,L[5]+i*.1,L[5]+i*.1+.6):0;mile(500+(i%10)*100,380+Math.floor(i/10)*110,36,a*(used?1:1-fade*.7))}
    if(ap(5)>0)label('Never used → revenue',1660,400,GREEN,34,ap(5));if(ap(6)>0)label('Expire, or stay but buy less',1660,520,GOLD,30,ap(6));
    if(ap(7)>0){giftCard(W/2,740,.8,ap(7));label('like an unspent gift card',W/2,880,MU,32,ap(7))}}
},
youmean(S){const {lt,L,ap}=S;
  if(ap(0)>0&&ap(4)<=0){const a=1-ap(4);X.save();X.globalAlpha*=a;rr(560,260,800,300,24);X.fillStyle=PANEL;X.fill();X.lineWidth=5;X.strokeStyle=PURPLE;X.stroke();X.restore();txt('Your miles',W/2,320,40,MU,800,'center',ap(0)*a);bigNumber('84,500',W/2,420,100,PURPLE,ap(0)*a);
    if(ap(1)>0)label('Issued and controlled by the airline',W/2,620,PURPLE,36,ap(1)*a);
    if(ap(2)>0){const v=1-.25*eo(seg(lt,L[2]+.5,L[2]+2.5));txt('Value per mile: '+(v*1.4).toFixed(2)+'¢ (example)',W/2,720,40,v<.9?RED:WH,800,'center',ap(2)*a)}
    if(ap(3)>0)label('Many travelers compare value before redeeming',W/2,820,GOLD,32,ap(3)*a)}
  if(ap(4)>0){const a=ap(4);seat(W/2-300,480,180,GOLD,a);txt('Status perks',W/2-300,680,40,GOLD,800,'center',a);
    if(ap(5)>0){X.save();X.globalAlpha*=ap(5);X.strokeStyle=MU;X.lineWidth=8;X.beginPath();X.arc(W/2+300,480,140,0,Math.PI*1.7);X.stroke();X.restore();label('Keep you in the loop',W/2+300,680,MU,32,ap(5))}
    if(ap(6)>0){X.save();X.globalAlpha*=ap(6);card(W/2,820,.55,0);X.restore();label('Cardholder > one ticket',W/2+380,840,GREEN,32,ap(6))}}
},
summary(S){const {ap}=S;const cols=[['Tickets','priced seat by seat, thin profit',BLUE],['Extras','bag fees rival the whole profit',GOLD],['Loyalty','miles sold to banks for billions',PURPLE]];
  if(ap(0)>0)txt('How airlines really make money',W/2,170,60,WH,900,'center',ap(0));
  cols.forEach(([h,s,c],i)=>{const a=ap(i+1);if(a<=0)return;const x=420+i*540;pop(a,x,500,()=>{rr(-235,-200,470,400,30);X.fillStyle=PANEL;X.fill();X.lineWidth=5;X.strokeStyle=c;X.stroke()});
    bigNumber(String(i+1),x,400,110,c,a);txt(h,x,530,50,WH,900,'center',a);txt(s,x,600,26,MU,700,'center',a)});
  if(ap(4)>0)label('A bank that also flies planes',W/2,830,GOLD,42,ap(4));
},
outro(S){const {lt,ap}=S;
  plane(560,420,1.3,-.1,WH);mile(560,620,60,ap(0));txt('Your miles = their best product',560,760,36,GOLD,800,'center',ap(0));
  if(ap(1)>0){const s=1+.05*Math.sin(lt*6);X.save();X.translate(1360,480);X.scale(s,s);rr(-220,-50,440,100,50);X.fillStyle=RED;X.fill();X.restore();txt('SUBSCRIBE',1360,482,44,WH,900,'center',ap(1));txt('How Money Moves',1360,570,40,GOLD,900,'center',ap(1))}
  txt('Educational content only. Not financial advice.',1360,640,28,MU,700,'center',ap(2));
}};
function press2(lt,x,y){X.save();X.translate(x,y);X.fillStyle='#3A4B57';rr(-110,-90,220,170,16);X.fill();[-40,40].forEach(cx=>{X.save();X.translate(cx,-40);X.rotate(lt*6);X.fillStyle=MU;X.beginPath();X.arc(0,0,22,0,7);X.fill();X.fillStyle='#22303A';X.fillRect(-3,-22,6,44);X.restore()});X.restore()}
function drawCover(){bg(0);glow(560,540,440,'rgba(155,123,255,.3)');plane(600,460,2.2,-.15,WH);for(let i=0;i<7;i++)mile(260+i*110,820+Math.sin(i)*30,48,1);
  bigNumber('NOT',1480,330,170,WH,1);bigNumber('THE',1480,500,170,WH,1);bigNumber('FLIGHTS',1480,690,170,PURPLE,1)}
window.BEATS=BEATS;window.drawCover=drawCover;
