import test from "node:test";
import assert from "node:assert/strict";
import { applyTransform, approximateArcLength, attachmentToWorld, circleSupportContact, composeTransform, contourWinding, distance, evaluateRigHierarchy, forwardKinematics, invertTransform, morphContour, radians, reparentPreservingWorld, sampleCubicByArcLength, signedArea, solveIK2R, squashAroundPivot, validateMorphPair, type ArmRig, type Cubic } from "./geometry.ts";
import { LAB003_DISK, LAB003_NEGATIVE_REVERSED, LAB003_NEGATIVE_SHIFTED, LAB003_NEGATIVE_TOPOLOGY, LAB003_ROUNDED_SQUARE } from "./studies.ts";

const close=(a:number,b:number,e=1e-7)=>assert.ok(Math.abs(a-b)<=e,`${a} != ${b}`);
const rig:ArmRig={root:{position:{x:720,y:500},rotation:0,scale:1},upperLength:220,lowerLength:180,shoulder:{min:radians(-150),max:radians(90)},elbow:{min:radians(20),max:radians(155)},bend:1,minAbsSin:0.05,epsilon:1e-6};

test("hierarchical transforms compose and invert under a uniform root",()=>{
  const parent={position:{x:100,y:40},rotation:radians(30),scale:1.2};
  const child={position:{x:20,y:-5},rotation:radians(-10),scale:0.8};
  const composed=composeTransform(parent,child);
  const p={x:4,y:9};
  const world=applyTransform(p,composed);
  const local=invertTransform(world,composed);
  close(local.x,p.x); close(local.y,p.y);
  assert.equal(composed.scale,0.96);
});

test("rig hierarchy resolves parents in any declaration order and rejects cycles",()=>{
  const nodes=[
    {id:"wrist",parent:"elbow",local:{position:{x:10,y:0},rotation:0,scale:1}},
    {id:"root",parent:null,local:{position:{x:5,y:4},rotation:Math.PI/2,scale:2}},
    {id:"elbow",parent:"root",local:{position:{x:3,y:0},rotation:0,scale:1}},
  ] as const;
  const out=evaluateRigHierarchy(nodes);
  assert.deepEqual(out.get("root")?.position,{x:5,y:4});
  assert.ok(distance(out.get("wrist")!.position,{x:5,y:30})<1e-9);
  assert.throws(()=>evaluateRigHierarchy([{id:"a",parent:"b",local:{position:{x:0,y:0},rotation:0,scale:1}},{id:"b",parent:"a",local:{position:{x:0,y:0},rotation:0,scale:1}}]),/cycle/);
  assert.throws(()=>evaluateRigHierarchy([{id:"a",parent:"missing",local:{position:{x:0,y:0},rotation:0,scale:1}}]),/missing rig parent/);
});

test("forward kinematics uses local +x bones in y-down coordinates",()=>{
  const result=forwardKinematics(rig,{shoulder:0,elbow:Math.PI/2});
  assert.deepEqual(result.elbowWorld,{x:940,y:500});
  close(result.wristWorld.x,940); close(result.wristWorld.y,680);
});

test("analytic IK solves the R006 grasp, verifies its residual and locks its branch",()=>{
  const result=solveIK2R(rig,{x:920,y:620},1);
  assert.equal(result.status,"solved");
  if(result.status!=="solved")return;
  close(result.residual,0,1e-6);
  close(result.shoulder*180/Math.PI,-15.7223868,1e-5);
  close(result.elbow*180/Math.PI,109.4712206,1e-5);
  assert.equal(result.branch,1);
});

test("unreachable and singular targets return diagnostic states instead of fake contact",()=>{
  const outer=solveIK2R(rig,{x:1170,y:500},1);
  assert.equal(outer.status,"unreachable");
  if(outer.status==="unreachable"){
    assert.equal(outer.reason,"outside-annulus");
    close(outer.nearestUnconstrained.x,1120); close(outer.nearestUnconstrained.y,500); close(outer.residual,50);
  }
  const singular=solveIK2R(rig,{x:1120,y:500},1);
  assert.equal(singular.status,"invalid-constraints");
  if(singular.status==="invalid-constraints")assert.equal(singular.reason,"singular");
  assert.notEqual(outer.status,"solved");
});

test("joint limits reject candidates without clamping",()=>{
  const narrow={...rig,shoulder:{min:radians(40),max:radians(50)}};
  const result=solveIK2R(narrow,{x:920,y:620},1);
  assert.equal(result.status,"invalid-constraints");
  if(result.status==="invalid-constraints")assert.equal(result.reason,"joint-limit");
});

test("attachment transfer preserves world position and orientation across parents",()=>{
  const parentA={position:{x:10,y:20},rotation:radians(35),scale:1};
  const parentB={position:{x:100,y:-30},rotation:radians(-12),scale:1};
  const original={owner:"A",localPosition:{x:14,y:8},localRotation:radians(6)};
  const world=attachmentToWorld(original,parentA);
  const transferred=reparentPreservingWorld(world,"B",parentB);
  const after=attachmentToWorld(transferred,parentB);
  close(distance(world.position,after.position),0); close(world.rotation,after.rotation);
  assert.equal(transferred.owner,"B");
});

test("cubic arc-length sampling has stable endpoints and near-equal traveled distances",()=>{
  const curve:Cubic=[{x:0,y:0},{x:0,y:120},{x:120,y:120},{x:120,y:0}];
  const total=approximateArcLength(curve,2048);
  assert.ok(total>220);
  const points=Array.from({length:5},(_,i)=>sampleCubicByArcLength(curve,i/4,2048));
  assert.deepEqual(points[0],curve[0]); assert.deepEqual(points[4],curve[3]);
  const arcSegments=Array.from({length:4},(_,quarter)=>{
    let length=0,previous=sampleCubicByArcLength(curve,quarter/4,2048);
    for(let i=1;i<=32;i++){
      const point=sampleCubicByArcLength(curve,(quarter+i/32)/4,2048);
      length+=distance(previous,point);previous=point;
    }
    return length;
  });
  assert.ok(Math.max(...arcSegments)-Math.min(...arcSegments)<0.2);
});

test("morph gate requires the same contour, landmark order, winding and vertex topology",()=>{
  assert.deepEqual(validateMorphPair(LAB003_DISK,LAB003_ROUNDED_SQUARE),[]);
  const middle=morphContour(LAB003_DISK,LAB003_ROUNDED_SQUARE,0.5);
  assert.equal(middle.vertices.length,8);
  assert.equal(contourWinding(middle),"cw");
  assert.ok(signedArea(middle.vertices.map(v=>v.point))>0);
  assert.match(validateMorphPair(LAB003_DISK,LAB003_NEGATIVE_SHIFTED).join(" "),/landmark/);
  assert.match(validateMorphPair(LAB003_DISK,LAB003_NEGATIVE_REVERSED).join(" "),/winding/);
  assert.match(validateMorphPair(LAB003_DISK,LAB003_NEGATIVE_TOPOLOGY).join(" "),/topology/);
  assert.throws(()=>morphContour(LAB003_DISK,LAB003_NEGATIVE_TOPOLOGY,0.5),/topology/);
});

test("squash around a contact pivot preserves ideal 2D area and pivot position",()=>{
  const pivot={x:14,y:28}, point={x:24,y:38};
  const transformed=squashAroundPivot(point,pivot,1.2);
  close((transformed.x-pivot.x)*(transformed.y-pivot.y),(point.x-pivot.x)*(point.y-pivot.y));
  assert.deepEqual(squashAroundPivot(pivot,pivot,1.2),pivot);
  assert.throws(()=>squashAroundPivot(point,pivot,0),/positive/);
});

test("support contact reports circle-center and edge support independently",()=>{
  const support={left:0,right:10,top:20};
  const centered=circleSupportContact({x:5,y:19},1,support);
  assert.equal(centered.centerSupported,true);assert.equal(centered.edgeSupported,true);assert.equal(centered.valid,true);
  const edge=circleSupportContact({x:10.5,y:19},1,support);
  assert.equal(edge.centerSupported,false);assert.equal(edge.edgeSupported,true);assert.equal(edge.valid,true);
  const overhang=circleSupportContact({x:12,y:19},1,support);
  assert.equal(overhang.centerSupported,false);assert.equal(overhang.edgeSupported,false);assert.equal(overhang.valid,false);
  const gap=circleSupportContact({x:5,y:18},1,support);
  assert.equal(gap.touching,false);assert.equal(gap.valid,false);
});
