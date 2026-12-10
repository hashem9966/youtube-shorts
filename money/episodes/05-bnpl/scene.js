/* Episode 05: How buy now, pay later makes money. Each beat draws from S (see longlib.js). */
const PINK='#FF8FB1';
function dim(a){if(a<=0)return;X.save();X.globalAlpha*=a;X.fillStyle='rgba(6,20,15,.95)';X.fillRect(-300,-300,W+600,H+600);X.restore()}
function axes(x0,y0,w,h,a){if(a<=0)return;X.save();X.globalAlpha*=a;X.strokeStyle='rgba(243,247,245,.35)';X.lineWidth=3;X.beginPath();X.moveTo(x0,y0-h);X.lineTo(x0,y0);X.lineTo(x0+w,y0);X.stroke();X.restore()}
function jacket(x,y,s,col=BLUE){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle=col;X.beginPath();X.moveTo(-60,-110);X.lineTo(-130,-80);X.lineTo(-160,60);X.lineTo(-115,70);X.lineTo(-95,-20);X.lineTo(-95,120);X.lineTo(95,120);X.lineTo(95,-20);X.lineTo(115,70);X.lineTo(160,60);X.lineTo(130,-80);X.lineTo(60,-110);X.quadraticCurveTo(0,-70,-60,-110);X.fill();
  X.strokeStyle='rgba(0,0,0,.25)';X.lineWidth=6;X.beginPath();X.moveTo(0,-80);X.lineTo(0,120);X.stroke();X.fillStyle=GOLD;for(let i=0;i<4;i++){X.beginPath();X.arc(0,-50+i*45,7,0,7);X.fill()}X.restore()}
function payBtn(x,y,w,s,col=PINK,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;rr(x-w/2,y-45,w,90,45);X.fillStyle=col;X.fill();X.restore();txt(s,x,y+2,38,INK,900,'center',a)}
function cart(x,y,s,items=0){X.save();X.translate(x,y);X.scale(s,s);X.strokeStyle=WH;X.lineWidth=12;X.lineJoin='round';X.beginPath();X.moveTo(-150,-90);X.lineTo(-110,-90);X.lineTo(-70,60);X.lineTo(110,60);X.lineTo(140,-50);X.lineTo(-95,-50);X.stroke();
  X.fillStyle=WH;[-40,90].forEach(v=>{X.beginPath();X.arc(v,95,16,0,7);X.fill()});for(let i=0;i<items;i++){rr(-60+i*55,-30-((i%2)*20),45,60,8);X.fillStyle=[BLUE,GOLD,GREEN,PINK][i%4];X.fill()}X.restore()}
function phone(x,y,s,a=1,draw){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);rr(-150,-290,300,580,40);X.fillStyle='#1B2328';X.fill();rr(-130,-260,260,520,24);X.fillStyle='#0B1E2A';X.fill();if(draw)draw();X.restore()}
function calendarDots(x,y,n,done,a){for(let i=0;i<n;i++){const xx=x+i*220;X.save();X.globalAlpha*=a;rr(xx-90,y-90,180,180,20);X.fillStyle=i<done?GREEN:PANEL;X.fill();X.lineWidth=4;X.strokeStyle=i<done?GREEN:MU;X.stroke();X.restore();
  txt('$30',xx,y-10,52,i<done?INK:WH,900,'center',a);txt(['Today','Week 2','Week 4','Week 6'][i],xx,y+50,28,i<done?INK:MU,800,'center',a)}}
function receipt(x,y,a,lines){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.beginPath();X.moveTo(-220,-280);X.lineTo(220,-280);X.lineTo(220,260);for(let i=0;i<11;i++)X.lineTo(220-i*40-20,i%2?260:280);X.lineTo(-220,260);X.closePath();X.fillStyle='#F3F1EA';X.fill();X.restore();
  lines.forEach((l,i)=>{txt(l[0],x-190,y-220+i*70,34,l[2]||INK,800,'left',a*(l[3]??1));txt(l[1],x+190,y-220+i*70,34,l[2]||INK,900,'right',a*(l[3]??1))})}

const BEATS={
hook(S){const {lt,L,ap}=S;
  if(ap(0)>0&&ap(4)<=0){const a=1-ap(4);X.save();X.globalAlpha*=a;rr(520,220,880,620,30);X.fillStyle='#E9F1EC';X.fill();X.restore();txt('CHECKOUT',960,290,40,INK,900,'center',a);jacket(720,520,1,BLUE);txt('$120.00',1180,470,60,INK,900,'center',a);
    payBtn(1180,620,420,'Pay in 4 · 0%',PINK,ap(1)*a);if(ap(1)>0)txt('No fees if on time',1180,700,28,'#3A4B57',700,'center',ap(1)*a);
    if(ap(2)>0)bigNumber('Who pays?',960,920,80,GOLD,ap(2)*a);
    if(ap(3)>0){dim(ap(3)*.9*a);const v=lerp(0,2.81,eo(seg(lt,L[3]+1,L[3]+3)));bigNumber('$'+v.toFixed(2)+'B',960,440,150,PINK,ap(3)*a);txt('Klarna revenue, 2024',960,560,40,WH,800,'center',ap(3)*a)}}
  if(ap(4)>0&&ap(6)<=0){const a=ap(4)*(1-ap(6));store(560,480,1.6);person(1360,520,1.3,BLUE);arrowLine(1240,480,720,480,GOLD,10,a,eo(seg(lt,L[4],L[4]+1)));label('the other side of the checkout',W/2,760,GOLD,38,a);
    if(ap(5)>0)payBtn(W/2,880,360,'Pay in 4',PINK,ap(5))}
  if(ap(6)>0)bigNumber('Follow the money',W/2,H/2-40,120,GOLD,ap(6));
},
growth(S){const {lt,L,ap}=S;const x0=420,y0=820,w=1080,h=560;
  if(ap(1)>0&&ap(6)<=0){const a=1-ap(6);txt('5 big BNPL lenders, US (CFPB)',W/2,190,46,WH,900,'center',ap(1)*a);axes(x0,y0,w,h,ap(1)*a);
    const g1=eo(seg(lt,L[2],L[2]+1.2)),g3=eo(seg(lt,L[3],L[3]+2));const bars=[[2019,16.8,g1,ap(2)],[2021,180,g3,ap(3)]];
    bars.forEach(([yr,v,g,aa],i)=>{if(aa<=0)return;const bh=h*.9*(v/180)*g,bx=x0+200+i*480;rr(bx,y0-bh,260,bh,14);X.fillStyle=i?PINK:MU;X.globalAlpha=aa*a;X.fill();X.globalAlpha=1;txt(String(yr),bx+130,y0+40,36,WH,800,'center',aa*a);bigNumber(v+'M',bx+130,y0-bh-50,70,i?PINK:WH,aa*a)});
    if(ap(3)>0)label('$24.2B lent in 2021',1500,330,GOLD,36,ap(3)*a);
    if(ap(4)>0)label('Average loan ≈ $135',1500,420,WH,34,ap(4)*a);
    if(ap(5)>0){['Shoes','Headphones','Jacket'].forEach((s,i)=>label(s,480+i*300,900,[BLUE,GREEN,GOLD][i],30,seg(lt,L[5]+i*.4,L[5]+i*.4+.4)*a))}}
  if(ap(6)>0){const a=ap(6);bigNumber('NYSE · 2025',W/2,380,110,WH,a);label('Klarna lists its shares',W/2,520,PINK,42,a);if(ap(7)>0)bigNumber('×10 in two years',W/2,720,90,GOLD,ap(7))}
},
layaway(S){const {lt,L,ap}=S;
  if(ap(0)>0&&ap(3)<=0){const a=1-ap(3);bigNumber('LAYAWAY',W/2,190,90,MU,ap(1)*a);store(480,520,1.5);X.save();X.globalAlpha*=a;rr(1180,320,420,420,20);X.strokeStyle=MU;X.lineWidth=6;X.stroke();X.restore();jacket(1390,530,.9,'rgba(77,163,255,.6)');
    if(ap(2)>0){for(let i=0;i<4;i++){const p=seg(lt,L[2]+i*1,L[2]+i*1+.8);coin(lerp(620,1120,p),700,20,p>0&&p<1?a:0)}const paid=Math.min(4,Math.floor((lt-L[2])/1));txt('Paid '+Math.max(0,paid)+'/4 · item stays in store',W/2,860,36,WH,800,'center',ap(2)*a)}}
  if(ap(3)>0){const a=ap(3);bigNumber('BNPL flips it',W/2,190,90,PINK,a);person(480,560,1.4,BLUE);jacket(700,560,.8,BLUE);txt('Item today',600,760,38,GREEN,800,'center',ap(4));
    if(ap(4)>0)calendarDots(1060,560,4,1,ap(4)*.85);
    if(ap(5)>0){payBtn(W/2,870,420,'One tap · seconds',PINK,ap(5))}
    if(ap(7)>0)label('Feels like a button, not a loan',W/2,330,GOLD,38,ap(7))}
},
payin4(S){const {lt,L,ap}=S;
  if(ap(0)>0&&ap(5)<=0){const a=1-ap(5);txt('Pay in 4',W/2,190,60,PINK,900,'center',ap(0)*a);jacket(W/2,400,.9,BLUE);txt('$120 jacket',W/2,560,40,WH,800,'center',ap(1)*a);
    const done=ap(4)>0?4:ap(3)>0?1+Math.min(3,Math.floor((lt-L[3])/1.2)):ap(2)>0?1:0;calendarDots(630,760,4,done,ap(2)*a);
    if(ap(4)>0)label('Paid off · 0% interest',W/2,900,GREEN,38,ap(4)*a)}
  if(ap(5)>0){const a=ap(5);const P1=[360,520],P2=[960,520],P3=[1560,520];person(...P1,1.2,BLUE);txt('You',P1[0],690,36,BLUE,800,'center',a);
    pop(a,...P2,()=>{rr(-120,-90,240,180,24);X.fillStyle=PINK;X.fill();X.fillStyle=INK;X.font='900 44px Cairo';X.textAlign='center';X.textBaseline='middle';X.fillText('BNPL',0,0)});store(P3[0],P3[1],1.1);txt('Store',P3[0],690,36,WH,800,'center',a);
    if(ap(6)>0)label('Doesn’t wait 6 weeks',P3[0],300,GOLD,32,ap(6));
    if(ap(7)>0){packet(P2[0]+130,P2[1],P3[0]-130,P3[1],seg(lt,L[7],L[7]+1.5));if(lt>L[7]+1.5)label('Paid now',P3[0],820,GREEN,34,1);for(let i=0;i<3;i++){const p=seg(lt,L[7]+2+i*.8,L[7]+2.8+i*.8);coin(lerp(P1[0]+100,P2[0]-130,p),560,16,p>0&&p<1?1:0)}}
    if(ap(8)>0)label('= a 6-week loan to you',P2[0],820,PINK,34,ap(8));if(ap(9)>0)label('Risk: you might not repay',P2[0],300,RED,32,ap(9))}
},
merchantfee(S){const {lt,L,ap}=S;
  if(ap(0)>0&&ap(7)<=0){const a=1-ap(7);if(ap(1)<=0)bigNumber('Lending for free?',W/2,450,90,WH,ap(0));
    if(ap(1)>0){store(420,480,1.4);label('The store pays',420,700,GOLD,40,ap(1)*a)}
    if(ap(2)>0){const fee=ap(3)>0?1:0;receipt(1220,500,ap(2)*a,[['Jacket','$120.00'],['Merchant fee',fee?'−$3.00':'…',RED,ap(3)],['To the store',fee?'$117.00':'…',GREEN,ap(3)],['','',INK,0],['(example)','',MU,1]])}
    if(ap(4)>0){bigNumber('≈ 2.5%',420,820,90,RED,ap(4)*a);txt('avg merchant discount fee, 2021 (CFPB)',420,890,26,MU,700,'center',ap(4)*a)}
    if(ap(5)>0)label('2019: ≈ 3.4% → competition pushed it down',W/2,200,MU,32,ap(5)*a)}
  if(ap(7)>0){const a=ap(7);person(560,520,1.3,BLUE);txt('You: “a payment option”',560,700,36,BLUE,800,'center',a);if(ap(8)>0){store(1360,480,1.3);txt('The real paying customer',1360,700,36,GOLD,800,'center',ap(8))}
    if(ap(9)>0)bigNumber('The heart of the business',W/2,880,70,PINK,ap(9))}
},
whystores(S){const {lt,L,ap}=S;
  if(ap(0)>0&&ap(4)<=0){const a=1-ap(4);txt('Why would a store agree?',W/2,190,52,WH,900,'center',ap(0)*a);
    if(ap(2)>0){bigNumber('$120',600,480,150,RED,ap(2)*a*(1-ap(3)*.6));txt('feels like a lot',600,600,36,MU,800,'center',ap(2)*a)}
    if(ap(3)>0){bigNumber('$30 today',1320,480,120,GREEN,ap(3)*a);txt('feels easier',1320,600,36,MU,800,'center',ap(3)*a)}}
  if(ap(4)>0&&ap(7)<=0){const a=ap(4)*(1-ap(7));const n=ap(5)>0?4:2;cart(620,520,1.6,n);label('Fewer abandoned carts',1300,420,GREEN,36,a);label('Bigger baskets',1300,520,GOLD,36,a);
    if(ap(5)>0)label('Extra sales > the fee',1300,640,WH,36,ap(5)*a);if(ap(6)>0)bigNumber('A marketing cost',W/2,880,72,PINK,ap(6)*a)}
  if(ap(7)>0){const a=ap(7);card(600,500,1.1,-.1);txt('Card swipe fee',600,700,38,WH,800,'center',a);payBtn(1320,500,380,'Pay in 4',PINK,a);txt('BNPL merchant fee',1320,620,38,WH,800,'center',a);txt('≈',960,500,90,GOLD,900,'center',a);
    if(ap(8)>0)label('A cost per sale, for more sales',W/2,860,GOLD,38,ap(8))}
},
apps(S){const {t,lt,L,ap}=S;
  if(ap(0)>0)txt('Another trick: the app',W/2,170,52,WH,900,'center',ap(0));
  const scroll=(lt*60)%200;phone(560,560,1,ap(1),()=>{X.save();X.beginPath();X.rect(-130,-260,260,520);X.clip();for(let i=-1;i<5;i++){const y=-240+i*200-scroll+200;rr(-110,y,220,170,14);X.fillStyle=PANEL;X.fill();rr(-95,y+15,80,80,10);X.fillStyle=[BLUE,GOLD,GREEN,PINK][(i+4)%4];X.fill();X.fillStyle=MU;X.fillRect(0,y+25,90,14);X.fillRect(0,y+55,70,14);rr(-95,y+110,190,40,20);X.fillStyle=PINK;X.fill()}X.restore()});
  if(ap(2)>0)label('Millions browsing deals',1300,300,PINK,36,ap(2));
  if(ap(3)>0){for(let i=0;i<3;i++)store(1100+i*200,520,.6);label('Stores want to be seen',1300,660,GOLD,34,ap(3))}
  if(ap(4)>0)label('Paid placement · promotions · ads',1300,760,WH,32,ap(4));
  if(ap(6)>0){coin(1300,860,22,ap(6));label('Commission on click-through sales',1300,860+0,GREEN,30,ap(6)*(1-ap(7)))}
  if(ap(7)>0)label('More time in the app = more ways to earn',1300,860,GOLD,30,ap(7));
},
interest(S){const {lt,L,ap}=S;
  if(ap(0)>0)txt('Not every plan is 0%',W/2,170,56,WH,900,'center',ap(0)*(1-ap(5)));
  if(ap(1)>0&&ap(5)<=0){const a=ap(1)*(1-ap(5));const plans=[['Pay in 4','6 weeks','0%',GREEN],['6 months','monthly','APR',GOLD],['12+ months','monthly','APR',RED]];
    plans.forEach(([h,s,r,c],i)=>{const x=480+i*480;const aa=seg(lt,L[1]+i*.5,L[1]+i*.5+.5);pop(aa,x,500,()=>{rr(-200,-170,400,340,26);X.fillStyle=PANEL;X.fill();X.lineWidth=5;X.strokeStyle=c;X.stroke()});txt(h,x,420,44,WH,900,'center',aa*a);txt(s,x,480,30,MU,700,'center',aa*a);
      bigNumber(i&&ap(2)>0?r:(i?'?':r),x,580,70,c,aa*a)});
    if(ap(3)>0)label('Can be similar to a credit card',1200,780,GOLD,34,ap(3)*a);if(ap(4)>0)label('Affirm: interest is a big earner',W/2,880,PURPLE,34,ap(4)*a)}
  if(ap(5)>0){const a=ap(5);store(500,480,1.4);txt('Store pays for your 0%',500,680,38,GOLD,800,'center',a);
    const g=eo(seg(lt,L[5]+1,L[5]+3));X.save();X.globalAlpha*=a;X.lineWidth=60;X.strokeStyle='rgba(255,255,255,.1)';X.beginPath();X.arc(1340,480,170,0,7);X.stroke();X.strokeStyle=PURPLE;X.beginPath();X.arc(1340,480,170,-Math.PI/2,-Math.PI/2+Math.PI*2*.29*g);X.stroke();X.restore();
    bigNumber('29%',1340,480,90,PURPLE,a);txt('of Affirm volume: merchant-funded 0% (mid 2025)',1340,720,28,MU,700,'center',a);
    if(ap(6)>0)label('If it’s not you, it’s the store',W/2,880,PINK,38,ap(6))}
},
latefees(S){const {lt,L,ap}=S;
  if(ap(0)>0&&ap(3)<=0){const a=1-ap(3);bigNumber('Late fees?',W/2,380,120,RED,ap(0)*a);if(ap(1)>0)label('“The secret money machine?”',W/2,560,MU,40,ap(1)*a);if(ap(2)>0)label('The data says otherwise',W/2,680,GOLD,40,ap(2)*a)}
  if(ap(3)>0&&ap(6)<=0){const a=ap(3)*(1-ap(6));txt('BNPL loans in 2023 (CFPB)',W/2,180,46,WH,900,'center',a);
    for(let i=0;i<100;i++){const x=560+(i%20)*42,y=260+Math.floor(i/20)*48;const late=i>=96;X.save();X.globalAlpha*=a*(late?seg(lt,L[3]+1,L[3]+1.5):1);X.fillStyle=late?RED:'#3C9A6E';rr(x-16,y-18,32,36,6);X.fill();X.restore()}
    label('≈ 4.1% got a late fee',W/2,560,RED,38,a);
    if(ap(4)>0){const h=eo(seg(lt,L[4],L[4]+1.5));X.save();X.globalAlpha*=ap(4)*a;rr(560,720,840,40,10);X.fillStyle=PANEL;X.fill();rr(560,720,Math.max(4,840*.0018*h*20),40,10);X.fillStyle=RED;X.fill();X.restore();txt('Late fees = 0.18% of money lent (bar ×20 so you can see it)',W/2,800,28,MU,700,'center',ap(4)*a)}
    if(ap(5)>0)label('Affirm: no late fees',W/2,880,PURPLE,34,ap(5)*a)}
  if(ap(6)>0){const a=ap(6);store(600,480,1.5);txt('Store fee = the engine',600,680,40,GOLD,800,'center',ap(7));X.save();X.globalAlpha*=a*.6;person(1340,520,1.1,RED);X.restore();txt('Late fees hurt, but are small',1340,680,36,RED,800,'center',a)}
},
funding(S){const {lt,L,ap}=S;const I=[360,520],C=[960,520],St=[1560,520];
  if(ap(0)>0&&ap(4)<=0){const a=1-ap(4);txt('Where does the cash come from?',W/2,170,50,WH,900,'center',ap(1)*a);
    pop(ap(2),...I,()=>bank(0,0,1.1,BLUE));txt('Banks & investors',I[0],690,32,BLUE,800,'center',ap(2)*a);
    pop(ap(0),...C,()=>{rr(-120,-90,240,180,24);X.fillStyle=PINK;X.fill();X.fillStyle=INK;X.font='900 44px Cairo';X.textAlign='center';X.textBaseline='middle';X.fillText('BNPL',0,0)});pop(ap(1),...St,()=>store(0,0,1.1));
    if(ap(1)>0){const ph=((lt-L[1])*.6)%1;packet(C[0]+130,C[1],St[0]-130,St[1],ph)}
    if(ap(2)>0){const ph=((lt-L[2])*.6)%1;packet(I[0]+130,I[1],C[0]-130,C[1],ph,BLUE)}
    if(ap(3)>0){for(let i=0;i<3;i++){X.save();X.globalAlpha*=ap(3)*a;rr(820+i*20,760+i*14,220,110,10);X.fillStyle='#E9F1EC';X.fill();X.restore()}txt('Loan bundles → investors',960,920,32,GOLD,800,'center',ap(3)*a)}}
  if(ap(4)>0){const a=ap(4);txt('Their cost of money',W/2,170,50,WH,900,'center',a);const x0=400,y0=800,w=1120,h=480;axes(x0,y0,w,h,a);
    const g=eo(seg(lt,L[4],L[6]+2));X.save();X.globalAlpha*=a;X.strokeStyle=GOLD;X.lineWidth=8;X.beginPath();const pts=[.05,.05,.05,.06,.3,.8,.85,.8];const m=g*(pts.length-1);for(let i=0;i<=m;i++){const px=x0+i/(pts.length-1)*w,py=y0-pts[Math.floor(i)]*h;i?X.lineTo(px,py):X.moveTo(px,py)}X.stroke();X.restore();
    txt('Interest rates (illustration)',x0+20,y0-h-20,28,MU,700,'left',a);if(ap(5)>0)label('Near zero → cheap → fast growth',x0+w*.25,y0-h*.35,GREEN,30,ap(5));if(ap(6)>0)label('Rates up → profit harder',x0+w*.78,y0-h-40,RED,30,ap(6));
    if(ap(7)>0)label('Careful approvals: bad loans eat the thin slice',W/2,900,GOLD,34,ap(7))}
},
stacking(S){const {lt,L,ap}=S;
  if(ap(0)>0)txt('What it means for shoppers',W/2,170,52,WH,900,'center',ap(0));
  const n=ap(2)>0?Math.min(8,2+Math.floor((lt-L[2])*1.5)):ap(1)>0?2:0;for(let i=0;i<n;i++){const x=420+(i%4)*120,y=760-Math.floor(i/4)*120-i*8;X.save();X.translate(x+(i%2)*20,y);X.rotate((rnd(i)-.5)*.2);rr(-100,-50,200,100,14);X.fillStyle=[PINK,BLUE,GOLD,GREEN][i%4];X.fill();X.fillStyle=INK;X.font='900 34px Cairo';X.textAlign='center';X.textBaseline='middle';X.fillText(['$30','$20','$45','$25'][i%4],0,2);X.restore()}
  if(ap(3)>0){const g=eo(seg(lt,L[3],L[3]+1.5));X.save();X.globalAlpha*=ap(3);X.lineWidth=50;X.strokeStyle='rgba(255,255,255,.1)';X.beginPath();X.arc(1360,450,150,0,7);X.stroke();X.strokeStyle=PINK;X.beginPath();X.arc(1360,450,150,-Math.PI/2,-Math.PI/2+Math.PI*2*.63*g);X.stroke();X.restore();bigNumber('63%',1360,450,80,PINK,ap(3));txt('had 2+ loans at once (2022, CFPB)',1360,650,30,MU,700,'center',ap(3))}
  if(ap(4)>0)label('≈ 1 in 3 used more than one company',1360,740,GOLD,32,ap(4));
  if(ap(5)>0)label('Easy to lose track',700,330,RED,36,ap(5)*(1-ap(7)));
  if(ap(7)>0)label('Not always on credit reports',700,330,MU,32,ap(7));
},
summary(S){const {ap}=S;const cols=[['Store fees','paid on every sale',GOLD],['Interest','longer plans, shopper or store',PURPLE],['Apps & fees','ads, commissions, a little late fees',PINK]];
  if(ap(0)>0)txt('How BNPL makes money',W/2,170,60,WH,900,'center',ap(0));
  cols.forEach(([h,s,c],i)=>{const a=ap(i+1);if(a<=0)return;const x=420+i*540;pop(a,x,500,()=>{rr(-235,-200,470,400,30);X.fillStyle=PANEL;X.fill();X.lineWidth=5;X.strokeStyle=c;X.stroke()});
    bigNumber(String(i+1),x,400,110,c,a);txt(h,x,530,46,WH,900,'center',a);txt(s,x,600,26,MU,700,'center',a)});
  if(ap(4)>0)label('Behind it: funding + careful approvals',W/2,780,BLUE,34,ap(4));
  if(ap(5)>0)label('Your 0% = someone else pays',W/2,870,GOLD,42,ap(5));
},
outro(S){const {lt,ap}=S;
  payBtn(560,420,420,'Pay in 4 · 0%',PINK,1);store(560,640,1);txt('The store pays for the zero',560,800,36,GOLD,800,'center',ap(0));
  if(ap(1)>0){const s=1+.05*Math.sin(lt*6);X.save();X.translate(1360,480);X.scale(s,s);rr(-220,-50,440,100,50);X.fillStyle=RED;X.fill();X.restore();txt('SUBSCRIBE',1360,482,44,WH,900,'center',ap(1));txt('How Money Moves',1360,570,40,GOLD,900,'center',ap(1))}
  txt('Educational content only. Not financial advice.',1360,640,28,MU,700,'center',ap(2));
}};
function drawCover(){bg(0);glow(560,540,440,'rgba(255,143,177,.3)');rr(240,300,640,520,30);X.fillStyle='#E9F1EC';X.fill();jacket(560,480,1.1,BLUE);payBtn(560,720,440,'Pay in 4 · 0%',PINK,1);
  bigNumber('WHO',1480,330,170,WH,1);bigNumber('REALLY',1480,510,150,WH,1);bigNumber('PAYS?',1480,700,180,PINK,1)}
window.BEATS=BEATS;window.drawCover=drawCover;
