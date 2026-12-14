import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { B01_JOINTS, B01_JOINTS_RIG, b01JointsState } from "./b01-joints.ts";

const original=JSON.parse(readFileSync(fileURLToPath(new URL("../../V001/fixtures/B01.json",import.meta.url)),"utf8"));

test("B01-JOINTS is a separate extension and preserves static source joints exactly",()=>{
  assert.equal(B01_JOINTS.sourceFixtureId,original.fixtureId);
  assert.equal(B01_JOINTS.durationInFrames,original.durationInFrames);
  assert.equal(B01_JOINTS.fps,original.fps);
  assert.deepEqual(B01_JOINTS.originalJoints,{
    shoulder:{x:original.characterJoints[0].x,y:original.characterJoints[0].y},
    elbow:{x:original.characterJoints[1].x,y:original.characterJoints[1].y},
    wrist:{x:original.characterJoints[2].x,y:original.characterJoints[2].y},
  });
  assert.ok(Math.abs(B01_JOINTS_RIG.upperLength-120.4159458)<1e-6);
  assert.ok(Math.abs(B01_JOINTS_RIG.lowerLength-107.7032961)<1e-6);
});

test("the 150-frame B01-JOINTS proposal preserves reach, the negative branch and a real rest hold",()=>{
  for(let frame=0;frame<150;frame++){
    const state=b01JointsState(frame);
    assert.equal(state.ik.status,"solved",`f${frame}`);
    if(state.ik.status==="solved")assert.equal(state.ik.branch,-1);
  }
  assert.deepEqual(b01JointsState(0).target,b01JointsState(149).target);
  assert.deepEqual(b01JointsState(119).target,b01JointsState(120).target);
  assert.throws(()=>b01JointsState(150),RangeError);
});
