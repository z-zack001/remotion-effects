import {CZLibrary} from './cz/Presets';
import {JudicialLibrary} from './judicial/Presets';
import {StudyLibrary} from './study37';
import React from 'react';
import {MetalComposition} from './metal-bullion';
import {Composition,registerRoot} from 'remotion';
import {z} from 'zod';
import {zColor} from '@remotion/zod-types';
import {GreenQuote,defaults} from './GreenQuote';

import {OpeningTitle, RisingTitle, openingDefaults} from './OpeningTitle';

const schema=z.object({
  keyword:z.string().min(1),prefix:z.string(),suffix:z.string(),translation:z.string(),
  above:z.string(),below:z.string(),accent:zColor(),strip:zColor(),
  seconds:z.number().min(1).max(60),punch:z.number().min(1).max(2.5),
  safe:z.boolean(),overlay:z.boolean(),texture:z.boolean(),
});
const openingSchema=z.object({
  title:z.string().trim().min(1),color:zColor(),seconds:z.number().min(1).max(60),
  riseSeconds:z.number().min(.1).max(3),delaySeconds:z.number().min(0).max(5),
  top:z.number().min(.02).max(.6),widthRatio:z.number().min(.25).max(.98),
  capHeight:z.number().min(.08).max(.48),tracking:z.number().min(3).max(65),
  bottomOpacity:z.number().min(0).max(1),safe:z.boolean(),
});
const sceneSchema=openingSchema.extend({background:z.string(),mask:z.string(),foreground:z.string()});
const {background,mask,foreground,...titleOnly}=openingDefaults;
const timing={width:1920,height:1080,fps:60,durationInFrames:170,
  calculateMetadata:({props})=>({durationInFrames:Math.round(props.seconds*60)})};
const Root=()=> <>
  <MetalComposition/>
  <CZLibrary/>
  <StudyLibrary/>
  {['GreenQuote','GreenQuoteOverlay','GreenQuoteVertical'].map(id=>{
    const vertical=id==='GreenQuoteVertical';
    const overlay=id==='GreenQuoteOverlay';
    return <Composition key={id} id={id} component={GreenQuote} schema={schema}
      defaultProps={{...defaults,overlay,safe:overlay||vertical}}
      width={vertical?1080:1920} height={vertical?1920:1080}
      fps={60} durationInFrames={304}
      calculateMetadata={({props})=>({durationInFrames:Math.round(props.seconds*60)})}/>;
  })}
  <Composition id="OpeningTitle" component={OpeningTitle} schema={sceneSchema}
    defaultProps={openingDefaults} {...timing}/>
  <Composition id="OpeningTitleAlpha" component={RisingTitle} schema={openingSchema}
    defaultProps={titleOnly} {...timing}/>
  <JudicialLibrary/>
</>;
registerRoot(Root);
