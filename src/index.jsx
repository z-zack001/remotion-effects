import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {z} from 'zod';
import {zColor} from '@remotion/zod-types';
import {GreenQuote,defaults} from './GreenQuote';

const schema=z.object({
  keyword:z.string().min(1),prefix:z.string(),suffix:z.string(),translation:z.string(),
  above:z.string(),below:z.string(),accent:zColor(),strip:zColor(),
  seconds:z.number().min(1).max(60),punch:z.number().min(1).max(2.5),
  safe:z.boolean(),overlay:z.boolean(),texture:z.boolean(),
});
const Root=()=> <>
  {['GreenQuote','GreenQuoteOverlay','GreenQuoteVertical'].map(id=>{
    const vertical=id==='GreenQuoteVertical';
    const overlay=id==='GreenQuoteOverlay';
    return <Composition key={id} id={id} component={GreenQuote} schema={schema}
      defaultProps={{...defaults,overlay,safe:overlay||vertical}}
      width={vertical?1080:1920} height={vertical?1920:1080}
      fps={60} durationInFrames={304}
      calculateMetadata={({props})=>({durationInFrames:Math.round(props.seconds*60)})}/>;
  })}
</>;
registerRoot(Root);
