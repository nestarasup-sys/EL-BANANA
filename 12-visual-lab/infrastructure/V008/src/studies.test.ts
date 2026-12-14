import assert from 'node:assert/strict';
import test from 'node:test';
import {CAMERA_STUDIES,CHOREO_GALLERY_STUDY_IDS,CHOREO_STUDIES,cameraStudyState,evaluateAnalyticCase,validateChoreoProbe} from './studies.ts';

test('all twenty LAB-002 camera cases sample finite matrices and bounded study frames',()=>{
  assert.equal(CAMERA_STUDIES.length,20);
  for(const study of CAMERA_STUDIES)for(const frame of [0,29,89,90,119,179]){
    const state=cameraStudyState(study.id,frame);
    assert.ok(state.pose.zoom>0);assert.ok(state.matrix.every(Number.isFinite));
  }
  assert.equal(cameraStudyState('C18',89).cut,false);assert.equal(cameraStudyState('C18',90).cut,true);
  assert.equal(cameraStudyState('C19',100).mask,true);assert.equal(cameraStudyState('C20',179).pose.center.x,316);
  assert.throws(()=>cameraStudyState('C01',180),/180/);
});

test('LAB-006 preserves all 13 baseline choreography cases and 16 K diagnostics',()=>{
  assert.equal(CHOREO_STUDIES.filter(s=>s.domain==='baseline').length,13);
  assert.equal(CHOREO_STUDIES.filter(s=>s.domain==='diagnostic').length,16);
  assert.deepEqual(CHOREO_STUDIES.slice(0,13).map(s=>s.id),Array.from({length:13},(_,i)=>`C${i}`));
  assert.deepEqual(CHOREO_STUDIES.slice(13).map(s=>s.id),Array.from({length:16},(_,i)=>`K${String(i+1).padStart(2,'0')}`));
  for(const item of CHOREO_STUDIES)assert.equal(item.implemented,true);
  assert.deepEqual(CHOREO_GALLERY_STUDY_IDS,[...Array.from({length:13},(_,i)=>`C${i}`),'K02','K10','K16']);
});

test('all LAB-006 baseline probes enforce their declared controls',()=>{
  const base={eventFrame:10,reactionFrame:10,identityBefore:'pin-a',identityAfter:'pin-a',contactError:0,restMotion:0,barValues:[20,40,30],barHeights:[100,200,150]};
  const probes={
    C0:{...base,sceneMotion:0},C1:{...base,concurrentEvents:2,onsetSpread:0},C2:{...base,eventDagErrors:[],focusTargets:['source','projection']},
    C3:{...base,cameraMotion:0,worldPathError:0},C4:{...base,ambientInstances:0,actionResultStable:true},C5:{...base,lagFrames:3,followThroughAmplitude:.12},
    C6:{...base,dampingRatios:[1,.7] as const,settledAtEnd:0},C7:{...base,restMotion:.001},C8:{...base,progressSamples:[0,.4,1]},
    C9:{...base,seededStable:true,particleCount:18,particleCap:18},C10:{...base},C11:{...base},C12:{...base},
  };
  for(const [id,probe] of Object.entries(probes))assert.deepEqual(validateChoreoProbe(id,probe),[],id);
});

test('LAB-006 negative probes catch identity swap, early reaction, false rest and altered values',()=>{
  const base={eventFrame:10,reactionFrame:10,identityBefore:'pin-a',identityAfter:'pin-a',contactError:0,restMotion:0,barValues:[20,40,30],barHeights:[100,200,150]};
  assert.deepEqual(validateChoreoProbe('C10',{...base,identityAfter:'pin-b'}),['unjustified object identity change']);
  assert.deepEqual(validateChoreoProbe('C12',{...base,reactionFrame:9}),['reaction precedes causal event']);
  assert.deepEqual(validateChoreoProbe('C7',{...base,restMotion:0}),['pause-removed negative control probe failed']);
  assert.deepEqual(validateChoreoProbe('C11',{...base,barHeights:[100,199,150]}),['bar geometry encodes a different value']);
  assert.deepEqual(validateChoreoProbe('K10',{...base,contactError:0.1}),['attachment has unaccounted position gap']);
});

test('all sixteen LAB-006 K cases execute analytical FK/IK, contact, path, rig and order probes',()=>{
  for(let i=1;i<=16;i++){const id=`K${String(i).padStart(2,'0')}`;const result=evaluateAnalyticCase(id);assert.equal(result.valid,true,id);assert.ok(Number.isFinite(result.measurement),id);}
  assert.equal(evaluateAnalyticCase('K17').valid,false);
});
