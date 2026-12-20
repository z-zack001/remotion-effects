const fs=require('fs');
const items=require('../src/study37/presets.json');
const guide=require('../src/study37/guide.json');
if(items.length!==37||items.some(x=>!guide[x.id]))throw Error('Incomplete preset list');
fs.writeFileSync('study37-data.js','window.study37 = '+JSON.stringify({items,guide},null,2)+';\n');
