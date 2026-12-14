import React from 'react';
import {AbsoluteFill,Composition,registerRoot,useCurrentFrame} from 'remotion';
import {film,gallery,choreographyGallery} from './svg.ts';
import type {Variant} from './core.ts';
function Film({variant}:{variant:Variant}){const f=useCurrentFrame();return <AbsoluteFill dangerouslySetInnerHTML={{__html:film(f,variant)}}/>}
function CameraGallery(){const f=useCurrentFrame();return <AbsoluteFill dangerouslySetInnerHTML={{__html:gallery(f)}}/>}
function ChoreoGallery(){const f=useCurrentFrame();return <AbsoluteFill dangerouslySetInnerHTML={{__html:choreographyGallery(f)}}/>}
function Root(){return <>
<Composition id="V008Balance" component={Film} defaultProps={{variant:'V0' as Variant}} durationInFrames={600} fps={30} width={640} height={360}/>
<Composition id="V008BalanceFixed" component={Film} defaultProps={{variant:'V1' as Variant}} durationInFrames={600} fps={30} width={640} height={360}/>
<Composition id="V008BalanceReduced" component={Film} defaultProps={{variant:'V2' as Variant}} durationInFrames={600} fps={30} width={640} height={360}/>
<Composition id="V008CameraGallery" component={CameraGallery} durationInFrames={180} fps={30} width={640} height={360}/>
<Composition id="V008ChoreoGallery" component={ChoreoGallery} durationInFrames={480} fps={30} width={640} height={360}/>
</>}
registerRoot(Root);
