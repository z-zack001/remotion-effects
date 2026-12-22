import React from 'react';
import {
  AbsoluteFill,
  Composition,
  Folder,
  Freeze,
  OffthreadVideo,
  Sequence,
  registerRoot,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { z } from 'zod';
import clips from './clips.json';

const fps = 30;
const defaults = { showLabel: true, showTimecode: true, still: false, pickFrame: 0 };
const video = staticFile('原片.mp4');
const pad = (n) => String(n).padStart(2, '0');
const tc = (frame) =>
  [Math.floor(frame / (60 * fps)), Math.floor(frame / fps) % 60, frame % fps].map(pad).join(':');

function Shot({ item, part, showLabel, showTimecode }) {
  const f = useCurrentFrame() + part.start;
  const { width, height } = useVideoConfig();
  const edge = Math.ceil(width * 0.08) + 12;
  const info = {
    position: 'absolute',
    top: Math.ceil(height * 0.1) + 10,
    color: '#fbf8ef',
    background: 'rgba(12,13,14,.86)',
    borderRadius: 8,
    fontFamily: '"PingFang SC",sans-serif',
    fontSize: 29,
    fontWeight: 600,
    lineHeight: 1.4,
    padding: '9px 17px',
    display: 'flex',
    alignItems: 'center',
    gap: 16,
  };
  return (
    <AbsoluteFill style={{ backgroundColor: 'black' }}>
      <OffthreadVideo
        src={video}
        trimBefore={part.start}
        durationInFrames={part.end - part.start}
        muted
        volume={0}
        pauseWhenBuffering
        playbackRate={1}
        showInTimeline={false}
        style={{ width, height, objectFit: 'contain' }}
      />
      {showLabel && (
        <div style={{ ...info, left: edge }}>
          <span style={{ fontFamily: 'Menlo,monospace', color: '#ffd38a' }}>{item.id}</span>
          <span>{item.name}</span>
        </div>
      )}
      {showTimecode && (
        <div style={{ ...info, right: edge, fontFamily: 'Menlo,monospace' }}>
          <span style={{ color: '#ffd38a' }}>{tc(f)}</span>
          <span style={{ fontSize: 22 }}>#{f}</span>
        </div>
      )}
    </AbsoluteFill>
  );
}

function makeComposition(id, items) {
  let total = 0;
  const schedule = items.flatMap((item) =>
    item.parts.map((part, index) => {
      const from = total;
      const frames = part.end - part.start;
      total += frames;
      const suffix = item.parts.length > 1 ? ' · ' + (index + 1) : '';
      return {
        item,
        part,
        from,
        frames,
        label: item.id + ' ' + item.name + suffix + '　' + tc(part.start),
      };
    }),
  );
  const schema = z.object({
    showLabel: z.boolean().describe('显示预设编号和名称'),
    showTimecode: z.boolean().describe('显示原片时码与绝对帧号'),
    still: z.boolean().describe('锁定在选定帧'),
    pickFrame: z
      .number()
      .int()
      .min(0)
      .max(total - 1)
      .step(1)
      .describe('当前合成中的选帧，从 0 开始'),
  });
  const Review = ({ showLabel, showTimecode, still, pickFrame }) => {
    const footage = (
      <AbsoluteFill>
        {schedule.map(({ item, part, from, frames, label }) => (
          <Sequence
            name={label}
            key={from}
            from={from}
            durationInFrames={frames}
            premountFor={Math.min(8, from)}
          >
            <Shot item={item} part={part} showLabel={showLabel} showTimecode={showTimecode} />
          </Sequence>
        ))}
      </AbsoluteFill>
    );
    return still ? <Freeze frame={pickFrame}>{footage}</Freeze> : footage;
  };
  return (
    <Composition
      key={id}
      id={id}
      component={Review}
      schema={schema}
      defaultProps={defaults}
      durationInFrames={total}
      width={1920}
      height={1080}
      fps={fps}
    />
  );
}
const review = makeComposition('CZ-All', clips);
const singles = clips.map((item) => makeComposition(item.id, [item]));
function Root() {
  return (
    <>
      {review}
      <Folder name="CZ-Refs">{singles}</Folder>
    </>
  );
}
registerRoot(Root);
