import React from 'react';
import {Composition,Folder,AbsoluteFill,useCurrentFrame,useVideoConfig} from 'remotion';
import {z} from 'zod';
import {zColor} from '@remotion/zod-types';
import Stage from './Stage';
import Talk from './Talk';
import Logic from './Logic';
import stage from './stage-data';
import logic from './logic-data';
import talk from './talk-data';
import catalog from './catalog.json';
import {Artboard,Media,sans} from './shared';

export const presets={...stage,...logic,...talk};
const fields={
 title:z.string().describe('画面主文案或署名'),
 subtitle:z.string().describe('底部字幕，竖线 | 分隔多句，留空隐藏'),
 labels:z.array(z.string()).describe('节点、注记、文书等。按原有顺序逐项修改'),
 media:z.string().describe('主素材，填写 public 内的相对路径或 URL，支持图片或视频'),
 media2:z.string().describe('辅助素材，作用见预设对应表'),
 background:z.string().describe('底层背景图片或视频，留空使用网格'),
 accent:zColor().describe('强调色，使用六位十六进制颜色'),
 ink:zColor().describe('对白颜色'),
 seconds:z.number().min(.5).max(120).step(.1).describe('持续秒数'),
};
function Caption({t,p}){
 const lines=p.subtitle.split('|').map(x=>x.trim());
 const text=lines[Math.min(lines.length-1,Math.floor(t*lines.length))];
 if(!text)return null;
 const size=Math.min(48,Math.floor(1550/Math.max(1,Array.from(text).length)));
 return <div style={{position:'absolute',left:165,right:165,bottom:178,height:68,display:'flex',justifyContent:'center',alignItems:'center',fontFamily:sans,fontWeight:700,fontSize:size,whiteSpace:'nowrap',color:p.ink,paintOrder:'stroke fill',WebkitTextStroke:'5px #08090b',textShadow:'0 3px 5px #000,0 0 10px #000d',zIndex:600}}>{text}</div>
}
// progress is computed from seconds so previews and higher-FPS exports have the same timing.
export function JudicialEffect({id,...overrides}){
 const {fps}=useVideoConfig(),frame=useCurrentFrame();
 const def=presets[id];
 const p={media:'',media2:'',background:'',accent:'#bf2332',ink:'#ffffff',...def,...overrides};
 p.labels=def.labels.map((v,i)=>overrides.labels?.[i]??v);
 const t=Math.min(1,frame/Math.max(1,Math.round(p.seconds*fps)-1));
 const Scene=stage[id]?Stage:logic[id]?Logic:Talk;
 return <Artboard>
  <AbsoluteFill style={{backgroundColor:'#090a0d',backgroundImage:'linear-gradient(90deg,#b8c1c514 1px, transparent 1px),linear-gradient(0deg,#b8c1c514 1px,transparent 1px),radial-gradient(ellipse at 48% 44%,#151619,#050506 78%)',backgroundSize:'24px 24px,24px 24px,100% 100%'}}/>
  {![19,20,21].includes(Number(id))&&p.background&&<Media src={p.background}/>}
  <Scene id={Number(id)} t={t} p={p}/>
  <Caption t={t} p={p}/>
 </Artboard>
}
const cast=Object.entries(presets).map(([n,def])=>{
 const id=Number(n), props={...def,media:'',media2:'',background:'',accent:'#bf2332',ink:'#ffffff'};
 const {main,alt}=catalog[id-1];
 const editable={...fields,media:z.string().describe(main+' ｜ public 内的图片或视频路径'),media2:z.string().describe(alt+' ｜ public 内的图片或视频路径')};
 if(!alt)delete editable.media2;
 if(!def.labels.length)delete editable.labels;
 const schema=z.object(editable);
 return {name:'Judicial-'+n.padStart(2,'0'),props,schema,component:(p)=><JudicialEffect {...p} id={id}/>};
});
export function JudicialLibrary(){
 return <Folder name="Judicial">{cast.map(({name,props,schema,component})=><Composition key={name} id={name} component={component} defaultProps={props} schema={schema}
 width={1920} height={1080} fps={60} durationInFrames={Math.round(60*props.seconds)}
 calculateMetadata={({props:p})=>({durationInFrames:Math.round(60*p.seconds)})}/>)}</Folder>;
}
