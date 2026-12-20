// Render a saved settings file locally. Keeps the gallery's master previews unchanged.
const fs=require('fs'),path=require('path'),cp=require('child_process');
const file=process.argv[2];
if(!file)throw Error('用法：node src/judicial/custom.cjs Judicial-16.json');
const name=path.basename(file);
const num=process.argv[3]||name.match(/^Judicial-(\d{2})/i)?.[1];
if(!/^\d{1,2}$/.test(num)||+num<1||+num>52)throw Error('请在文件名后面补上预设编号 01–52');
const props=JSON.parse(fs.readFileSync(file,'utf8'));
for(const key of ['media','media2','background']){
 const f=props[key];if(!f)continue;
 if(typeof f!=='string'||path.isAbsolute(f)||f.includes('..')||!fs.existsSync(path.resolve('public',f)))throw Error('请先将本地素材放入 public/'+f);
}
if(!(props.seconds>=.5&&props.seconds<=120))throw Error('时长需为 0.5–120 秒');
const out='out/custom/Judicial-'+String(num).padStart(2,'0')+'-'+Date.now()+'.mp4';
fs.mkdirSync('out/custom',{recursive:true});
const r=cp.spawnSync(process.execPath,[path.join(__dirname,'render.cjs'),num],{env:{...process.env,OUTPUT:out,PROPS:path.resolve(file),JOBS:'1'},stdio:'inherit'});
if(r.status!==0)process.exit(1);
console.log(path.resolve(out));
