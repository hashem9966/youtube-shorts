/* Episode: كيف يقرأ الكاشير الباركود؟ الجزء ١. An EAN-13 barcode has 13 digits; the first 3 are the GS1 prefix of the member organisation that issued it (628 = GS1 Saudi Arabia: registered there, not necessarily made there), then the company and product numbers. The scanner shines a red laser/LED across the bars: dark bars absorb the light, white spaces reflect it, and the sensor turns the pattern of wide and narrow bars into digits. The last digit is a check digit, not part of the product number (Part 2). Sources: GS1 prefix list (gs1.org/prefixes), Wikipedia 'List of GS1 country codes', Open University OpenLearn, IBM check-digit docs, Shopify. Example number 628-1234-56789-5 is illustrative (check digit computed). Design time 0..30. */
const BOX='#E85D3A',LAB='#F4F7FB',LASER='#FF3344',CO='#5EC8FF',PR='#B98CFF',CTRY='#3FD17A';
window.HIGHLIGHT=[['١٣',SP],['رقم',SP],['البلد',CTRY],['٦٢٨',CTRY],['السعودية',CTRY],['الشركة',CO],['والمنتج',PR],['الكاشير',WH],['أحمر',LASER],['الأسود',MU],['يشرب',MU],['والأبيض',WH],['يرجعه',WH],['عريضة',SP],['وضيقة',SP],['الأخير',SP],['غريب',RED],['ليش',RED],['اشترك',RED]];
const DIG='6281234567895'.split('');
const BARS=(()=>{const a=[];let x=0;for(let i=0;i<60;i++){const w=1+Math.floor(rnd(i*3+1)*3);a.push([x,w,i%2===0]);x+=w}return {a,total:x}})();

function barcode(x,y,w,h,a=1,opts={}){if(a<=0)return;X.save();X.globalAlpha*=a;rr(x-w/2-40,y-h/2-40,w+80,h+150,18);X.fillStyle=LAB;X.fill();
  const u=w/BARS.total;for(const [bx,bw,dark] of BARS.a){if(dark){X.fillStyle='#111';X.fillRect(x-w/2+bx*u,y-h/2,bw*u,h)}}
  const fs=Math.min(56,w/15);for(let i=0;i<13;i++){const dx=x-w/2+(i+.5)*w/13;let col='#111';if(opts.hl){col=opts.hl(i)||'#111'}txt(T(AR(DIG[i]),DIG[i]),dx,y+h/2+fs*.95,fs,col,800,'center',1)}
  X.restore()}
function cereal(x,y,s,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);groundShadow(0,300,220,.8);
  X.beginPath();X.moveTo(-180,-280);X.lineTo(180,-280);X.lineTo(240,-320);X.lineTo(60,-320);X.closePath();X.fillStyle=shade(BOX,.25);X.fill();
  X.beginPath();X.moveTo(180,-280);X.lineTo(240,-320);X.lineTo(240,250);X.lineTo(180,290);X.closePath();X.fillStyle=shade(BOX,-.3);X.fill();
  rr(-180,-280,360,570,6);vfill(BOX,-280,290);X.beginPath();X.arc(0,-90,100,0,7);rfill('#FFD23F',-20,-110,100);shine(-110,-200,24,80,1);
  X.restore();barcode(x,y+170*s,190*s,80*s,a)}
function scanner(x,y,s,a=1,on=0,t=0){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);
  rr(-40,0,80,200,30);vfill('#2B3550',0,200);rr(-120,-70,240,100,40);vfill('#3A4560',-70,30);rr(-100,-40,200,40,14);X.fillStyle=on>0?'rgba(255,51,68,.9)':'#0E1A30';X.fill();X.restore()}

function S1(t){ // hook 0–4.2: any box has 13 digits and black bars. What do they say?
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  const z=eio(seg(t,1.5,2.6));if(z<1)cereal(540,lerp(820,600,z),lerp(1,2.4,z),eo(seg(t,0,.4))*(1-z));
  if(z>0){barcode(540,800,lerp(400,820,z),lerp(170,330,z),z);if(seg(t,1.9,2.3)>0)stroked(T('١٣ رقم','13 digits'),540,1240,70,SP,'center',seg(t,1.9,2.3)*(1-seg(t,2.8,3.0)),10)}
  const q=back(seg(t,2.9,3.3));if(q>0){X.save();X.translate(540,420);X.scale(q,q);stroked(T('وش يقول؟','What does it say?'),0,0,T(100,80),SP,'center',1,14);X.restore()}
  X.restore()}
function S2(t){ // the first 3 digits = country prefix (628 = Saudi), then company and product 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  const c=seg(t,4.4,4.8),k=seg(t,8.4,8.8);
  barcode(540,720,820,300,1,{hl:i=>i<3&&c>0?CTRY:(k>0&&i>=3&&i<7?CO:(k>0&&i>=7&&i<12?PR:null))});
  const L=(i0,i1,col,lab,al,yy)=>{if(al<=0)return;const x0=540-410+i0*820/13,x1=540-410+i1*820/13;X.save();X.globalAlpha*=al;X.strokeStyle=col;X.lineWidth=7;X.beginPath();X.moveTo(x0+8,yy-20);X.lineTo(x0+8,yy);X.lineTo(x1-8,yy);X.lineTo(x1-8,yy-20);X.stroke();X.restore();txt(lab,(x0+x1)/2,yy+58,44,col,900,'center',al)};
  L(0,3,CTRY,T('البلد','Country'),c,980);
  const s=seg(t,6.4,6.8);if(s>0){X.save();X.globalAlpha*=s;rr(250,1080,580,110,55);X.fillStyle='rgba(63,209,122,.18)';X.fill();X.restore();txt(T('٦٢٨ = مسجّل في السعودية','628 = registered in Saudi'),540,1150,46,CTRY,900,'center',s)}
  L(3,7,CO,T('الشركة','Company'),k*(1-s*0),980);L(7,12,PR,T('المنتج','Product'),k,980);
  if(k>0)txt(T('مثال','Example'),860,470,34,MU,700,'center',k);
  X.restore()}
function S3(t){ // the cashier doesn't read digits: the scanner throws red light across the bars 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('جهاز الكاشير','The scanner'),LASER,1);
  barcode(540,1010,560,200,1);
  const on=seg(t,12.6,12.9);scanner(540,470,1.1,eo(seg(t,10.6,11.1)),on,t);
  if(on>0){const sw=t>14.6?Math.sin(t*5)*230:0;X.save();X.globalAlpha*=on*.35;X.beginPath();X.moveTo(440,430);X.lineTo(640,430);X.lineTo(820+sw*.3,1010);X.lineTo(260+sw*.3,1010);X.closePath();X.fillStyle=LASER;X.fill();X.restore();
    X.save();X.globalAlpha*=on;X.strokeStyle=LASER;X.lineWidth=8;X.shadowColor=LASER;X.shadowBlur=24;X.beginPath();X.moveTo(250,1010+sw*.1);X.lineTo(830,1010-sw*.1);X.stroke();X.restore()}
  if(seg(t,10.8,11.2)>0&&t<12.6)stroked(T('ما يقرا الأرقام!','No reading digits!'),540,1250,58,WH,'center',seg(t,10.8,11.2),10);
  X.restore()}
function S4(t){ // black absorbs light, white reflects; the sensor feels wide and narrow bars 16.8–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  X.save();rr(160,640,760,300,16);X.fillStyle=LAB;X.fill();const bars=[[200,60,1],[300,40,0],[380,110,1],[530,40,0],[610,40,1],[690,100,0],[830,50,1]];
  for(const [bx,bw,d] of bars)if(d){X.fillStyle='#111';X.fillRect(bx,660,bw,260)}X.restore();
  const p=seg(t,17.0,17.4);bars.forEach(([bx,bw,d],i)=>{const cx=bx+bw/2;const k=((t*1.2+i*.17)%1);X.save();X.globalAlpha*=p;
    if(d){arrow(cx,420,cx,lerp(420,700,Math.min(1,k*1.4)),LASER,6,1);if(t>18.8){X.globalAlpha*=seg(t,18.8,19.2)*(1-k);X.beginPath();X.arc(cx,700,14,0,7);X.fillStyle='rgba(0,0,0,.8)';X.fill()}}
    else{if(k<.5)arrow(cx,420,cx,lerp(420,690,k*2),LASER,6,1);else if(t>18.9)arrow(cx,690,cx,lerp(690,420,(k-.5)*2),'#FFD0D5',6,seg(t,18.9,19.3))}X.restore()});
  if(seg(t,17.1,17.5)>0)txt(T('الأسود يشرب الضوء','Black absorbs light'),540,360,50,MU,900,'center',seg(t,17.1,17.5));
  if(seg(t,18.9,19.3)>0)txt(T('والأبيض يرجّعه','White bounces it back'),540,1000,50,WH,900,'center',seg(t,18.9,19.3));
  const g=seg(t,20.8,21.6);if(g>0){X.save();X.globalAlpha*=g;X.strokeStyle=SP;X.lineWidth=7;X.shadowColor=SP;X.shadowBlur=12;X.beginPath();let px=160;X.moveTo(160,1180);
    for(const [bx,bw,d] of bars){X.lineTo(bx,1180);X.lineTo(bx,1100);X.lineTo(bx+bw,1100);X.lineTo(bx+bw,1180)}X.lineTo(920,1180);X.stroke();X.restore();txt(T('عريض وضيق = أرقام','Wide & narrow = digits'),540,1260,44,SP,800,'center',g)}
  X.restore()}
function S5(t){ // but the last digit is strange: it describes nothing. Why? 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  barcode(540,760,820,300,1,{hl:i=>i===12?RED:'#111'});
  const g=seg(t,23.3,23.7);if(g>0){const x=540-410+12.5*820/13;glow(x,990,110,'rgba(255,77,77,.6)',g*(.6+.4*Math.sin(t*6)));X.save();X.globalAlpha*=g;X.strokeStyle=RED;X.lineWidth=7;X.beginPath();X.arc(x,968,44,0,7);X.stroke();X.restore()}
  const q=back(seg(t,25.0,25.4));if(q>0){X.save();X.translate(540,1230);X.scale(q,q);stroked(T('هذا الرقم ليش؟','Why this digit?'),0,0,T(76,64),SP,'center',1,12);X.restore()}
  if(g>0&&t<25)stroked(T('الرقم الأخير','The last digit'),540,420,72,RED,'center',g,12);
  X.restore()}
function S6(t){ // part 2 tomorrow + subscribe 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;barcode(540,1200,300,80,1,{hl:i=>i===12?RED:'#111'});endCard(t,27.0,SP);X.restore()}
function endCard(t,t0,col){ // series end card: part 2 tomorrow + subscribe
  const p=back(seg(t,t0,t0+.4));if(p>0){X.save();X.translate(540,560);X.scale(p,p);stroked(T('الجزء ٢ بكرة','Part 2 tomorrow'),0,0,T(92,80),col,'center',1,12);X.restore()}
  const s=back(seg(t,t0+.6,t0+1.0));if(s>0){X.save();X.translate(540,820);X.scale(s,s);const lab=T('اشترك','Subscribe');X.font='900 72px Cairo';const w=X.measureText(lab).width+200;
    rr(-w/2,-70,w,140,70);X.fillStyle='#FF0033';X.fill();X.restore();txt(lab,540+T(-40,40)*s,826,72,WH,900,'center',s);
    const bx=540+T(150,-170),by=820,sw=Math.sin(t*14)*.25*seg(t,t0+1.0,t0+1.3);X.save();X.globalAlpha*=s;X.translate(bx,by);X.rotate(sw);X.beginPath();X.moveTo(-26,18);X.quadraticCurveTo(-26,-30,0,-32);X.quadraticCurveTo(26,-30,26,18);X.closePath();X.fillStyle=WH;X.fill();X.beginPath();X.arc(0,24,8,0,7);X.fill();X.restore()}
  const h=seg(t,t0+1.3,t0+1.7);if(h>0)txt(T('عشان ما يفوتك','So you don\'t miss it'),540,1010,48,WH,800,'center',h);
}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);barcode(540,820,760,280,1,{hl:i=>i<3?CTRY:(i===12?RED:'#111')});X.save();X.globalAlpha*=.8;X.strokeStyle=LASER;X.lineWidth=8;X.shadowColor=LASER;X.shadowBlur=24;X.beginPath();X.moveTo(130,800);X.lineTo(950,800);X.stroke();X.restore();
  stroked(T('لغة الخطوط','Language of lines'),540,380,T(104,88),SP,'center',1,16);rr(390,1180,300,90,45);X.fillStyle=RED;X.fill();txt(T('الجزء ١','Part 1'),540,1227,52,WH,900,'center',1)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
