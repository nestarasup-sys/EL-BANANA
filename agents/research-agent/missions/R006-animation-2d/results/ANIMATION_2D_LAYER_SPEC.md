# Animation2DLayerSpec v0.3 — contrato candidato
Proposed; no schema approved. EVD-R006-007–028,030–032. v0.2 remains authority; R004/R005 candidates unchanged. 
## 1. Entidades
| Entidade | Campos | Invariantes |
|---|---|---|
| Envelope/Shot/Beat | specVersion,status,renderStatus,schemaApproved,caseId,fps,D,viewport,seed,shot,beats | proposed/not_rendered, frame intervals half-open, contiguous beats, focus layer lifetime, no camera focal |
| Object | objectId,meaning,motifId?,dataKey? | identity independent of geometry/representation; no motif==object |
| Rig | rigId,layerId,space,rootPosition/rootScale/rootRotationDeg,joints,solver,poseTargets | world or local transform explicit; unit/positive uniform scale for analytic solver |
| Joint | jointId,parentJointId,pivot,lengthPx,limitsDeg,kind | tree, unique IDs, one parent, lengths positive actuated; terminal length0 allowed; child pivot at parent end |
| PoseTarget | poseId,target,expectedAnglesDeg?,expectedElbowWorld?,intent? | expected analytically calculated or null; not raster |
| Solver | type,targetChannel,bendSign,unreachablePolicy,singularPolicy,epsilonPx,minAbsSin,writeChannels,orientationPolicy | typed solver, read/write DAG, branch deterministic, residual and joint limits; no duplicate angle writer |
| Geometry | type,parameters,anchors,bindRef?,stroke/fill,contourIds?,fillRule,topologyPolicy | no code/eval; allowlist; coordinate space, pivots and units explicit |
| Skin optional | restVertices,triangles,weights,jointRefs,bindMatrices,correctiveShapes | weights normalized, matrices invertible, topology stable or explicit staged change |
| Layer | layerId,objectId,family,role,space,zIndex,lifetime,geometry,base | R004 compatible, separate rig/representation, logical camera not draw |
| Event | eventId,frame,anchorFrame XOR derive,after,meaning? | DAG, integer nonnegative offsets, after constraints |
| Action | actionId,layerId,property,startFrame,endFrame,from,to,trigger,curve,blend,post | canonical channel typed, interval in lifetime, unique replace, post hold, b−1 endpoint |
| Attachment | attachmentId,objectId,startFrame,endFrame,owner,anchorWorld OR jointId+offsetWorld | exactly one owner per frame, no overlapping pose writers; continuity at seam |
| Contact | contactId,startFrame,endFrame,anchorA,anchorB,tolerancePx | declared anchors and world, support/grip constraints, not physics proof |
| Variant | variantId,removeActionIds,actionOverrides | overrides existing IDs, preserve content/duration, revalidate all invariants |
| SemanticConstraint | eventId,expected | predicates on resolved states; DAG alone insufficient |
| QA | pauseInterval,criticalFrames,visibilityStatus,geometryStatus,dataReview,evidenceIds | distinction analytic vs raster; errors report ID/range/expected/actual |
## 2. Case profile
One rig analytic-2r, root fixed unit, joints shoulder/elbow/wrist, bendSign=1, limits declared. Track rig.target vec2 world, grip enum open/closed step only, sensorDeg numeric; solver owns shoulder.angle/elbow.angle (not writable by track), wrist derived FK. Geometry articulated-mechanism uses housing rect, capsule width46, joints radius25, terminal grip world-down (local +x orientation correction) and visual overlap intentional at contact. Rig layer world origin, no duplicate transform. Signal geometry rounded-rect width64 height60 anchor top-center, local gripAnchor[0,0], cornerRadius [0,30], state enum inactive/active fill mapping, position derived from attachment; signal.bottom=[topX,topY+60]; support anchors platform center top, contacts test equality for fixture only. Confirm ring decoration alpha [0,1], no numeric data. Camera base center vec2/zoom>0/θ0, d=.35 grid. Anchor IDs typed: rig.wrist resolves FK world, signal.top/bottom resolve owner world, stands.source.top etc. Unknown geometry/raster not approved. 
Sample per frame: resolve events, sample replace tracks (step 1f returns to; smoothstep n≥2 endpoints; hold from latest completed), resolve rig FK/IK and diagnostics, resolve attachments, constraints and semantic state, compute primitive local/world paths, apply camera once, composite in z order. For V2 override waypoint endpoint and next from; check C0. No overlap plans. A contact constraint failing blocks proposed scene not automatic clamp. Geometry transforms and path per frame pure. 
## 3. Validator pseudocode
    parse; version/finite; ids and ranges
    verify beat partition/lifetime/focus; event graph topological
    canonical channels/units; action triggers/overlap/from-to
    parent rig tree + transform forest + same-frame read DAG
    check length/pivot/limits/root scale/invertibility, geometry bounds
    for variant: resolve overrides; validate all tracks again
      for f in [0,D): sample; solve; validate residual/limits/branch
        evaluate attachment and contact; semantic predicates at events
        bounds/safe area; collision proxies; topology checks if applicable
      report deterministic data diagnostics; pixel tests later
    reject unsafe or unsupported render, do not mark approved
## 4. Negativos propostos
| Code | Mutation | Expected |
|---|---|---|
| E-RIG-CYCLE | elbow parent wrist | reject tree cycle |
| E-LENGTH | shoulder length0 | reject actuated length |
| E-PIVOT | elbow pivot [0,0] | reject mismatch |
| E-ROOT | scale [2,1] analytic | reject unsupported nonuniform |
| E-REACH | target [1170,500] | unreachable, residual 50 unconstrained |
| E-SINGULAR | target [1120,500] | reject singular / limits |
| E-BRANCH | flip sign at f240 | reject continuity / limit |
| E-LIMIT | q2 outside bounds | reject pose; no silent clamp |
| E-WRITER | target and direct q1 concurrently | reject derived writer |
| E-DAG | release depends active (active depends release) | reject cycle |
| E-ATTACH | two owners at f150 or missing owner | reject partition |
| E-HANDOFF | destination anchor shifted 20px | reject seam/contact |
| E-CONTACT | support y offset or release before place | reject support/predicate |
| E-COLLISION | elevated platform intersects lift | proxy reject; detailed preview later |
| E-TOPOLOGY | opposite winding, unmatched hole | reject direct morph |
| E-SKIN | weight sum .8 or inverted triangle | reject weights/geometry |
| E-PATH | zero tangent or invalid path | diagnostic/fallback declared |
| E-SPACE | apply camera to contact/hud twice | reject adapter |
| E-FOCUS | camera or inactive layer focal | reject |
| E-SEMANTIC | active before morph/release | reject predicate |
| E-PAUSE | residual animation after f420 | reject intended pause |
| E-SEED | global RNG/clock/cache missing spec | future arbitrary-frame test fails |
| E-TEXT | split combining mark / data morph | R005 reject |
Negatives are protocols, not run as industrial suite. Analytic examples unreachable/singular checked in data validation separately. 
## 5. Compatibility / future work
v0.2 projection preserves shot, beats, families, roles, lifetimes, objectIds and action descriptions; cannot reconstruct rigs/solver/attachments from v0.2 descriptions; never invent. R004 action/space/event/variant conventions inherited; R005 text as optional layer reference, not schema merge. Need versioning, migration, coordinate precision, adapters, color space, solver/geometry allowlist, collision scope, rendering and arbitrary-frame tests before approval. Determinism spec inputs frozen, versioned RNG, no runtime state, cache keys incl solver/config, geometry/assets, seed, frame/env/variant; stateful solver precompute/replay checkpoint deterministic if necessary, no previous visited frame dependence. No engine decision.
