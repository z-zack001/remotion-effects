import React from 'react';
import {
  AbsoluteFill,
  Composition,
  Folder,
  Img,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { z } from 'zod';
import { zColor } from '@remotion/zod-types';
import catalog from './catalog.json';
import { Scene } from './Scene';
const schema = z.object({
  id: z.string(),
  title: z.string(),
  subtitle: z.string(),
  detail: z.string(),
  accent: zColor(),
  seconds: z.number().min(0.1).max(120),
  transparent: z.boolean(),
  mediaA: z.string(),
  mediaB: z.string(),
  isVideoA: z.boolean(),
  isVideoB: z.boolean(),
});
function Asset({ src, style, video }) {
  const url = /^(https?:|data:|blob:)/i.test(src) ? src : staticFile(src);
  return video ? <OffthreadVideo src={url} muted style={style} /> : <Img src={url} style={style} />;
}
export function CZEffect(props) {
  const frame = useCurrentFrame(),
    { fps, width, height } = useVideoConfig();
  const scale = Math.min(width / 1920, height / 1080);
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          width: 1920,
          height: 1080,
          left: (width - 1920 * scale) / 2,
          top: (height - 1080 * scale) / 2,
          transformOrigin: '0 0',
          transform: 'scale(' + scale + ')',
        }}
      >
        <Scene {...props} Asset={Asset} t={frame / fps} />
      </div>
    </AbsoluteFill>
  );
}
export function Reel() {
  const { fps } = useVideoConfig();
  let from = 0;
  return (
    <>
      {catalog.map((x) => {
        const durationInFrames = Math.round(x.seconds * fps);
        const el = (
          <Sequence key={x.id} name={x.id + ' ' + x.name} from={from} durationInFrames={durationInFrames}>
            <CZEffect {...x} />
          </Sequence>
        );
        from += durationInFrames;
        return el;
      })}
    </>
  );
}
const size = { width: 1920, height: 1080, fps: 60 };
export const CZLibrary = () => (
  <Folder name="CZ">
    {catalog.map((x) => (
      <Composition
        key={x.id}
        id={x.id}
        {...size}
        schema={schema}
        component={CZEffect}
        defaultProps={schema.parse(x)}
        durationInFrames={Math.round(x.seconds * 60)}
        calculateMetadata={({ props }) => ({
          durationInFrames: Math.max(1, Math.round(props.seconds * 60)),
        })}
      />
    ))}
    <Composition
      id="CZ-Reel"
      {...size}
      component={Reel}
      durationInFrames={catalog.reduce((sum, x) => sum + Math.round(x.seconds * 60), 0)}
    />
  </Folder>
);
