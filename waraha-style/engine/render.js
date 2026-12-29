// node engine/render.js <episode dir> preview t1,t2,..      -> <ep>/build/pv/*.jpg   (t in seconds, or "cover")
// node engine/render.js <episode dir> seg a b out.mp4       -> frames a..b at 30 fps
const {createCanvas,GlobalFonts,Path2D}=require('@napi-rs/canvas');const {spawn}=require('child_process');const fs=require('fs'),path=require('path');
const D=__dirname,EP=path.resolve(process.argv[2]),B=EP+'/build';fs.mkdirSync(B,{recursive:true});
GlobalFonts.registerFromPath(D+'/fonts/arabic900.ttf','CairoAr');GlobalFonts.registerFromPath(D+'/fonts/latin900.ttf','CairoLa');
const cv=createCanvas(1080,1920);global.window=global;global.Path2D=Path2D;global.document={getElementById:()=>cv,fonts:{load:async()=>1,ready:Promise.resolve()}};
let src=['kit.js','machine.js'].map(f=>fs.readFileSync(D+'/'+f,'utf8')).join('\n')+'\n'+fs.readFileSync(EP+'/scenes.js','utf8');
src=src.replace(/900 \$\{size\}px Cairo/g,'${size}px CairoAr, CairoLa')+'\nTL='+fs.readFileSync(B+'/tl.json','utf8')+';';
(0,eval)(src);
(async()=>{const m=process.argv[3];
if(m=='preview'){fs.mkdirSync(B+'/pv',{recursive:true});for(const t of process.argv[4].split(',')){t=='cover'?window.cover():window.frame(+t);fs.writeFileSync(`${B}/pv/${t.padStart(5,'0')}.jpg`,await cv.encode('jpeg',90))}}
else{const [a,z,out]=[+process.argv[4],+process.argv[5],process.argv[6]];const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s','1080x1920','-framerate','30','-i','-','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p',out],{stdio:['pipe','inherit','inherit']});
for(let i=a;i<z;i++){window.frame(i/30);if(!ff.stdin.write(Buffer.from(cv.data())))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await new Promise(r=>ff.on('close',r))}
console.log('ok')})();
