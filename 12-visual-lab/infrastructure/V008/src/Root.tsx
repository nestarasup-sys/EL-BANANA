import React from 'react';
import {Composition,Folder} from 'remotion';
import {FRAME_COUNT,HEIGHT,WIDTH,FPS} from './core.ts';
import {LivingShot} from './Film.tsx';
import {VARIANTS} from './scene.ts';
import {ChoreoGallery,StudiesGallery} from './StudiesGallery.tsx';

export const RemotionRoot:React.FC=()=> <>
  <Folder name="Living-Shot-20s">
    <Composition id="V008LivingShot" component={LivingShot} durationInFrames={FRAME_COUNT} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{variant:VARIANTS.V0}} />
    <Composition id="V008LivingShotV1" component={LivingShot} durationInFrames={FRAME_COUNT} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{variant:VARIANTS.V1}} />
    <Composition id="V008LivingShotV2" component={LivingShot} durationInFrames={FRAME_COUNT} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{variant:VARIANTS.V2}} />
  </Folder>
  <Folder name="Selected-Studies">
    <Composition id="V008StudiesGallery" component={StudiesGallery} durationInFrames={600} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition id="V008ChoreoGallery" component={ChoreoGallery} durationInFrames={480} fps={FPS} width={WIDTH} height={HEIGHT} />
  </Folder>
</>;
