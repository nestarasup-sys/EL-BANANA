import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { distance } from "./geometry.ts";
import { DURATION, FPS, REST, SCENE_RIG, contactReport, sceneTimelineState } from "./scene.ts";

test("the authorial composition is exactly 540 frames at 30 fps with one 18s living shot",()=>{
  assert.equal(DURATION,540); assert.equal(FPS,30);
  assert.throws(()=>sceneTimelineState(540),RangeError);
  assert.throws(()=>sceneTimelineState(-1),RangeError);
});

test("all motion variants keep FK/IK geometry inside the authored joint limits",()=>{
  for(const variant of ["V0","V1","V2","V3"] as const){
    for(let frame=0;frame<540;frame++){
      const state=sceneTimelineState(frame,variant);
      if(variant==="V1")assert.equal(state.ik.status,"fk-control");
      else {
        assert.equal(state.ik.status,"solved",`${variant} f${frame}: ${state.ik.status}`);
        if(state.ik.status!=="solved")continue;
        assert.equal(state.ik.branch,1);
        assert.ok(state.ik.residual<=SCENE_RIG.epsilon);
        assert.ok(state.ik.shoulder>=SCENE_RIG.shoulder.min-SCENE_RIG.epsilon&&state.ik.shoulder<=SCENE_RIG.shoulder.max+SCENE_RIG.epsilon);
        assert.ok(state.ik.elbow>=SCENE_RIG.elbow.min-SCENE_RIG.epsilon&&state.ik.elbow<=SCENE_RIG.elbow.max+SCENE_RIG.epsilon);
        assert.ok(Math.abs(Math.sin(state.ik.elbow))>=SCENE_RIG.minAbsSin);
      }
      const shoulderAngle=state.ik.status==="solved"?state.ik.shoulder:state.ik.pose.shoulder;
      const elbowAngle=state.ik.status==="solved"?state.ik.elbow:state.ik.pose.elbow;
      assert.ok(shoulderAngle>=SCENE_RIG.shoulder.min-SCENE_RIG.epsilon&&shoulderAngle<=SCENE_RIG.shoulder.max+SCENE_RIG.epsilon);
      assert.ok(elbowAngle>=SCENE_RIG.elbow.min-SCENE_RIG.epsilon&&elbowAngle<=SCENE_RIG.elbow.max+SCENE_RIG.epsilon);
      assert.ok(Math.abs(distance(state.joints.elbowWorld,state.joints.wristWorld)-SCENE_RIG.lowerLength)<1e-6);
      assert.ok(Math.abs(distance(state.joints.shoulderWorld,state.joints.elbowWorld)-SCENE_RIG.upperLength)<1e-6);
    }
  }
});

test("source contact, grip, transfer and destination support are continuous and causal",()=>{
  const opening=sceneTimelineState(0);
  assert.ok(distance(opening.seedCenter,opening.joints.wristWorld)>30,"the arm begins visibly clear of the source object");
  assert.equal(contactReport(149).contactValid,true);
  assert.equal(contactReport(149).centerSupported,true);
  assert.equal(contactReport(149).edgeSupported,true);
  assert.equal(sceneTimelineState(149).owner,"source-world");
  assert.equal(sceneTimelineState(150).owner,"wrist");
  assert.equal(sceneTimelineState(150).gripClosed,true);
  assert.equal(sceneTimelineState(149).gripClosed,false);
  assert.ok(distance(sceneTimelineState(149).seedCenter,sceneTimelineState(149).joints.wristWorld)<=SCENE_RIG.epsilon,"contact is numerically valid before the close and ownership handoff");
  assert.ok(distance(sceneTimelineState(149).seedCenter,sceneTimelineState(150).seedCenter)<1e-6);
  assert.equal(contactReport(329).contactValid,true);
  assert.equal(sceneTimelineState(329).owner,"wrist");
  assert.equal(sceneTimelineState(330).owner,"destination-world");
  assert.equal(sceneTimelineState(330).gripClosed,false);
  assert.ok(distance(sceneTimelineState(329).seedCenter,sceneTimelineState(330).seedCenter)<1e-6);
  assert.equal(contactReport(330).support,true);
  assert.equal(contactReport(330).centerSupported,true);
  assert.equal(contactReport(539).support,true);
  for(let frame=0;frame<540;frame++)assert.equal(contactReport(frame).contactValid,true,`contact f${frame}`);
});

test("timeline is position-continuous and has low boundary velocity jumps at every authored hold",()=>{
  const boundaries=[30,60,90,120,150,180,240,300,330,360,390,420];
  for(let frame=1;frame<540;frame++){
    const a=sceneTimelineState(frame-1),b=sceneTimelineState(frame);
    assert.ok(distance(a.joints.elbowWorld,b.joints.elbowWorld)<12,`elbow C0 f${frame}`);
    assert.ok(distance(a.joints.wristWorld,b.joints.wristWorld)<12,`wrist C0 f${frame}`);
    assert.ok(distance(a.seedCenter,b.seedCenter)<12,`seed C0 f${frame}`);
  }
  for(const boundary of boundaries){
    const before=sceneTimelineState(boundary-1).target,at=sceneTimelineState(boundary).target,after=sceneTimelineState(boundary+1).target;
    const left=distance(before,at),right=distance(at,after);
    assert.ok(Math.abs(left-right)<1.5,`velocity discontinuity ${boundary}: ${left} vs ${right}`);
  }
});

test("the shape change follows release, the sensor anticipates before reach, and halo follows the changed state",()=>{
  assert.ok(sceneTimelineState(29).sensor>0);
  assert.deepEqual(sceneTimelineState(59).target,REST);
  assert.deepEqual(sceneTimelineState(59).joints.wristWorld,sceneTimelineState(0).joints.wristWorld);
  assert.ok(sceneTimelineState(60).sensor>0);
  assert.ok(distance(sceneTimelineState(60).joints.wristWorld,sceneTimelineState(59).joints.wristWorld)<1e-5);
  assert.ok(distance(sceneTimelineState(75).joints.wristWorld,sceneTimelineState(60).joints.wristWorld)>0.1);
  assert.equal(sceneTimelineState(329).morph,0);
  assert.ok(sceneTimelineState(345).morph>0);
  assert.equal(sceneTimelineState(359).morph,1);
  assert.equal(sceneTimelineState(359).halo,0);
  assert.ok(sceneTimelineState(374).halo>0);
});

test("every visible animation channel is frozen throughout the planned 120-frame rest",()=>{
  const a=sceneTimelineState(420,"V0"), b=sceneTimelineState(539,"V0");
  assert.deepEqual(a.target,REST); assert.deepEqual(a.target,b.target);
  for(const key of ["joints","owner","seedCenter","seedVertices","morph","halo","sensor","camera","gripClosed"] as const) assert.deepEqual(a[key],b[key]);
  assert.equal(a.resting,true); assert.equal(b.resting,true);
});

test("V1 is a direct-FK ablation, V3 isolates camera, and V2 changes only the waypoint",()=>{
  const v0=sceneTimelineState(220,"V0"),v1=sceneTimelineState(220,"V1"),v2=sceneTimelineState(220,"V2"),v3=sceneTimelineState(220,"V3");
  assert.deepEqual(v1.camera,{zoom:1,offsetX:0,offsetY:0});
  assert.notDeepEqual(v0.camera,v1.camera);
  assert.equal(v1.ik.status,"fk-control");
  assert.deepEqual(v3.camera,{zoom:1,offsetX:0,offsetY:0});
  assert.equal(v3.ik.status,"solved");
  assert.deepEqual(v0.target,v3.target);
  assert.notDeepEqual(v0.target,v2.target);
  for(const variant of ["V0","V1","V2","V3"] as const)assert.equal(sceneTimelineState(539,variant).frame,539);
});

test("state data matches in a fresh Node process and arbitrary frame order",()=>{
  const expected=Array.from({length:540},(_,frame)=>sceneTimelineState(frame));
  const shuffled=Array.from({length:540},(_,i)=>(i*193)%540);
  for(const frame of shuffled) assert.deepEqual(sceneTimelineState(frame),expected[frame]);
  const script=fileURLToPath(new URL("../scripts/state-hash.mjs",import.meta.url));
  const fresh=JSON.parse(execFileSync(process.execPath,["--experimental-strip-types",script],{encoding:"utf8"}));
  assert.equal(fresh.composition.frames,540);
  assert.equal(fresh.composition.fps,30);
  assert.equal(fresh.composition.width,640);
  assert.equal(fresh.composition.height,360);
});
