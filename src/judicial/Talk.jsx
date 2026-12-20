import React from 'react';
import {interpolate} from 'remotion';
import {Media, Figure, ease, mix, serif, sans} from './shared';
import Logic from './Logic';
import logic from './logic-data';

const clamp = n => Math.max(0, Math.min(n, 1));
const ramp = (t, a, b) => clamp((t - a) / (b - a));
const smooth = (t, a, b) => {
  const q = ramp(t, a, b);
  return q * q * (3 - 2 * q);
};
const curve = (t, x, y) => interpolate(t, x, y, {extrapolateLeft:'clamp', extrapolateRight:'clamp'});
const abs = (left, top, width, height) => ({position:'absolute', left, top, width, height});
const full = abs(0, 0, '100%', '100%');
const fit = (s, max, w) => Math.min(max, w / Math.max(1, Array.from(s || '').length));
const paperShadow = '0 12px 45px #0009';
const rag = (i) => 7 * Math.sin(i * .28) + 5 * Math.cos(i * .58) + 5 * Math.sin(i * 1.91) + 3 * Math.cos(i * 2.61);
const torn = (base, slope, seed = 0) => Array.from({length:321}, (_, i) =>
  (i*6) + ',' + (base + slope*i/320 + rag(i+seed) + 19*Math.sin((i+seed)*.053)).toFixed(1)).join(' ');
const ridge = torn(166,-65);
const edge = torn(245,290,90);

// Phone, horizon and arc have separate travel times and anchors.
function Landscape({t, media, accent}) {
  const rise = smooth(t,0,.28);
  return <>
    <div style={{...abs(145,-1320+285*smooth(t,.015,.255),1630,1630),
      opacity:.83*ease(t,0,.15),borderRadius:'50%',border:'8px solid '+accent}}/>
    <div style={{...abs(0,483+(1-rise)*290,1920,630)}}>
      <svg width="1920" height="630" style={full} viewBox="0 0 1920 630">
        <defs>
          <linearGradient id="cloud" x1="0" y1="0" x2=".8" y2=".5">
            <stop stopColor="#1f1e24"/><stop offset="1" stopColor="#79797e"/>
          </linearGradient>
          <linearGradient id="fog" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#343439"/><stop offset="1" stopColor="#99989c"/>
          </linearGradient>
          <clipPath id="hills"><polygon points={ridge+' 1920,640 0,640'}/></clipPath>
        </defs>
        <polygon points={ridge+' 1920,640 0,640'} transform="translate(0 -18)" fill="#ece9e5" stroke="#eeeae6" strokeWidth="7"/>
        <g clipPath="url(#hills)">
          <rect width="1920" height="640" fill="url(#cloud)"/>
          <path d="M0 153 Q572 286 1055 235 T1920 219 V650 H0Z" fill="#37363c" opacity=".7"/>
          <path d="M0 184 C570 277 1100 205 1920 327 V640 H0Z" fill="url(#fog)"/>
          <path d="M0 332 Q400 369 1410 630 H0Z" fill="#202025"/>
          <path d="M320 630 Q1330 408 1920 391 V630Z" fill="#0f0f13"/>
          <path d="M1200 630 L1920 449 V630Z" fill="#19191e"/>
          <g transform="translate(1657 387)" fill="#08080a">
            <circle cy="-16" r="6"/><path d="M-5 -10L-9 15H-4L-3 35H0L2 17L5 35H8L7 14L10 11L5 -10Z"/>
          </g>
        </g>
      </svg>
      {media && <div style={{...full,clipPath:'polygon('+ridge.split(' ').map(v => v.split(',').join('px ')+'px').join(',')+', 100% 100%,0 100%)'}}>
        <Media src={media}/>
      </div>}
    </div>
  </>;
}

function Phone({t,p,src,title,status,tag}) {
  const grow=smooth(t,.18,.56)+.19*smooth(t,.56,1);
  return <div style={{...abs(764,166,392,764),transformOrigin:'50% 100%',
    transform:'translateY(-14px) scale('+(0.955+grow*.08)+')',borderRadius:51,padding:10,
    background:'linear-gradient(102deg,#57524e,#e7d4c8 8%,#231c1b 36%,#a69b91 67%,#4f494a 90%,#e8dad6)',
    border:'3px solid #2a2523',boxShadow:'0 20px 37px #000b, inset 0 0 0 7px #171314',color:p.ink,fontFamily:sans}}>
    <div style={{...abs(13,13,360,732),background:'#171719',borderRadius:39,overflow:'hidden'}}>
      {src ? <Media src={src}/> : <div style={{...abs(-470,0,1300,732)}}><Media/></div>}
      <div style={{...full,background:'linear-gradient(#100e11bb,transparent 37%,transparent 57%,#141218d9 92%)'}}/>
      <div style={{...abs(114,0,132,28),background:'#0b0a0a',borderRadius:'0 0 14px 14px'}}>
        <div style={{...abs(27,7,55,5),borderRadius:12,background:'#262529'}}/>
        <div style={{...abs(99,5,12,12),borderRadius:9,background:'#1b293d'}}/>
      </div>
      <div style={{...abs(23,14,77,25),fontSize:fit(status,15,72),textAlign:'center',fontWeight:700,background:p.accent,borderRadius:32}}>{status}</div>
      <svg width={70} height={24} style={abs(268,15,70,24)} fill="none" stroke="white" strokeWidth="3">
        <path d="M5 16v-3m6 3v-6m6 6V7m6 9V3M30 5q7 -6 14 0M33 9q4 -4 8 0m-5 4h2"/>
        <rect x="50" y="5" width="16" height="10" rx="2"/>
      </svg>
      <div style={{...abs(10,108,340,57),fontSize:fit(title,41,328),textAlign:'center',fontWeight:800,textShadow:'0 3px 7px #000'}}>{title}</div>
      <div style={{...abs(17,542,327,58),borderTop:'1px solid #ffffff66',paddingTop:13,fontWeight:600,fontSize:fit(tag,23,300),textAlign:'right',color:'#f2d189'}}>{tag}</div>
      {[153,123,204].map((w,i)=><div key={i} style={{...abs(23,567+23*i,w,11),background:'#fff5',borderRadius:20,filter:'blur(4px)'}}/>)}
      <div style={{...abs(122,711,116,6),background:'white',borderRadius:15}}/>
    </div>
  </div>;
}

function Live({p,t,mode}) {
  const text = mode===27 ? [p.title,...p.labels] : mode===45 ? [p.title,...p.labels.slice(1)] : p.labels;
  return <>
    <Landscape t={t} media={mode===27 ? p.media2 : ''} accent={p.accent}/>
    <Phone t={t} p={p} src={mode===45 ? p.media2 : p.media} title={text[0]} status={text[1]} tag={text[2]}/>
  </>;
}

function Dialogue({id,t,p}) {
  const entry=id===28;
  const paper=entry?smooth(t,.015,.38):1;
  const people=entry?ease(t,.22,.62):1;
  const lines=entry?[p.title]:[p.title,...p.labels.slice(0,3)];
  return <>
    {entry && t<.23 && <Landscape t={1} accent={p.accent}/>}
    <svg style={{...full,overflow:'visible',transform:'translateY('+mix(560,0,paper)+'px)',opacity:ease(paper,0,.3)}} viewBox="0 0 1920 1080">
      <defs><linearGradient id="tornpaper" x1="0" y1="0" x2=".3" y2="1">
        <stop stopColor="#0e0d10"/><stop offset="1" stopColor="#424146"/>
      </linearGradient></defs>
      <polygon points={'0,-600 1920,-600 '+edge.split(' ').reverse().join(' ')} fill="#ebe9e3" transform="translate(0 18)"/>
      <polygon points={'0,-600 1920,-600 '+edge.split(' ').reverse().join(' ')} fill="url(#tornpaper)"/>
    </svg>
    {entry && t<.23 && <Phone p={p} t={1} src={p.media} title={p.labels[0]} status={p.labels[1]} tag={p.labels[2]}/>}
    <Figure kind="woman" src={p.media2} style={{...abs(mix(-315,158,people),235+(1-people)*95,310,906)}}/>
    <Figure kind="host" src={p.media} style={{...abs(mix(1950,1256,people),480+(1-people)*80,630,625),
      filter:'drop-shadow(4px 0 0 #e4e1dd) drop-shadow(-3px -3px 0 #e4e1dd)'}}/>
    {lines.map((line,i)=>{
      const start=entry ? .53 : [-1,.045,.305,.55][i];
      const pop=ease(t,start,start+.095), lift=smooth(t,start+.074,start+.245);
      const right=i===1||i===2;
      const width = Math.min(800, 50 + Array.from(line).length*46);
      const y = [196,351,498,642][i];
      const x = right?1332-width:485;
      const color=right?'#54ac69':'#fafafa';
      return <div key={i} style={{...abs(x,mix(Math.min(697,y+222),y,lift),width,95),opacity:pop,
        transform:'scale('+(0.96+pop*.04)+')',borderRadius:7,boxShadow:'0 7px 18px #0004',
        color:right?'#f3ffef':'#272a2b',background:color}}>
        <div style={{...abs(right?width-20:-10,47,30,26),background:color,transform:'rotate(45deg)'}}/>
        <div style={{...full,fontFamily:serif,fontSize:fit(line,43,width-42),lineHeight:'95px',textAlign:'center',
          clipPath:'inset(0 '+(100-100*ease(t,start+.012,start+.137))+'% 0 0)'}}>{line}</div>
      </div>;
    })}
  </>;
}

// A fixed paper edge surrounds the scrolling search results. The flash
// contracts all four edges with quadratic curves before they snap back.
function WebPage({keyword,entries}) {
  const [name,...rest] = entries;
  const tabs = rest.slice(0,4);
  const lines = rest.slice(4);
  return <div style={{...full,background:'#fdfdfd',color:'#454953',fontFamily:sans}}>
    <div style={{...abs(38,32,1300,65),display:'flex',alignItems:'center',gap:28,borderBottom:'1px solid #c3cbd8',paddingBottom:25}}>
      <b style={{fontSize:fit(name,28,380),color:'#2b4664'}}>{name}</b>
      <div style={{padding:'10px 29px',border:'2px solid #6198d6',flex:1,borderRadius:'40px',fontSize:fit(keyword,22,650)}}>{keyword}</div>
      <svg width="60" height="48"><rect width="60" height="48" rx="12" fill="#3982e3"/><circle cx="27" cy="20" r="10" stroke="white" strokeWidth="3" fill="none"/><path d="M34 28l9 9" stroke="white" strokeWidth="4"/></svg>
    </div>
    <div style={{...abs(0,106,230,1800),padding:'35px 27px',background:'#f2f4f6',borderRight:'2px solid #dadce1'}}>
      {tabs.map((e,i)=><div key={i} style={{fontSize:fit(e,24,168),marginBottom:46,color:i?'#555c62':'#306bca'}}>{e}</div>)}
      {Array.from({length:27},(_,i)=><div key={i} style={{width:85+((17*i)%88),height:11,background:'#c3cad3',marginBottom:35}}/>)}
    </div>
    {Array.from({length:7},(_,i)=><div key={i} style={{...abs(290,144+i*236,1045,211),borderBottom:'1px solid #c6cad4'}}>
      <div style={{fontWeight:700,fontSize:fit(keyword,28,654)}}>{String(i+1).padStart(2,'0')}　<span style={{color:'#ab3a40'}}>{keyword}</span>　{tabs[i%4]}</div>
      <div style={{marginTop:20,fontSize:22,lineHeight:1.7,color:'#686e7a'}}>{lines[i%3]}{lines[(i+2)%3]}</div>
    </div>)}
  </div>;
}

const trim = Array.from({length:61},(_,i)=>[
  [i*23.2,8+rag(i)*.37],[1380+rag(i+118)*.4,i*12.8],
  [1392-i*23.2,762+rag(i+54)*.54],[9+rag(i+43)*.43,768-i*12.8]
]).reduce((a,z)=>a.map((arr,j)=>arr.concat(z[j].join('px ')+'px')), [[],[],[],[]]).flat().join(',');

function Search({t,p,id}){
  const open=id===30;
  const base = logic[32].labels.length;
  const keyword=open?p.title:p.labels[base];
  const records=open?p.labels:p.labels.slice(base+1);
  const pos = open ? 0 : 860*smooth(t,-.055,.76);
  const zoom = open ? curve(t,[0,.18,.365,.43,.52,.59,.72,1],[.37,.454,.445,.44,.585,.976,1,1]) : 1;
  const pinch = open ? curve(t,[0,.43,.52,.59,1],[0,0,1,0,0]) : 0;
  const fade=open?0:smooth(t,.66,.82);
  const edgeShape = 'path("M0 0 Q696 '+(341*pinch)+' 1392 0 Q'+(1392-431*pinch)+' 390 1392 768 Q696 '+(768-300*pinch)+' 0 768 Q'+(479*pinch)+' 390 0 0Z")';
  const cursor = open ? 1-ease(t,.51,.73) : 0;
  return <>
    {!open&&fade>0&&<div style={{...full,opacity:fade}}>
      <Logic id={32} t={0} p={{...logic[32],title:p.title,labels:p.labels.slice(0,base),ink:p.ink,accent:p.accent}}/>
    </div>}
    {fade<1&&<div style={{...abs(264,110,1392,768),opacity:1-fade,transform:'translateY('+(open?mix(120,0,ease(t,0,.18)):0)+'px) scale('+zoom+')',
      filter:open&&t<.72?'drop-shadow(0 0 '+(cursor*38+pinch*47)+'px #ffffffc9)':'none'}}>
      <div style={{...full,transformOrigin:'50% 0%',transform:'scaleY(.92)',clipPath:pinch?edgeShape:'polygon('+trim+')'}}>
        <div style={{...abs(0,-pos,1392,open?768:1780),background:'white'}}>
          <Media src={p.media}><WebPage keyword={keyword} entries={records}/></Media>
        </div>
        {pinch>0 && <div style={{...full,background:'white',opacity:pinch*.95}}/>}
        {cursor>0 && <svg width="138" height="170" viewBox="0 0 68 93"
          style={{...abs(987-260*ease(t,.28,.51),336,138,170),opacity:cursor*(1-pinch*.9)}}>
          <path d="M4 4V74L21 56L34 87L47 80L34 51H60Z" stroke="#2b2f3b" strokeWidth="4" fill="white"/>
        </svg>}
      </div>
    </div>}
  </>;
}

// The speaker credit is attached to the video frame, independent of the
// dialogue captions supplied by the root composition.
function HostWindow({amount,p,name,src}){
  const opacity=ease(amount,0,.75);
  return <div style={{...abs(258,127+273*(1-amount),1404,682),
    transformOrigin:'50% 65%',transform:'scale('+(.791+.209*amount)+')',
    overflow:'hidden',background:'#121112',borderRadius:34,boxShadow:paperShadow,opacity}}>
    <Media src={src}/>
    <div style={{...full,background:'linear-gradient(transparent 55%,rgba(0,0,0,.23) 66%,#000 100%)'}}/>
    <div style={{...abs(46,580,43,43),opacity:smooth(amount,.84,.99),background:p.accent,borderRadius:'50%'}}/>
    <span style={{...abs(73,586,810,70),opacity:smooth(amount,.84,.99),fontFamily:sans,fontSize:fit(name,36,770),color:p.ink,textShadow:'0 2px 6px #000'}}>{name}</span>
  </div>;
}
function Host({id,t,p}){
  const chart=id===43;
  const back=id===51;
  const amount = id===35 ? smooth(t,0,.43) : chart ? smooth(t,.06,.65) : back ? smooth(t,.083,.53) : 1;
  const name = chart ? p.labels[logic[42].labels.length] : id===45 ? p.labels[0] : p.title;
  if(back && t<.056) return <Typewriter t={1} p={{...p,title:p.labels[0],labels:p.labels.slice(1),media:p.media2}}/>;
  return <>
    {chart && t<.31 && <div style={{...full,opacity:1-smooth(t,.055,.31),transform:'translateY('+(-275*ease(t,.035,.32))+'px)'}}>
      <Logic id={42} t={1} p={{...logic[42],title:p.title,labels:p.labels.slice(0,logic[42].labels.length),accent:p.accent,ink:p.ink}}/>
    </div>}
    {amount>0 && <HostWindow amount={amount} p={p} name={name} src={p.media}/>}
  </>;
}

const grain = Array.from({length:146},(_,i)=>(
  (Math.round(960+954*Math.sin(i*11.75)))+'px '+Math.round(540+534*Math.sin(i*2.77))+'px '+(i%4)+'px #fff4'
)).join(',');
function Film({p,t}) {
  const wipe=smooth(t,.017,.232);
  const grow=smooth(t,.432,.54);
  const frame=Math.floor(t*90);
  const letters=Array.from(p.title);
  const size=Math.min(116,1420/Math.max(1,letters.length));
  return <>
    {wipe<1 && <Live mode={46} t={1} p={p}/>}
    <div style={{...full,background:'#1b1a1c',transform:'translateX('+(wipe-1)*100+'%)'}}/>
    <div style={{...abs(231,247,1458,501),boxShadow:'0 0 46px #000',overflow:'hidden',background:'#07070b',
      transform:'translateX('+(1-smooth(t,.055,.259))*126+'%) scale('+(1+grow*1.34)+')'}}>
      {p.media2 && <Media src={p.media2} style={{opacity:.4}}/>}
    </div>
    {t>=.35 && <div style={{...abs(176,419+grow*10,1568,234),textAlign:'center',whiteSpace:'nowrap',fontFamily:serif,
      fontWeight:700,fontSize:size,lineHeight:'217px',letterSpacing:size*.107,color:p.ink,textShadow:'0 6px 9px #000'}}>
      <span style={{color:'#f28d87'}}>{letters[0]}</span>{letters.slice(1,Math.max(1,letters.length-4)).join('')}
      <span style={{color:'#fff08c'}}>{letters.slice(Math.max(1,letters.length-4)).join('')}</span>
    </div>}
    <div style={{...full,overflow:'hidden',opacity:wipe}}>
      <div style={{...abs((frame*11)%43,(frame*29)%31,3,3),opacity:.6,boxShadow:grain}}/>
      {[0,1,2].map(i=><div key={i} style={{
        ...abs((894+i*947+Math.floor(frame/10)*457+8*Math.sin(i*4+frame*.77))%1920,-150,1.8,1500),
        opacity:.38*Math.pow(Math.cos((2*frame+i)*.29),4),
        background:'linear-gradient(transparent,#e7e4de 27%,#836d5c 36%,transparent 62%,#d1ccc4 65%,transparent 99%)'}}/>)}
    </div>
  </>;
}

// The marked phrases flow over line breaks. Width is calculated per
// partial row so a new stroke always starts from the left margin.
const page = {w:1460, left:205, line:62, em:40, cols:26};
function Paper({children,style}){
  return <div style={{...abs(230,0,page.w,1320),background:'#fff',
    borderLeft:'20px solid #edecf1',borderRight:'20px solid #edecf1',
    outline:'1px solid #d9d9d9',boxShadow:'0 0 8px 2px #0003',fontFamily:serif,
    color:'#3f3b3b',overflow:'hidden',...style}}>{children}</div>;
}

function WrittenLines({marked,progress,rows,src}){
  const {left,cols,em,line}=page;
  return <>
    {src && <Media src={src}/>}
    {rows.map(([intro,mark='',outro=''],n)=>{
      const before=Array.from(intro||'');
      const selection=Array.from(mark||'');
      const text=[...before,...selection,...Array.from(outro||'')];
      const first=before.length,end=first+selection.length;
      return Array.from({length:Math.ceil(text.length/cols)},(_,i)=>{
        const begin=i*cols;
        const part=text.slice(begin,begin+cols).join('');
        const leftCol=clamp((first-begin)/cols)*cols;
        const rightCol=clamp((first+selection.length*(progress[n]??0)-begin)/cols)*cols;
        const start=rows.slice(0,n).reduce((sum,row)=>sum+Math.ceil(Array.from(row.join('')).length/cols),0);
        const show=marked && leftCol<rightCol && begin<end;
        return <div key={i} style={{...abs(left-20,(start+i)*line,cols*em,line)}}>
          {show && <div style={{...abs(leftCol*em-3,6,(rightCol-leftCol)*em+6,50),background:'rgba(255,216,19,.52)',mixBlendMode:src?'multiply':'normal',boxShadow:'0 1px 2px #a0881a22'}}/>}
          {!src && <div style={{...full,fontSize:em,lineHeight:line+'px',whiteSpace:'nowrap',fontVariantEastAsian:'full-width'}}>{part}</div>}
        </div>;
      });
    })}
  </>;
}

function Excerpt({title,lines,t,src,style}){
  const [secondary,...s]=lines;
  return <Paper style={style}>
    <WrittenLines marked progress={{5:ramp(t,.03,.55),7:ramp(t,.62,.94)}} src={src}
      rows={[[s[0]],[s[1]],[s[2]],[s[3]],[s[4]],[s[5],title],[s[6]],[s[7],secondary],[s[8]],[s[9]],[s[10]],[s[11]]]}/>
  </Paper>;
}

function Decision({title,lines,t,src,style}){
  const [secondary,...s]=lines;
  return <Paper style={style}>
    <WrittenLines marked progress={{2:ramp(t,.57,.94),9:ramp(t,.255,.46)}} src={src}
      rows={[[s[0]],[s[1]],[s[2],title],[s[3]],[s[4]],[s[5]],[s[6]],[s[7]],[s[8]],['　　',secondary],[s[9]],[s[10]],[s[11]]]}/>
    {!src&&<div style={{...abs(345,573,110,36),background:'#131315'}}/>}
  </Paper>;
}

function Cover({p}){
  const [court,primary,secondary,agent,subject,reason]=p.labels;
  if(p.media) return <Paper><Media src={p.media}/></Paper>;
  return <Paper>
    <div style={{...abs(0,196,1420,234),color:'#0e0e0e',textAlign:'center',fontSize:fit(court,53,660)}}>
      <div><span style={{display:'inline-block',width:434,height:41,background:'#080808'}}/>{court}</div>
      <div style={{marginTop:10,fontSize:fit(p.title,60,920),fontWeight:700,letterSpacing:4}}>{p.title}</div>
    </div>
    {[primary,secondary,agent,subject].map((field,i)=>
      <div key={i} style={{...abs(186,472+i*112,1070,102),fontSize:fit(field,39,296),lineHeight:'62px',display:'flex',alignItems:'center',gap:20}}>
        <span>{field}　</span>
        {i===3?<span>{reason}</span>:<>
          <div style={{width:110+i*62,background:'#0b0b0c',height:39}}/>
          <div style={{width:633-i*91,background:'#0b0b0c',height:39}}/>
        </>}
      </div>)}
    <div style={{...abs(181,955,1101,281),fontSize:41,lineHeight:1.78}}>{p.labels.slice(8,12).join('')}</div>
  </Paper>;
}

function Document({id,t,p}){
  if(id===47){
    const settle=ease(t,.014,.59);
    const open=smooth(t,.73,.955);
    const y=mix(1074,86,settle)-open*99;
    const x=mix(-799,6,settle);
    return <div style={{...full,transformOrigin:'960px 0px',
      transform:'translate('+x+'px,'+y+'px) rotate('+mix(mix(-47,-7,settle),0,open)+'deg) scale('+mix(.692,1,open)+')'}}>
      {open<1&&<Cover p={p}/>}
      {open>0&&<Excerpt title={p.labels[6]} lines={p.labels.slice(7)} src={p.media2} t={0} style={{opacity:open}}/>}
    </div>;
  }
  if(id===48) return <Excerpt title={p.title} lines={p.labels} src={p.media} t={t}/>;
  const flip=smooth(t,.018,.224);
  const seam=1310*(1-flip);
  return <>
    {flip<1 && <Excerpt title={p.labels[13]} lines={p.labels.slice(14)} t={1} src={p.media2}
      style={{top:seam-1320}}/>}
    <Decision title={p.title} lines={p.labels} t={t} src={p.media}
      style={{top:seam,borderTop:'5px solid #d4d1d1',paddingTop:0}}/>
  </>;
}

function Typewriter({t,p}){
  const blur=smooth(t,.114,.158);
  const glyphs=Array.from(p.title);
  const cut=Math.ceil(glyphs.length/2);
  const first=Math.round(cut*ramp(t,.184,.251));
  const second=Math.round((glyphs.length-cut)*ramp(t,.38,.452));
  const count=first+second;
  const size=fit(p.title,189,1450);
  const x=960-size*glyphs.length/2;
  return <>
    <div style={{...full,filter:blur?'blur('+(blur*9.5)+'px)':'none'}}>
      <Decision title={p.labels[0]} lines={p.labels.slice(1)} t={1} src={p.media}/>
    </div>
    <div style={{...full,background:'#141212',opacity:.39*blur}}/>
    <div style={{...abs(x,397,1560,279),display:'flex',alignItems:'center',
      fontSize:size,fontFamily:serif,fontWeight:700,color:p.ink,textShadow:'3px 7px 15px #000c'}}>
      {glyphs.slice(0,count).map((glyph,i)=><span key={i} style={{display:'block',width:size,textAlign:'center'}}>{glyph}</span>)}
      {t>=.15&&t<.485&&<div style={{width:size*.48,height:size*1.24,background:p.ink,
        opacity:t>.32&&t<.39?1-smooth(t,.32,.372):1}}/>}
    </div>
  </>;
}

export default function Talk({id,t,p}){
  if(id===27) return <Live mode={id} t={t} p={p}/>;
  if(id===28||id===29) return <Dialogue id={id} t={t} p={p}/>;
  if(id===30||id===31) return <Search id={id} t={t} p={p}/>;
  if(id===45&&t>=.18) return <Live mode={id} t={ramp(t,.18,1)} p={p}/>;
  if(id===46) return <Film t={t} p={p}/>;
  if(id>=47&&id<=49) return <Document id={id} t={t} p={p}/>;
  if(id===50) return <Typewriter t={t} p={p}/>;
  return <Host id={id} t={t} p={p}/>;
}
