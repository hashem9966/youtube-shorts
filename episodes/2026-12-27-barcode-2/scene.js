/* Episode: الباركود الجزء ٢ (payoff). The last EAN-13 digit is a check digit: the scanner multiplies the first 12 digits alternately by 1 and 3, adds them, and the check digit brings the total to a multiple of 10. Because the weights are coprime to 10, every single-digit error is caught, so a misread bar breaks the sum and the read is rejected/rescanned. Example 628123456789 → weighted sum 115, check digit 5 → 120. Sources: Wikipedia 'International Article Number' and 'Check digit'; IBM check digit docs; Scanbot. */
const OK='#3FD17A',BOX='#E85D3A',LAB='#F4F7FB',LASER='#FF3344',CO='#5EC8FF',PR='#B98CFF',CTRY='#3FD17A';
window.HIGHLIGHT=[['حارس',OK],['التحقق',OK],['١٢',SP],['العشرة',OK],['صح',OK],['بيب',OK],['غلط',RED],['يخرب',RED],['يرفض',RED],['يحرس',OK],['المصعد',SP],['١٣',SP],['رقم',SP],['البلد',CTRY],['٦٢٨',CTRY],['السعودية',CTRY],['الشركة',CO],['والمنتج',PR],['الكاشير',WH],['أحمر',LASER],['الأسود',MU],['يشرب',MU],['والأبيض',WH],['يرجعه',WH],['عريضة',SP],['وضيقة',SP],['الأخير',SP],['غريب',RED],['ليش',RED],['اشترك',RED]];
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

function digitRow(t,y,a,opts={}){if(a<=0)return;const n=opts.n||13,w=820,x0=540-w/2,cw=w/n;X.save();X.globalAlpha*=a;
  for(let i=0;i<n;i++){const cx=x0+(i+.5)*cw;rr(cx-cw/2+4,y-46,cw-8,92,12);X.fillStyle=(opts.bg&&opts.bg(i))||'rgba(244,247,251,.95)';X.fill();const d=(opts.dig&&opts.dig(i))||DIG[i];txt(T(AR(d),d),cx,y+16,52,(opts.col&&opts.col(i))||'#111',900,'center',1)}X.restore()}
function shield(x,y,s,a=1,col=OK){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);X.beginPath();X.moveTo(0,-110);X.quadraticCurveTo(80,-90,100,-80);X.quadraticCurveTo(100,40,0,120);X.quadraticCurveTo(-100,40,-100,-80);X.quadraticCurveTo(-80,-90,0,-110);X.closePath();vfill(col,-110,120);shine(-40,-50,18,40,1);X.restore()}
function elevator(x,y,s,t,a=1){if(a<=0)return;X.save();X.globalAlpha*=a;X.translate(x,y);X.scale(s,s);rr(-120,-170,240,320,10);vfill('#8A97AE',-170,150);const o=(Math.sin(t*2)+1)/2*50;rr(-110,-150,110-o,290,4);vfill('#C8D0DA',-150,140);rr(o,-150,110-o,290,4);vfill('#C8D0DA',-150,140);rr(-50,-230,100,50,10);X.fillStyle='#0E1A30';X.fill();txt(T(AR(1+Math.floor(t*1.2)%9),String(1+Math.floor(t*1.2)%9)),0,-192,40,SP,900,'center',1);X.restore()}
const W13=[1,3,1,3,1,3,1,3,1,3,1,3];

function S1(t){ // recap: the last digit = the guardian of the code, called the check digit 0–4.2
  const a=sceneAlpha(t,-1,4.2);if(a<=0)return;X.save();X.globalAlpha=a;
  barcode(540,760,820,300,eo(seg(t,0,.4)),{hl:i=>i===12?RED:'#111'});
  const g=seg(t,.4,.8);const lx=540-410+12.5*820/13;if(g>0)glow(lx,990,110,'rgba(255,77,77,.6)',g*(.6+.4*Math.sin(t*6)));
  const sh=back(seg(t,1.5,1.9));if(sh>0){shield(lx,420,sh*.8,1,OK);txt(T(AR(DIG[12]),DIG[12]),lx,440,80,WH,900,'center',Math.min(1,sh))}
  const l=back(seg(t,2.9,3.3));if(l>0){X.save();X.translate(540,1250);X.scale(l,l);stroked(T('رقم التحقق','The check digit'),0,0,T(80,66),OK,'center',1,12);X.restore()}
  X.restore()}
function S2(t){ // scanner reads first 12, multiplies alternately by 1 and 3, adds them all 4.2–10.4
  const a=sceneAlpha(t,4.2,10.4);if(a<=0)return;X.save();X.globalAlpha=a;
  chip(T('حساب الجهاز','The scanner\'s math'),CO,1);
  digitRow(t,520,eo(seg(t,4.4,4.9)),{n:12});
  const m=seg(t,6.4,6.8);if(m>0){const cw=820/12;for(let i=0;i<12;i++){const cx=130+(i+.5)*cw;txt(T('×'+AR(W13[i]),'×'+W13[i]),cx,640,40,W13[i]===3?SP:MU,900,'center',seg(t,6.4+i*.08,6.7+i*.08));
      const p=seg(t,7.4+i*.08,7.7+i*.08);if(p>0){const v=+DIG[i]*W13[i];txt(T(AR(v),String(v)),cx,730,44,WH,900,'center',p)}}}
  const s=seg(t,8.4,8.8);if(s>0){X.save();X.globalAlpha*=s;X.strokeStyle=CO;X.lineWidth=5;X.beginPath();X.moveTo(150,790);X.lineTo(930,790);X.stroke();X.restore();
    const n=Math.round(lerp(0,115,eo(seg(t,8.5,9.8))));stroked(T('المجموع = '+AR(n),'Sum = '+n),540,920,80,CO,'center',s,12)}
  X.restore()}
function S3(t){ // the last digit completes the sum to a multiple of ten; if right: beep 10.4–16.8
  const a=sceneAlpha(t,10.4,16.8);if(a<=0)return;X.save();X.globalAlpha=a;
  const e1=seg(t,10.6,11.0);if(e1>0){stroked(T('١١٥ + ٥ = ١٢٠','115 + 5 = 120'),540,560,96,WH,'center',e1,12);
    const lx=540+T(-150,150);glow(540+T(-60,60),560,90,'rgba(255,77,77,.5)',e1*.6)}
  const m=seg(t,12.6,13.0);if(m>0){for(let i=1;i<=6;i++){const x=150+i*110;rr(x-40,760,80,60,12);X.save();X.globalAlpha*=m;X.fillStyle=i===6?'rgba(63,209,122,.9)':'rgba(255,255,255,.1)';X.fill();X.restore()}
    for(let i=1;i<=6;i++)txt(T(AR(i*20),String(i*20)),150+i*110,802,36,i===6?'#0B2A16':MU,900,'center',m);txt(T('من مضاعفات العشرة ✓','A multiple of ten ✓'),540,920,52,OK,900,'center',m)}
  const b=seg(t,14.6,15.0);if(b>0){scanner(540,1080,.8,b,1,t);X.save();X.globalAlpha*=b;X.strokeStyle=OK;X.lineWidth=18;X.lineCap='round';X.beginPath();X.moveTo(680,1020);X.lineTo(730,1070);X.lineTo(830,960);X.stroke();X.restore();stroked(T('بيب!','Beep!'),340,1050,80,OK,'center',b,12)}
  X.restore()}
function S4(t){ // one bar misread -> sum breaks -> scanner rejects and rereads 16.8–23.0
  const a=sceneAlpha(t,16.8,23.0);if(a<=0)return;X.save();X.globalAlpha=a;
  barcode(540,640,820,260,1,{hl:i=>i===4&&t>18.8?RED:(i===12?OK:'#111')});
  const sm=seg(t,17.0,17.4);if(sm>0){const bx=540-410+4.5*820/13;X.save();X.globalAlpha*=sm*.85;X.beginPath();X.ellipse(bx,600,46,90,0,0,7);X.fillStyle='rgba(120,90,60,.75)';X.fill();X.restore();txt(T('خط مخربش','A smudged bar'),bx+120,420,44,RED,900,'center',sm*(1-seg(t,18.6,18.8)))}
  const w=seg(t,18.8,19.2);if(w>0){stroked(T('انقرا ٧ بدل ٢','Read 7 instead of 2'),540,420,64,RED,'center',w*(1-seg(t,20.6,20.8)),10);
    stroked(T('المجموع = ١٢٥ ✗','Sum = 125 ✗'),540,1000,72,RED,'center',w,12)}
  const r=seg(t,20.8,21.2);if(r>0){scanner(540,1130,.6,r,0,t);X.save();X.globalAlpha*=r;X.strokeStyle=RED;X.lineWidth=16;X.lineCap='round';X.beginPath();X.moveTo(660,1080);X.lineTo(740,1160);X.moveTo(740,1080);X.lineTo(660,1160);X.stroke();X.restore();stroked(T('يعيد القراءة','Scan again'),540,420,64,WH,'center',r,10)}
  X.restore()}
function S5(t){ // so nothing wrong gets charged: one digit guards the whole bill 23.0–26.8
  const a=sceneAlpha(t,23.0,26.8);if(a<=0)return;X.save();X.globalAlpha=a;
  const p=eo(seg(t,23.2,23.8));X.save();X.translate(540,lerp(1100,820,p));rr(-220,-330,440,660,14);vfill('#F4F7FB',-330,330);txt(T('فاتورة','Receipt'),0,-270,46,'#222',900,'center',1);
  for(let i=0;i<6;i++){const y=-190+i*70;X.fillStyle='#CBD3DF';X.fillRect(-180,y-10,220,14);const c=seg(t,23.6+i*.15,23.9+i*.15);if(c>0){X.strokeStyle=OK;X.lineWidth=8;X.lineCap='round';X.globalAlpha*=c;X.beginPath();X.moveTo(110,y);X.lineTo(130,y+16);X.lineTo(170,y-18);X.stroke();X.globalAlpha=1}}X.restore();
  const s=back(seg(t,25.0,25.4));if(s>0){shield(860,560,s*.6,1,OK);txt(T(AR(DIG[12]),DIG[12]),860,575,64,WH,900,'center',Math.min(1,s));X.save();X.translate(540,1250);X.scale(s,s);stroked(T('رقم واحد يحرسها!','One digit guards it!'),0,0,T(70,60),OK,'center',1,12);X.restore()}
  X.restore()}
function S6(t){ // next series teaser + subscribe 26.8–30
  const a=sceneAlpha(t,26.8,31);if(a<=0)return;X.save();X.globalAlpha=a;elevator(540,1240,.55,t,1);endCard(t,27.0,SP,T('بكرة: سر المصعد!','Tomorrow: elevators!'));X.restore()}
function endCard(t,t0,col,headTxt){ // next series + subscribe
  const p=back(seg(t,t0,t0+.4));if(p>0){X.save();X.translate(540,560);X.scale(p,p);stroked(headTxt,0,0,80,col,'center',1,12);X.restore()}
  const s=back(seg(t,t0+.6,t0+1.0));if(s>0){X.save();X.translate(540,820);X.scale(s,s);const lab=T('اشترك','Subscribe');X.font='900 72px Cairo';const w=X.measureText(lab).width+200;
    rr(-w/2,-70,w,140,70);X.fillStyle='#FF0033';X.fill();X.restore();txt(lab,540+T(-40,40)*s,826,72,WH,900,'center',s);
    const bx=540+T(150,-170),by=820,sw=Math.sin(t*14)*.25*seg(t,t0+1.0,t0+1.3);X.save();X.globalAlpha*=s;X.translate(bx,by);X.rotate(sw);X.beginPath();X.moveTo(-26,18);X.quadraticCurveTo(-26,-30,0,-32);X.quadraticCurveTo(26,-30,26,18);X.closePath();X.fillStyle=WH;X.fill();X.beginPath();X.arc(0,24,8,0,7);X.fill();X.restore()}
  const h=seg(t,t0+1.3,t0+1.7);if(h>0)txt(T('سلسلة جديدة','A new series'),540,1010,48,WH,800,'center',h);
}
function drawScenes(t){S1(t);S2(t);S3(t);S4(t);S5(t);S6(t)}
function drawCover(){bg(3);barcode(540,820,760,280,1,{hl:i=>i===12?OK:'#111'});shield(820,470,.7,1,OK);txt(T(AR(DIG[12]),DIG[12]),820,490,70,WH,900,'center',1);
  stroked(T('الرقم الحارس','The guard digit'),420,380,T(92,80),SP,'center',1,16);rr(390,1180,300,90,45);X.fillStyle=RED;X.fill();txt(T('الجزء ٢','Part 2'),540,1227,52,WH,900,'center',1)}
window.drawScenes=drawScenes;window.drawCover=drawCover;
