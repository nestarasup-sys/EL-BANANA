# TypographicLayerSpec v0.3 — contrato candidato
Proposed, não schema aprovado. EVD-R005-004–021,033–039. Extende conceitualmente LivingShotSpec R004; v0.2 continua autoridade. 
## Dados e invariantes
| Entidade | Campos candidatos | Regras |
|---|---|---|
| Text | textId, rawText, canonicalText, normalization, language, script, direction, semanticRole, dataConstraints | NFC canônica, raw preservada, offsets explícitos, sem alterar informação |
| FontAsset | fontId,family,version,source,license,licenseSource,status,sha256,faceIndex,axes,features,coverage,approval | candidato pode null, render exige versão/hash/licença/cmap/approval reais; fallback fail closed |
| Layout | fixedLines/lineBreakPolicy,width,baseline,lineHeightPx,alignment,writingMode,fontSizePx,axisPolicy,inkBounds,advanceBounds,layoutHash | no relayout implícito; lines reconcilia string; bbox real separado de planned envelope |
| GlyphRun | runId,fontRef,faceIndex,axisValues,features,script,lang,direction,offsetUnit,sourceRange,glyphs[] | glyphId local à fonte, cluster range, x/yAdvance,x/yOffset, inkBounds, attachmentGroup; sem IDs inventados; pending se não shape |
| Spans/Groups | spanId,sourceRange,role,style,groupId,glyphRefs | offsets em canonical mapping, sem split de mark/ligature; grupo seguro após shape |
| Mask/Path | maskId,type,space,units,bounds,progressChannel,clipRule; pathId,segments,arcLengthTolerance,orientation,offset | máscara em espaço declarado, fully open cobre ink; path regular e fit |
| Layer | layerId,objectId,geometry,space,role,zIndex,startFrame,endFrame,base,transformParent,focus refs | lifetime separado de visibility; screen/world/camera conforme R004 |
| Action | actionId,layerId,property,from,to,curve,[a,b),trigger,blend,post | canonical channel, writer conflict, finite values, units, endpoints b-1; event b |
| ReadingWindow | layerId,startFrame,endFrame,status,requires | lifetime + beat focus (no case), full reveal/alpha/estabilidade/size/contrast/occlusion; unknown real |
| SemanticConstraint | text literal, numeric value/unit, locale, eventId, expected state | no fake number, no interpolation enum, unchanged semantic text through masks |
| QA | fontGate, visibilityStatus, criticalFrames, negatives, variant, evidenceIds | data vs render; no measured without evidence |
Case profile geometry typographic-layer usa text NFC, lines, fontRef, baseline [x,y], lineHeightPx, fill, features, plannedInkEnvelope [x,y,w,h], mask left-to-right-clip; base.position is additional screen offset, reveal and alpha in [0,1]. All 3 texts informative. Font candidate_not_acquired, glyphRun pending, ink bounds unknown. No dynamic axes, spans, path in main fixture; supplementary microcases only. Variant overlay removes/replaces actions or base channel values; same layer IDs/text/lifetime; additionalActions unique and checked; V1 no text motion but nontext actions remain. No arbitrary code/eval. 
## Compile/sample
    validate manifest shape, ids, D/fps, beats, lifetimes, refs
    require font/license exact for execution; NFC + raw mapping
    shape runs, resolve bidi, breaks, safe groups, actual ink
    validate layout fit, axis ranges, path length, clip coverage
    resolve DAG and actions/variant overrides; reject writers
    sample arbitrary f, re-shape iff shaping key changes
    project once per space, compose masks, check candidate windows
    return diagnostics {code,layer,range,expected,actual,stage}
Technical negatives (proposed): E-FONT-HASH asset null/mismatch; E-FALLBACK unapproved host; E-GLYPH missing mark/.notdef; E-NFC map stale after normalize; E-SPAN split U+0327 or fi ligature; E-BIDI reverse manually; E-AXIS unsupported/out-of-range wdth; E-REF missing font/mask; E-LAYOUT overflow line or changed baseline; E-CLIP full reveal cuts circumflex; E-PATH cusp/short path; E-WRITER duplicate reveal; E-INTERVAL action outside lifetime; E-FOCUS cam or inactive text; E-READ starts before reveal==1 or occluded; E-DATA “R$ 1.234,56” altered decimal/unit; E-SPACE double camera HUD; E-SEMANTIC text shown before causal event; E-CACHE font hash missing; E-RENDER no font/preview but marked approved. Reject structure/semantic errors; actual visibility and readability require preview. 
## Compatibility
v0.2 maps layerId/objectId/family/role/lifetime/z/description, beat focus and handoff; no approved schema changes. R004 candidate maps typed actions, events, transforms, spaces, ROI, variants, identity; text geometry adds shaping and reading, not approved R004 schema. Reverse migration cannot invent glyph runs or timing. Adapter must version normalization, locale, font metrics, coordinate sign, units, colors, mask policy, numeric precision; test negatives and migrations before adoption. 
No timing universal; data sample can verify reveal and alpha only, not gaze or actual legibility. Distinguish available full exposure, focus-constrained candidate and measured comprehension. R008 attention/R010 visual taste later, R006 not started.
