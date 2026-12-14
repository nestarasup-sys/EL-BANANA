import assert from 'node:assert/strict';
import test from 'node:test';
import {
  cameraMatrix,emitterFrames,intervalProgress,invertMatrix,parallaxPose,projectPoint,projectRect,sampleDust,
  reparentPreservingWorld,segmentPointDistance,solveTwoBone,unprojectPoint,validateEventDag,
  validateLivingShot,validateWriters,withinRect,
} from './core.ts';

test('camera matrix and inverse preserve points for pan, zoom and rotation',()=>{
  const pose={center:{x:803,y:422},zoom:1.23,rotation:Math.PI/7},point={x:412.25,y:170.75};
  const screen=projectPoint(pose,point,640,360),world=unprojectPoint(pose,screen,640,360);
  assert.ok(Math.hypot(point.x-world.x,point.y-world.y)<1e-9);
  assert.deepEqual(projectPoint({center:{x:320,y:180},zoom:1,rotation:0},{x:320,y:180}),{x:320,y:180});
  assert.throws(()=>invertMatrix([0,0,0,0,0,0]),/singular/);
  assert.throws(()=>cameraMatrix({center:{x:0,y:0},zoom:0,rotation:0},640,360),/positive/);
});

test('parallax depth is bounded and HUD remains an unprojected identity matrix',()=>{
  const cam={center:{x:420,y:180},zoom:1,rotation:0};
  assert.equal(parallaxPose(cam,.35).center.x,355);
  assert.throws(()=>parallaxPose(cam,1.31),/depth/);
  const hud=cameraMatrix({center:{x:320,y:180},zoom:1,rotation:0},640,360);
  assert.deepEqual(hud,[1,0,0,1,0,0]);
});

test('half-open actions finish at b-1 and event b is distinct',()=>{
  assert.equal(intervalProgress(238,180,240),58/59);
  assert.equal(intervalProgress(239,180,240),1);
  assert.equal(intervalProgress(240,180,240),1);
  assert.equal(intervalProgress(180,180,240),0);
});

test('event DAG rejects cycles, missing dependencies and future causes',()=>{
  assert.deepEqual(validateEventDag([{id:'a',frame:0},{id:'b',frame:3,after:['a']}],5),[]);
  assert.ok(validateEventDag([{id:'a',frame:0,after:['b']},{id:'b',frame:1,after:['a']}],5).some(e=>e.includes('cycle')));
  assert.ok(validateEventDag([{id:'a',frame:4},{id:'b',frame:2,after:['a']}],5).some(e=>e.includes('after event')));
  assert.ok(validateEventDag([{id:'a',frame:0,after:['missing']}],5).some(e=>e.includes('missing')));
});

test('writer collision rejects overlapping replace writers while half-open handoff passes',()=>{
  assert.deepEqual(validateWriters([{id:'a',channel:'x',start:0,end:4,mode:'replace'},{id:'b',channel:'x',start:4,end:7,mode:'replace'}]),[]);
  assert.ok(validateWriters([{id:'a',channel:'x',start:0,end:5,mode:'replace'},{id:'b',channel:'x',start:4,end:7,mode:'replace'}]).length>0);
});

test('reparent preserves world transform across owner change',()=>{
  const oldOwner={position:{x:100,y:70},rotation:.31},nextOwner={position:{x:240,y:118},rotation:-.23};
  const world={position:{x:155,y:91},rotation:.81},local=reparentPreservingWorld(world,'new-owner',nextOwner);
  const c=Math.cos(nextOwner.rotation),s=Math.sin(nextOwner.rotation),actual={
    x:nextOwner.position.x+c*local.position.x-s*local.position.y,
    y:nextOwner.position.y+s*local.position.x+c*local.position.y,
  };
  assert.ok(Math.hypot(actual.x-world.position.x,actual.y-world.position.y)<1e-9);
  assert.equal(local.owner,'new-owner');
  assert.ok(Number.isFinite(oldOwner.position.x));
});

test('2R reaches only within annulus and point-to-segment contact is geometric',()=>{
  const pose=solveTwoBone({root:{x:0,y:0},upper:50,lower:45,bend:1},{x:48,y:25});
  assert.ok(pose.reachError<1e-9);
  assert.ok(Math.abs(Math.hypot(pose.elbow.x,pose.elbow.y)-50)<1e-8);
  assert.ok(Math.abs(Math.hypot(pose.tip.x-pose.elbow.x,pose.tip.y-pose.elbow.y)-45)<1e-8);
  assert.ok(segmentPointDistance({x:0,y:0},{x:10,y:0},{x:5,y:2})===2);
  assert.throws(()=>solveTwoBone({root:{x:0,y:0},upper:5,lower:5,bend:1},{x:11,y:0}),/reach/);
  assert.throws(()=>solveTwoBone({root:{x:0,y:0},upper:10,lower:10,bend:1,limits:{shoulder:[-.1,.1],elbow:[1,2]}},{x:12,y:8}),/joint limits/);
});

test('planned camera ROI union remains in declared safe rect on transfer beats',()=>{
  const safe={x:24,y:18,width:592,height:324};
  const relation=projectRect({center:{x:320,y:180},zoom:.91,rotation:0},{x:48,y:83,width:533,height:153});
  assert.ok(withinRect(relation,safe));
  const aperture=projectRect({center:{x:263,y:174},zoom:1.13,rotation:0},{x:232,y:112,width:92,height:92});
  assert.ok(withinRect(aperture,safe));
});

test('V008 contract validates with no errors',()=>assert.deepEqual(validateLivingShot(),[]));

test('emitter rate zero returns early and output cap is honored',()=>{
  assert.deepEqual(emitterFrames(0,1_000_000_000,0,0),[]);
  assert.deepEqual(emitterFrames(2,6,2,3),[2,2,3]);
  assert.throws(()=>emitterFrames(0,100_001,1,1),/safety cap/);
});

test('V007-style particle lifetime expires on actual frame before any settled hold',()=>{
  const particle={id:'dust-test',x:10,y:20,phase:.7,speed:.03,lifetime:12,birthFrame:5};
  assert.notEqual(sampleDust(particle,16,540),null);
  assert.equal(sampleDust(particle,17,540),null);
  assert.equal(sampleDust(particle,4,540),null);
});
