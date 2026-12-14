# VisualMetaphorSpec / NarrativePlanSpec v0.3 candidates
Status proposed, schemaApproved=false, v0.2 authority. No schema/engine implementation or gate decision. Coordinate with R004–R008 contracts, not replace. 
| Entity | Candidate fields | Required invariants |
|---|---|---|
| Brief | briefId, purpose, genre, audience/locale, tone, D,fps, shotCountPolicy, provenance, assumptions | D integer, exact count only if asked, unknown marked |
| Proposition | propositionId,predicate,args,statement,scope,modality,origin,required | type/arity, factual source or fictional rule, not invent data |
| DomainGraph | domainId,kind,nodes,relations | unique IDs, refs, typed predicates, ordered args/conditions |
| Mapping | mappingId,sourceGraphId,targetGraphId,entityPairs,relationPairs,level,allowedInferenceIds,unmappedAttributes,limits | explicit partial mapping, source/target not reversed, preserve scope/proposition |
| InferenceGuard | inferenceId,statement,kind,scope,mitigation,counterexample | allowed/forbidden disjoint, no unsupported assertion; unknown retained |
| Alternative | proposalId,signature,representation,selectionRationale,tradeoffs,mappingId,assertedInferenceIds,shots,coverage,semanticRules | same brief and required P, different structure, revalidate |
| Shot | shotId,startFrame,durationInFrames,type, familyDominant/familiesSecondary,visualDNA,seed,beats,layers,events,actions,readingWindows | no overlap here, contiguous, local frames, unique IDs |
| Beat | beatId,startFrame,endFrame,focusLayerId,targetLayerIds,supportLayerIds,mode,intent,handoff,propositionIds,coverageRole,roiPaddingPx | complete partition, target lifetimes, relational>=2, camera excluded |
| Witness | propositionId,shotId,beatId,layerIds,eventIds,range,criterion | nonempty witness for every required P, state predicates at frames |
| Object/motif | objectId,motifId,entityId,representation,geometry | same semantic entity can have new depiction; motif ≠ object; no fake continuity |
| Layer | layerId,objectId,entityId,motifId,role,family,space,zIndex,startFrame,endFrame,geometry,base,readRefs | finite/typed, unique z per shot, state by frame, camera logical |
| Event/action | R004 fields anchor XOR derive/after, trigger, channel, from/to, curve, replace/hold | DAG, offsets/ranges, no writer overlap, causal predicates separate |
| Reading/ROI | layerIds,interval,full reveal/alpha, stable planned envelope, status, focus anchor | planned only, glyph/ink/actual occlusion pending |
| Provenance | evidenceIds,source/license/version,assetPolicy,authoring | code-only, no external assets/copy, font hash pending |
| Diagnostics | code,proposal/shot/beat/frame,ids,expected,actual,severity,certainty,remedy | exact checks vs review, unknown ≠ zero |
| Observation | renderStatus,measurementStatus, gaze/comprehension/comfort/preference/originality | not_measured, null in R009 |
## Candidate case profile
Global unique shot/layer/event/action/beat IDs (prefixed by shot). Data entities tA/tB/tC are fictional contributions categorical, not numerical measurements; geometry dimensions purely staging. tJ connection, tR result; optional s-marker is symbolic cue, not contributor. Each representation has distinct objectId per shot; semantic entityId/motifId persists; explicit handoff descriptions on cuts. Within living shot objects stable. Main source graph tiles/joins/signal; literal graph fan-in; abstract typography aligned block and bracket. All three mappings share target graph and P1–P4, allowed IDs p1..p4 and guard IDs g1..g5. Source nodes per map named prefix and relation rows referencing target proposition; no unsupported mapping. 
Geometry profiles: bg rect screen; text fixed bounds + raw/NFC/font/size/baseline; moving text-group localBounds + position, letter baseline local; tile localBounds/shapeBounds/labelInkEnvelope/markerShape, position vec2; fixed glyph-free rect/circle/outline/line/edge, bounds include stroke conservatively; opaque card with label envelope; edge lines with alpha; result text; camera identity. All base alpha; when no lifetime, absent; no hidden simulation. Geometry is conceptual, not a supported renderer. No random draw; seed709 reserved. 
Reading windows require stable full alpha/reveal and planned safe envelope; some labels appear in short shots, no duration sufficiency claim. Nominal contrast and higher-layer intersections as proxies; no actual ink or raster. ROI=AABB +12px, union for relational focus; no gaze. 
v0.2 projection drops additional targets/mapping/action details, preserves shots, beats, focusLayerId and lifetimes/descriptions, notes loss. Never infer missing map from legacy. Future migrations, adapter typing and official schema/negative suite required.
## Proposed negative cases
| Code | Mutation | Expected |
|---|---|---|
| N-MAP-REF | missing source/target node | reject |
| N-MAP-ARGS | swap ordered args of only_after | reject |
| N-MAP-MODE | fictional rule promoted to factual | reject |
| N-MAP-CLAIM | explicit forbidden inference asserted | reject |
| N-MAP-LIMIT | omit counterexample/mitigation | review/block semantic plan |
| N-COVER | remove P3 witness | reject |
| N-IDENTITY | duplicate or merge A/B/C IDs | reject |
| N-DATA | geometry length claimed quantitative without source | reject |
| N-CAUSAL | send/result before prerequisites | reject |
| N-EDGE | join before both ends seated | reject |
| N-DURATION | total899/901 or overlapping shots | reject |
| N-FOCUS | missing/expired target, camera target, relational single | reject |
| N-EVENT | cycle, derive mismatch, terminal event | reject |
| N-WRITER | duplicate replace, bad trigger/from-to | reject |
| N-TEXT | missing accent/NFC mismatch, fallback approved without hash | reject or font gate |
| N-BOUNDS | envelope outside safe rect | replan |
| N-PAUSE | visible motion after hold begins | reject case constraint |
| N-DIVERSITY | only palette/seed differ | insufficient structural alternative |
| N-GAZE | label ROI as measured attention | reject claim |
| N-INTERPRET | viewer infers equal contributions or universal rule | future semantic review, not automatic detected |
Negative tests selected structural/analytic only; actual visual interpretation, accessibility, clarity and taste require preview and separately authorized human observation. R009 does not execute R010.

## Case-specific adapter and negative-check notes
NARRATIVE_CASE.md clarifies intro shape fitting, circle outer radius, outline stroke inset, dark motif fill and edge AABB. Inputs in sampled JSON are unchanged; bounds represent planned envelopes and labels nested within group. No claim actual rendered geometry. Selected negative data microchecks N-MAP-REF/ARGS/MODE/CLAIM, N-COVER, N-DURATION, N-FOCUS, N-EVENT(order), N-WRITER(overlap/from), N-IDENTITY(missing/merged), N-EDGE, N-CAUSAL, N-DIVERSITY, N-BOUNDS were executed as isolated JS mutations; other negatives remain proposed. Explicit forbidden IDs can be checked, unanticipated reader inference cannot be automatically ruled out.
