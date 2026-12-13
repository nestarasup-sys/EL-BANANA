# MotionGraphicsLayerSpec v0.3 — contrato candidato R007
proposed / not_rendered / schemaApproved=false. Extensão conceitual R004–R006; v0.2 continua autoridade. Nenhum schema editado. Declarativo allowlist de geradores, sem eval/shader externo arbitrário; adapters e implementação futura após gates.

| Entidade | Campos candidatos | Invariantes |
|---|---|---|
| Envelope/Shot | specVersion, status, renderStatus, schemaApproved, caseId, fps, durationInFrames, viewport, seed, shot, visualDNA | integer fps/D, frame [0,D), count only exact, camera logical, code-only |
| Beat | beatId,startFrame,endFrame,intent,focusLayerId,handoff | contiguous, lifetime focal cobre beat, cam nunca foco; visibility planned |
| Object/data | objectId,dataKey,meaning,recordId,unit,value,category,synthetic,source,observedAt? | identidade ≠ motivo/layer; provenance e label fictício, IDs únicos, no fake observations |
| Layer | layerId,objectId?,family,role,space,zIndex,startFrame,endFrame,geometry,base,readRefs | defaults tipados, world/screen, paint order estável, lifetime ≠ visibilidade |
| Geometry/generator | generatorId,type,version,geometry,params,units,seedPolicy,namespace,addressPolicy,stableIds,bounds,framePolicy | allowlist, finite, seed explícita, parâmetros congelados, sem ordem global |
| Emitter | birthSchedule, rate rational, lifetimeFrames, maxActive, maxTotal, overflowPolicy, particleIdPolicy | [birth,death), count cap, somente decor degradável |
| Field/wave | fieldId,space,unit,formulaId,parameters,boundaryPolicy,integratorRef | px/s, t seconds, finite, eps/limits, dt; not real physics claim |
| Graph | graphId,nodes,edges,directed,weightUnit,layoutPolicy,propagationPolicy | unique references, no phantom edge, independent topology/layout, tie-break |
| Mapping | dataRef,markId,encoding,domain,range,unit,baseline,missingPolicy,stage,aggregationKeys | exact immutable values, inverse/semantic checks, label/reveal not fake value |
| State | policy pure|precomputed|checkpointReplay, initialState,inputHash,algorithmVersion,dt/substeps?,checkpointStride?,serialization,precision | no previous visited frame, complete checkpoints, cache key |
| Density | dataMarkCount,decorCap,activeCap,maxDrawEstimate,regionBudget,overflowPolicy | distinguish informative/ambient, cap not gaze/throughput; fail if data lost |
| Event | eventId,frame,anchorFrame XOR derive,after,meaning | acyclic, offsets >=0, f<D |
| Action | actionId,layerId,property,startFrame,endFrame,from,to,curve,blend,post,trigger | replace channel, no alias overlap, from prior hold, endpoint b−1 event b |
| Variant | variantId,removeLayerIds,removeActionIds,geometryOverrides | existing IDs; all checks repeated; data/focus/message/D fixed |
| SemanticConstraint | constraintId,kind,parameters,atFrame? | predicate over resolved values, not narrative assertion alone |
| QA | pauseInterval,criticalFrames,checks,evidenceIds,visibilityStatus,fontAssets | data vs raster separate; no approved visual claim |

## Perfil MG-R007-01
Generator types unit-row-transport-v1, keyed-dot-band-v1, sine-wave-polyline-v1, zero-baseline-bars-v1, declarative-static-rect/rails/text/camera. No arbitrary expressions: formulas defined below/GENERATIVE_MODELS. Coordinates explicit y-down px; camera fixed identity in world; labels screen. Color hex sRGB, source-over; no blend/filters in case. Data IDs A-00..A-07 etc; record objects represent unit token; layer objectId can be group motif (case null) while members have stable objectIds; layer reads data keys. Mark color is category not magnitude. Dot radius10 fixed. Transport progress scalar [0,1] from actions; position = [220+32j+960progress, y_g + A_g sin(pi progress)] with endpoints y exact via branch on p=0 or1; group status computed from start/completion events (last visible sample at destination precedes semantic completion by one frame). Single writer for progress; no direct writer position. Ambient namespace17, channels0/1 for phase x/y, address bounds in GENERATIVE_MODELS; 32 hollow dots x=180+48i+12env*sin(2pi(f−90)/120+phaseX), y=940+12env*cos(2pi(f−90)/90+phaseY), radius3, opacity .35env. Wave 81 vertices x=160+20j, y=1005+10env*sin(2pi((x−160)/400−(f−90)/120)), stroke1.5, opacity .30env. Neither represents data, separate band. env sampled track, hidden at alpha0 or no lifetime. Chart uses fixed width =32value px, zero baseline x1180; show as secondary encoding same set, not sum. Label counts only after arrival completion; synthetic header persistent. Font R005 candidate, file/hash null; render blocked pending actual shaping/bbox, no fake glyphs. Layer z unique, parent none, logical camera no draw. 
Track smoothstep n>=2 e(u), step n=1 returns to, base before first, hold after, source change may lower opacity but data tokens never dim. Type enum step only. State pure; initial params freeze, no emitter simulation in main case; emitter/field/graph contract extensions illustrated by microcases, not falsely populated with unused features. Read graph data->token/labels/bars, events/track->token status/positions, seed->decor->geometry, all -> camera/paint, no read cycle. Case variants remove decorative layers/actions or override amplitudes (transport), never delete informative marks.
## Validation order
1. Parse JSON, supported candidate version and finite values; verify units, enums, ranges, IDs and refs; reject unsupported profiles.
2. Check D/fps, local/global mapping, beat partition and focus lifetime, event DAG/anchor/after, action trigger offset/curve/interval/from-to/writer, remove/override targets, same-frame read DAG and transforms.
3. Validate data provenance/synthetic labels, count/aggregation/units, encoding range/domain, graph topology, emitter births/deaths/caps; validate RNG version/address nonalias within profile and seed bounds; state policy complete.
4. For all variants and frames: sample pure state/seek, evaluate count/position/caps/bounds/semantic predicates; compare stable IDs, repeat order test; measure geometric proxies only. Check pause includes no phase change of visible items, not only absence active tracks.
5. Render only when authorized with asset/shaping/renderer/env and tests; visual QA, pixels, compression, performance and comfort distinct. Diagnostics {code,objectId,layerId,range,expected,actual,stage}. No silent correction of failed data invariants.

## Negativos propostos
| Code | Mutação | Resultado esperado |
|---|---|---|
| E-VERSION | schemaApproved true sem decisão | reject metadata |
| E-ID | duplicate dataKey or particle ID | reject |
| E-REF | edge points absent node | reject |
| E-INTERVAL | birth>=death, action outside layer | reject |
| E-BEAT | gap/overlap or cam focal | reject |
| E-EVENT | derived cycle/negative after or f600 | reject |
| E-WRITER | direct position plus generator progress | reject |
| E-STEP | interpolate categorical label | reject |
| E-SEED | index based on paint order | arbitrary-frame/permutation fails |
| E-ADDR | i=4096 or c=16 | reject alias |
| E-STATE | missing checkpoint velocity/PRNG | reject or replay mismatch |
| E-PHASE | time wallclock in noise | determinism fails |
| E-FIELD | zero eps at singularity, unsupported dt | reject or convergence failure |
| E-DENSITY | decor cap exceeded | reject/replan as policy, no data deletion |
| E-DATA | count 23 or 25; value duplicated | reject |
| E-SYNTH | fictitious label omitted | reject semantic |
| E-UNIT | mix units or domain zero-length | reject |
| E-BASELINE | bars truncated, scale changes without axis | reject semantic/QA |
| E-AREA | r∝v when area encoding | reject |
| E-ARRIVAL | label concluded before f288 | reject |
| E-LOD | remove a token to improve render | reject |
| E-SPACE | apply K twice/HUD transformed | reject |
| E-OCCLUSION | opaque decor above focus | planned bounds or raster QA fail |
| E-PAUSE | visible wave changes after f450 | reject pause |
| E-FONT | asset hash null but render marked accepted | reject gate |
| E-MORPH | path holes unmatched | R006 reject direct interpolation |
| E-FLASH | rapid high-contrast alternating screen | visual comfort fail/review |
| E-RENDER | state hash marketed as pixel proof | reject claim |
Negatives proposed, not official validator executed. Case-specific data checks recorded separately. v0.2 export copy hierarchy, roles, family, beats/focus, lifetimes, IDs, seed, descriptive actions, duration; drop extensions only in descriptive projection, not lossless. Reverse cannot infer generators, semantic mapping/units/checkpoints; explicit migration/adapter review. R004 actions/space, R005 text, R006 rigs/morph, no schema consolidation. Version color, precision, trig/serialization, cache and errors, external assets provenance.
