import React from 'react';
import {AbsoluteFill,Img,OffthreadVideo,staticFile,useVideoConfig} from 'remotion';
import {Office,Host,Standee} from './Illustrations';
import '@fontsource/noto-sans-sc/chinese-simplified-700.css';
import '@fontsource/noto-sans-sc/latin-700.css';

export const serif='"Noto Serif SC","Songti SC",serif';
export const sans='"Noto Sans SC","PingFang SC",sans-serif';
export const mix=(a,b,t)=>a+(b-a)*t;
export const ease=(t,a=0,b=1)=>1-(1-Math.max(0,Math.min(1,(t-a)/(b-a))))**3;

export function Media({src,fit='cover',style,children}){
 const path=src?.trim();
 const box={position:'absolute',inset:0,width:'100%',height:'100%',...style};
 if(!path)return <div style={box}>{children??<Office/>}</div>;
 const url=/^(?:https?:|data:|blob:)/i.test(path)?path:staticFile(path.replace(/^\/+/, ''));
 const props={src:url,style:{...box,objectFit:fit,display:'block'}};
 return /\.(?:mp4|mov|m4v|webm|mkv)(?:$|[?#])/i.test(path)?<OffthreadVideo {...props} muted pauseWhenBuffering/>:<Img {...props}/>;
}
export function Figure({kind='man',src,style}){
 return <div style={{position:'absolute',...style}}>
  {src?<Media src={src} fit="contain"/>:kind==='host'?<Host/>:<Standee kind={kind}/>}
 </div>
}
export function Artboard({children}){
 const {width,height}=useVideoConfig();
 const bounds={x:Math.ceil(width*.08),y:Math.ceil(height*.10),right:Math.ceil(width*.08),bottom:Math.ceil(height*.15)};
 const k=Math.min((width-bounds.x-bounds.right)/1612,(height-bounds.y-bounds.bottom)/810);
 return <AbsoluteFill style={{background:'#090a0d',overflow:'hidden'}}>
 <div style={{position:'absolute',left:width/2-960*k,top:bounds.y-108*k,width:1920,height:1080,transformOrigin:'0 0',transform:'scale('+k+')',fontFamily:sans,color:'#fff',overflow:'hidden'}}>{children}</div>
 </AbsoluteFill>
}
