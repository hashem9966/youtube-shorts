/* Episode 03: How banks create money out of thin air. Each beat draws from S (see longlib.js). */
function bill(x,y,s,rot=0,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(rot);X.scale(s,s);rr(-80,-40,160,80,8);X.fillStyle='#3C9A6E';X.fill();X.lineWidth=3;X.strokeStyle='#A6E3C4';X.stroke();X.fillStyle='#A6E3C4';X.beginPath();X.arc(0,0,22,0,7);X.fill();X.fillStyle='#1E5A40';X.font='900 30px Cairo';X.textAlign='center';X.textBaseline='middle';X.fillText('$',0,2);X.restore()}
function press(x,y,s,t,run=1){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#3A4B57';rr(-170,-150,340,240,20);X.fill();X.fillStyle='#22303A';rr(-130,-120,260,70,12);X.fill();
  const r=t*6*run;[-60,60].forEach(cx=>{X.save();X.translate(cx,-85);X.rotate(r);X.fillStyle=MU;X.beginPath();X.arc(0,0,28,0,7);X.fill();X.fillStyle='#22303A';X.fillRect(-4,-28,8,56);X.restore()});
  X.fillStyle='#2C3A44';X.fillRect(-190,90,380,30);X.restore()}
function phone(x,y,s,lines,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);rr(-90,-170,180,340,26);X.fillStyle='#1B2328';X.fill();rr(-78,-150,156,300,16);X.fillStyle='#0B1E2A';X.fill();
  lines.forEach((l,i)=>{rr(-68,-136+i*62,136,50,10);X.fillStyle=l[1];X.fill();X.fillStyle=INK;X.font='800 22px Cairo';X.textAlign='center';X.textBaseline='middle';X.fillText(l[0],0,-110+i*62)});X.restore()}
function ledger(x,y,w,h,a,left,right,hl){if(a<=0)return;X.save();X.globalAlpha*=a;rr(x,y,w,h,20);X.fillStyle=PANEL;X.fill();X.lineWidth=4;X.strokeStyle=GOLD;X.stroke();
  X.strokeStyle='rgba(243,247,245,.4)';X.lineWidth=4;X.beginPath();X.moveTo(x+w/2,y+90);X.lineTo(x+w/2,y+h-30);X.moveTo(x+30,y+90);X.lineTo(x+w-30,y+90);X.stroke();X.restore();
  txt('ASSETS',x+w/4,y+52,36,GREEN,900,'center',a);txt('WHAT IT OWES',x+3*w/4,y+52,36,RED,900,'center',a);txt('(loans)',x+w/4,y+120,26,MU,700,'center',a);txt('(your deposits)',x+3*w/4,y+120,26,MU,700,'center',a);
  left.forEach((s,i)=>txt(s[0],x+w/4,y+180+i*64,s[2]||40,s[1],800,'center',a*(s[3]??1)));right.forEach((s,i)=>txt(s[0],x+3*w/4,y+180+i*64,s[2]||40,s[1],800,'center',a*(s[3]??1)))}
function lock(x,y,s,col,open=0){X.save();X.translate(x,y);X.scale(s,s);X.strokeStyle=col;X.lineWidth=16;X.beginPath();X.arc(0,-40-open*30,46,Math.PI,0);X.stroke();X.fillStyle=col;rr(-70,-40,140,110,16);X.fill();X.fillStyle=INK;X.beginPath();X.arc(0,5,14,0,7);X.fill();X.fillRect(-5,5,10,30);X.restore()}
function dial(x,y,r,v,a){if(a<=0)return;X.save();X.globalAlpha*=a;X.fillStyle=PANEL;X.beginPath();X.arc(x,y,r,0,7);X.fill();X.lineWidth=6;X.strokeStyle=GOLD;X.stroke();
  for(let i=0;i<=10;i++){const an=Math.PI*.75+i/10*Math.PI*1.5;X.strokeStyle=MU;X.lineWidth=4;X.beginPath();X.moveTo(x+Math.cos(an)*(r-12),y+Math.sin(an)*(r-12));X.lineTo(x+Math.cos(an)*(r-30),y+Math.sin(an)*(r-30));X.stroke()}
  const an=Math.PI*.75+v*Math.PI*1.5;X.strokeStyle=v>.5?RED:GREEN;X.lineWidth=12;X.lineCap='round';X.beginPath();X.moveTo(x,y);X.lineTo(x+Math.cos(an)*(r-40),y+Math.sin(an)*(r-40));X.stroke();X.fillStyle=WH;X.beginPath();X.arc(x,y,16,0,7);X.fill();X.restore()}
function shield(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.beginPath();X.moveTo(0,-120);X.lineTo(100,-80);X.quadraticCurveTo(100,60,0,130);X.quadraticCurveTo(-100,60,-100,-80);X.closePath();X.fillStyle=BLUE;X.fill();X.lineWidth=8;X.strokeStyle=WH;X.stroke();
  X.strokeStyle=WH;X.lineWidth=16;X.lineCap='round';X.beginPath();X.moveTo(-40,0);X.lineTo(-8,34);X.lineTo(48,-34);X.stroke();X.restore()}
function digits(s,x,y,size,col,p,a=1){if(a<=0)return;const n=Math.floor(s.length*cl(p));const sh=s.slice(0,n)+(p<1&&Math.floor(S_T*4)%2?'|':'');bigNumber(sh,x,y,size,col,a)}
let S_T=0;
function centralBank(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;bank(x,y,s,PURPLE);X.restore()}

const BEATS={
hook(S){const {t,lt,L,ap}=S;S_T=t;
  if(ap(0)>0&&ap(2)<=0){bigNumber('Where does money',W/2,260,90,WH,ap(0));bigNumber('come from?',W/2,370,90,GOLD,ap(0));
    if(ap(1)>0){press(W/2,640,1.2,lt,1);for(let i=0;i<5;i++){const ph=((lt-L[1])*.7+i/5)%1;bill(W/2+230+ph*500,700-Math.sin(ph*Math.PI)*120,.9,ph*2,ap(1)*(1-ph))}}}
  if(ap(2)>0&&ap(4)<=0){const a=ap(2);for(let i=0;i<10;i++){const x=360+(i%5)*300,y=380+Math.floor(i/5)*300;const isCash=i===0;const show=seg(lt,L[2]+i*.12,L[2]+i*.12+.4);
      if(isCash)pop(show,x,y,()=>{bill(0,0,1.4)});else pop(show,x,y,()=>{rr(-110,-60,220,120,14);X.fillStyle=PANEL;X.fill();X.lineWidth=4;X.strokeStyle=BLUE;X.stroke();X.fillStyle=BLUE;X.font='900 46px Cairo';X.textAlign='center';X.textBaseline='middle';X.fillText('$ 0101',0,2)})}
    label('Cash: about 1 in 10',W/2,190,GREEN,40,a);if(ap(3)>0)label('The other 9: numbers in accounts',W/2,860,BLUE,38,ap(3))}
  if(ap(4)>0&&ap(7)<=0){const p=eo(seg(lt,L[5],L[5]+4));X.save();X.globalAlpha*=ap(4);rr(560,520,800,120,20);X.fillStyle='#22303A';X.fill();X.restore();
    for(let i=0;i<12;i++){const k=i<Math.floor(p*12);rr(590+i*64,540,52,80,8);X.fillStyle=k?GOLD:'#3A4B57';X.globalAlpha=ap(4);X.fill();X.globalAlpha=1}
    digits('$300,000',W/2,340,120,GREEN,p,ap(5));if(ap(5)>0)label('typed into existence when a loan is made',W/2,760,GOLD,36,ap(5));
    if(ap(6)>0)bigNumber('Banks CREATE money',W/2,880,70,WH,ap(6))}
  if(ap(7)>0)bigNumber('Follow the money',W/2,H/2-40,120,GOLD,ap(7));
},
cashshare(S){const {lt,L,ap}=S;
  if(ap(0)>0&&ap(4)<=0){const g=eo(seg(lt,L[1],L[1]+2));const hTot=560;
    X.save();X.globalAlpha*=ap(1);rr(520,860-hTot*g,300,hTot*g,16);X.fillStyle=BLUE;X.fill();X.restore();bigNumber('≈ $22T',670,860-hTot*g-60,80,BLUE,ap(1));txt('M2 money supply (Fed, late 2025)',670,910,28,MU,700,'center',ap(1));
    if(ap(2)>0){const g2=eo(seg(lt,L[2],L[2]+1.5));const h=hTot*2.33/22.3;rr(1100,860-h*g2,300,h*g2,16);X.fillStyle=GREEN;X.globalAlpha=ap(2);X.fill();X.globalAlpha=1;bigNumber('≈ $2.3T',1250,860-h-60,80,GREEN,ap(2));txt('Physical cash held by the public',1250,910,28,MU,700,'center',ap(2))}
    if(ap(3)>0)label('The rest: checking, savings…',1250,300,WH,34,ap(3))}
  if(ap(4)>0){const a=ap(4);const p1=[460,520],p2=[1460,520];pop(a,...p1,()=>bank(0,0,1,BLUE));pop(a,...p2,()=>bank(0,0,1,GOLD));
    txt('Employer’s bank',p1[0],680,34,BLUE,800,'center',a);txt('Your bank',p2[0],680,34,GOLD,800,'center',a);
    const ph=((lt-L[4])*.5)%1;packet(p1[0]+130,p1[1],p2[0]-130,p2[1],ph);
    if(ap(5)>0)label('No bills move',W/2,330,GOLD,40,ap(5));
    if(ap(6)>0){const v=Math.round(lerp(0,3000,eo(seg(lt,L[6],L[6]+1.5))));txt('−$'+v.toLocaleString(),p1[0],770,48,RED,900,'center',ap(6));txt('+$'+v.toLocaleString(),p2[0],770,48,GREEN,900,'center',ap(6))}
    if(ap(7)>0)bigNumber('Where do the numbers come from?',W/2,880,58,WH,ap(7))}
},
myth(S){const {lt,L,ap}=S;const P=[[380,520],[960,520],[1540,520]];
  if(ap(0)>0)txt('The textbook story',W/2,190,52,MU,800,'center',ap(0)*(1-ap(6)));
  if(ap(0)>0&&ap(6)<=0){const a=1-ap(6);X.save();X.globalAlpha*=a;
    pop(ap(1),...P[0],()=>person(0,20,1.2,GREEN));txt('Saver',P[0][0],690,36,GREEN,800,'center',ap(1));pop(ap(1),...P[1],()=>bank(0,0,1,GOLD));txt('Bank',P[1][0],690,36,GOLD,800,'center',ap(1));
    if(ap(1)>0){const p=eo(seg(lt,L[1]+.3,L[1]+1.6));bill(lerp(P[0][0]+80,P[1][0]-80,p),480,.9,0,ap(1))}
    pop(ap(2),...P[2],()=>person(0,20,1.2,BLUE));txt('Borrower',P[2][0],690,36,BLUE,800,'center',ap(2));
    if(ap(2)>0){const p=eo(seg(lt,L[2]+.4,L[2]+2));bill(lerp(P[1][0]+80,P[2][0]-80,p),480,.9,0,ap(2));coin(P[1][0],390,22,ap(2));label('keeps a little',P[1][0],330,MU,28,ap(2))}
    if(ap(3)>0)label('Bank = middleman',W/2,800,GOLD,40,ap(3));
    if(ap(4)>0){X.save();X.globalAlpha*=ap(4);X.strokeStyle=RED;X.lineWidth=26;X.lineCap='round';const p=eo(seg(lt,L[4]+.6,L[4]+1.2));X.beginPath();X.moveTo(500,330);X.lineTo(lerp(500,1420,p),lerp(330,760,p));X.stroke();if(p>0.5){X.beginPath();X.moveTo(1420,330);X.lineTo(lerp(1420,500,(p-.5)*2),lerp(330,760,(p-.5)*2));X.stroke()}X.restore()}
    if(ap(5)>0)label('“Money multiplier”: backwards',W/2,880,RED,36,ap(5));X.restore()}
  if(ap(6)>0){const a=ap(6);X.save();X.globalAlpha*=a;rr(560,230,800,520,16);X.fillStyle='#E9F1EC';X.fill();X.fillStyle='#B8302E';X.fillRect(560,230,800,70);X.restore();
    txt('BANK OF ENGLAND · 2014',W/2,266,34,WH,900,'center',a);txt('Money creation',W/2,370,60,INK,900,'center',a);txt('in the modern economy',W/2,440,46,INK,800,'center',a);
    for(let i=0;i<4;i++){X.save();X.globalAlpha*=a;X.fillStyle='#B8C9C0';X.fillRect(640,500+i*44,640-i*90,18);X.restore()}
    if(ap(7)>0){X.save();X.globalAlpha*=ap(7);X.fillStyle='rgba(245,197,66,.55)';X.fillRect(630,490,eo(seg(lt,L[7],L[7]+1.5))*660,40);X.restore();label('Most money is created by banks making loans',W/2,840,GOLD,38,ap(7))}}
},
iou(S){const {lt,L,ap}=S;
  if(ap(0)>0&&ap(3)<=0){const a=1-ap(3);X.save();X.globalAlpha*=a;rr(660,260,600,360,24);X.fillStyle=PANEL;X.fill();X.lineWidth=4;X.strokeStyle=BLUE;X.stroke();X.restore();
    txt('Your balance',W/2,330,40,MU,800,'center',ap(0)*a);bigNumber('$1,000',W/2,440,110,WH,ap(1)*a);
    if(ap(1)>0){X.save();X.globalAlpha*=ap(1)*a*(1-ap(2));X.strokeStyle=MU;X.lineWidth=6;X.setLineDash([16,12]);rr(820,660,280,200,14);X.stroke();X.setLineDash([]);X.restore();txt('no box of cash',W/2,760,34,MU,800,'center',ap(1)*a*(1-ap(2)))}
    if(ap(2)>0){X.save();X.globalAlpha*=ap(2)*a;X.translate(W/2,760);X.rotate(-.05);rr(-260,-90,520,180,10);X.fillStyle='#F3E6D0';X.fill();X.restore();txt('IOU  $1,000',W/2,745,60,INK,900,'center',ap(2)*a);txt('— your bank',W/2+120,810,30,INK,700,'center',ap(2)*a)}}
  if(ap(3)>0){const a=ap(3);ledger(360,220,1200,620,a,[['Loans to others',GREEN,40,ap(4)]],[['Your deposit $1,000',RED,40,1]]);
    if(ap(5)>0){glow(660,520,260,'rgba(31,214,138,.25)',ap(5));glow(1260,520,260,'rgba(255,90,95,.25)',ap(5))}
    if(ap(6)>0){label('Create money = add to BOTH sides',W/2,900,GOLD,40,ap(6));const p=(lt-L[6])%1.2/1.2;txt('+',660,460+p*20,80,GREEN,900,'center',ap(6));txt('+',1260,460+p*20,80,RED,900,'center',ap(6))}}
},
keystroke(S){const {lt,L,ap}=S;
  if(ap(0)>0&&ap(3)<=0){const a=1-ap(3);X.save();X.globalAlpha*=a;person(560,560,1.4,BLUE);X.restore();
    if(ap(1)>0){X.save();X.globalAlpha*=ap(1)*a;rr(860,330,620,380,20);X.fillStyle='#E9F1EC';X.fill();X.restore();txt('MORTGAGE APPROVED',1170,400,40,INK,900,'center',ap(1)*a);bigNumber('$300,000',1170,520,100,GREEN,ap(1)*a);
      X.save();X.globalAlpha*=ap(1)*a;X.strokeStyle=GREEN;X.lineWidth=12;X.beginPath();X.arc(1170,630,40,0,7);X.stroke();X.restore();txt('✓',1170,632,50,GREEN,900,'center',ap(1)*a)}
    if(ap(2)>0){X.save();X.globalAlpha*=ap(2)*a;rr(220,760,400,130,16);X.fillStyle='#3A4B57';X.fill();X.restore();txt('Vault: closed',420,825,40,WH,800,'center',ap(2)*a);X.save();X.globalAlpha*=ap(2)*a;X.strokeStyle=RED;X.lineWidth=14;X.beginPath();X.moveTo(240,775);X.lineTo(600,875);X.stroke();X.restore()}}
  if(ap(3)>0){const a=ap(3);const pl=eo(seg(lt,L[4],L[4]+1.5)),pr=eo(seg(lt,L[5],L[5]+1.5));
    ledger(360,200,1200,560,a,[['Old loans',MU,36],['+ Your loan $300,000',GREEN,40,pl]],[['Old deposits',MU,36],['+ Your deposit $300,000',RED,40,pr]]);
    if(ap(4)>0)label('Your promise to repay',660,820,GREEN,32,ap(4)*(1-ap(6)));if(ap(5)>0)label('Money in your account',1260,820,RED,32,ap(5)*(1-ap(6)));
    if(ap(6)>0)bigNumber('Didn’t exist a second ago',W/2,850,64,GOLD,ap(6)*(1-ap(7)));
    if(ap(7)>0){const v=Math.round(lerp(0,300000,eo(seg(lt,L[7]+1,L[7]+3))));bigNumber('Money supply +$'+v.toLocaleString(),W/2,850,64,GREEN,ap(7)*(1-ap(8)))}
    if(ap(8)>0)label('A loan and a deposit, created together',W/2,860,GOLD,40,ap(8))}
},
spend(S){const {lt,L,ap}=S;const A=[480,520],B2=[1440,520],CB=[960,780];
  pop(ap(0,.6),...A,()=>bank(0,0,1.1,BLUE));txt('Your bank',A[0],680,34,BLUE,800,'center',ap(0,.6));
  pop(ap(1),...B2,()=>bank(0,0,1.1,GOLD));txt("Seller's bank",B2[0],680,34,GOLD,800,'center',ap(1));
  if(ap(0)>0&&ap(1)<=0){X.save();X.globalAlpha*=ap(0);X.fillStyle=GREEN;X.beginPath();X.moveTo(1400,520);X.lineTo(1480,450);X.lineTo(1560,520);X.closePath();X.fill();X.fillRect(1420,520,120,90);X.restore();txt('House',1480,680,34,GREEN,800,'center',ap(0))}
  if(ap(1)>0){const p=eo(seg(lt,L[1],L[1]+2));packet(A[0]+130,A[1],B2[0]-130,B2[1],seg(lt,L[1],L[1]+2));if(p>=1)label('+$300,000',B2[0],330,GREEN,40,ap(1))}
  if(ap(3)>0){pop(ap(3),...CB,()=>bank(0,0,.9,PURPLE));label('Central bank: reserves',CB[0],930,PURPLE,32,ap(3));
    const ph=((lt-L[3])*.6)%1;packet(A[0]+60,A[1]+120,CB[0]-100,CB[1],ph,PURPLE);packet(CB[0]+100,CB[1],B2[0]-60,B2[1]+120,(ph+.5)%1,PURPLE)}
  if(ap(4)>0){for(let k=0;k<8;k++){const ph=((lt-L[4])*.8+k/8)%1;const dir=k%2;coin(dir?lerp(A[0]+130,B2[0]-130,ph):lerp(B2[0]-130,A[0]+130,ph),450+(k%4)*30,12,ap(4)*(1-ap(5)))}label('Most payments cancel out',W/2,330,MU,34,ap(4)*(1-ap(5)))}
  if(ap(5)>0)label('The new deposit stays in the system',W/2,330,GOLD,38,ap(5));
  if(ap(6)>0){['Spend','Save','Repay'].forEach((s,i)=>label(s,B2[0]-160+i*160,250,[BLUE,GREEN,RED][i],30,seg(lt,L[6]+i*.5,L[6]+i*.5+.5)))}
},
destroy(S){const {lt,L,ap}=S;
  if(ap(0)>0&&ap(5)<=0){const a=1-ap(5);txt('The other half',W/2,170,52,GOLD,900,'center',ap(0)*a);
    const p=eo(seg(lt,L[2],L[2]+2.5));ledger(360,230,1200,480,ap(1)*a,[['Your loan',GREEN,40],['$'+Math.round(lerp(300000,0,p)).toLocaleString(),GREEN,48]],[['Your deposit',RED,40],['$'+Math.round(lerp(300000,0,p)).toLocaleString(),RED,48]]);
    if(ap(2)>0)label('Repayment cancels both sides',W/2,790,GOLD,38,ap(2)*a*(1-ap(3)));
    if(ap(3)>0){for(let i=0;i<24;i++){const ph=cl((lt-L[3])*.6-rnd(i)*.3);const x=W/2+(rnd(i+5)-.5)*600,y=470-ph*300;X.save();X.globalAlpha=a*ap(3)*(1-ph);X.fillStyle=GOLD;X.fillRect(x,y,12,12);X.restore()}bigNumber('POOF',W/2,820,100,WH,ap(3)*a*(1-ap(4)))}
    if(ap(4)>0)label('Money supply rises and falls with lending',W/2,820,BLUE,36,ap(4)*a)}
  if(ap(5)>0){const a=ap(5);const x0=300,y0=820,w=1320,h=520;axes(x0,y0,w,h,a);txt('Money supply',x0+10,y0-h-30,32,MU,800,'left',a);
    const g=eo(seg(lt,L[5],L[7]+3));const pts=[];for(let i=0;i<=40;i++){const x=i/40;pts.push(.35+.3*Math.sin(x*Math.PI*1.6)*(x<.6?1:1)+x*.15)}
    const e=curve(pts,x0,y0,w,h,g,GOLD);if(e)coin(e[0],e[1],18,1);
    label('Borrowing > repaying → grows',x0+w*.3,y0-h-100,GREEN,32,ap(6));label('Repaying > borrowing → shrinks',x0+w*.75,y0-h-100,RED,32,ap(7))}
},
limits(S){const {lt,L,ap}=S;
  if(ap(0)>0&&ap(3)<=0){const a=1-ap(3);bigNumber('Why not infinite money?',W/2,250,84,WH,ap(0)*a);
    if(ap(1)>0){X.save();X.globalAlpha*=ap(1)*a;rr(760,380,400,300,20);X.fillStyle=PANEL;X.fill();X.lineWidth=4;X.strokeStyle=MU;X.stroke();X.restore();txt('Reserve requirement',W/2,450,38,WH,800,'center',ap(1)*a);
      const v=ap(2)>0?lerp(10,0,eo(seg(lt,L[2],L[2]+1.5))):10;bigNumber(v.toFixed(0)+'%',W/2,580,110,v>0?GOLD:RED,ap(1)*a)}
    if(ap(2)>0)label('Fed: cut to 0% in March 2020',W/2,780,RED,40,ap(2)*a)}
  if(ap(3)>0){const a=ap(3);txt('What actually holds banks back',W/2,170,52,GOLD,900,'center',a);
    const items=[['Profit',GREEN,4],['Capital rules',BLUE,6],['Demand',PURPLE,8]];
    items.forEach(([s,c,i],k)=>{const x=480+k*480;const aa=ap(i);if(aa<=0){pop(a,x,480,()=>lock(0,0,1.3,'#3A4B57'));return}pop(1,x,480,()=>lock(0,0,1.3,c));txt(s,x,640,46,c,900,'center',aa)});
    if(ap(5)>0)label('Bad loan = the bank loses money',480,740,RED,30,ap(5)*(1-ap(6)));
    if(ap(6)>0)label('Banks must fund part with their own money',960,740,BLUE,30,ap(6)*(1-ap(8)));
    if(ap(7)>0){['Income ✓','Credit history ✓','Purpose ✓'].forEach((s,i)=>label(s,480,800+i*0,GREEN,28,0));label('Income · credit history · purpose',W/2,860,GREEN,32,ap(7)*(1-ap(8)))}
    if(ap(8)>0)label('Someone must want to borrow at that rate',1440,740,PURPLE,30,ap(8));
    if(ap(9)>0)label('→ interest rates',W/2,860,GOLD,40,ap(9))}
},
centralbank(S){const {lt,L,ap}=S;
  const v=ap(3)>0?lerp(.2,.85,eo(seg(lt,L[3],L[3]+1.5))):ap(2)>0?lerp(.5,.2,eo(seg(lt,L[2],L[2]+1.5))):.5;
  if(ap(0)>0&&ap(5)<=0){const a=1-ap(5);pop(ap(0,.6),380,480,()=>bank(0,0,1.3,PURPLE));txt('Central bank',380,660,36,PURPLE,800,'center',a);
    if(ap(0)>0&&ap(1)<=0)label('Doesn’t choose each loan',380,760,MU,32,ap(0)*a);
    dial(960,480,180,v,ap(1)*a);txt('Interest rate',960,720,40,GOLD,800,'center',ap(1)*a);
    const rate=1-v;const n=Math.round(rate*14);X.save();X.globalAlpha*=ap(2)*a;for(let i=0;i<14;i++){const ph=((lt)*(.4+rate*.8)+i/14)%1;if(i<n)coin(1350+ph*400,350+(i%5)*90,18,1)}X.restore();
    if(ap(2)>0){label(v<.4?'Low rates → more loans → more money':'High rates → fewer loans → slower',1520,760,v<.4?GREEN:RED,30,ap(2)*a)}
    if(ap(4)>0)label('Cool inflation · warm a weak economy',W/2,880,GOLD,36,ap(4)*a)}
  if(ap(5)>0&&ap(7)<=0){const a=ap(5)*(1-ap(7));pop(ap(5),560,480,()=>bank(0,0,1.3,PURPLE));for(let i=0;i<3;i++){X.save();X.globalAlpha*=a;rr(1200+i*30,360+i*40,300,190,10);X.fillStyle='#E9F1EC';X.fill();X.restore();txt('BOND',1350+i*30,455+i*40,40,INK,900,'center',a)}
    bigNumber('Quantitative easing',W/2,220,80,GOLD,a);if(ap(6)>0){const ph=((lt-L[6])*.5)%1;packet(700,480,1180,480,ph,PURPLE);label('New reserves pay for the bonds',W/2,800,PURPLE,36,ap(6))}}
  if(ap(7)>0){const a=ap(7);X.save();X.globalAlpha*=a;rr(380,350,500,320,20);X.fillStyle=PANEL;X.fill();X.lineWidth=6;X.strokeStyle=GOLD;X.stroke();X.restore();txt('LOAN DESK',630,420,46,GOLD,900,'center',a);person(630,580,.9,BLUE);
    X.save();X.globalAlpha*=a*.35;press(1340,520,1,lt,0);X.restore();X.save();X.globalAlpha*=a;X.strokeStyle=RED;X.lineWidth=14;X.beginPath();X.moveTo(1150,350);X.lineTo(1530,690);X.stroke();X.restore();
    label('Most new money starts here',630,780,GOLD,36,a)}
},
bankrun(S){const {lt,L,ap}=S;
  if(ap(0)>0&&ap(4)<=0){const a=1-ap(4);txt('The catch',W/2,170,56,RED,900,'center',ap(0)*a);
    if(ap(1)>0){X.save();X.globalAlpha*=ap(1)*a;rr(300,300,520,400,20);X.fillStyle='#3A4B57';X.fill();X.restore();txt('Not a pile of cash',560,500,42,WH,800,'center',ap(1)*a);X.save();X.globalAlpha*=ap(1)*a;X.strokeStyle=RED;X.lineWidth=14;X.beginPath();X.moveTo(320,320);X.lineTo(800,680);X.stroke();X.restore()}
    if(ap(2)>0){X.save();X.globalAlpha*=ap(2)*a;X.translate(1360,500);X.rotate(.04);rr(-280,-110,560,220,10);X.fillStyle='#F3E6D0';X.fill();X.restore();txt('“We’ll pay you',1360,470,46,INK,900,'center',ap(2)*a);txt('whenever you ask”',1360,540,46,INK,900,'center',ap(2)*a)}
    if(ap(3)>0){for(let i=0;i<8;i++){const s=seg(lt,L[3]+i*.15,L[3]+i*.15+.4);person(280+i*190,860,.7*eo(s),i%2?BLUE:MU)}}}
  if(ap(4)>0&&ap(8)<=0){const a=ap(4)*(1-ap(8));
    if(ap(5)<=0){X.save();X.globalAlpha*=a;rr(560,280,800,460,20);X.fillStyle=PANEL;X.fill();X.restore();const fr=[['Cash',GREEN,.1],['Loans',BLUE,.6],['Investments',PURPLE,.3]];let y=300;fr.forEach(([s,c,f])=>{const h=420*f;X.save();X.globalAlpha*=a;rr(600,y,720,h-8,10);X.fillStyle=c;X.fill();X.restore();txt(s,960,y+h/2-4,36,INK,900,'center',a);y+=h});label('Only a fraction is cash',W/2,820,GOLD,36,a);txt('(simplified illustration)',W/2,880,26,MU,700,'center',a)}
    if(ap(5)>0){bank(560,480,1.4,BLUE);txt('Silicon Valley Bank',560,680,38,WH,800,'center',a);const v=lerp(0,42,eo(seg(lt,L[5]+1,L[5]+5)));bigNumber('$'+v.toFixed(0)+'B',1360,420,140,RED,a);txt('withdrawal requests, March 9, 2023',1360,530,32,MU,700,'center',a);
      if(ap(6)>0)label('Closed the next morning',1360,640,RED,40,ap(6));
      if(ap(7)>0){[[1150,820],[1360,820],[1570,820]].forEach(([x,y],i)=>phone(x,y-60,.55,[['SELL',RED],['WITHDRAW',RED],['PANIC',GOLD]],seg(lt,L[7]+i*.3,L[7]+i*.3+.5)))}}}
  if(ap(8)>0){const a=ap(8);shield(W/2,430,1.6,a);label('Deposit insurance',W/2,690,BLUE,42,a);
    if(ap(9)>0){bigNumber('$250,000',W/2,800,90,WH,ap(9));txt('per depositor, per insured bank, per ownership category (FDIC)',W/2,880,28,MU,700,'center',ap(9))}
    if(ap(10)>0)label('Stops panic before it starts',W/2,200,GOLD,38,ap(10))}
},
matters(S){const {lt,L,ap}=S;
  if(ap(0)>0&&ap(2)<=0)bigNumber('Why should you care?',W/2,450,90,WH,ap(0));
  if(ap(1)>0&&ap(2)<=0)label('It explains the news',W/2,600,GOLD,40,ap(1));
  if(ap(2)>0&&ap(4)<=0){const a=1-ap(4);const x0=300,y0=820,w=1320,h=520;axes(x0,y0,w,h,ap(2)*a);
    const pts=[.2,.28,.4,.55,.72,.85,.9,.8,.6,.45,.38];const g=ap(3)>0?1:.55*eo(seg(lt,L[2],L[2]+3));X.save();X.globalAlpha*=a;const e=curve(pts,x0,y0,w,h,ap(3)>0?lerp(.55,1,eo(seg(lt,L[3],L[3]+3))):g,GOLD);X.restore();
    label('Lending boom',x0+w*.35,y0-h-40,GREEN,32,ap(2)*a);if(ap(3)>0)label('Lending dries up → recession risk',x0+w*.8,y0-h*.2,RED,30,ap(3)*a)}
  if(ap(4)>0&&ap(7)<=0){const a=ap(4)*(1-ap(7));const cx=W/2,cy=520,R=240,rot=(lt-L[4])*.35;
    const st=[['Banks lend more',BLUE],['Buyers spend more',GREEN],['House prices rise',GOLD],['Bigger loans',PURPLE]];X.save();X.globalAlpha*=a;X.strokeStyle=MU;X.lineWidth=6;X.beginPath();X.arc(cx,cy,R*.7,rot,rot+Math.PI*1.75);X.stroke();X.restore();
    X.save();X.globalAlpha*=a;X.fillStyle=GOLD;X.beginPath();X.moveTo(cx-60,cy+20);X.lineTo(cx,cy-40);X.lineTo(cx+60,cy+20);X.closePath();X.fill();X.fillRect(cx-45,cy+20,90,60);X.restore();
    st.forEach(([s,c],i)=>{const an=-Math.PI/2+i*Math.PI/2+rot;label(s,cx+Math.cos(an)*R*1.55,cy+Math.sin(an)*R*1.05,c,32,a*seg(lt,L[4]+i*.5,L[4]+i*.5+.5))});
    if(ap(6)>0)label('Until rates rise… and it reverses',W/2,880,RED,36,ap(6))}
  if(ap(7)>0){const a=ap(7);dial(560,480,170,.5+.25*Math.sin(lt*1.5),a);txt('Rates',560,700,40,GOLD,800,'center',a);arrowLine(780,480,1080,480,GOLD,12,a,eo(seg(lt,L[7],L[7]+1)));
    for(let i=0;i<4;i++){const r=((lt-L[7])*.8+i/4)%1;X.save();X.globalAlpha*=a*(1-r);X.strokeStyle=GOLD;X.lineWidth=5;X.beginPath();X.arc(1380,480,40+r*260,0,7);X.stroke();X.restore()}
    txt('Money created',1380,480,40,WH,900,'center',a);if(ap(8)>0)label('…ripples into every price you pay',W/2,860,GOLD,38,ap(8))}
},
summary(S){const {ap}=S;const cols=[['Loan = new money','a matching deposit appears',GREEN],['Repay = money gone','the deposit is cancelled',RED],['The limits','profit, capital rules, interest rates',GOLD]];
  if(ap(0)>0)txt('How banks create money',W/2,170,60,WH,900,'center',ap(0));
  cols.forEach(([h,s,c],i)=>{const a=ap(i+1);if(a<=0)return;const x=420+i*540;pop(a,x,500,()=>{rr(-235,-200,470,400,30);X.fillStyle=PANEL;X.fill();X.lineWidth=5;X.strokeStyle=c;X.stroke()});
    bigNumber(String(i+1),x,400,110,c,a);txt(h,x,530,40,WH,900,'center',a);txt(s,x,600,26,MU,700,'center',a)});
  if(ap(4)>0)label('Most money starts life as somebody’s debt',W/2,830,GOLD,40,ap(4));
},
outro(S){const {lt,ap}=S;
  X.save();X.globalAlpha*=ap(0);rr(300,280,560,330,24);X.fillStyle=PANEL;X.fill();X.lineWidth=5;X.strokeStyle=BLUE;X.stroke();X.restore();txt('Balance',580,350,38,MU,800,'center',ap(0));bigNumber('$1,240.50',580,450,84,WH,ap(0));txt('born at a loan desk',580,550,32,GOLD,800,'center',ap(0));
  txt('Banks create money.',1320,400,58,WH,900,'center',ap(0));
  if(ap(1)>0){const s=1+.05*Math.sin(lt*6);X.save();X.translate(1320,560);X.scale(s,s);rr(-220,-50,440,100,50);X.fillStyle=RED;X.fill();X.restore();txt('SUBSCRIBE',1320,562,44,WH,900,'center',ap(1));txt('How Money Moves',1320,650,40,GOLD,900,'center',ap(1))}
  txt('Educational content only. Not financial advice.',1320,720,28,MU,700,'center',ap(2));
}};
function axes(x0,y0,w,h,a){if(a<=0)return;X.save();X.globalAlpha*=a;X.strokeStyle='rgba(243,247,245,.35)';X.lineWidth=3;X.beginPath();X.moveTo(x0,y0-h);X.lineTo(x0,y0);X.lineTo(x0+w,y0);X.stroke();X.restore()}
function curve(pts,x0,y0,w,h,p,col,lw=8){if(p<=0)return null;const n=pts.length-1,m=p*n;X.save();X.strokeStyle=col;X.lineWidth=lw;X.lineJoin='round';X.lineCap='round';X.beginPath();let last;
  for(let i=0;i<=Math.floor(m);i++){const px=x0+i/n*w,py=y0-pts[i]*h;i?X.lineTo(px,py):X.moveTo(px,py);last=[px,py]}
  if(m<n){const i=Math.floor(m),f=m-i;const px=x0+(i+f)/n*w,py=y0-lerp(pts[i],pts[i+1],f)*h;X.lineTo(px,py);last=[px,py]}X.stroke();X.restore();return last}
function drawCover(){bg(0);glow(600,560,420,'rgba(31,214,138,.25)');
  X.save();rr(260,330,640,380,24);X.fillStyle='#22303A';X.fill();for(let i=0;i<12;i++){rr(300+(i%6)*95,430+Math.floor(i/6)*100,80,80,10);X.fillStyle=i===4?GOLD:'#3A4B57';X.fill()}X.restore();
  bigNumber('$300,000',580,250,110,GREEN,1);for(let i=0;i<5;i++)bill(220+i*170,840,1,(i-2)*.15);
  bigNumber('TYPED',1460,380,170,WH,1);bigNumber('INTO',1460,560,150,WH,1);bigNumber('EXISTENCE',1460,740,130,GOLD,1)}
window.BEATS=BEATS;window.drawCover=drawCover;
