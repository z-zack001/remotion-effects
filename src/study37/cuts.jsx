import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Media, Text, Film, ease, range, sans, clamp} from './shared';

const zoom=(v,origin='center')=>({transform:'scale('+v+')',transformOrigin:origin});
const fade=(t,a,b)=>ease(range(t,a,b));
function Caption({p}){
  if(!p.title)return null;
  return <Text y={859} max={1480} font={sans} weight={700} size={56} color={p.accent}
    style={{fontStyle:'italic',textShadow:'1px 4px 4px #000,0 0 15px #0009',WebkitTextStroke:'5px #111',paintOrder:'stroke fill'}}>{p.title}</Text>;
}
function Eye({p,t}){
  // Locate the centre of the pupil in the cropped plate before growing the aperture.
  const q=range(t,.265,.742), enter=q*q, reveal=fade(t,.349,.712);
  const anchor=(100*p.focusX)+'% '+(100*p.focusY)+'%';
  const rx=1+reveal*136,ry=1+reveal*95;
  const mask='radial-gradient(ellipse '+rx+'% '+ry+'% at '+anchor+',#000 0%, #000 59%, transparent 82%)';
  return <>
    {q<1&&<Media src={p.mediaA} style={{...zoom(1+t*.25*p.strength+enter*3.15*p.strength,anchor),filter:'blur('+enter*6+'px)'}}/>}
    {reveal>0&&<AbsoluteFill style={{maskImage:q<1?mask:undefined,opacity:fade(t,.35,.435)}}>
      <Media src={p.mediaB} style={zoom(1.085-.085*reveal+.053*range(t,.7,1))}/>
    </AbsoluteFill>}
  </>;
}
function Fringe({src,k,scale=1}){
  // Two complementary, additive colour separations diverge during a whip.
  const id='channels'+React.useId().replace(/\W/g,'');
  return <AbsoluteFill style={{...zoom(scale),background:'black',filter:'blur('+Math.abs(k)*.32+'px)'}}>
    {Math.abs(k)<.12?<Media src={src}/>:<>
      <svg width="0" height="0" style={{position:'absolute'}}><defs>{[0,1].map(i=>
        <filter key={i} id={id+i} colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values={i?'0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0':'1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0'}/>
        </filter>)}</defs></svg>
      {[0,1].map(i=><Media key={i} src={src} style={{filter:'url(#'+id+i+')',mixBlendMode:'screen',transform:'translateX('+(i?-k:k)+'px)'}}/>)}
    </>}
  </AbsoluteFill>;
}
function Aberration({p,t}){
  const m=fade(t,.356,.538)*(1-fade(t,.54,.728));
  return <AbsoluteFill style={{filter:'brightness('+(1-m*.72)+')'}}>
    <Fringe src={t<24/44?p.mediaA:p.mediaB} scale={1+.26*m*p.strength+.04*t} k={m*22*p.strength}/>
  </AbsoluteFill>;
}
function Triptych({p,t}){
  if(t<11/51)return <Media src={p.foreground} style={zoom(1.02+.03*t)}/>;
  if(t>=26/51)return <Media src={p.mediaD} style={zoom(1.01+.091*t*p.strength)}/>;
  return [p.mediaA,p.mediaB,p.mediaC].map((src,i)=>{
    const q=range(t,.212,.51);
    return <div key={i} style={{position:'absolute',left:i*640,width:640,top:0,height:1080,overflow:'hidden'}}>
      <Media src={src} style={zoom(1+p.strength*(.04+.07*(i===1?1-q:q)))}/>
    </div>
  });
}
function Burn({q,warm=true,x=45,y=56}){
  return q<=0?null:<AbsoluteFill style={{mixBlendMode:'screen',opacity:clamp(q),
    background:'radial-gradient(ellipse '+(24+105*q)+'% '+(21+51*q)+'% at '+x+'% '+y+'%,white 0%, '+(warm?'#fff9dd 38%,#ffad42a0 64%,#ff703030':'#fcfffe 31%,#c4e5f8b0 60%,#f4ebff30')+' 78%,transparent)'}}/>;
}
function Flash({p,t}){
  const f=t*43, v=fade(f,16,20)*(1-fade(f,20,23));
  return <>
    <Media src={f<19?p.mediaA:p.mediaB} style={{...zoom(1+.033*t+.07*v*p.strength),filter:'saturate(.6)'}}/>
    <Burn q={v*p.strength} x={56} y={50}/>
  </>;
}
function Leaks({p,t}){
  const f=48*t, middle=f>=17&&f<32;
  const split=middle?1:6+2*Math.sin(f*.85);
  return <>
    <Fringe src={f<17?p.mediaA:middle?p.mediaB:p.mediaC} k={split*p.strength} scale={1.035+.041*t}/>
    {middle&&<AbsoluteFill style={{background:'#e9e7dd66'}}/>}
    {[15,31].map(start=><div key={start} style={{position:'absolute',left:-500+range(f,start,start+6)*2370,
      top:0,height:'100%',width:540,opacity:Math.sin(range(f,start,start+6)*Math.PI)*p.strength,
      background:'linear-gradient(90deg,transparent,#84dffc88 40%,#ffebd5 48%,#fb805944,transparent)',mixBlendMode:'screen'}}/>)}
    <Film/>
  </>;
}
function Archive({src,t,mono,pan}){
  return <>
    <Media src={src} style={{...zoom(1.025+t*.07,pan||'center'),filter:mono?'grayscale(1) brightness(.86) contrast(1.07)':'saturate(.81)'}}/>
    {mono&&<Film/>}
  </>;
}
function Era({p,t}){
  const f=t*61;
  return <Archive src={f<15?p.mediaA:f<38?p.mediaB:p.mediaC} mono={f<15} t={(t+(f>=38?4:0))*p.strength}/>;
}
const Window=({src,q,fx=false})=><div style={{position:'absolute',left:240,top:0,width:1440,height:1080,overflow:'hidden'}}>
  <Media src={src} style={{...zoom(1+.05*q),filter:'saturate(.84) contrast(1.07)'}}/>
  {fx&&<svg width="1440" height="1080" style={{position:'absolute'}} viewBox="0 0 1440 1080">
    <path d="M-10 838l97 -31 40 13 90 -48 44 6 25 -21 45 20 100 -80 30 50 40 -9 66 -93 32 37 42 -20 30 20 30 -51 30 -8 54 -52 40 10 33 -42 50 36 42 -20 35 -62 62 -98 40 30 36 0 44 -30 33 8 37 -72 30 10 38 -51 39 30 60 -81 113 -54" stroke="#df474d" opacity=".85" strokeWidth="5" fill="none"/>
  </svg>}
  <AbsoluteFill style={{background:'repeating-linear-gradient(0deg,#0002 0 2px,transparent 2px 5px)',boxShadow:'inset 0 0 75px #0008'}}/><Film/>
</div>;
function Sweep({p,t}){
  const f=t*55,q=range(f,12,24),pulse=Math.sin(Math.PI*q);
  return <>
    {f<17?<Archive src={p.mediaA} mono t={t}/>:<Window src={p.mediaB} q={t}/>}
    {pulse>0&&<AbsoluteFill style={{mixBlendMode:'screen',opacity:clamp(pulse*1.38*p.strength),background:'#aaccff40'}}>
      {[0,1,2].map((i)=><div key={i} style={{position:'absolute',top:0,height:'100%',left:(1-q)*3000-800+i*270-400,width:i===1?1070:240,
        background:'linear-gradient(90deg,transparent,#c4e3ff70,#fff 37%,#fff 67%,transparent)',filter:'blur(14px)'}}/>)}
    </AbsoluteFill>}
  </>;
}
function Return({p,t}){
  const f=t*45,q=fade(f,16,24)*(1-fade(f,26,31));
  return <>
    {f<22?<Window src={p.mediaA} q={t} fx/>:<Media src={p.mediaB} style={zoom(1+.05*(1-t))}/>}
    <Burn q={q*p.strength} warm={false} x={94} y={56}/>
    <div style={{position:'absolute',inset:0,opacity:q*.58,background:'linear-gradient(90deg,#e9f6ff44,white)'}}/>
  </>;
}
function Jump({p,t}){
  const f=t*38,scale=f<15?1+.007*t:1+.19+.132*fade(f,15,41);
  return <Media src={p.mediaA} style={zoom(1+(scale-1)*p.strength,p.focusX*100+'% '+p.focusY*100+'%')}/>;
}
function Skyline({p,t}){
  const f=t*63,src=f<11?p.mediaA:f<21?p.mediaB:f<31?p.mediaC:f<41?p.mediaD:p.mediaB;
  return <Archive src={src} mono={f<11} t={f<41?(f%10)/15*p.strength:.17+t*.73*p.strength} pan={f<30?'25% 45%':'72% 55%'}/>;
}
function Rewind({p,t}){
  const f=t*71,src=f<10?p.foreground:f<16?p.mediaA:f<31?p.mediaB:f<41?p.mediaC:p.mediaD;
  return <Archive src={src} mono={f>=41} t={t*p.strength} pan="65% 60%"/>;
}
const shots={D01:Eye,D02:Aberration,D03:Triptych,D07:Flash,D08:Leaks,D13:Era,D17:Sweep,D18:Return,D19:Jump,D30:Skyline,D35:Rewind};
export const cuts=Object.fromEntries(Object.entries(shots).map(([id,Shot])=>[id,({p,t})=><><Shot p={p} t={t}/><Caption p={p}/></>]));
