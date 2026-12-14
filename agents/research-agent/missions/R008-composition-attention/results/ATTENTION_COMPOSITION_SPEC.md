# AttentionSpec / CompositionSpec v0.3 — contratos candidatos
Status proposed/not_rendered/schemaApproved=false. v0.2 permanece autoridade. Não implementar engine, schema ou alterá-los. R004 tempo/transforms/read/paint, R005 text, R006 rig, R007 generator/data preservados.
| Entidade | Campos candidatos | Invariantes |
|---|---|---|
| Envelope/shot | specVersion,caseId,status,renderStatus,schemaApproved,fps,D,viewport,seed,shot,visualDNA | frame inteiro, D>0, local [0,D), auto/exact conforme brief |
| CompositionSpec | safeRect, layoutRegions, palette roles, camera policy, transform space, paint order, semantic groups, geometry envelopes | unidades px, no universal thirds, positive bounds, same depth for contacts, bg exception |
| Object/data | objectId,recordId,value,unit,category,synthetic,source,meaning | key estável, provenance/label, no fake numbers |
| Layer | layerId,objectId,family,role,space,zIndex,startFrame,endFrame,geometry,base,readRefs | lifetime≠visible; unique z/id, camera logical not focal, no ambiguous writers |
| AttentionSpec | task, beatId, mode single/relational, focusLayerId, targetLayerIds, requiredSupportIds, priorityMap, relationId, cue, handoff, ROIPolicy, requiredProps | focus anchor in targets, relational >=2 distinct necessary operands, support distinct, priorities per beat, all lifetimes cover beat |
| ROI | layerId,space,method,paddingPx,envelopeRef,status,occlusionPolicy | projected AABB/list union, not gaze; never silently clip out |
| ReadingWindow | windowId,layerIds,focusBeatId,requestedRange,requirements,estimatedRanges,status | joint intersections, full reveal/alpha/semantic/layout, pending font/raster, no observed reading |
| Event | eventId,frame,anchorFrame XOR derive,after,meaning | acyclic, offsets>=0, nominal event vs sample b−1 |
| Action | actionId,layerId,property,startFrame,endFrame,from,to,curve,blend,post,trigger | replace canonical channel; from-to C0, lifetime, typed step enums, no overlap |
| ConflictRule | conflictId,kind,scope,participants,thresholds/units,actionPolicy,severity | explainable, case-specific thresholds, no claim gaze; hard vs review |
| ProxyPolicy | feature definitions, sample order, epsilon, alpha/geometry model, foreground sets, counts, unknowns | raw vector; no fake precision; f0 delta excluded; thresholds not universal |
| Variant | variantId,removeLayerIds,removeActionIds,actionOverrides,reason,confounds | same semantic data/message/D, target/support remain, revalidate |
| Observation | status,method,protocolId,artifactRef?,participant/task/device?,validCoverage?,metrics? | not_measured in this case, null data; future privacy/authorization; no fabricated gaze |
| QA | criticalFrames,pause,checks,evidenceIds,fontGate,visibilityStatus,dataReview | checks separate; bounds vs actual ink/pixels, human review separate |

## Case profile
One 600f shot, 1920×1080, y-down, sRGB, camera identity. Layer types rect/background, text (raw/canonical, baseline, planned envelope, fontRef), chart-card (opaque group at alpha1, labels and fixed bars within rect), axis (label group), rounded-square token center, rail, target-ring, decor-outline-rect with offset position, logical cam. Base fields alpha [0,1], position vec2 for token/decor, geometry local bounds explicit; other geometry fixed. All text full reveal throughout active lifetime, card+axis group alpha ramps before compare. No hidden state; variant overrides action intervals and trigger only; V2 removes decor layers and tracks. Paint order z unique ascending; bg and rail below, decor below panels, marker above rail/ring. Target-ring is support/choice cue and intentionally overlapped by token at arrival; ring outline not opaque. Header/decision/summary screen-space. Cards world-space identity, labels projected with card, no separate double K. Data A=8/B=5 min synthetic, exact bar widths48*value, baseline x680, domain0..10, labels and axis stable; decision after comparison starts and both full, not claim all criteria. 
v0.2 projection: copy shot, layerIds/roles/lifetimes/descriptions, beats and legacy focusLayerId (for relation anchor panel-A); include note target B and shared axis necessary, projection lossy not approval. Reverse cannot infer relation or AOIs. 
## Resolver and diagnostics
See ATTENTION_MODELS. Validate schema shape (candidate only), finite/units, refs/lifetimes, group membership, role/cam, target/requiredSupport, event DAG, writer/trigger/from-to, world/screen/clip, semantic source and encoding. Per sample determine alpha, presence, projection and padding, safe margins, union overlap for required groups, higher opaque candidates and decorative background overlaps separately; geometry bounds not pixels. Windows from complete nominal state and planned envelope safety; real font/layout/visibility pending. Compare variants, check true quiet state after pause, not only no tracks. Diagnostics {code,variantId,beatId,layerIds,startFrame,endFrame,expected,actual,unit,stage,certainty,recommendation}. No scoring gaze or comfort.
## Negative fixtures proposed
| Code | Mutation | Result |
|---|---|---|
| E-FOCUS-MISSING | target nonexistent or lifetime ends midbeat | reject |
| E-FOCUS-CAM | camera primary | reject |
| E-RELATION | relational only A or duplicate A | reject |
| E-SUPPORT | missing axis or support same target | reject |
| E-PRIORITY | target ambient/removable in beat | reject |
| E-ROI | negative padding or wrong space | reject |
| E-BOUNDS | projected text outside safe rect | reject planned bounds or replan |
| E-OCCLUSION | higher opaque overlay intersects target | report candidate risk; full actual cover blocks visual QA |
| E-OVERLAP | sum duplicated intersections | union test fails |
| E-EXPOSURE | window includes alpha<1 or partial reveal | reject window |
| E-JOINT | add separate A/B durations | reject relational math |
| E-DATA | change 5→7 in B or scale x | reject semantic |
| E-UNIT | omit min or compare other unit | reject |
| E-SYNTH | remove fictitious label | reject |
| E-DECIDE | select B before both operands full | reject causal predicate |
| E-WRITER | two replace position tracks | reject |
| E-EVENT | cycle/negative offset/f=D | reject |
| E-STEP | one-frame smooth interpolation | reject |
| E-SPACE | camera twice, HUD parent world | reject |
| E-ALPHA | alpha >1 or NaN | reject |
| E-FONT | hash null but ink marked measured | reject |
| E-TEXT | NFC mismatch or split mark | R005 reject |
| E-LOD | remove essential comparison operand | reject |
| E-PAUSE | change visible phase in final hold | reject case constraint |
| E-GAZE | proxy tagged measured gaze or fixation | reject metadata |
| E-METRIC | unknown contrast set0 or score=probability | reject claim |
| E-FLASH | risky repeated flash | do not render; review design |
| E-CACHE | frame order affects pure state | future seek test failure |
Negatives are proposed validation fixtures; selected arithmetic/structural mutations actually checked separately in handoff. No official schema tests. Future versioning/adapter/migration, actual font/paint/color/precision, data provenance, multi-focus and observation schema review needed. R009/R010 planned, no start.

## Resolução de variantes e limites dos checks
Após remover layers decor opcionais, filtrar apenas referências opcionais de priorityMap.ambient, intentionalOverlaps e conflictRules participants; regras sem decor ficam N/A, não valor perceptual zero. Nunca filtrar targetLayerIds, requiredSupportIds, data/semantic groups ou readingWindows para fazer variante passar. Resolver overrides antes de validar event triggers e tracks. Caso usa envelopes conservadores e card opacity em alpha1, não alpha composited raster. E-FOCUS, E-RELATION, E-SUPPORT, E-EVENT, E-WRITER/from-to, E-OVERLAP, E-BOUNDS, E-OCCLUSION (detecção de interseção), E-DATA (aritmética) e par low-contrast foram checados em microcasos JS selecionados; não afirmar implementação de todos os negativos ou schema oficial.
