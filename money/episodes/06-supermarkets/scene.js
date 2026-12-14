/* Episode 06: How supermarkets get you to spend more. Each beat draws from S (see longlib.js). */
const ORANGE='#FF9F43';
function dim(a){if(a<=0)return;X.save();X.globalAlpha*=a;X.fillStyle='rgba(6,20,15,.95)';X.fillRect(-300,-300,W+600,H+600);X.restore()}
function cart(x,y,s,items=0){X.save();X.translate(x,y);X.scale(s,s);X.strokeStyle=WH;X.lineWidth=12;X.lineJoin='round';X.beginPath();X.moveTo(-150,-90);X.lineTo(-110,-90);X.lineTo(-70,60);X.lineTo(110,60);X.lineTo(140,-50);X.lineTo(-95,-50);X.stroke();
  X.fillStyle=WH;[-40,90].forEach(v=>{X.beginPath();X.arc(v,95,16,0,7);X.fill()});for(let i=0;i<items;i++){rr(-75+(i%5)*40,-40-Math.floor(i/5)*42-(i%2)*8,34,44,6);X.fillStyle=[BLUE,GOLD,GREEN,RED,ORANGE][i%5];X.fill()}X.restore()}
function product(x,y,w,h,col,a=1,label){if(a<=0)return;X.save();X.globalAlpha*=a;rr(x-w/2,y-h,w,h,8);X.fillStyle=col;X.fill();X.fillStyle='rgba(255,255,255,.75)';rr(x-w/2+6,y-h*.62,w-12,h*.3,5);X.fill();X.restore();if(label)txt(label,x,y-h*.47,Math.min(22,w*.3),INK,900,'center',a)}
function shelf(x,y,w,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.fillStyle='#6B4A2B';X.fillRect(x,y,w,16);X.restore()}
function priceTag(s,x,y,col=GOLD,size=40,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.font=`900 ${size}px Cairo`;const w=X.measureText(s).width+50,h=size*1.5;X.translate(x,y);X.beginPath();X.moveTo(-w/2,-h/2);X.lineTo(w/2,-h/2);X.lineTo(w/2+h/2,0);X.lineTo(w/2,h/2);X.lineTo(-w/2,h/2);X.closePath();X.fillStyle=col;X.fill();X.textAlign='center';X.textBaseline='middle';X.fillStyle=INK;X.fillText(s,0,3);X.restore()}
function eye(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.fillStyle=WH;X.beginPath();X.ellipse(0,0,60,34,0,0,7);X.fill();X.fillStyle=BLUE;X.beginPath();X.arc(0,0,22,0,7);X.fill();X.fillStyle=INK;X.beginPath();X.arc(0,0,10,0,7);X.fill();X.restore()}
function loyaltyCard(x,y,s,rot=0){X.save();X.translate(x,y);X.rotate(rot);X.scale(s,s);rr(-170,-105,340,210,22);X.fillStyle=ORANGE;X.fill();X.fillStyle=WH;X.font='900 40px Cairo';X.textAlign='left';X.textBaseline='middle';X.fillText('REWARDS',-140,-55);X.fillStyle=INK;for(let i=0;i<22;i++)X.fillRect(-140+i*13,20,i%3?6:9,60);X.restore()}
function screen(x,y,w,h,a,draw){if(a<=0)return;X.save();X.globalAlpha*=a;rr(x-w/2,y-h/2,w,h,16);X.fillStyle='#1B2328';X.fill();rr(x-w/2+12,y-h/2+12,w-24,h-24,10);X.fillStyle='#0B1E2A';X.fill();X.translate(x,y);if(draw)draw();X.restore()}
function storeMap(lt,a,showPath,pathP){if(a<=0)return;X.save();X.globalAlpha*=a;rr(380,200,1160,640,20);X.fillStyle=PANEL;X.fill();X.lineWidth=4;X.strokeStyle=MU;X.stroke();
  for(let i=0;i<5;i++){rr(560+i*170,330,90,380,10);X.fillStyle='#2C4A3E';X.fill()}
  X.fillStyle=GREEN;rr(400,640,150,180,10);X.fill();X.fillStyle=BLUE;rr(1380,220,140,600,10);X.fill();X.fillStyle=GOLD;rr(560,220,800,80,10);X.fill();X.restore();
  txt('ENTRANCE',470,860,26,WH,800,'center',a);txt('Produce',475,730,28,INK,900,'center',a);txt('Dairy',1450,520,30,INK,900,'center',a);txt('Bread · basics',960,260,30,INK,900,'center',a);
  if(showPath){const pts=[[470,820],[470,600],[520,320],[1100,320],[1300,320],[1450,420],[1450,520]];X.save();X.globalAlpha*=a;X.strokeStyle=RED;X.lineWidth=8;X.setLineDash([18,12]);X.beginPath();let tot=pts.length-1,m=pathP*tot;
    for(let i=0;i<=Math.floor(m)&&i<pts.length;i++){i?X.lineTo(...pts[i]):X.moveTo(...pts[i])}if(m<tot){const i=Math.floor(m),f=m-i;X.lineTo(lerp(pts[i][0],pts[i+1][0],f),lerp(pts[i][1],pts[i+1][1],f))}X.stroke();X.restore()}}

const BEATS={
hook(S){const {lt,L,ap}=S;
  if(ap(0)>0&&ap(3)<=0){const a=1-ap(3);store(480,500,1.8);X.save();X.globalAlpha*=a;rr(1150,330,420,300,20);X.fillStyle='#F3F1EA';X.fill();X.restore();txt('LIST',1360,380,40,INK,900,'center',a);txt('☐ Milk',1360,460,40,INK,800,'center',a);txt('☐ Bread',1360,530,40,INK,800,'center',a);
    if(ap(1)>0){const n=Math.min(12,Math.floor(eo(seg(lt,L[1],L[1]+2.5))*12));X.save();X.globalAlpha*=ap(1)*a;cart(W/2,780,1.2,n);X.restore();label('20 minutes later…',W/2,920,GOLD,34,ap(1)*a)}
    if(ap(2)>0)label('Not an accident',480,240,RED,38,ap(2)*a)}
  if(ap(3)>0&&ap(6)<=0){const a=ap(3)*(1-ap(6));txt('Out of every $100 spent…',W/2,200,48,WH,900,'center',a);for(let i=0;i<100;i++){const x=440+(i%25)*42,y=300+Math.floor(i/25)*60;X.save();X.globalAlpha*=a;X.fillStyle=i>=98?GREEN:'#3C9A6E';X.globalAlpha*=i>=98?1:.35;rr(x-16,y-22,32,44,6);X.fill();X.restore()}
    label('< $2 profit for a typical food retailer',W/2,590,GREEN,38,a);
    if(ap(4)>0){['Layout','Shelves','Prices','Brands'].forEach((s,i)=>label(s,480+i*320,720,[BLUE,GOLD,RED,PURPLE][i],34,seg(lt,L[4]+i*.5,L[4]+i*.5+.5)*a))}
    if(ap(5)>0)bigNumber('…and money not from you',W/2,860,60,ORANGE,ap(5)*a)}
  if(ap(6)>0)bigNumber('Follow the money',W/2,H/2-40,120,GOLD,ap(6));
},
thin(S){const {lt,L,ap}=S;
  if(ap(1)>0&&ap(4)<=0){const a=1-ap(4);const v=lerp(0,1.7,eo(seg(lt,L[1],L[1]+2)));bigNumber(v.toFixed(1)+'%',W/2,360,190,GREEN,ap(1)*a);txt('Average net profit, US food retailers, 2024 (FMI)',W/2,500,36,WH,800,'center',ap(1)*a);
    if(ap(2)>0){bigNumber('$100 trip → ≈ $1.70',W/2,640,80,GOLD,ap(2)*a)}
    if(ap(3)>0){['Rent','Staff','Electricity','Trucks','Spoiled food'].forEach((s,i)=>label(s,380+i*290,820,[BLUE,PURPLE,GOLD,MU,RED][i],30,seg(lt,L[3]+i*.4,L[3]+i*.4+.4)*a))}}
  if(ap(4)>0){const a=ap(4);cart(500,520,1.6,3+Math.floor(seg(lt,L[4],L[4]+3)*7));label('Every extra item matters',500,780,GREEN,36,a);
    if(ap(5)>0){shelf(1100,620,500,ap(5));for(let i=0;i<7;i++)product(1140+i*70,620,58,120,[BLUE,GOLD,RED,GREEN,ORANGE,PURPLE,BLUE][i],ap(5));label('Every inch of shelf',1350,700,GOLD,34,ap(5))}
    if(ap(6)>0)label('Every extra minute',1350,800,BLUE,34,ap(6))}
},
layout(S){const {lt,L,ap}=S;
  storeMap(lt,ap(0,.6),ap(6)>0,eo(seg(lt,L[6],L[6]+4)));
  if(ap(1)>0&&ap(3)<=0)label('Produce first: color and freshness',W/2,930,GREEN,34,ap(1)*(1-ap(3)));
  if(ap(3)>0)glow(1450,520,200,'rgba(77,163,255,.5)',ap(3)*(1-ap(5)));
  if(ap(4)>0&&ap(5)<=0)label('Basics: often toward the back',W/2,930,BLUE,34,ap(4));
  if(ap(5)>0&&ap(6)<=0)label('Also practical: coolers, delivery doors',W/2,930,MU,32,ap(5));
  if(ap(6)>0)label('The walk passes every aisle',W/2,930,RED,34,ap(6)*(1-ap(7)));
  if(ap(7)>0){for(let i=0;i<5;i++){const s=seg(lt,L[7]+i*.4,L[7]+i*.4+.4);eye(605+i*170,520,.6,s)}label('Every step: another product seen',W/2,930,GOLD,34,ap(7))}
},
eyelevel(S){const {lt,L,ap}=S;const sx=420,sw=760;
  if(ap(0)>0&&ap(4)<=0){const a=1-ap(4);for(let r=0;r<4;r++){shelf(sx,320+r*170,sw,a);for(let i=0;i<9;i++)product(sx+45+i*82,320+r*170,64,r===1?140:110,[BLUE,GOLD,RED,GREEN,ORANGE,PURPLE][(i+r)%6],a)}
    if(ap(1)>0){eye(1450,400,1.4,ap(1));X.save();X.globalAlpha*=ap(1)*a;X.fillStyle='rgba(245,197,66,.18)';X.fillRect(sx-10,340,sw+20,150);X.restore();label('Eye level = prime space',1450,520,GOLD,36,ap(1)*a)}
    if(ap(2)>0)label('Top & bottom: less attention',1450,640,MU,32,ap(2)*a);if(ap(3)>0)label('What shoppers don’t know…',1450,760,WH,32,ap(3)*a)}
  if(ap(4)>0){const a=ap(4);const P1=[420,520],P2=[1500,520];pop(a,...P1,()=>{rr(-130,-110,260,220,20);X.fillStyle='#2C4A3E';X.fill();X.fillStyle=WH;X.font='900 36px Cairo';X.textAlign='center';X.textBaseline='middle';X.fillText('FOOD CO.',0,0)});store(P2[0],P2[1],1.4);
    for(let k=0;k<5;k++){const ph=((lt-L[4])*.5+k/5)%1;coin(lerp(P1[0]+150,P2[0]-160,ph),500-Math.sin(ph*Math.PI)*80,22,a)}
    if(ap(5)>0){bigNumber('Slotting allowances',W/2,250,80,GOLD,ap(5)*(1-ap(7)));txt('up-front payment to get a product on the shelf (FTC)',W/2,330,30,MU,700,'center',ap(5)*(1-ap(7)))}
    if(ap(6)>0)label('Retailers: it covers failed new products',W/2,760,MU,32,ap(6)*(1-ap(7)));
    if(ap(7)>0)bigNumber('The shelf is for sale',W/2,250,90,RED,ap(7));if(ap(8)>0)label('A menu someone paid to arrange',W/2,780,GOLD,38,ap(8))}
},
endcaps(S){const {lt,L,ap}=S;
  if(ap(0)>0&&ap(4)<=0){const a=1-ap(4);for(let i=0;i<3;i++){X.save();X.globalAlpha*=a*.6;rr(400+i*300,320,150,520,10);X.fillStyle='#2C4A3E';X.fill();X.restore()}
    const pulse=1+.04*Math.sin(lt*5);X.save();X.globalAlpha*=a;X.translate(1500,560);X.scale(pulse,pulse);rr(-160,-260,320,520,16);X.fillStyle=ORANGE;X.fill();for(let r=0;r<3;r++)for(let i=0;i<3;i++){rr(-130+i*90,-220+r*150,70,110,8);X.fillStyle=[RED,GOLD,BLUE][(r+i)%3];X.fill()}X.restore();
    label('ENDCAP',1500,240,ORANGE,40,ap(0)*a);if(ap(1)>0){for(let i=0;i<3;i++)eye(1150,380+i*150,.5,ap(1)*a)}if(ap(2)>0)label('Brands pay or offer deals',1500,880,GOLD,32,ap(2)*a);
    if(ap(3)>0){priceTag('$4.99',1500,170,RED,40,ap(3)*a);label('Looks like a sale. Often isn’t.',800,880,RED,32,ap(3)*a)}}
  if(ap(4)>0){const a=ap(4);X.save();X.globalAlpha*=a;rr(300,560,760,120,16);X.fillStyle='#3A4B57';X.fill();X.restore();txt('CHECKOUT',680,620,40,WH,900,'center',a);
    for(let i=0;i<4;i++)person(1250+i*130,640,.7,[BLUE,GREEN,PURPLE,GOLD][i]);
    if(ap(5)>0){for(let i=0;i<10;i++){const s=seg(lt,L[5]+i*.15,L[5]+i*.15+.4);product(360+i*68,540,52,s*90+1,[RED,GOLD,BLUE,GREEN,PURPLE][i%5],s)}}
    if(ap(6)>0)label('Small · cheap · easy to grab',680,760,GOLD,34,ap(6));if(ap(7)>0)bigNumber('“What’s one more?”',W/2,280,90,ORANGE,ap(7))}
},
prices(S){const {lt,L,ap}=S;
  if(ap(0)>0&&ap(3)<=0){const a=1-ap(3);txt('Prices that feel smaller',W/2,180,56,WH,900,'center',ap(0)*a);
    if(ap(1)>0){[['$1.99',GOLD],['$4.99',ORANGE],['$9.99',RED]].forEach(([s,c],i)=>priceTag(s,560+i*400,420,c,60,seg(lt,L[1]+i*.4,L[1]+i*.4+.5)*a))}
    if(ap(2)>0){bigNumber('$3.99',W/2,640,130,WH,ap(2)*a);const x=lerp(700,1220,.99/1);X.save();X.globalAlpha*=ap(2)*a;X.strokeStyle=MU;X.lineWidth=6;X.beginPath();X.moveTo(700,800);X.lineTo(1220,800);X.stroke();X.restore();txt('$3',700,850,40,GREEN,900,'center',ap(2)*a);txt('$4',1220,850,40,RED,900,'center',ap(2)*a);
      const m=lerp(960,760,eo(seg(lt,L[2],L[2]+1.5)));X.save();X.globalAlpha*=ap(2)*a;X.fillStyle=GOLD;X.beginPath();X.arc(m,800,16,0,7);X.fill();X.restore();txt('feels like',m,760,28,GOLD,800,'center',ap(2)*a)}}
  if(ap(3)>0&&ap(6)<=0){const a=ap(3)*(1-ap(6));txt('Field experiment (Chicago & MIT economists)',W/2,180,40,WH,900,'center',a);
    const sales=[['$34',.62,MU],['$39',1,GREEN],['$44',.62,MU]];sales.forEach(([p,v,c],i)=>{const g=eo(seg(lt,L[4]+i*.3,L[4]+i*.3+1.5));const x=640+i*320;rr(x-90,820-420*v*g,180,420*v*g,14);X.fillStyle=c;X.globalAlpha=ap(4)*a;X.fill();X.globalAlpha=1;priceTag(p,x,870,c===GREEN?GREEN:'#9FB8AD',40,ap(4)*a)});
    txt('relative dress sales (illustration of the finding)',W/2,250,28,MU,700,'center',ap(4)*a);if(ap(5)>0)label('The 9 signals “deal”',1500,500,GREEN,34,ap(5)*a)}
  if(ap(6)>0){const a=ap(6);X.save();X.globalAlpha*=a;rr(560,260,800,300,24);X.fillStyle=RED;X.fill();X.restore();bigNumber('10 for $10',W/2,410,120,WH,a);
    if(ap(7)>0){priceTag('1 for $1 also works',W/2,640,GOLD,40,ap(7))}
    if(ap(8)>0){priceTag('SALE',600,820,RED,50,ap(8));priceTag('regular',1320,820,MU,40,ap(8))}}
},
loyalty(S){const {lt,L,ap}=S;
  loyaltyCard(500,460,1.3*ap(0,.6)+.001,-.1);
  if(ap(1)>0){priceTag('−$2.00',500,720,GREEN,44,ap(1))}
  if(ap(2)>0){for(let i=0;i<8;i++){const ph=((lt-L[2])*.4+i/8)%1;X.save();X.globalAlpha*=ap(2)*(1-ph*.6);rr(lerp(700,1250,ph)-30,420+((i%3)-1)*90-20,60,40,6);X.fillStyle=[BLUE,GOLD,GREEN,RED][i%4];X.fill();X.restore()}
    X.save();X.globalAlpha*=ap(2);rr(1280,260,420,440,20);X.fillStyle=PANEL;X.fill();X.lineWidth=4;X.strokeStyle=ORANGE;X.stroke();X.restore();txt('YOUR DATA',1490,310,36,ORANGE,900,'center',ap(2))}
  if(ap(3)>0){['What you like','When you shop','Price sensitive?'].forEach((s,i)=>txt(s,1490,400+i*80,32,WH,800,'center',seg(lt,L[3]+i*.5,L[3]+i*.5+.4)))}
  if(ap(4)>0)label('Personal offers · what to stock',1490,760,GOLD,30,ap(4));
  if(ap(5)>0)bigNumber('…worth a lot to someone else',W/2,900,60,PURPLE,ap(5));
},
storebrand(S){const {lt,L,ap}=S;
  if(ap(0)>0&&ap(4)<=0){const a=1-ap(4);shelf(460,620,1000,a);product(700,620,200,320,RED,a,'FAMOUS');product(1220,620,200,320,'#E9F1EC',a*ap(0),'STORE');
    if(ap(1)>0){priceTag('$5.49',700,700,RED,40,ap(1)*a);priceTag('$3.99',1220,700,GREEN,40,ap(1)*a)}
    if(ap(2)>0)label('Shopper: cheaper option',700,840,BLUE,32,ap(2)*a);if(ap(3)>0)label('Store: no big brand taking a cut',1220,840,GOLD,32,ap(3)*a)}
  if(ap(4)>0){const a=ap(4);txt('US store brands (PLMA / Circana)',W/2,180,46,WH,900,'center',a);
    if(ap(5)>0){const v=lerp(0,271,eo(seg(lt,L[5],L[5]+2)));bigNumber('$'+Math.round(v)+'B',W/2,360,170,GOLD,ap(5));txt('record sales, 2024',W/2,470,36,MU,800,'center',ap(5))}
    if(ap(6)>0){[['≈ 21%','of dollars',GREEN],['≈ 23%','of units',BLUE]].forEach(([n,s,c],i)=>{const x=700+i*520;bigNumber(n,x,640,100,c,ap(6));txt(s,x,730,36,WH,800,'center',ap(6))})}}
},
ads(S){const {lt,L,ap}=S;
  if(ap(0)>0&&ap(4)<=0){const a=1-ap(4);bigNumber('Advertising',W/2,190,90,PURPLE,ap(0)*a);
    pop(ap(1),420,520,()=>{rr(-130,-110,260,220,20);X.fillStyle='#2C4A3E';X.fill();X.fillStyle=WH;X.font='900 34px Cairo';X.textAlign='center';X.textBaseline='middle';X.fillText('CEREAL CO.',0,0)});
    if(ap(1)>0){for(let k=0;k<4;k++){const ph=((lt-L[1])*.5+k/4)%1;coin(lerp(570,860,ph),520,20,ap(1)*a)}store(960,520,1.2)}
    if(ap(2)>0){screen(1480,330,360,220,ap(2)*a,()=>{txt('CEREAL',0,-20,48,GOLD,900,'center',1);txt('ad for cereal buyers',0,40,24,WH,700,'center',1)});screen(1480,640,260,330,ap(2)*a,()=>{rr(-90,-120,180,240,10);X.fillStyle=PANEL;X.fill();txt('APP',0,0,40,PURPLE,900,'center',1)})}
    if(ap(3)>0)label('Ad seen → purchase tracked',W/2,880,GREEN,34,ap(3)*a)}
  if(ap(4)>0){const a=ap(4);bigNumber('“Retail media”',W/2,190,80,PURPLE,a);
    if(ap(5)>0){const v=lerp(0,4.4,eo(seg(lt,L[5],L[5]+2)));bigNumber('$'+v.toFixed(1)+'B',W/2,390,170,PURPLE,ap(5));txt('Walmart global advertising, fiscal 2025 (+27%)',W/2,500,36,WH,800,'center',ap(5))}
    if(ap(6)>0){X.save();X.globalAlpha*=ap(6);rr(560,600,800,60,10);X.fillStyle=PANEL;X.fill();rr(560,600,800*.017*8,60,10);X.fillStyle=GREEN;X.fill();X.restore();txt('Grocery profit: < 2¢ per $1 (bar ×8)',W/2,700,30,MU,700,'center',ap(6))}
    if(ap(7)>0)label('From brands, not shoppers',W/2,840,GOLD,40,ap(7))}
},
youmean(S){const {lt,L,ap}=S;
  if(ap(0)>0)txt('What it means for you',W/2,170,56,WH,900,'center',ap(0));
  if(ap(1)>0)label('Not illegal. Just good retailing.',W/2,280,MU,34,ap(1)*(1-ap(3)));
  const tips=[['List first','walk past the extras',GREEN,3],['Top & bottom shelves','other options',BLUE,4],['Price per unit','compare fairly',GOLD,5],['A deal sign is a sign','check the number',RED,6]];
  tips.forEach(([h,s,c,i],k)=>{const aa=ap(i);if(aa<=0)return;const x=360+k*400;pop(aa,x,540,()=>{rr(-180,-160,360,320,26);X.fillStyle=PANEL;X.fill();X.lineWidth=5;X.strokeStyle=c;X.stroke()});txt(h,x,500,34,WH,900,'center',aa);txt(s,x,570,26,MU,700,'center',aa)});
  if(ap(2)>0&&ap(3)<=0)storeMap(lt,ap(2)*.4,false,0);
},
summary(S){const {ap}=S;const cols=[['Layout','more aisles, more products seen',BLUE],['Prices','deals that feel smaller',RED],['Brands pay','shelves, store brands, ads',PURPLE]];
  if(ap(0)>0)txt('How supermarkets make you spend more',W/2,170,56,WH,900,'center',ap(0));
  cols.forEach(([h,s,c],i)=>{const a=ap(i+1);if(a<=0)return;const x=420+i*540;pop(a,x,500,()=>{rr(-235,-200,470,400,30);X.fillStyle=PANEL;X.fill();X.lineWidth=5;X.strokeStyle=c;X.stroke()});
    bigNumber(String(i+1),x,400,110,c,a);txt(h,x,530,48,WH,900,'center',a);txt(s,x,600,26,MU,700,'center',a)});
  if(ap(4)>0)label('Profit lives around the food',W/2,840,GOLD,42,ap(4));
},
outro(S){const {lt,ap}=S;
  cart(560,480,1.6,2);storeMap(lt,0,false,0);label('Milk + bread… now you see the map',560,720,GOLD,34,ap(0));
  if(ap(1)>0){const s=1+.05*Math.sin(lt*6);X.save();X.translate(1360,480);X.scale(s,s);rr(-220,-50,440,100,50);X.fillStyle=RED;X.fill();X.restore();txt('SUBSCRIBE',1360,482,44,WH,900,'center',ap(1));txt('How Money Moves',1360,570,40,GOLD,900,'center',ap(1))}
  txt('Educational content only. Not financial advice.',1360,640,28,MU,700,'center',ap(2));
}};
function drawCover(){bg(0);glow(560,540,440,'rgba(255,159,67,.3)');cart(560,560,2.6,10);priceTag('$3.99',300,240,GOLD,70,1);priceTag('10 for $10',760,210,RED,56,1);
  bigNumber('THE',1480,330,170,WH,1);bigNumber('STORE',1480,510,170,WH,1);bigNumber('PLAYS YOU',1480,700,140,ORANGE,1)}
window.BEATS=BEATS;window.drawCover=drawCover;
