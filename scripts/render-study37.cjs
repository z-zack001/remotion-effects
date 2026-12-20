// Run from the repository root. Optional IDs, e.g. node scripts/render-study37.cjs D01 D20
const fs=require('node:fs'),path=require('node:path');
const {bundle}=require('@remotion/bundler');
const {openBrowser,getCompositions,renderMedia,renderStill}=require('@remotion/renderer');
const presets=require('../src/study37/presets.json');
const args=process.argv.slice(2),chosen=args.filter(x=>!x.startsWith('--'));
const folder=args.includes('--test')?'out/study37':'previews/study37';
const headless='node_modules/.remotion/chrome-headless-shell/mac-arm64/chrome-headless-shell-mac-arm64/chrome-headless-shell';
const browserExecutable=process.env.REMOTION_BROWSER_EXECUTABLE||(fs.existsSync(headless)?path.resolve(headless):undefined);
const go=async()=>{
  fs.mkdirSync(folder,{recursive:true});
  const serveUrl=await bundle({entryPoint:path.resolve('src/study37/entry.jsx')});
  const puppeteerInstance=await openBrowser('chrome',{browserExecutable});
  try{
    const opt={serveUrl,browserExecutable,puppeteerInstance,inputProps:{},logLevel:'error'};
    const comps=await getCompositions(serveUrl,opt);
    if(comps.length!==37||chosen.some(id=>!comps.find(c=>c.id===id)))throw Error('Check composition IDs');
    for (const c of comps.filter(c=>!chosen.length||chosen.includes(c.id))){
      const fps=Number(process.env.STUDY_FPS||c.fps);
      const composition={...c,fps,durationInFrames:Math.round(fps*c.props.seconds)};
      const id=c.id,out=path.join(folder,id),time=Date.now();
      if(args.includes('--resume')&&fs.existsSync(out+'.mp4'))continue;
      console.log(id,'start',composition.durationInFrames);
      if(!args.includes('--stills')){
        await renderMedia({...opt,composition,outputLocation:out+'.mp4',codec:'h264',crf:15,
          imageFormat:'png',pixelFormat:'yuv420p',colorSpace:'bt709',muted:true,
          encodingMaxRate:process.env.STUDY_CAP||'50M',encodingBufferSize:'100M',
          concurrency:Number(process.env.STUDY_WORKERS||5),x264Preset:'veryfast',
          ffmpegOverride:({args,type})=>type==='pre-stitcher'?[...args.slice(0,-1),'-profile:v','high',args.at(-1)]:args});
      }
      const frame=Math.floor(presets.find(x=>x.id===id).cover*composition.durationInFrames);
      await renderStill({...opt,composition,output:out+'.jpg',frame,imageFormat:'jpeg',jpegQuality:92,scale:1/3});
      console.log(id,'done',Math.round((Date.now()-time)/100)/10+'s');
    }
  }finally{await puppeteerInstance.close({silent:true});fs.rmSync(serveUrl,{recursive:true,force:true})}
};
go().catch(e=>{console.error(e);process.exitCode=1});
