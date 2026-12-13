# LivingShotSpec v0.3 candidato
Status proposed; schema não aprovado, não modifica v0.2. EVD-R004-028–037. Objetivo: enriquecer descrições com estado temporal verificável; não escolher renderer.
## 1. Contrato de dados
| Entidade | Campos candidatos | Invariantes |
|---|---|---|
| Envelope | specVersion,status,renderStatus,schemaApproved,caseId,fps,durationInFrames,viewport,seed,seedPolicy,sequenceId,sceneId,shot | proposed/not_rendered, schemaApproved=false; fps inteiro positivo neste perfil, D positivo |
| Shot | shotId,startFrame,durationInFrames,type,familyDominant,familiesSecondary,shotCountPolicy,visualDNA | startFrame global, count only exact, no overlap v0.2 |
| Beat | beatId,startFrame,endFrame,intent,focusLayerId,handoff,energy,plannedROI? | partição local, camada focal existente/visível planejada; camera não focal; energy ordinal textual |
| Object | objectId,meaning,motifId? | registro independente de layer, não prova continuidade |
| Group | groupId,parentId,space,position,pivot,rotationDeg,scale | forest acíclica, parent mesmo espaço, TRS válida, transform-only no case |
| Layer | layerId,objectId/null,family,role,space,zIndex,startFrame,endFrame,geometry,base,parentId?,depthFactor?,clipId?,safeAreaPolicy | lifetime, referências válidas, role camera logical, HUD screen; canais default |
| Clip | clipId,space,parentId,bounds,units | tamanho positivo, espaço coerente, sem ciclo |
| Event | eventId,frame,anchorFrame XOR derive,after,meaning | DAG, offset >=0, derived frame consistente, 0<=f<D |
| Action | actionId,layerId,property,startFrame,endFrame,from,to,curve,blend,post,trigger | lifetime, start=event.frame+offset, tipo, unidade, continuidade |
| SemanticConstraint | id,eventId,atFrame,requires[] | predicado sobre valores no frame do evento |
| Variant | variantId,description,removeActionIds,removeLayerIds,baseOverrides | refs, foco e semântica preservados; revalidar |
| QA/assets | plannedChecks,evidenceIds,fontAssets,audio | fonte pendente bloqueia render, status honesto, sem mídia externa |
ID único por namespace (shot local beat/layer/action/event, object global por vídeo); referências tipadas. Numbers finite; intervalos inteiros semiabertos. Tokens family candidatos animation-2d, motion-graphics, kinetic-typography; adapter deve mapear tokens reais aceitos. Geometry declarativa allowlist candidata, sem eval/expressões externas. Case: types rect, procedural-dot-grid, line, roundedRect, frame-outline, ring, categorical-panel, text com motifIcon opcional. Geometria rect/ring/text center anchored; line local explícita relativa a base.position; grid offset local; panel bounds screen relativo a origem [0,0]; frame-outline sem fill interior; clip bounds x,y,w,h; motifIcon relativo a text center. Font glyph layout futuro. Base default scale [1,1], pivot [0,0], rotationDeg0; halo scalar scale isotrópica. alpha [0,1], zoom/scale>0, cornerRadius <=min(w,h)/2, enum pending/ok, vec2 finite, cores hex sRGB entrada; precisão/tolerâncias futuras. Paint order zIndex ascendente para folhas, grupos transform-only, cam não desenha. 

## 2. Tempo e compatibilidade
v0.2 permanece autoridade em hierarquia, shotCountPolicy, duração, family/role, seed, beats e lifetime. Export v0.3→v0.2 conceitual: copiar metadados, reduzir action tracks a descrição de layer, mapear focus/intervalos/tokens e IDs; omitir groups/events/constraints/variants somente em projeção descritiva. Não alegar JSON validado contra schema aceito; migration/adapter requer testes futuros. v0.2→v0.3 incompleto: descrições não determinam keyframes/eventos/coords; exigir autor, não inventar. Nenhum schema editado. 
F=shot.start+f; f in [0,D), terminal D não frame. Segmento finito n>=2 u=(f-a)/(n-1); linear/smoothstep, step 1f assume to; último segment com start<=f, se terminado hold to; base se nenhum. from contínuo coincide com hold anterior; salto explicitamente motivado e review, não corrupção. Read DAG independente. Future typed add/multiply, mask/reparent, keyframes/curvas extras e checkpoints são extensões, não perfil do case. Overlap entre ações não altera duração. Overlap entre planos futuro soma durações menos overlaps declarados, não neste case. Áudio absent/hypothetical/aligned/reviewed, real exige licença e alinhamento. 
## 3. Validação e negativos
    parse JSON; require supported version and finite data
    check D/fps, ids, refs, integer ranges, beat partition
    validate groups/layers/clip space and parent forest
    resolve event graph, reject cycles, after constraints
    check actions trigger, channel units/type/lifetime/curve/default
    sweep per canonical channel; reject ambiguous writer/blend
    validate same-frame read DAG; check parent/camera projection
    check focus lifetime/role; estimate visibility; render QA later
    sample predicates at event frame, continuity and variants
    diagnostics(errorCode, ids, frameRange, expected, actual)
| Erro | Mutação negativa proposta | Correção/resultado esperado |
|---|---|---|
| E-DAG-CYCLE | e-ready depende e-arrive | reject ciclo |
| E-EVENT-RANGE | f600 ou after offset -3 | reject, terminal não amostra |
| E-ANCHOR | e-contact derive e-station+14 mas frame195 | reject inconsistência |
| E-WRITER | replace piece.position [100,130) sobre a-piece-in | reject; segmentar/add tipado |
| E-ALIAS | position.x e position concorrentes | normalize/reject |
| E-LIFETIME | summary action [500,510) antes f525 | reject |
| E-BEAT-GAP | b04 end359, b05 start360 | reject buraco |
| E-FOCUS | b01 aponta summary ou cam | reject lifetime/role |
| E-FOCUS-VIS | piece alpha0 ou mask cobre centro b03 | lifetime passa, visibility QA falha |
| E-PARENT | world-root parent press-rig | reject ciclo |
| E-SPACE | HUD parent world ou K aplicado duas vezes | reject mixed-space/adapter |
| E-SINGULAR | zoom0 / scale[0,1] | reject matriz singular |
| E-SEMANTIC | release enquanto route pending | reject predicado |
| E-TELEPORT | a-piece-out.from=[430,570] | reject C0 não motivado |
| E-DATA | smoothstep enum pending/ok | reject tipos |
| E-OCCLUSION | halo preenchido opaco acima da peça | QA visual/geométrico falha |
| E-VARIANT | remover checks ou ação causal | reject foco/semântica |
| E-SEED | RNG global, cache sem spec hash | teste ordem futuro falha |
Negativos são propostas, não testes executados. Gate estrutural bloqueia compile; geometria estima bounds; visibilidade efetiva e conforto requerem preview. Campo visibilityStatus planned_not_verified. Sem pontuação artística automática. 
## 4. Decisões pendentes
Versioning, migração, enums, adapter, composição de grupos e color, path/text, precisão epsilon, RNG, cache/checkpoint, máscaras/overlap, performance, fonte/licença e critérios de review. R001 G2, R005 shaping, R008 atenção; Visual Lab independente. Só após decisão do orquestrador modificar schema/validator/CI.

ROI planejada opcional {anchorLayerId,space,method,paddingPx,status}; deve referenciar camada focal existente, bounds e padding na unidade do espaço declarado antes de projetar, não gaze. Caso method project_geometry_bounds usa AABB conservadora; oclusão, glifos e leitura a validar em preview.
