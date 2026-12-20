import React from 'react';
import {Media, Text, Film, clamp, ease, range, serif, sans} from './shared';

const full = {position:'absolute',inset:0};
const ink = '#08080a';
const blend = (a,b,q) => a+(b-a)*q;
const count = (str='') => Array.from(str).reduce((s,c)=>s+(/[\x00-\x7F]/.test(c)?.56:1),0);
const label = (p,i) => p.labels?.[i] ?? '';
const strength = p => Math.max(0,Math.min(2,p.strength??1));

function Backdrop({src,opacity=1,style,base=ink}) {
  return <div style={{...full,background:base}}>
    {src && <Media src={src} style={{opacity,...style}}/>}
  </div>;
}

// The flag or a custom center mark is shared by the two convergence effects.
function Emblem({src,scale=1,opacity=1}) {
  const s=900;
  return <div style={{position:'absolute',left:960-s/2,top:540-s/2,width:s,height:s,transform:'scale('+scale+')',opacity}}>
    {src?<Media src={src} fit="contain"/>:
      <svg viewBox="-450 -450 900 900" width={s} height={s}>
        <g transform="rotate(33.69)">
          <circle r="180" fill="#0b4696"/>
          <path d="M-180 0a180 180 0 0 1 360 0a90 90 0 0 0-180 0a90 90 0 0 1-180 0" fill="#cc2e40"/>
        </g>
        {[[0,0,0],[1,0,1],[0,1,0],[1,1,1]].map((bits,i)=>
          <g key={i} transform={'translate('+(i%2?270:-270)+' '+(i<2?-180:180)+') rotate('+([33.69,-33.69,-33.69,33.69][i])+')'} fill="#050506" stroke="#3b3b3b" strokeWidth="1">
            {bits.map((split,j)=><path key={j} transform={'translate('+((j-1)*44)+' 0)'}
              d={split?'M-15 -90h30v82h-30z M-15 8h30v82h-30z':'M-15 -90h30v180h-30z'}/>)}
          </g>)}
      </svg>}
  </div>;
}

function TurnCorners({p,t}) {
  const q=ease(range(t,.21,.69)), shine=ease(range(t,.61,.85)), s=strength(p);
  const transition=ease(range(t,.20,.58));
  return <>
    <Backdrop src={p.mediaA} opacity={.32} style={{filter:'grayscale(100%)',transform:'scale('+(1+t*.045*s)+')'}}/>
    <Emblem src={p.icons?.[0]} scale={.15+.82*transition} opacity={ease(range(t,.19,.32))}/>
    {[p.title,label(p,0),label(p,1),label(p,2)].map((word,i)=>{
      const h=i%2?1:-1,v=i<2?-1:1;
      const x=h*blend(545,383,q),y=v*blend(286,215,q);
      return <div key={i} style={{...full,transform:'translate('+x+'px,'+y+'px) rotate('+(-h*v*blend(0,Math.min(68,56*s),q))+'deg)'}}>
        <Text size={blend(89,63,q)} max={blend(555,365,q)} weight={700}
          style={{textShadow:'0 0 '+(24*shine*s)+'px rgba(255,255,255,'+shine+'),0 3px 7px #000'}}>{word}</Text>
      </div>;
    })}
    <Film/>
  </>;
}

function SearchCut({p,t}) {
  const cut=20/77;
  const elapsed=range(t,cut,1), pan=ease(elapsed)*Math.min(1.35,strength(p));
  // Three short typing bursts are separated by deliberate pauses.
  const typed=clamp(.25*range(elapsed,0,.12)+.33*range(elapsed,.31,.48)+.42*range(elapsed,.62,.78));
  const chars=Array.from(p.title);
  const visible=chars.slice(0,Math.ceil(chars.length*typed)).join('');
  const size=Math.min(98,1165/Math.max(1,count(p.title)));
  if(t<cut) return <Backdrop src={p.mediaA} style={{filter:'grayscale(1) contrast(1.18)',transform:'scale('+(1+t*.09)+')'}}/>;
  return <div style={{...full,background:'linear-gradient(104deg,#e1e4e8,#f3f3f7)'}}>
    <div style={{position:'absolute',left:335-150*pan,top:441,width:1760,height:198,
      transformOrigin:'left center',transform:'perspective(3400px) rotateY(23deg)',border:'4px solid #b9c0c9',
      boxShadow:'inset 0 4px 8px #0000000a',display:'flex',alignItems:'center',padding:'0 40px'}}>
      <span style={{fontFamily:sans,fontSize:size,fontWeight:500,whiteSpace:'pre',lineHeight:1.2,color:'#101118'}}>{visible}</span>
      <div style={{width:5,height:size*1.28,marginLeft:7,background:'#151719',opacity:elapsed%0.32<.23?1:0}}/>
      <svg width="64" height="80" viewBox="0 0 64 80" style={{position:'absolute',right:68}}>
        <rect x="19" y="4" width="26" height="47" rx="13" fill="#347cd1"/>
        <path d="M8 33A24 26 0 0 0 56 33 M32 59v15" fill="none" stroke="#279d6b" strokeWidth="7"/>
      </svg>
    </div>
    <div style={{...full,background:'repeating-linear-gradient(0deg,#1c223006 0 1px,transparent 1px 5px)'}}/>
  </div>;
}

const ThinLine=({x,y,toX=x,toY})=><svg width={1920} height={1080} style={full}>
  <line x1={x} y1={y} x2={toX} y2={toY} stroke="#fffdf8" strokeWidth={3}/></svg>;
function CompareBars({p,t}) {
  const s=strength(p),change=ease(range(t,.225,.435)),blur=Math.sin(Math.PI*change)*17*s;
  const pct=(i,d)=>{
    const value=parseFloat(label(p,i).replace(/[^.\d]/g,''));
    return clamp((Number.isFinite(value)?value:d)/100);
  };
  const values=[pct(2,50),pct(3,60),pct(4,3),pct(5,10)];
  const left=312,w=1296;
  const panel=(k,y)=>{
    const a=values[k],b=Math.max(a,values[k+1]);
    return <div style={{position:'absolute',left,top:y-68,width:w,height:136,background:'#f4f2ef',boxShadow:'0 0 7px #fff4'}}>
      <div style={{height:'100%',width:w*b,background:'#896d4c'}}/>
      <div style={{position:'absolute',inset:0,width:w*a,background:'#d0bea4'}}/>
    </div>;
  };
  const bottom=blend(538,681,change),bx=left+values[2]*w/2;
  const topTip=left+Math.min(.95,(values[2]+values[3])/2)*w;
  return <>
    <Backdrop src={p.mediaA} opacity={.095} style={{filter:'grayscale(1)'}} base="#060606"/>
    <div style={{...full,filter:'blur('+blur+'px)',transform:'scale('+(1-.085*s*Math.sin(change*Math.PI))+')'}}>
      <div style={{...full,opacity:1-change}}>
        <Text y={166} size={69} color="#dfc59e" weight={700}>{p.title}</Text>
      </div>
      <div style={{...full,opacity:change}}>
        {panel(0,256)}
        {[0,1].map(i=>{
          const x=left+w*(i?(values[0]+Math.max(values[0],values[1]))/2:values[0]/2);
          return <React.Fragment key={i}>
            <Text x={x} y={253} size={64} max={i?Math.max(104,Math.min(180,w*(values[1]-values[0]))):255} weight={700}>{label(p,i+2)}</Text>
            <ThinLine x={x} y={299} toY={382}/>
            <Text x={x} y={420} size={39} max={345} weight={600}>{label(p,i)}</Text>
            <Text x={x} y={470} size={35} max={350} weight={600} color="#dddad1">{p.subtitle}</Text>
          </React.Fragment>;
        })}
      </div>
      {panel(2,bottom)}
      <ThinLine x={topTip} y={bottom-6} toX={topTip+46} toY={bottom-112}/>
      <Text x={topTip+212} y={bottom-132} size={39} weight={600} max={560}>{label(p,1)}　{label(p,5)}</Text>
      <ThinLine x={bx} y={bottom+36} toX={bx+90*change} toY={bottom+126}/>
      <Text x={bx+140*change} y={bottom+157} size={37} max={330} weight={600}>{label(p,0)}</Text>
      <Text x={bx+140*change} y={bottom+205} size={38} max={280} weight={700}>{label(p,4)}</Text>
    </div>
    <Film/>
  </>;
}

// Three original vector marks for the demo. An image/video source overrides any mark.
function Crest({index}) {
  const color=['#17639d','#a8164b','#1366a2'][index],paper='#f2eee3';
  const wreath=[0,1].map(side=><g key={side} transform={'translate(100 0) scale('+(side?-1:1)+' 1)'}>
    <path d="M16 184Q-101 162 -70 50" fill="none" stroke={color} strokeWidth={3}/>
    {Array.from({length:9},(_,n)=><g key={n} transform={'translate(0 97) rotate('+(n*14-44)+') translate(-74 0)'} fill={color}>
      <path d="M0 0Q-18 -5 -16 -23Q-2 -18 0 0 M0 0Q12 -1 12 -17Q3 -16 0 0"/>
    </g>)}
  </g>);
  const book=<path d="M62 86q22 -3 38 12q16 -15 38 -12v45q-21 -2 -38 11q-17 -13 -38 -11zM100 98v44M70 98l21 5M70 110l21 5M130 98l-21 5M130 110l-21 5"
    stroke={color} strokeWidth={3} fill={paper}/>;
  return <svg width="100%" height="100%" viewBox="0 0 200 200" fill={color} style={{filter:'drop-shadow(0 2px 1px #0002)'}}>
    {index===0?<>{wreath}<circle cx="100" cy="51" r="17"/><path d="M98 34V11h4v23M83 39L68 17l-5 5 16 19M117 39l15-22 5 5-16 19"/>
      <path d="M48 72H152V150L100 167L48 150Z"/>{book}</>:
     index===1?<><path d="M29 4H171V108Q168 158 100 196Q32 158 29 108Z"/>
      <path d="M36 54H164V108Q157 156 100 187Q43 156 36 108Z" fill={paper}/>
      <path d="M100 66L114 83L141 75L135 117L105 157H95L65 117L59 75L86 83ZM77 96L87 121L100 96L113 121L123 96L113 136L100 114L87 136Z" fillRule="evenodd"/>
      {[0,1,2,3,4].map(k=><path key={k} d={'M'+(52+k*24)+' 30l5 -7 5 7 -5 7Z'} fill={paper}/>)}</>:
     <><circle cx="100" cy="100" r="96"/><circle cx="100" cy="100" r="71" fill={paper}/>
      {Array.from({length:32},(_,i)=><circle key={i} cx={100} cy={16} r={i%4===0?4:1.9} fill={paper} transform={'rotate('+i*11.25+' 100 100)'}/>)}
      <path d="M42 96L100 48L158 96L147 104L100 65L53 104Z"/>{book}</>}
  </svg>;
}
function ThreeMarks({p,t}) {
  const s=strength(p),scene=t<.49?p.mediaA:p.mediaB||p.mediaA;
  return <>
    <Backdrop src={scene} opacity={.78} style={{filter:'saturate(.58)',transform:'scale('+(1.03+.04*t*s)+')'}}/>
    <div style={{...full,background:'linear-gradient(#19264122,#06132555)'}}/>
    {[p.title,label(p,0),label(p,1)].map((word,i)=>{
      const q=range(t,i*.084,.28+i*.084);
      const y=(1-ease(q))*(455+s*210)-26*s*Math.sin(q*Math.PI);
      const x=432+i*528,show=ease(range(t,.49+i*.018,.59+i*.018));
      return <React.Fragment key={i}>
        <div style={{position:'absolute',width:404,height:404,left:x-202,top:318+y,opacity:clamp(q*5)}}>
          {p.icons?.[i]?<Media src={p.icons[i]} fit="contain"/>:<Crest index={i}/>}
        </div>
        <Text x={x} y={808} size={83} max={492} color="#f4f4f4" weight={600}
          style={{clipPath:'inset(0 '+100*(1-show)+'% 0 0)',textShadow:'0 3px 13px #171925bb'}}>{word}</Text>
      </React.Fragment>;
    })}
  </>;
}

function NewsHighlight({p,t}) {
  const s=strength(p),color=p.accent||'#ffdc25';
  const row=(value,y,size,weight,progress=0,shade='#161616',width=1130)=>
    <div style={{position:'absolute',left:405,top:y,fontFamily:sans,fontWeight:weight,color:shade,lineHeight:1.42,
      fontSize:Math.min(size,width/Math.max(.1,count(value))),whiteSpace:'pre',padding:'2px 7px'}}>
      <div style={{...full,background:color,opacity:.94,transformOrigin:'left',transform:'scaleX('+progress+')'}}/>
      <span style={{position:'relative'}}>{value}</span>
    </div>;
  return <div style={{...full,background:'#fdfdfc'}}>
    <div style={{...full,transform:'translateY('+(-20*s*ease(range(t,0,.19)))+'px) scale('+(1+s*.035*t)+')'}}>
      {row(p.title,148,55,800,ease(range(t,.16,.385)))}
      {row(p.subtitle,240,25,400,0,'#696969')}
      {row(label(p,0),320,31,400)}
      {row(label(p,1),414,32,700,ease(range(t,.24,.625)))}
      {row(label(p,2),466,32,700,ease(range(t,.625,.714)))}
      {row(label(p,3),577,33,700)}
      {row(label(p,4),681,33,700)}
      {row(label(p,5),769,29,400)}
      {row(label(p,6),824,29,400)}
      {p.mediaA&&<div style={{position:'absolute',top:919,left:413,width:1096,height:361,overflow:'hidden'}}>
        <Media src={p.mediaA} style={{filter:'grayscale(.6)'}}/>
      </div>}
    </div>
  </div>;
}

function InvertWord({x,y,word,size=83,limit=736,fraction=1,appear=1}) {
  const len=Math.max(1,count(word)), fs=Math.min(size,(limit-48)/len);
  const width=len*fs+40;
  const style={fontSize:fs,fontFamily:serif,fontWeight:700,lineHeight:1.24,whiteSpace:'pre',padding:'0 20px'};
  return <div style={{position:'absolute',left:x-width/2,top:y-fs*.62,width,clipPath:'inset(0 '+100*(1-appear)+'% 0 0)'}}>
    <div style={{...style,color:'white',textShadow:'0 2px 9px #000'}}>{word}</div>
    <div style={{...full,...style,color:ink,background:'#f7f6f3',clipPath:'inset(0 '+100*(1-fraction)+'% 0 0)'}}>{word}</div>
  </div>;
}

function Relation({p,t=1,words}) {
  const first=ease(range(t,.29,.48)), second=ease(range(t,.33,.52)),end=ease(range(t,.49,.72));
  const anchor=1344-Math.min(370,count(words[2])*42+20);
  return <>
    <svg width="1920" height="1080" style={full}>
      {[-1,1].map(i=><g key={i} stroke="white" opacity=".82">
        <path d={'M551 '+(540+230*i)+' L'+anchor+' '+(540+65*i)} fill="none" strokeDasharray="5 6" strokeWidth="2.3"/>
        <path d={'M'+anchor+' '+(540+65*i)+' l-17 0 5 '+(13*i)+'Z'} fill="white"/>
      </g>)}
    </svg>
    <InvertWord word={words[0]} x={552} y={310} limit={728} fraction={first}/>
    <InvertWord word={words[1]} x={552} y={770} limit={728} fraction={second}/>
    <InvertWord word={words[2]} x={1344} y={540} limit={772} fraction={end}/>
  </>;
}
function LinkThree({p,t}) {
  const fade=ease(range(t,0,.51)),s=strength(p);
  return <>
    <Backdrop src={p.mediaA} opacity={(1-fade)*.82} style={{filter:'blur('+(3*s)+'px)',transform:'scale('+(1.03+.13*s*fade)+')'}}/>
    <Relation p={p} t={t} words={[label(p,0),label(p,1),p.title]}/>
    <Film/>
  </>;
}
function ArcPan({p,t}) {
  const pathId='guide'+React.useId().replace(/[^\w]/g,'');
  const s=strength(p),pan=ease(range(t,.19,.825)),down=ease(range(t,.19,.52)),settle=ease(range(t,.78,.98));
  const length=Math.max(1,count(p.subtitle));
  const title=p.subtitle??'';
  const partial=Array.from(title).slice(0,Math.ceil(range(t,.365,.69)*Array.from(title).length)).join('');
  const caption=Array.from(label(p,3)),half=Math.ceil(caption.length/2);
  if(t<.14)return <>
    <Backdrop src={p.mediaA} opacity={.07}/>
    <Text size={144} y={464} max={1500} style={{textShadow:'0 0 20px white'}}>{title}</Text>
    <Text size={98} y={623} max={1250} style={{textShadow:'0 0 20px white'}}>{p.labels?.[4]??'韩国折价'}</Text>
    <Film/>
  </>;
  return <>
    <Backdrop src={p.mediaA} opacity={.08}/>
    <div style={{position:'absolute',left:-1680*pan,top:-174*down-54*settle,width:3650,height:1420,
      transformOrigin:'960px 540px',transform:'scale('+(1+.063*s*Math.sin(pan*Math.PI))+')'}}>
      <Relation p={p} words={[label(p,0),label(p,1),label(p,2)]}/>
      <svg width={3650} height={1420} style={full}>
        <defs><path id={pathId} d="M1720 506Q2350 358 2640 766"/></defs>
        <path d="M1670 540 Q2350 381 2640 785" stroke="white" strokeWidth={4} fill="none" strokeDasharray="12 15"/>
        <path d="M2640 785l-28 -15 20 -13Z" fill="white"/>
        <text fill="white" fontFamily={serif} fontWeight="bold" fontSize={Math.min(94,706/length)}>
          <textPath href={'#'+pathId} startOffset="13%">{partial}</textPath>
        </text>
        <path d={'M2640 913v'+(263*ease(range(t,.765,.98)))} strokeWidth="4" stroke="white" strokeDasharray="6 10"/>
      </svg>
      <InvertWord word={p.title} x={2640} y={875} size={119} limit={1440} appear={ease(range(t,.635,.867))}/>
      {[caption.slice(0,half),caption.slice(half)].map((row,i)=><div key={i} style={{position:'absolute',top:942+i*85,left:2670,
        color:'#fff',opacity:ease(range(t,.79+i*.085,.90+i*.085)),fontSize:Math.min(72,570/Math.max(1,row.length)),fontFamily:serif,fontWeight:700}}>{row.join('')}</div>)}
    </div>
    <Film/>
  </>;
}

function SplitConclusion({p,t}) {
  const close=ease(range(t,.01,.355)),open=ease(range(t,.386,.556)),s=strength(p);
  const cols=[[250,370,116],[415,462,82],[557,660,82],[1400,486,92],[1580,588,116]];
  return <>
    <div style={{...full,background:'linear-gradient(90deg,#030304 0 50%,#fbfbfa 50%)'}}/>
    {p.mediaA&&<Media src={p.mediaA} style={{filter:'grayscale(1)',opacity:.067}}/>}
    {cols.map(([x,y,size],i)=>{
      const word=label(p,i),fs=Math.min(size,Math.min(y-112,912-y)*2/Math.max(1,Array.from(word).length));
      const q=ease(range(t,i*.012,.29+i*.02));
      return <div key={i} style={{position:'absolute',left:blend(x,960,q),top:blend(y,540,q),fontFamily:serif,
        color:i<3?'#fff':'#060607',fontSize:fs,fontWeight:700,lineHeight:1,writingMode:'vertical-rl',whiteSpace:'nowrap',
        opacity:1-q,transform:'translate(-50%,-50%) scale('+(1-q*.85)+') rotate('+((i<3?-1:1)*q*34*s)+'deg)'}}>{word}</div>;
    })}
    <Emblem src={p.icons?.[0]} scale={1+.065*s*Math.sin(close*Math.PI)}/>
    {[0,1].map(i=><div key={i} style={{...full,opacity:open,clipPath:i?'inset(0 0 0 50%)':'inset(0 50% 0 0)'}}>
      <div style={{...full,transform:'scale('+(1-(1-open)*.11*s)+')'}}>
        <Text size={239} max={1500} weight={800} color={i?'#080809':'#f9f8f4'}>{p.title}</Text>
      </div>
    </div>)}
    <Film/>
  </>;
}

export const graphics={
  D16:TurnCorners,D21:SearchCut,D23:CompareBars,D28:ThreeMarks,
  D29:NewsHighlight,D31:LinkThree,D32:ArcPan,D34:SplitConclusion,
};
