import test from "node:test";
import assert from "node:assert/strict";
import { LAB003, LAB003_IDS, LAB003_DISK, LAB003_NEGATIVE_REVERSED, LAB003_NEGATIVE_SHIFTED, LAB003_NEGATIVE_TOPOLOGY, LAB003_ROUNDED_SQUARE, lab003State, verifyLab003Grid } from "./studies.ts";
import { validateMorphPair } from "./geometry.ts";

test("LAB-003 retains all twenty R002 IDs, controls and technical states",()=>{
  assert.equal(LAB003.length,20);
  assert.deepEqual(LAB003.map(x=>x.id),LAB003_IDS);
  assert.ok(LAB003.every(x=>x.intention.length>0&&x.control.length>0));
  assert.deepEqual(LAB003.filter(x=>x.status==="negative-validator").map(x=>x.id),["M04","M05","M11","M13","M15","M17"]);
});

test("twenty 150-frame state grids are deterministic under shuffled access",()=>{
  const grid=verifyLab003Grid();
  assert.equal(grid.length,20);
  assert.ok(grid.every(x=>x.frames===150&&x.deterministic));
  for(const id of LAB003_IDS){
    const expected=Array.from({length:150},(_,f)=>lab003State(id,f));
    for(let i=0;i<150;i++){
      const f=(i*37)%150;
      assert.deepEqual(lab003State(id,f),expected[f]);
    }
  }
  assert.throws(()=>lab003State("M01",150),RangeError);
});

test("matched morph control shares exact endpoints and rejects all authored negatives",()=>{
  assert.equal(validateMorphPair(LAB003_DISK,LAB003_ROUNDED_SQUARE).length,0);
  assert.equal(lab003State("M02",30).progress,lab003State("M03",30).progress);
  assert.equal(lab003State("M02",119).progress,lab003State("M03",119).progress);
  assert.notEqual(lab003State("M02",60).progress,lab003State("M03",60).progress);
  assert.ok(validateMorphPair(LAB003_DISK,LAB003_NEGATIVE_SHIFTED).length>0);
  assert.ok(validateMorphPair(LAB003_DISK,LAB003_NEGATIVE_REVERSED).length>0);
  assert.ok(validateMorphPair(LAB003_DISK,LAB003_NEGATIVE_TOPOLOGY).length>0);
  for(const id of ["M04","M05","M11","M13","M15","M17"] as const){
    const state=lab003State(id,75);
    assert.equal(state.status,"negative-validator");
    assert.ok(state.diagnostic?.length,`${id} diagnostic`);
  }
});
