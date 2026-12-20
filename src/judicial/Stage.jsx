import React, {useId} from 'react';
import {Figure, Media, serif, sans, mix} from './shared';

// Geometry is authored on a 480 x 270 reference canvas, then rendered as vector art at 4x.
const abs={position:'absolute'};
const box=(left,top,width,height)=>({...abs,left,top,width,height});
const full=box(0,0,480,270);
const range=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
const sat=x=>Math.min(1,Math.max(0,x));
const ramp=(t,a,b)=>sat((t-a)/(b-a));
const go=(t,a,b)=>{const x=ramp(t,a,b);return x*x*(3-2*x)};
const noise=i=>{const z=Math.sin(789*i+77)*875.212;return z-Math.floor(z)};
const chars=(s='')=>Array.from(s);
const useSvgId=()=> 's'+useId().replace(/[^a-z\d]/gi,'');
const jag=(phase=0)=>'polygon('+[...range(110,i=>i/109*100+'% '+(noise(i+phase)*1.9+1.1*Math.sin(i*.41)+1.2)+'%'),...range(110,i=>(109-i)/109*100+'% '+(98-noise(i*19+phase)*1.7+Math.sin(i*.31))+'%')].join(',')+')';
const feather=jag();
function Center({x,y,w,size,text,style}){
 return <div style={{...box(x-w/2,y,w,'auto'),fontSize:Math.min(size,w/Math.max(chars(text).length,1)),lineHeight:1.24,textAlign:'center',fontWeight:800,whiteSpace:'nowrap',...style}}>{text}</div>
}
function Person({x,y,h,kind='man',src,style}){
 return <Figure kind={kind} src={src} style={{...box(x-h*.21,y-h,h*.42,h),...style}}/>
}
function Link({d,label='',u=1,size=10,lift=-4,reverse=false,dash=true,color='#fff',weight=850}){
 const id=useSvgId();
 return <svg viewBox="0 0 480 270" style={{...full,overflow:'visible',opacity:sat(u*6)}}>
  <defs>
   <path id={id} d={d}/>
   <mask id={id+'trail'} maskUnits="userSpaceOnUse" x="0" y="0" width="480" height="270">
    <path d={d} pathLength="1" fill="none" stroke="white" strokeWidth="3" strokeDasharray="1 1" strokeDashoffset={reverse?u-1:1-u}/>
   </mask>
  </defs>
  {dash&&<><use href={'#'+id} fill="none" stroke="#f9f5e9" strokeWidth=".8" strokeDasharray="1.8 1.7" opacity=".85" mask={"url(#"+id+"trail)"}/><circle r="1.8" fill="#eddca1" opacity={sat(u*4)} style={{offsetPath:'path("'+d+'")',offsetDistance:(reverse?100-u*100:u*100)+'%'}}/></>}
  <text textAnchor="middle" dy={lift} fontFamily={sans} fill={color} stroke="#121214" strokeWidth={size*.21} strokeLinejoin="round" paintOrder="stroke" fontSize={size} fontWeight={weight} opacity={go(u,.38,.96)}><textPath href={'#'+id} startOffset="50%">{label}</textPath></text>
 </svg>
}

// The rim joins two independently expanding paths. Alternate paper facets remain visible
// until the aperture catches up to the outside edge.
function Rip({v,wide=false,children}){
 const k=go(v,0,.92),a=go(v,.14,1);
 const N=116;
 const points=range(N,i=>{
  const th=2*Math.PI*i/N,c=Math.cos(th),s=Math.sin(th),pow=x=>Math.sign(x)*Math.pow(Math.abs(x),mix(.86,.28,k));
  const wav=(Math.sin(th*6+v*3)+.6*Math.cos(th*9+v*1.8))*(1-k)+.2*Math.sin(9*th);
  const j=noise(i)*2-1;
  const x=wide?215:240,y=wide?142:119;
  const rx=mix(86,wide?234:214,k),ry=mix(49,wide?132:103,k);
  const xy=(outer=false)=>{
   const r=outer?1:a;
   const xx=x+pow(c)*r*(rx+wav*8+j*2-(outer?0:4));
   const yy=y+pow(s)*r*(ry+wav*8+j*2-(outer?0:3))+(wide&&s<0?(26-Math.abs(xx-x)*.12)*k:0);
   return [xx,yy];
  };
  return [xy(true),xy(false)];
 });
 const hole='polygon('+points.map(q=>q[1].map(x=>x+'px').join(' ')).join(',')+')';
 return <div style={full}>
  <svg viewBox="0 0 480 270" style={full}>
   <polygon fill="#e7e3e3" points={points.map(p=>p[0].join(',')).join(' ')}/>
   {points.map(([out,inside],i)=>{
    const [next,inn]=points[(i+1)%N],val=Math.floor(204+Math.sin(i*.56+v)*26+noise(i)*18);
    const shade=v=>'rgb('+v+','+(v-3)+','+(v+3)+')';
    return <g key={i}><path d={'M'+out+'L'+next+' '+inside+'Z'} fill={shade(val)}/><path d={'M'+next+'L'+inn+' '+inside+'Z'} fill={shade(val-24*noise(i*2))}/></g>
   })}
  </svg>
  {a>0&&<div style={{...full,clipPath:hole}}>{children}</div>}
 </div>
}
function Audience({warm=false,amount=1}){
 const id=useSvgId();
 return <svg style={{...full,transform:'translateY('+(1-amount)*75+'px)'}} viewBox="0 0 480 270">
  <defs>
   <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop stopColor={warm?'#ab604b':'#797471'}/><stop offset=".12" stopColor={warm?'#411a16':'#201f22'}/><stop offset=".57" stopColor="#100d0e"/><stop offset="1" stopColor="#050508"/></linearGradient>
   <g id={id+'s'}><rect width="49" height="33" x="-24.5" rx="9" fill={'url(#'+id+')'} stroke="#08070b" strokeWidth="1.3"/><path d="M-19 4Q-5 0 13 3" fill="none" stroke="#fff8" strokeWidth=".7"/></g>
  </defs>
  {range(4,j=><g key={j}>{range(17,i=>{let x=240+(i-8+(j%2)*.5)*(34+j*9),y=209+j*16+7*noise(i+j)+3*Math.cos(i*1.8);return <g key={i} transform={'translate('+x+' '+y+') scale('+(.72+j*.16)+')'}>{noise(i*3+j)>.54&&<><ellipse cy="-5" rx="8" ry="11" fill={warm?'#281c1b':'#17161b'} stroke="#b9967733"/><ellipse cy="1" rx="17" ry="6" fill="#141419"/></>}<use href={'#'+id+'s'}/></g>})}</g>)}
 </svg>
}
function Papers({x,y,scale=1}){
 return <div style={{...box(x,y,30,26),transform:'scale('+scale+')'}}>{[-1,1].map(j=><div key={j} style={{...box(7*j,0,21,27),transform:'rotate('+j*13+'deg)',background:'linear-gradient(33deg,#5b0716,#ac2536)',border:'1px solid #630d17',boxShadow:'1px 2px 4px #0006'}}><div style={{...box(6,6,8,8),borderRadius:9,border:'.7px double #ecb073'}}/><div style={{...box(5,18,10,1),background:'#d29566'}}/></div>)}</div>
}
function Seal({x,y,s=1}){
 return <div style={{...box(x-20,y-20,40,40),transform:'scale('+s+')'}}>
  <svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" stroke="#cbc5ba" strokeWidth=".8" fill="#16171b"/>
  <circle cx="20" cy="20" r="15" stroke="#635f60" fill="#2a292d"/>
  <path d="M19 11c6-5 12 0 10 7s-9 7-9 3c-9 6-1 12 5 8 7-5 5 2-2 3C13 34 9 27 13 22c3-4 7-3 6-6s-2-3 0-5" fill="#aaa39d" stroke="#f3eae3" strokeWidth=".8"/>
  <path d="M20 21q9 4 0 7M17 23q-3-9-9 0" stroke="#fcf2e6" strokeWidth="1.3" fill="none"/></svg>
 </div>
}
function Cinema({t,id,p}){
 const opening=id===1;
 const v=opening?go(t,.04,.84):1,k=opening?0:t;
 return <>
  <Rip v={v}><div style={{...full,background:'radial-gradient(ellipse at 68% 48%,#4d4949,#252327 60%,#151517)'}}><div style={{...full,background:'repeating-linear-gradient(0deg,#eee1 0 .32px,transparent .5px 3px)',opacity:.22}}/></div></Rip>
  <div style={{...full,opacity:opening?go(t,.44,.88):1,filter:'grayscale('+go(k,0,.23)+')',transform:'translateX('+(-33*go(k,0,.23))+'px)'}}><Person x={111} y={203} h={130} kind="other" src={opening?p.media2:undefined}/><Papers x={112} y={117}/></div>
  <Person x={154} y={203} h={143} src={p.media} style={{opacity:opening?go(t,.15,.48):1}}/>
  {!opening&&<>
   <Link d="M82 93Q114 68 149 92" label={p.labels[0]} u={go(k,.05,.25)}/>
   <Link d="M169 92Q244 29 316 94" label={p.title} u={go(k,.17,.50)}/>
   <Person x={329} y={204} h={137} src={p.media2} kind="woman" style={{opacity:go(k,.35,.53),transform:'translateY('+(1-go(k,.3,.55))*20+'px)'}}/>
   <Link d="M344 114Q370 150 401 109" label={p.labels[1]} lift={12} u={go(k,.59,.86)}/>
   <Seal x={413} y={99} s={go(k,.62,.86)*1.15}/>
  </>}
  <Audience amount={opening?go(t,.15,.54):1}/>
 </>
}
function Hall(){
 return <div style={{...full,background:'linear-gradient(#5a514c,#3b3634)'}}>
  <div style={{...box(0,0,480,150),clipPath:'polygon(0 0,100% 0,100% 58%,65% 100%,35% 100%,0 56%)',background:'linear-gradient(176deg,#292828,#ada8a3)'}}>
   {range(8,i=><div key={i} style={{...box(-180+i*110,0,6,154),background:'#f3eee3',boxShadow:'0 0 10px #ffffee',transformOrigin:'50% 0',transform:'skewX('+(4-i)*-16+'deg)'}}/>)}
  </div>
  {range(12,i=><div key={i} style={{...box(i*41,112+18*Math.sin(i/11*Math.PI),42,91),background:'linear-gradient(140deg,#2b2b2b 0 28%,#6e6965 28% 56%,#393533 57% 69%,#807670 70%)',border:'1px solid #342f2f'}}/>)}
  <div style={{...box(0,183,480,87),background:'linear-gradient(108deg,#342f2c,#817975,#322d2b)',boxShadow:'inset 0 8px 9px #0007'}}/>
 </div>
}
function Spotlight({p,id,t}){
 const scene=id===3,enter=scene?go(t,0,.29):1;
 const change=scene?go(t,.53,.76):1;
 const leave=scene?0:go(t,.08,.44);
 const cx=mix(162,316,change),cy=mix(109,133,change);
 return <>
  {scene&&<div style={{...full,opacity:1-go(t,0,.2)}}><Cinema t={1} id={2} p={{...p,title:'',labels:[]}}/></div>}
  <div style={{...full,transform:'translateY('+(1-enter+leave)*257+'px)'}}>
   <div style={{...full,background:'#e3dfd9',clipPath:'polygon(0 15%,55% 26%,100% 14%,100% 100%,0 100%)'}}/>
   <div style={{...full,clipPath:'polygon(0 17%,55% 27%,100% 16%,100% 100%,0 100%)'}}><Hall/></div>
  </div>
  <div style={{...full,opacity:enter*(1-leave)}}>
   <div style={{...box(cx-56,cy-56,112,112),background:'#e3d68e',borderRadius:'50%',boxShadow:'0 0 9px #efd67625'}}/>
   <Person x={139} y={206} h={116} kind="other"/><Papers x={130} y={134}/>
  </div>
  <Person x={mix(176,102,leave)} y={mix(206,186,leave)} h={mix(141,127,leave)} src={p.media}/>
  <Person kind="woman" x={mix(312,376,leave)} y={mix(206,190,leave)} h={mix(140,131,leave)} src={p.media2}/>
  {scene&&<><Link d="M88 115Q125 42 191 57" label={p.title} dash={false} size={20} u={go(t,.18,.34)*(1-change)}/><Link d="M254 90Q306 29 366 76" label={p.labels[0]} dash={false} size={20} u={change}/></>}
 </>
}
function Desk({x,y,w,tilt=0}){
 return <div style={{...box(x,y,w,43),transform:'perspective(300px) rotateY('+tilt+'deg) skewY('+tilt*.2+'deg)',background:'linear-gradient(90deg,#4b1b13,#763829,#421710)',border:'2px solid #38150f',boxShadow:'0 5px 7px #0007',display:'flex',padding:'4px 3px',gap:4}}>
  <div style={{...box(-4,-5,w+4,6),background:'linear-gradient(#b36b4e,#34130e)',boxShadow:'0 -1px #c6886d'}}/>
  {range(3,i=><div key={i} style={{flex:1,border:'2px ridge #813b27',boxShadow:'inset 0 0 5px #3113'}}/>)}
 </div>
}
function Cash({x,y,s=1}){
 return <div style={{...box(x,y,42,25),transform:'scale('+s+') rotate(-34deg) skewX(5deg)'}}>
  {range(6,i=><div key={i} style={{...box(0,10-i*2,42,25),border:'1px solid #b84455',background:i===5?'#fac3b8':'linear-gradient(90deg,#ec777a,#ffdcbd,#e85368)'}}><div style={{...box(12,3,16,16),borderRadius:20,border:'3px double #d86171'}}/><div style={{...box(28,0,5,23),background:'#ffefe0'}}/></div>)}
 </div>
}
function Claim({k,x,y,s,title}){
 const r=go(k,0,.53),text=go(k,.19,.69),money=go(k,.44,.94),half=Math.max(1,Math.floor(chars(title).length/2));
 return <div style={{...box(x,y,66,116),transformOrigin:'center 70%',transform:'perspective(220px) rotateY('+mix(85,25,r)+'deg) scale('+s*(.58+.42*r)+')',opacity:r,borderRadius:7,border:'1px solid #dfc799',background:'linear-gradient(170deg,#080708aa,#2b1e10 50%,#93621c)',color:'#ffe1a6',boxShadow:'inset 0 -4px 15px #ffcd701b'}}>
  <Center text={chars(title).slice(0,half).join('')} x={33} y={10} w={59} size={14} style={{opacity:text,fontFamily:serif}}/>
  <Center text={chars(title).slice(half).join('')} x={33} y={28} w={59} size={14} style={{opacity:text,fontFamily:serif}}/>
  <Cash x={11} y={63} s={money}/>
 </div>
}
function Court({p,id,t}){
 const scene=id===4,incoming=scene?t:1;
 const floor=go(incoming,.28,.68),side=go(incoming,.06,.52),bench=go(incoming,.04,.34);
 return <>
  {scene&&<Spotlight id={4} p={p} t={Math.min(t,.44)}/>}
  <div style={{...full,transform:'translateY('+(1-floor)*160+'px)'}}>
   <div style={{...box(-6,106,492,177),background:'#bcb7ae',clipPath:'polygon(0 37%,50% 0,100% 37%,100% 100%,0 100%)'}}/>
   <div style={{...box(-6,110,492,177),background:'repeating-conic-gradient(from 201deg at 50% 0%,#fff1 0 .25deg,transparent .5deg 29deg),radial-gradient(ellipse at 50% 16%,#ccc6ba,#4b494a 43%,#181519 68%)',clipPath:'polygon(0 37%,50% 0,100% 37%,100% 100%,0 100%)'}}/>
  </div>
  <div style={{...box(188,43,104,89),borderRadius:'15px 15px 0 0',background:'repeating-linear-gradient(90deg,#832f2355,#fff3 4px,transparent 10px),linear-gradient(90deg,#877163,#f7e8d2,#907b6b)',border:'1px solid #e3d8be',opacity:floor}}>
   <div style={{...box(43,9,18,18),borderRadius:20,border:'2px solid #cab278',background:p.accent,boxShadow:'0 1px 4px #3227'}}/>
  </div>
  <div style={{...full,opacity:bench,transform:'scale('+(.81+.19*bench)+')'}}>
   {range(3,i=><div key={i} style={{...box(204+i*27,80-(i%2)*5,19,31),borderRadius:5,background:'#44241f',border:'3px ridge #93604b'}}/>)}
   <Desk x={183} y={106} w={114}/>
  </div>
  {!scene&&<>
   <Claim x={300} y={31} s={.84} k={id===5?t/.45:1} title={p.title}/>
   <Claim x={373} y={29} s={.98} k={id===5?(t-.38)/.48:1} title={p.labels[0]}/>
   <Person x={102} y={186} h={127} src={p.media}/><Person x={365} y={190} h={131} kind="woman" src={p.media2}/>
  </>}
  <Desk x={mix(-142,48,side)} y={149} w={120} tilt={-26}/><Desk x={mix(487,312,side)} y={149} w={120} tilt={26}/>
  <Audience warm amount={go(incoming,.48,.78)}/>
 </>
}

// Individual document rows are editable; the marker is isolated from the type.
function Testimony({lines,step=0,base=0,light=false,conceal=false,title,overlay=false}){
 const rows=lines.length?lines:[''];
 const ink=light?'#201c19':'#d9d3ca';
 return <div style={{...box(0,0,'100%','100%'),fontFamily:serif,color:ink}}>
  {title&&<Center x={190} y={-20} size={9} w={310} text={title} style={{opacity:.78}}/>}
  {range(24,i=>{
   const txt=rows[(i+base)%rows.length],k=i-7;
   const [left,right]=[[.49,.98],[.17,.89],[.27,.99],[.03,.45]][k]||[0,0];
   const width=(right-left)*ramp(step,k,k+1);
   return <div key={i} style={{...box(0,i*14.6,'100%',14),display:'flex',alignItems:'center'}}>
    {width>0&&<div style={{...box(left*100+'%',1,width*100+'%',12),background:'#f1bf21',opacity:.5,transform:'skewX(-5deg)'}}/>}
    {!overlay&&<svg style={{...box(0,0,'100%',14),overflow:'visible'}} viewBox="0 0 310 14" preserveAspectRatio="none">
     <text x={0} y={10.5} fontSize={8.1} textLength={Math.min(307,chars(txt).length*13)} lengthAdjust="spacing" fill={i===13||i===14?'#d5ba54':ink} opacity=".9">{txt}</text>
     {(i===2||i===6||conceal&&i>=7&&i<13)&&<rect x={15+i%3*43} y={3} width={i===2?133:34} height={8} fill={light?'#141213':'#f2f0ed'}/>}
    </svg>}
   </div>
  })}
 </div>
}
function DocumentPage({p,first,src,step=0,base=0,conceal=false}){
 return <div style={{...box(0,0,'100%',355)}}>
  {src&&<Media src={src}/>}
  <Testimony lines={p.labels.slice(first)} {...{step,base,conceal}} overlay={!!src}/>
 </div>
}
function Diagram({p,id,t}){
 const outgoing=id===10&&t<.28;
 const idx=outgoing?9:id;
 const cap=outgoing?p.labels[0]:p.title;
 const labels=id===10?p.labels.slice(1):p.labels;
 const first=idx===7?go(t,0,.28):idx===10?go(t,.63,.89):1;
 const mid=idx===7?go(t,.23,.47):idx===10?0:idx===11?go(t,0,.34):1;
 const tail=idx===7?go(t,.53,.92):idx===11?go(t,.43,.94):idx===10?0:1;
 const icon=idx===11?0:idx===12?go(t,.22,.48):tail;
 const money=idx===9?go(t,.06,.49):idx===12?go(t,.62,.88):0;
 const pane=idx===6?go(t,.62,.91):idx===10?go(t,.29,.61):1;
 const exit=outgoing?go(t,0,.27):0;
 const x=idx===10?7*(1-pane):0;
 return <div style={{...full,transform:'translateX('+(x+exit*143)+'px)',opacity:pane*(1-exit)}}>
  <div style={{...box(314,42,123,168),border:'1px solid #ede8d437',borderRadius:4,background:'linear-gradient(119deg,#f9efda08,transparent 32%)',boxShadow:'0 3px 24px #0003'}}/>
  <div style={{...box(417,47,9,9),borderRadius:9,background:p.accent}}/>
  <Center x={376} y={49} size={11} text={cap} w={98} style={{fontFamily:serif,letterSpacing:'.04em',transform:'translateY('+(1-pane)*7+'px)'}}/>
  {idx!==6&&<>
   <div style={{...full,opacity:first}}>
    <Person x={331} y={124} h={43} kind="other"/><Person x={344} y={124} h={47} src={p.media2}/>
    <Link d="M319 87Q336 64 359 83" label={labels[0]} u={first} dash={false} size={7}/>
   </div>
   <div style={{...full,opacity:mid}}>
    <Link d="M351 96Q369 73 396 102" label={labels[1]} u={mid} size={7}/>
    <Link d="M392 108Q405 94 426 113" label={labels[2]} u={mid} dash={false} size={7}/>
    <Person x={408} y={158} h={45} kind="woman"/>
   </div>
   <Link d="M360 153Q382 188 405 153" label={idx===11?'':labels[3]} u={tail} size={6.6} lift={8} reverse/>
   {idx===12?<div style={{...box(336,142,21,29),background:'repeating-linear-gradient(#faf9f4 0 3px,#aaa 3.3px,#faf9f4 3.6px)',transform:'rotate(4deg) scale('+icon+')'}}/>:<Seal x={342} y={154} s={icon*.8}/>}
   {money>0&&<><Link d="M345 173Q352 198 386 189" label={labels[4]} size={6.1} lift={7} u={money}/><div style={{filter:'grayscale(1)'}}><Cash x={384} y={170} s={money*.6}/></div></>}
  </>}
 </div>
}
function Evidence({p,id,t}){
 const first=id===6?0:id===10?6:5;
 const reveal=id===6?go(t,.26,.69):1;
 const bump=id===6?go(t,.42,.92):1;
 const flip=id===8||id===12;
 const page=flip?go(t,.16,.49):1;
 const current=id===7?go(t,.03,.95)*4:id===8?go(t,.51,.83):id===11?1+go(t,.05,.82)*2.4:id===12?go(t,.47,.91)*2:id===6?0:1;
 return <>
  {id===6&&<div style={{...full,opacity:1-go(t,.03,.29)}}><Court id={5} t={1} p={{...p,title:'',labels:[],media:'',media2:''}}/></div>}
  <div style={{...box(2,0,298,221),overflow:'hidden',maskImage:'linear-gradient(transparent,#000 7%,#000 90%,transparent)',opacity:reveal,transform:'perspective(830px) rotateY('+mix(19,-13,bump)+'deg) rotate('+mix(6,.2,bump)+'deg) scale('+mix(.75,1,bump)+')'}}>
   {flip&&<div style={{...box(0,-27-(id===8?go(t,0,.12):page)*370,298,355)}}><DocumentPage first={first} p={p} src={p.media} step={id===8?4:3} base={id===8?0:5}/></div>}
   <div style={{...box(0,-21+(1-page)*(id===12?370:252)+(1-reveal)*244-7*bump,298,355)}}><DocumentPage first={first} p={p} src={p.media} step={current} base={id===12?9:id>=8?5:0} conceal={id===12}/></div>
  </div>
  <Diagram {...{id,t,p}}/>
 </>
}
function Sheet({t,p}){
 const k=go(t,.12,.62),opacity=1-go(t,.79,.992);
 return <div style={{...box(54,mix(280,34,k),372,399),background:'#faf9f6',boxShadow:'0 3px 22px #0009',fontFamily:serif,color:'#27231e',opacity}}>
  <Media src={p.media}>
   <Center x={186} y={41} size={11} text={p.title} w={310}/>
   {p.labels.slice(0,4).map((l,i)=><div key={i} style={{...box(35,70+i*15,300,13),fontSize:7,display:'flex',alignItems:'center',gap:9}}>
    <b style={{display:'inline-block',width:56,letterSpacing:1.1}}>{l}</b>
    {i<2?<div style={{background:'#171614',width:103-i*19,height:7}}/>:p.labels[i+2]}
   </div>)}
   <div style={{...box(35,145,302,156),borderTop:'.6px dashed #95918b'}}><Testimony lines={p.labels.slice(6)} light/></div>
  </Media>
  {p.media2&&<Media src={p.media2} fit="contain" style={{...box(270,66,56,56)}}/>}
 </div>
}
function Room(){
 return <div style={{...full,background:'linear-gradient(155deg,#aa9c92,#392f2a)',filter:'saturate(.34)'}}>
  <div style={{...box(0,0,480,209),background:'radial-gradient(ellipse at 62% 5%,#ece2db,#9e8570 60%,#514334)'}}/>
  <div style={{...box(0,0,227,194),clipPath:'polygon(0 0,100% 0,100% 80%,0 100%)',background:'repeating-linear-gradient(89deg,#423a36,#8b7771 7px,#d5bfb3 12px,#6c5852 17px)',boxShadow:'inset 0 -34px 32px #312728a1'}}/>
  <div style={{...box(0,150,480,130),background:'repeating-conic-gradient(from 168deg at 45% 0,#fff1 0 .5deg,transparent .7deg 6deg),linear-gradient(205deg,#201815,#897161)',clipPath:'polygon(45% 0,100% 38%,100% 100%,0 100%,0 42%)'}}/>
  <div style={{...box(238,71,159,117),transform:'skewY(4deg)',background:'repeating-radial-gradient(ellipse at 50% 80%,#806856,#705744 3px,#654a39 3.3px,#806856 4px)',borderRadius:'60% 45% 15% 0'}}/>
  <div style={{...box(186,137,183,75),transform:'skewY(8deg) skewX(-35deg)',borderRadius:10,background:'linear-gradient(175deg,#f6eae2,#c5ad96 65%,#877566 68%,#443932)',boxShadow:'12px 16px 12px #130e0c99'}}/>
  {[0,1].map(i=><div key={i} style={{...box(252+i*62,117+i*6,62,34),borderRadius:'19% 17% 17% 14%',transform:'skewX(-12deg) rotate(7deg)',background:'radial-gradient(#eddfdb,#c5b5a7 85%,#847b74)',boxShadow:'0 4px 5px #2a211c6b'}}/>)}
  <div style={{...box(31,136,81,73),background:'linear-gradient(160deg,#221919 55%,#4a3933 56%,#180f0e 80%)',borderRadius:'14px 14px 5px 6px',boxShadow:'-5px 10px 11px #1b1714'}}/>
  <div style={{...box(405,162,70,45),background:'#231b1b',borderTop:'6px solid #69544f',transform:'skewY(-5deg)'}}/>
  <div style={{...full,background:'radial-gradient(ellipse at 50% 52%,transparent 32%,#110e0c93)'}}/>
 </div>
}
function Note({p,k=1,h=0}){
 return <div style={{...box(282,34,220,55),transformOrigin:"left top",transform:'rotate('+mix(-5,-2,k)+'deg) translateY('+(k-1)*12+'px) scale(.69)',opacity:k}}>
  <div style={{...box(0,0,220,55),clipPath:feather,background:'#f0ede7',backgroundImage:'linear-gradient(#45688218 .6px,transparent .6px),linear-gradient(90deg,#45688218 .6px,transparent .6px)',backgroundSize:'8px 8px'}}/>
  {[-1,1].map(j=><div key={j} style={{...box(87+106*j,28-22*j,46,12),background:'#ead797bd',clipPath:feather,transform:'rotate(28deg)'}}/>)}
  {[p.title,...p.labels.slice(0,2)].map((txt,i)=>{
   const size=Math.min(12.4,194/Math.max(1,chars(txt).length));
   return <div key={i} style={{...box(0,6+i*14,220,16),textAlign:'center',color:'#171617',fontFamily:'"Kaiti SC","STKaiti","KaiTi",'+serif,fontSize:size,lineHeight:1.15,fontWeight:600,transform:'skewX(-6deg) rotate('+(i-1)*1.4+'deg)'}}>
    <span style={{position:'relative',display:'inline-block'}}>{i>0&&<div style={{...box(i===1?'23%':'26%',2,(i===1?77:74)*go(h,i-1,i)+'%',14),background:'#f6dd4ac7',transform:'rotate(-1deg)',clipPath:feather}}/>}<span style={{position:'relative'}}>{txt}</span></span>
   </div>
  })}
 </div>
}
function Pair({p,t,id}){
 const intro=id===18,tear=id===19;
 const join=tear?go(t,.06,.61):intro?0:1;
 const split=id===20?go(t,.04,.38):id>20?1:0;
 const x=mix(147,218,join)-82*split,rx=mix(329,270,join);
 return <>
  {!intro&&<Rip wide v={tear?go(t,.1,.76):1}><Media src={p.background}><Room/></Media></Rip>}
  <Person x={x} y={mix(191,207,join)} h={mix(133,140,join)} src={p.media} style={{opacity:intro?go(t,.17,.38):1,transform:'translateY('+(intro?(1-go(t,.17,.38))*14:0)+'px)'}}/>
  <Person x={rx} y={mix(191,207,join)} h={mix(126,140,join)} kind="woman" src={p.media2} style={{opacity:intro?go(t,0,.16):1}}/>
  {intro&&<Link d="M161 97Q225 27 315 97" label={p.title} u={go(t,.41,.83)} size={11}/>}
  {id>=20&&<Note p={p} k={id===20?go(t,.42,.72):1} h={id===21?go(t,.06,.89)*2:0}/>}
 </>
}
function Read({p,id,t}){
 const reveal=id===22?go(t,.15,.66):1;
 const offset=id===22?go(t,.22,.91):1;
 return <>
  {id===22&&t<.07&&<Pair p={{...p,title:'',labels:[]}} id={21} t={1}/>}
  <div style={{...box(51,244-166*reveal-83*offset,378,350),opacity:reveal}}>
   <DocumentPage first={0} p={p} src={p.media} step={id===23?4*go(t,.04,.91):0}/>
   {p.media2&&<Media src={p.media2} fit="contain" style={{...box(303,10,70,62)}}/>}
   <Center x={189} y={Math.max(-18,38-(244-166*reveal-83*offset))} size={10} w={352} text={p.title} style={{fontFamily:serif,background:"#111215f2",borderBottom:"1px solid #817967",paddingBlock:4}}/>
  </div>
 </>
}

export default function Stage({id,t,p}){
 const props={p,id,t};
 return <div style={{...full,transformOrigin:'0 0',transform:'scale(4)',fontFamily:sans,color:p.ink}}>
  {id<3?<Cinema {...props}/>:id===3?<Spotlight {...props}/>:id<6?<Court {...props}/>:id<=12?<Evidence {...props}/>:id===17?<Sheet {...props}/>:id<=21?<Pair {...props}/>:<Read {...props}/>}
  {[1,4,19].includes(id)&&p.title&&<Center x={240} y={33} size={15} text={p.title} w={280} style={{textShadow:'0 2px 4px #000'}}/>}
 </div>
}
