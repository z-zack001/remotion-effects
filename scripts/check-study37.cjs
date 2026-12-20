// Usage: node scripts/check-study37.cjs [D01 D02 ...]
// Requires ffmpeg on PATH. All generated assets and reports stay in out/study37/.
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const assert = require('node:assert/strict');
const {bundle} = require('@remotion/bundler');
const {openBrowser, getCompositions, selectComposition, renderStill} = require('@remotion/renderer');
const presets = require('../src/study37/presets.json');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'out/study37');
const headless = path.join(root, 'node_modules/.remotion/chrome-headless-shell/mac-arm64/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const browserExecutable = process.env.REMOTION_BROWSER_EXECUTABLE || (fs.existsSync(headless) ? headless : undefined);
const filter = process.argv.slice(2);

// Choose frames where the replaced slot is actually on screen. Some transitions
// deliberately remove plate A before revealing the title, so sample both sides.
const samples = {
  D01:[.18], D02:[.19], D03:[.36], D04:[.12,.85], D05:[.33,.91],
  D06:[.16,.88], D07:[.15], D08:[.17], D09:[.14,.95], D10:[.21,.87],
  D11:[.21], D12:[.43], D13:[.16], D14:[.14,.9], D15:[.92],
  D16:[.77], D17:[.15], D18:[.17], D19:[.85], D20:[.13,.95],
  D21:[.11,.92], D22:[.13,.83], D23:[.14], D24:[.12], D25:[.98],
  D26:[.04], D27:[.21], D28:[.29,.83], D29:[.88], D30:[.08],
  D31:[.19], D32:[.96], D33:[.9], D34:[.86], D35:[.18],
  D36:[.17,.91], D37:[.13,.87],
};

function ffmpeg(args) {
  return execFileSync(process.env.FFMPEG || 'ffmpeg', ['-nostdin','-v','error','-threads','1',...args]);
}
function pixels(file) {
  return ffmpeg(['-i',file,'-frames:v','1','-pix_fmt','rgb24','-f','rawvideo','pipe:1']);
}
function changedPixels(a,b) {
  assert.equal(a.length,480*270*3);
  assert.equal(b.length,a.length);
  let n = 0;
  for (let i=0; i<a.length; i+=3) {
    if (Math.max(...[0,1,2].map(k=>Math.abs(a[i+k]-b[i+k]))) > 3) n++;
  }
  return n;
}

async function main() {
  assert.equal(presets.length,37);
  for (const key of filter) assert(samples[key], 'Unknown preset '+key);
  fs.mkdirSync(output,{recursive:true});
  const folder=fs.mkdtempSync(path.join(output,'check-'));
  const publicDir=path.join(folder,'public');
  fs.cpSync(path.join(root,'public/study37'),path.join(publicDir,'study37'),{recursive:true});
  const mediaA='study37/checker.mp4';
  ffmpeg(['-f','lavfi','-i','testsrc2=size=640x360:rate=30:duration=5','-pix_fmt','yuv420p',
    '-c:v','libx264','-preset','ultrafast','-threads','1','-an',path.join(publicDir,mediaA)]);
  const serveUrl=await bundle({entryPoint:path.join(root,'src/study37/entry.jsx'),
    publicDir,outDir:path.join(folder,'bundle')});
  const puppeteerInstance=await openBrowser('chrome',{browserExecutable});
  const report=[];
  const writeReport=()=>fs.writeFileSync(path.join(folder,'report.json'),JSON.stringify(report,null,2));
  console.log('Verification directory:',path.relative(root,folder));
  try {
    const options={serveUrl,puppeteerInstance,browserExecutable,logLevel:'error'};
    const compositions=await getCompositions(serveUrl,{...options,inputProps:{}});
    assert.equal(compositions.length,37);
    for (const preset of presets) {
      const {id}=preset;
      if (filter.length && !filter.includes(id)) continue;
      const item={id,pass:false};
      try {
        const original=compositions.find(c=>c.id===id);
        const title='新标题';
        const timing=id==='D01'?{seconds:preset.props.seconds/2}:{};
        const inputProps={...timing,title,mediaA};
        const changed=await selectComposition({...options,id,inputProps});
        assert.equal(changed.props.title,title);
        assert.equal(changed.props.mediaA,mediaA);
        const expectedFrames=Math.round(original.durationInFrames*(id==='D01'?.5:1));
        assert.equal(changed.durationInFrames,expectedFrames);
        item.durationInFrames=expectedFrames;
        const [plate,titleTime=plate]=samples[id];
        item.plateFrame=Math.round((expectedFrames-1)*plate);
        item.titleFrame=Math.round((expectedFrames-1)*titleTime);
        // Keep every parameter except the tested property identical between the
        // two frames. Compare actual decoded pixels instead of file metadata.
        async function still(variant,frame,overrides={}) {
          const file=path.join(folder,id+'-'+variant+'.png');
          const composition={...changed,props:{...changed.props,...overrides}};
          await renderStill({...options,composition,inputProps:{...inputProps,...overrides},
            frame,scale:.25,output:file,imageFormat:'png'});
          return pixels(file);
        }
        const video=await still('video',item.plateFrame);
        const originalPlate=await still('image',item.plateFrame,{mediaA:original.props.mediaA});
        item.changedVideoPixels=changedPixels(video,originalPlate);
        const newTitle=item.plateFrame===item.titleFrame?video:await still('new-title',item.titleFrame);
        const oldTitle=await still('default-title',item.titleFrame,{title:original.props.title});
        item.changedTitlePixels=changedPixels(newTitle,oldTitle);
        assert(item.changedVideoPixels>30,'Replacing mediaA had no measurable effect');
        assert(item.changedTitlePixels>30,'Replacing title had no measurable effect');
        item.pass=true;
        console.log(id,'OK',item.changedVideoPixels,item.changedTitlePixels);
      } catch (err) {
        item.error=String(err);
        console.error(id,'FAIL',item.error);
      }
      report.push(item);
      writeReport();
    }
  } finally {
    await puppeteerInstance.close({silent:true});
    // The temporary public directory and bundle are uniquely owned by this run.
    for (const dir of [publicDir,path.join(folder,'bundle')]) fs.rmSync(dir,{recursive:true,force:true});
  }
  const failures=report.filter(row=>!row.pass);
  console.log('Passed '+(report.length-failures.length)+'/'+report.length);
  if(failures.length) process.exitCode=1;
}
main().catch(error=>{console.error(error);process.exitCode=1;});
