import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {TitleLetters} from './TitleLetters';

export const openingDefaults={
  title:'Bohemian Rhapsody', color:'#fa0006', seconds:85/30,
  riseSeconds:0.4, delaySeconds:0.1, top:0.145, widthRatio:0.936,
  capHeight:0.37, tracking:16, bottomOpacity:0.32, safe:false,
  background:'stage.png', mask:'singer-mask.png', foreground:'',
};

const fit=(v,min,max)=>Math.max(min,Math.min(max,v));

// A standalone transparent layer. Place it between the clean plate and cutout.
// The timing curve is in seconds, so the same motion works in other frame rates.
export function RisingTitle(props) {
  const p={...openingDefaults,...props};
  const {width,height,fps}=useVideoConfig();
  const time=useCurrentFrame()/fps;
  if(time>=p.seconds||time<Math.min(p.delaySeconds,p.seconds*.75)||!p.title.trim())return null;
  const portrait=height>width;
  const safe=portrait||p.safe;
  const maxWidth=portrait ? .69 : safe ? .835 : .985;
  const w=width*Math.min(p.widthRatio,maxWidth);
  const startX=width*(portrait ? .45 : .5)-w/2;
  const bottom=height*(portrait ? .645 : .77);
  const cap=Math.min(height*p.capHeight, w/(Math.max(5,p.title.trim().length)*.186),
    height*(portrait ? .37 : .51));
  const h=cap*510/400;
  const top=fit(p.top*height,(portrait ? .16 : safe ? .105 : .02)*height,bottom-h-4);
  // A fixed lower crop hides the entering letters. The red gradient travels with them.
  const start=Math.min(p.delaySeconds,p.seconds*.75);
  const rise=Math.min(p.riseSeconds,(p.seconds-start)*.9);
  const elapsed=fit((time-start)/rise,0,1);
  const y=interpolate(elapsed,[0,1,2,3,4,5,6,7,8,9,10,11,12].map(v=>v/12),
    [832,735,640,557,480,410,346,291,245,207,180,163,156].map(v=>top+(bottom-top)*(v-156)/676));
  const gradient='linear-gradient(to bottom,#000 0%,#000 44%,rgba(0,0,0,.87) 60%,rgba(0,0,0,'+p.bottomOpacity+') 100%)';
  return <AbsoluteFill style={{overflow:'hidden',height:bottom}}>
    <div style={{position:'absolute',left:startX,top:y,width:w,height:h,color:p.color,
      filter:'drop-shadow(0 2px 2px rgba(64,0,0,.15))',maskImage:gradient,WebkitMaskImage:gradient}}>
      <TitleLetters text={p.title} spacing={p.tracking}/>
    </div>
  </AbsoluteFill>;
}

function Layer({file,alpha=false}) {
  const src=staticFile(file);
  const style={width:'100%',height:'100%',objectFit:'cover',display:'block'};
  return /\.(mov|mp4|webm|m4v)$/i.test(file)
    ? <OffthreadVideo src={src} style={style} muted transparent={alpha}/>
    : <Img src={src} style={style}/>;
}

export function OpeningTitle(props) {
  const p={...openingDefaults,...props};
  // Still masks use luminance (white = foreground). Video cutouts carry real alpha.
  const mask=p.mask&&p.background&&!p.foreground ? staticFile(p.mask) : null;
  return <AbsoluteFill>
    {p.background&&<AbsoluteFill><Layer file={p.background}/></AbsoluteFill>}
    <RisingTitle {...p}/>
    {mask&&<>
      <Img src={mask} style={{position:'absolute',opacity:0,width:1,height:1}}/>
      <AbsoluteFill style={{maskImage:'url("'+mask+'")',maskMode:'luminance',
        maskPosition:'center',maskSize:'cover',maskRepeat:'no-repeat'}}>
        <Layer file={p.background}/>
      </AbsoluteFill>
    </>}
    {p.foreground&&<AbsoluteFill><Layer file={p.foreground} alpha/></AbsoluteFill>}
  </AbsoluteFill>;
}
