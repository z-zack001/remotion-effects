const esbuild=require('esbuild'),fs=require('fs');
const path='previews/judicial';
fs.mkdirSync(path,{recursive:true});
esbuild.buildSync({entryPoints:['src/judicial/gallery.jsx'],outfile:path+'/player.js',bundle:true,format:'iife',target:['chrome107','safari16'],minify:true,legalComments:'eof',
 define:{'process.env.NODE_ENV':'"production"'},loader:{'.woff2':'file','.woff':'empty'},assetNames:'[name]'});
const css=path+'/player.css';
fs.writeFileSync(css,fs.readFileSync(css,'utf8').replace(/,url\([^)]*\) format\(["']?woff["']?\)/g,''));
fs.copyFileSync('node_modules/@fontsource/noto-sans-sc/LICENSE',path+'/Noto-LICENSE.txt');
