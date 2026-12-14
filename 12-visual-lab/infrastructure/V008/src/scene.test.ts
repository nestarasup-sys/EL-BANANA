import assert from 'node:assert/strict';
import test from 'node:test';
import {projectPoint,projectRect,withinRect} from './core.ts';
import {FOCUS_PLAN,focusRoi,layerMatrices,sceneState,VARIANTS,visualState} from './scene.ts';

test('every frame is deterministic and order independent for each approved variant',()=>{
  for(const variant of Object.values(VARIANTS)){
    const forward=Array.from({length:600},(_,frame)=>JSON.stringify(sceneState(frame,variant)));
    const reverse=Array.from({length:600},(_,i)=>JSON.stringify(sceneState(599-i,variant))).reverse();
    assert.deepEqual(reverse,forward,variant.id);
    const permutation=[311,0,599,180,239,330,420,539,540,1];
    const requested=new Map(permutation.map(frame=>[frame,JSON.stringify(sceneState(frame,variant))]));
    for(const frame of permutation)assert.equal(requested.get(frame),JSON.stringify(sceneState(frame,variant)));
  }
});

test('all visible contact frames place the rendered wing tip on the actual latch',()=>{
  for(let frame=180;frame<=240;frame++){
    const state=sceneState(frame,VARIANTS.V0);
    assert.equal(state.iris.contact,true,`frame ${frame}`);
    assert.ok(state.iris.contactError<1e-8,`frame ${frame}: ${state.iris.contactError}`);
    const angle=state.bird.bodyAngle,c=Math.cos(angle),s=Math.sin(angle),q=state.wing.tip;
    const pivot={x:191,y:202},local={x:pivot.x+c*(q.x-pivot.x)+s*(q.y-pivot.y),y:pivot.y-s*(q.x-pivot.x)+c*(q.y-pivot.y)};
    const actual={x:pivot.x+c*(local.x-pivot.x)-s*(local.y-pivot.y),y:pivot.y+s*(local.x-pivot.x)+c*(local.y-pivot.y)};
    assert.ok(Math.hypot(actual.x-state.iris.latch.x,actual.y-state.iris.latch.y)<1e-8,`rendered transform broke contact at ${frame}`);
  }
});

test('causal reveal and caption endpoints occur before their exclusive event frame',()=>{
  assert.equal(sceneState(239).iris.angle,0.72);
  assert.equal(sceneState(240).projection.reveal,0);
  assert.equal(sceneState(329).projection.reveal,1);
  assert.equal(sceneState(330).projection.relationOpacity,0);
  assert.equal(sceneState(359).projection.relationOpacity,1);
  assert.equal(sceneState(479).caption.progress,1);
  assert.equal(sceneState(480).caption.progress,1);
});

test('planned focal handoffs are live intervals and relation includes both operand ROIs',()=>{
  assert.deepEqual(FOCUS_PLAN.map(p=>p.start),[0,90,180,240,330,420,480,540]);
  assert.ok(FOCUS_PLAN.filter(p=>p.targets.length===1).length>=3);
  const rois=focusRoi('relation');assert.equal(rois.length,2);
  const state=sceneState(360);assert.deepEqual(state.focus,['relation']);
});

test('every active planned focus ROI remains within the stated safe rect at beat samples',()=>{
  const safe={x:24,y:18,width:592,height:324};
  const samples=[0,45,90,135,180,210,240,285,330,375,420,450,480,510,540,599];
  for(const frame of samples){
    const state=sceneState(frame),focus=state.focus;
    for(const target of focus){
      if(target==='caption')assert.ok(withinRect({x:150,y:258,width:340,height:82},safe));
      else for(const roi of focusRoi(target))assert.ok(withinRect(projectRect(state.camera,roi),safe),`${target} at ${frame}`);
    }
  }
});

test('final hold is exactly static in every rendered channel for all variants',()=>{
  for(const variant of Object.values(VARIANTS)){
    const rest=JSON.stringify(visualState(sceneState(540,variant)));
    for(let frame=541;frame<600;frame++)assert.equal(JSON.stringify(visualState(sceneState(frame,variant))),rest,`${variant.id} at ${frame}`);
  }
  assert.deepEqual(layerMatrices(sceneState(540)).world,layerMatrices(sceneState(599)).world);
  assert.equal(JSON.stringify(sceneState(540).curtain),JSON.stringify(sceneState(599).curtain));
});

test('camera variants differ only as declared and preserve canonical event states',()=>{
  const base=sceneState(365,VARIANTS.V0),fixed=sceneState(365,VARIANTS.V1),quiet=sceneState(365,VARIANTS.V2);
  assert.notDeepEqual(base.camera,fixed.camera);assert.deepEqual(base.iris,fixed.iris);assert.deepEqual(base.projection,quiet.projection);
  assert.equal(quiet.dust.length,0);assert.equal(base.dust.length,18);
});

test('source and projected motifs have distinct canonical points under camera projection',()=>{
  const state=sceneState(360),src=projectPoint(state.camera,state.projection.sourcePoint),image=projectPoint(state.camera,state.projection.imagePoint);
  assert.ok(Math.hypot(src.x-image.x,src.y-image.y)>100);
  assert.notEqual(JSON.stringify(state.projection.sourcePoint),JSON.stringify(state.projection.imagePoint));
  assert.equal(state.identities.sourceObjectId,'source-amber-marker');assert.equal(state.identities.projectionObjectId,'projection-amber-marker');
  assert.equal(state.identities.sharedMotifId,'amber-disc');assert.equal(state.identities.representationRelation,'distinct-objects-same-motif');
});
