import React from 'react';
import {AbsoluteFill,Composition,Folder,useCurrentFrame,useVideoConfig,getRemotionEnvironment} from 'remotion';
import {z} from 'zod';
import {zColor} from '@remotion/zod-types';
import {cuts} from './cuts';
import {graphics} from './graphics';
import {figures} from './figures';
import {titles} from './titles';
import {SafeFrame} from './shared';
import presets from './presets.json';

export {presets};
const effects={...cuts,...graphics,...figures,...titles};
const schemas={
  strength:z.number().min(.25).max(1.7).step(.05).describe('动作强度'),
  seconds:z.number().min(.25).max(120).describe('时长（秒）'),
  focusX:z.number().min(0).max(1).step(.01).describe('缩放中心 X'),
  focusY:z.number().min(0).max(1).step(.01).describe('缩放中心 Y'),
  safe:z.boolean().describe('仅预览显示安全框'),
  title:z.string().describe('主文字或下方字幕，清空即可隐藏'),
  subtitle:z.string().describe('副文案'),
  accent:zColor(),
};
const form=({props})=>z.object(Object.fromEntries(Object.entries(props).map(([k,v])=>[k,schemas[k]||
  (Array.isArray(v)?z.array(z.string()).length(v.length).describe(k==='icons'?'图标路径，空值使用内置矢量':'逐项替换，保留原有数量'):
    z.string().describe('图片或视频，相对于 public 的路径或 HTTPS 地址'))])));

export function StudyEffect({id,...overrides}){
  const f=useCurrentFrame(),{durationInFrames,width,height}=useVideoConfig();
  const preset=presets.find(item=>item.id===id);
  const Shot=effects[id];
  if(!Shot||!preset)throw new Error('Unknown motion preset '+id);
  const p={...preset.props,...overrides};
  const t=Math.max(0,Math.min(1,f/Math.max(1,durationInFrames-1)));
  return <AbsoluteFill style={{background:'#070707',overflow:'hidden'}}>
    <div style={{width:1920,height:1080,position:'absolute',transformOrigin:'top left',transform:'scale('+width/1920+','+height/1080+')',overflow:'hidden'}}>
      <Shot p={p} t={t}/>
    </div>
    {p.safe&&!getRemotionEnvironment().isRendering&&<SafeFrame/>}
  </AbsoluteFill>;
}
const list=presets.map(record=>{
  const {id,props}=record;
  const Component=values=><StudyEffect {...values} id={id}/>;
  Component.displayName=id;
  return {id,props,Component,schema:form(record)};
});
export const StudyLibrary=()=> <Folder name="Study37">
  {list.map(({id,props,Component,schema})=><Composition key={id} id={id} component={Component}
    width={1920} height={1080} fps={60} schema={schema} defaultProps={props}
    durationInFrames={Math.round(props.seconds*60)}
    calculateMetadata={({props:p})=>({durationInFrames:Math.round(p.seconds*60)})}/>)}
</Folder>;
