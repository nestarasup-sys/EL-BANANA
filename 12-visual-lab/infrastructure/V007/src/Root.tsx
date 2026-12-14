import React from 'react';
import { Composition, Folder } from 'remotion';
import { SignalFilm } from './Film.tsx';
import { LAB004Gallery } from './LAB004Gallery.tsx';
import { VARIANTS } from './scene.ts';

export const RemotionRoot = () => <>
  <Folder name="Film">
    <Composition id="V007SignalTakesForm" component={SignalFilm} durationInFrames={600} fps={30} width={640} height={360} defaultProps={{ variant: VARIANTS.V0 }} />
    <Composition id="V007SignalTakesFormV1" component={SignalFilm} durationInFrames={600} fps={30} width={640} height={360} defaultProps={{ variant: VARIANTS.V1 }} />
    <Composition id="V007SignalTakesFormV2" component={SignalFilm} durationInFrames={600} fps={30} width={640} height={360} defaultProps={{ variant: VARIANTS.V2 }} />
  </Folder>
  <Folder name="Studies">
    <Composition id="V007Lab004Gallery" component={LAB004Gallery} durationInFrames={600} fps={30} width={640} height={360} />
  </Folder>
</>;
