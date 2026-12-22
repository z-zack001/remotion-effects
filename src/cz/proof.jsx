import React from 'react';
import { Composition, registerRoot, useCurrentFrame } from 'remotion';
import { Scene } from './Scene';
import catalog from './catalog.json';
function Show() {
  const f = useCurrentFrame(),
    row = catalog[Math.floor(f / 5)];
  return <Scene {...row} t={[0, 0.22, 0.5, 0.78, 0.995][f % 5] * row.seconds} />;
}
registerRoot(() => (
  <Composition id="Proof" component={Show} width={1920} height={1080} fps={30} durationInFrames={260} />
));
