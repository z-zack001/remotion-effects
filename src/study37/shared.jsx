import React from 'react';
import {AbsoluteFill,Img,OffthreadVideo,staticFile,useCurrentFrame,useVideoConfig,random} from 'remotion';
import '@fontsource/noto-serif-sc/chinese-simplified-900.css';
import '@fontsource/noto-serif-sc/latin-900.css';
import '@fontsource/noto-sans-sc/chinese-simplified-700.css';
import '@fontsource/noto-sans-sc/latin-700.css';

export const serif='"Noto Serif SC", "Songti SC", Georgia, serif';
export const sans='"Noto Sans SC", "PingFang SC", sans-serif';
export const clamp=(x,min=0,max=1)=>Math.min(max,Math.max(min,x));
export const ease=x=>clamp(x)**2*(3-2*clamp(x));
export const range=(t,a,b)=>clamp((t-a)/(b-a));
export const asset=src=>/^(?:https?:|data:|blob:)/i.test(src)?src:staticFile(src.replace(/^\/?(public\/)?/,''));

/** A slot can be an image or a video. Keep the time origin of the parent sequence. */
export function Media({src,fit='cover',style}) {
  if(!src) return null;
  const url=asset(src);
  const css={position:'absolute',inset:0,width:'100%',height:'100%',objectFit:fit,...style};
  return /\.(mp4|m4v|mov|webm|mkv|avi)(?:[?#]|$)/i.test(src) ?
    <OffthreadVideo src={url} muted transparent={/\.(webm|mov)(?:[?#]|$)/i.test(src)} style={css}/> :
    <Img src={url} style={css}/>;
}

export function Text({children,x=960,y=540,size=96,max=1510,color='white',weight=900,font=serif,style}) {
  if(children===null||children===undefined||children==='')return null;
  const units=Array.from(String(children)).reduce((sum,c)=>sum+(/[\u0000-\u007f]/.test(c)?(/[MW@%]/.test(c)?1:.68):1.01),0);
  const px=Math.min(size,Math.max(1,max-(parseFloat(style?.letterSpacing)||0)*String(children).length)/Math.max(.01,units));
  return <div style={{position:'absolute',left:x,top:y,transform:'translate(-50%,-50%)',width:'max-content',
    whiteSpace:'pre',fontFamily:font,fontWeight:weight,lineHeight:1.22,fontSize:px,color,...style}}>{children}</div>;
}

export function Film({opacity=1}) {
  const f=useCurrentFrame(),{fps}=useVideoConfig(),key=Math.floor(12*f/fps);
  return <AbsoluteFill style={{pointerEvents:'none',overflow:'hidden',opacity}}>
    <AbsoluteFill style={{backgroundImage:'url("'+staticFile('study37/grain.jpg')+'")',backgroundPosition:(key*71)+'px '+(key*137)+'px',opacity:.064,mixBlendMode:'screen'}}/>
    <div style={{position:'absolute',left:402+random(key)*3,top:0,width:2,height:'100%',background:'#fff',opacity:.038+random('scratch'+key)*.08}}/>
    {Array.from({length:34},(_,i)=><div key={i} style={{position:'absolute',left:random(i+key*43)*1920,top:random(i+900+key*43)*1080,
      width:random(i+200)*6+1,height:i%6?2:6,borderRadius:'50%',transform:'rotate('+i*33+'deg)',background:'white',opacity:.09+random(i)*.24}}/>)}
  </AbsoluteFill>;
}

export function SafeFrame(){
 const {width,height}=useVideoConfig();
 return <AbsoluteFill style={{pointerEvents:'none',inset:undefined,left:Math.ceil(width*.08),top:Math.ceil(height*.10),
   width:width-2*Math.ceil(width*.08),height:height-Math.ceil(height*.10)-Math.ceil(height*.15),outline:'2px dashed #53fb90'}}/>;
}
