// From repository root: node src/judicial/render.cjs 01 02   (no IDs = all)
const fs=require('fs'),path=require('path');
const {bundle}=require('@remotion/bundler');
const {getCompositions,openBrowser,renderMedia,renderStill}=require('@remotion/renderer');
const args=process.argv.slice(2),flag=k=>args.includes('--'+k);
const ids=args.filter(s=>/^\d+$/.test(s)).map(Number);
const dir='previews/judicial',tmp='out/judicial';
fs.mkdirSync(dir,{recursive:true});fs.mkdirSync(tmp,{recursive:true});
async function run(){
 const entryPoint=path.resolve('src/judicial/entry.jsx');
 const serveUrl=await bundle({entryPoint,publicDir:path.resolve('public')});
 const exe=path.resolve('node_modules/.remotion/chrome-headless-shell/mac-arm64/chrome-headless-shell-mac-arm64/chrome-headless-shell');
 const browserExecutable=fs.existsSync(exe)?exe:undefined;
 const puppeteerInstance=await openBrowser('chrome',{browserExecutable});
 const inputProps=process.env.PROPS?JSON.parse(fs.readFileSync(process.env.PROPS,'utf8')):{};
 const opt={serveUrl,browserExecutable,puppeteerInstance,inputProps,logLevel:'error'};
 try{
 const all=await getCompositions(serveUrl,opt);
 if(all.length!==52)throw Error('Expected 52 compositions');
 if(!process.env.PROPS)fs.writeFileSync(tmp+'/compositions.json',JSON.stringify(all.map(c=>({id:c.id,frames:c.durationInFrames,props:c.props})),null,2));
 const list=all.filter(c=>!ids.length||ids.includes(+c.id.slice(-2)));
 console.log('Ready:',list.length);
 let count=0;
 async function worker(){
  while(count<list.length){
   const c=list[count++],num=c.id.slice(-2),start=Date.now();
   const fps=Number(process.env.FPS)||c.fps;
   const composition={...c,fps,durationInFrames:Math.round(c.props.seconds*fps)};
   if(flag('frames')){
    for(const t of (process.env.MARKS||'0.16,0.56,0.89').split(',').map(Number)){
     await renderStill({...opt,composition,frame:Math.floor(t*(composition.durationInFrames-1)),scale:.25,imageFormat:'jpeg',jpegQuality:94,output:tmp+'/'+num+'-'+Math.round(t*100)+'.jpg'});
    }
   }else{
    const outputLocation=process.env.OUTPUT||dir+'/'+c.id+'.mp4';
    if(flag('resume')&&fs.existsSync(outputLocation))continue;
    const ceiling=Number(process.env.LIMIT)||49;
    await renderMedia({...opt,composition,codec:'h264',colorSpace:'bt709',pixelFormat:'yuv420p',muted:true,
     imageFormat:'png',crf:13,encodingMaxRate:ceiling+'M',encodingBufferSize:'64M',outputLocation,concurrency:Number(process.env.WORKERS)||4,
     ffmpegOverride:({args,type})=>{if(type==='stitcher')args.splice(-1,0,'-movflags','+faststart');return args}});
   }
   console.log(c.id,composition.durationInFrames,((Date.now()-start)/1000).toFixed(1)+'s');
  }
 }
 await Promise.all(Array.from({length:Number(process.env.JOBS)||2},worker));
 }finally{await puppeteerInstance.close({silent:true})}
}
run().catch(e=>{console.error(e);process.exitCode=1});
