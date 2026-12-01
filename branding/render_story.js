// usage: node branding/render_story.js "<Channel Name>" -> branding/banner-story.png (2560x1440 YouTube banner)
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{const name=process.argv[2]||'How It Started';const b=await chromium.launch();const p=await b.newPage({viewport:{width:2560,height:1440}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.join(__dirname,'brand.html')+'?kind=story&name='+encodeURIComponent(name));
await p.waitForFunction(()=>window.done===true);const d=await p.evaluate(()=>document.getElementById('c').toDataURL('image/png'));
fs.writeFileSync(path.join(__dirname,'banner-story.png'),Buffer.from(d.split(',')[1],'base64'));await b.close();if(errs.length){console.error(errs);process.exit(1)}console.log('ok')})();
