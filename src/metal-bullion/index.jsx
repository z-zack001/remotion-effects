import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, Composition, useCurrentFrame, useDelayRender, useVideoConfig} from 'remotion';
import {z} from 'zod';
import '@fontsource/noto-sans-sc/900.css';
import {createBullionRenderer} from './bullion';
import {createWordmark, metalFont} from './relief';

export const metalDefaults = {
  text: '几百亿',
  fontSize: 292,
  seconds: 28 / 30,
  layer: 'full',
  centerY: 439 / 1080,
};

export const metalSchema = z.object({
  text: z.string().trim().min(1).max(24).describe('单行标题，可混排中文、英文和数字'),
  fontSize: z.number().min(20).max(720).describe('字面高度，按 1920 像素宽画面计算，长标题自动缩小'),
  seconds: z.number().min(0.1).max(60).describe('动效总秒数，联动片长、下落、字距和扫光'),
  layer: z.enum(['full', 'title', 'bars', 'overlay']).describe('完整画面、透明文字、透明金银条、透明组合'),
  centerY: z.number().min(0).max(1).describe('标题中心所在高度的比例，自动限制在安全区内'),
});

export const metalFrames = (seconds, fps) => Math.max(1, Math.round(seconds * fps));

function Bars({progress, width, height}) {
  const canvas = useRef(null),
    renderer = useRef(null);
  useLayoutEffect(() => {
    renderer.current = createBullionRenderer(canvas.current);
    return () => renderer.current.dispose();
  }, []);
  useLayoutEffect(() => {
    renderer.current.draw(progress);
  }, [progress, width, height]);
  return (
    <canvas
      width={width}
      height={height}
      ref={canvas}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        filter: 'brightness(1.23) contrast(1.018) drop-shadow(8px 14px 16px #000b)',
      }}
    />
  );
}

function Lettering({progress, text, fontSize, centerY, width, height}) {
  const canvas = useRef(null),
    saved = useRef(null);
  const {delayRender, continueRender, cancelRender} = useDelayRender();
  useLayoutEffect(() => {
    const handle = delayRender('生成金属字形');
    let active = true;
    const paint = async () => {
      if (saved.current?.text !== text) {
        await document.fonts.load(metalFont, text);
        if (!active) return;
        saved.current = {text, draw: createWordmark(text)};
      }
      saved.current.draw(canvas.current, progress, fontSize, centerY);
    };
    paint().then(
      () => {
        if (!active) return;
        active = false;
        continueRender(handle);
      },
      (error) => {
        if (active) cancelRender(error);
      },
    );
    return () => {
      if (active) continueRender(handle);
      active = false;
    };
  }, [text, fontSize, centerY, progress, width, height, delayRender, continueRender, cancelRender]);
  return (
    <canvas
      aria-label={text}
      role="img"
      ref={canvas}
      width={width}
      height={height}
      style={{position: 'absolute', inset: 0, filter: 'drop-shadow(1px 8px 10px #000a)'}}
    />
  );
}

// Soft, out-of-focus strips of reflected light underneath the tumbling ingots.
// These are a backdrop texture, with no time, scale or numeric market data.
const ribbon = Array.from({length: 208}, (_, i) => {
  const y =
    516 +
    195 * Math.sin(i * 0.043 + 1.2) +
    108 * Math.sin(i * 0.137) +
    41 * Math.sin(i * 0.38 + 1.3) +
    18 * Math.cos(i * 0.81) +
    9 * Math.sin(i * 1.07 + 1.1) +
    4 * Math.sin(i * 3.47);
  return (i ? 'L' : 'M') + (i * 14 - 610) + ' ' + Math.round(y);
}).join(' ');
function PriceReflection({t}) {
  const id = React.useId().replace(/:/g, '');
  return (
    <svg
      aria-hidden
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 1920 1080"
      style={{position: 'absolute', inset: 0, opacity: 0.62}}
    >
      <defs>
        <linearGradient id={'strip' + id} x1="0" x2="1">
          <stop offset="0" stopColor="#675744" />
          <stop offset=".46" stopColor="#b8b3ac" />
          <stop offset="1" stopColor="#707179" />
        </linearGradient>
        <filter id={'diffuse' + id}>
          <feGaussianBlur stdDeviation="6.3" />
        </filter>
      </defs>
      <g
        fill="none"
        stroke={'url(#strip' + id + ')'}
        strokeLinecap="round"
        strokeLinejoin="round"
        transform={'translate(' + (280 - 450 * t) + ' ' + (60 - 128 * t) + ')'}
      >
        <path d={ribbon} strokeWidth={32} opacity=".39" filter={'url(#diffuse' + id + ')'} />
        {Array.from({length: 8}, (_, i) => (
          <path
            key={i}
            d={ribbon}
            strokeWidth={2.15}
            strokeDasharray="1.5 6"
            opacity={0.31 + 0.05 * i}
            transform={'translate(' + (i - 3) * 4 + ' ' + (i - 3) * 2.4 + ')'}
          />
        ))}
      </g>
    </svg>
  );
}

export function MetalBullion(props) {
  const {width, height, fps} = useVideoConfig();
  const frame = useCurrentFrame();
  const {text, fontSize, seconds, layer, centerY} = {...metalDefaults, ...props};
  const frames = metalFrames(seconds, fps);
  if (frame < 0 || frame >= frames) return null;
  const p = frame / Math.max(1, frames - 1);
  const full = layer === 'full';
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: full ? '#050505' : 'transparent'}}>
      {full && <PriceReflection t={p} />}
      {layer !== 'title' && <Bars width={width} height={height} progress={p} />}
      {full && (
        <AbsoluteFill
          style={{
            background: 'radial-gradient(ellipse 68% 72% at 50% 45%,transparent 40%,#02010116 76%,#0201017a)',
          }}
        />
      )}
      {layer !== 'bars' && <Lettering {...{width, height, text, fontSize, centerY}} progress={p} />}
      {full && (
        <AbsoluteFill
          style={{
            background:
              'linear-gradient(180deg,#04050729,transparent 23%,transparent 65%,#02030230 74%,#040403b9 94%)',
            boxShadow:
              'inset 0 ' +
              (height * 51) / 1080 +
              'px #040404, inset 0 -' +
              (height * 76) / 1080 +
              'px #040404',
          }}
        />
      )}
    </AbsoluteFill>
  );
}

const fps = 30;
const timing = {
  width: 1920,
  height: 1080,
  fps,
  durationInFrames: metalFrames(metalDefaults.seconds, fps),
  calculateMetadata: ({props}) => ({durationInFrames: metalFrames(props.seconds, fps)}),
};
const alphaSchema = metalSchema.extend({
  layer: z.enum(['overlay', 'title', 'bars']).describe('透明组合、单独文字、单独金银条'),
});
export const MetalComposition = () => (
  <>
    <Composition
      id="MetalBullion"
      component={MetalBullion}
      schema={metalSchema}
      defaultProps={metalDefaults}
      {...timing}
    />
    <Composition
      id="MetalBullionAlpha"
      component={MetalBullion}
      schema={alphaSchema}
      defaultProps={{...metalDefaults, layer: 'overlay'}}
      {...timing}
    />
  </>
);
