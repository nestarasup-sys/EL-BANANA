# QA e LAB-001 — refinamento R005
Proposed/not executed. EVD-R005-001–039. R002 baseline de 20 variantes preservada, adendo sem editar LAB/V001/V002. 
## 1. Pré-condições e gates
G-LICENSE/G-FIXTURE/G2 e agente autorizado, pin font file+face+sha256/license/cmap/fvar/features, shaper/layout/raster/browser/OS/CPU/GPU, resolution/DPR/color, seed709, Unicode/CLDR/hyphenation, audio absent. Sem rede/CDN runtime, no fallback. Gate estrutural: IDs/D/fps/lifetimes/beats/DAG/writers, canonical NFC/mapping, fontRef, shape no .notdef/mark broken/ligature split, axes, real ink bounds/safe area/clip, text/data exact, planned reading window, world/screen, hashes seq/reverse/random/reset/cache on/off. Render frames e ffprobe duration só após autorização. 
Gates pass/fail/unknown; preview obrigatório para legibilidade/comfort, no fabricated results. Technical negatives: corrupt Unicode mapping, combining mark isolated, split fi, unapproved fallback, unsupported wdth, clip accent on hold, insufficient path, reflow/baseline jump, competing occlusion, reveal incomplete window, semantic numeric alteration, duplicate writer, camera double. Rejeitar dados inválidos sem render quando possível; estímulos não perigosos. WCAG contraste/flash contexto web, triagem não certificado; não provocar desconforto. 
Rubrica 0 contradiz intenção,1 parcial,2 adequada,3 clara/expressiva; N/A justificado, unknown sem preview. Dimensões hierarquia, leitura/transcrição PT-BR, integridade/semântica, ritmo/hold, relação movimento-intenção, foco/handoff, layout/spacing, integração com mundo, originalidade e conforto. Gates antes de arte; proposta piloto nenhuma crítica 0 e mediana crítica>=2; divergência >1 discutir, não média que esconde falha. Registrar beat/frame/evidência/correção/reteste. Revisores independentes 3–5 (piloto, sem pretensão estatística) se autorizado, randomizar/counterbalance, sem revelar hipótese, tarefa transcrever e explicar mensagem/ordem/recordação/necessidade replay/desconforto; consentimento e agregados, sem dados pessoais Git. 
## 2. LAB-001 (R002 T01–T20 mantidos)
Fixture original AÇÃO, NFC/NFD equivalentes, segunda rodada CIÊNCIA/VOCÊ, 150f 30fps 1920×1080, baseline (360,570), font-size140, seed709, paleta #14212b/#f7f4e9/#f4d35e. Ação [15,75), hold [75,150) salvo controle. Candidato Inter 4.1 após gate, Source Sans controle separado. Cada variação hipótese, contraprova e check; não parâmetros definitivos.
| ID | Técnica | Controle/variável candidata | Gate/refinamento |
|---|---|---|---|
| T01 | estático | full word desde f0, sem movimento | leitura controle |
| T02 | translate linear | 180px [15,75) | endpoint/ink |
| T03 | translate smoothstep | mesma distância/duração | comparar T02 |
| T04 | reveal ease-out | clip íntegro, 60f | ink/diacríticos |
| T05 | stagger graphemes | offsets 0/4/8/12f em safe groups, ajustar se glyph map exige | jamais split marks/ligature |
| T06 | stagger grupos | agrupamento semântico, mesma janela | frase íntegra |
| T07 | opacity monotônica | 0→1, hold | contrast after composite |
| T08 | cue antecipação | sublinha antes do reveal | sem competição |
| T09 | escala de grupo | pivot baseline, escala candidata .8→1 | bbox/no crop |
| T10 | sublinha pós-ação | depois de reveal completo | secondary role |
| T11 | trajetória linear | 180px arc length, run rígido | endpoint/angle |
| T12 | trajetória curva | mesmo comprimento/distância temporal, orientação upright | arc length/cusp |
| T13 | squash 1.12 | restore 1 no hold | sem deformação semântica |
| T14 | squash 1.30 | contraste experimental, restore | se falha leitura, rejeitar |
| T15 | eixo wght | 400→700 se fvar confirma, hold | remeasure/re-shape |
| T16 | eixo wdth | se font oferece, senão N/A, não fake squeeze | range/overflow |
| T17 | glyph run clip | shape full run e mask ink | Ç/Ã/Ê integral |
| T18 | cluster negativo | mutação de mapping dividindo marca/fi, validator only | detectar, não publicar |
| T19 | key poses seeded | detalhe decorativo por identity/seed, baseline/hold iguais | hash e competição |
| T20 | snap/hold | step intencional, sem flash perigoso | leitura/ritmo |
T05 offsets são hipótese do R002; n_i deve caber deadline f74, se grupo count diferente adaptar e registrar, não fragmentar. T11/T12 compare path length e duração, orientation/control confound se curvature. T01 mais tempo plenamente visível, controle adicional matched exposure: static texto inteiro f75..149 e antes placeholder neutro sem mensagem, comparar sem alegar equivalência perceptual. T15/T16 variable may relayout; lock lines, test extrema. 
Frames 0,14,15,30,45,60,74,75,149 e extremos; revisar MP4 normal e depois contact sheet. Medidas futuras: transcrição/semantic match, EGC/run maps e missing glyph, baseline drift, real bbox & overlap, mask coverage, stable visible frames, planned vs reported focus, contrast worst background, speed/accel, actual size at display, comprehension/recall/replay, comfort, raw hashes and cost. Text metrics not gaze. 
## 3. Extensão híbrida KT-R005-01 (450f)
V0 clip, V1 static text desde cue, V2 fade; world animation igual, 450f, same words/line breaks/events/viewport. Janelas focais planejadas V0/V2 [30,90),[210,270),[360,450), V1 [0,90),[180,270),[330,450); 7s vs 10s, somente disponibilidade planejada; V1 confound exposure. Testar V1 matched exposure como adicional, e ablação sublinha off (remove a-line e base progress0) preservando mensagem; alternativa HUD vs world label em estudo separado, não no case. Review título→token→explicação→token→síntese, ausência de reset, leitura após reveal, repouso [360,450). Frames críticos do manifesto. 
## 4. Interface B02 e R004
B02 preserve V001 150f, AÇÃO/CIÊNCIA/VOCÊ, baseline 200/300 etc., size100 weight600, stagger6, mask30, lastWordPath original; Inter candidata, gate fonte e path ambiguity resolve antes de adapter, shape whole words. Testar glyph/diacritics, font gate, bounds/stroke, arc length, expected frame/duration, raw hashes. Não modificar fixture ou declarar B02 executado; V002 B01 não inclui texto.
R004 checks/summary: compare Inter/Source Sans exact approved file; measure labels, longest state PENDENTE and summary+icon fit, stable baseline and no reflow f269/270/314/315; summary f525/539/540/599; camera does not affect HUD, 60f hold, no changes to R004 files or claims. R004 LAB-007 depende R008. 
## 5. Reprodutibilidade e limites
Após autorização, study README/src/manifest/metrics/review, exact commands, versions, hashes, asset provenance/license, runner, repeat seq/reverse/random and reinit, no uncontrolled network, artifacts preview+MP4+checksums/retention, not Git binaries. If cost authorized, use G2 R001 repetitions and log actual time/RSS/errors; no extrapolate. No engine, installation, render, benchmark, human study, CI manual here. No universal cps, frame count, font size, spacing or optimal style. R008 perception and R010 art critique pending. R006 not initiated.
