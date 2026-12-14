# AT-R008-01 — Comparar antes de decidir
Status proposed/not_rendered, 20s/600f/30fps, 1920×1080, seed709 reservado (sem draws), um Living Shot híbrido sem cortes. Motion graphics dominante, 2D marcador persistente, tipografia PT-BR. Câmera fixa para comparação, sem áudio. Exemplo fictício: duas rotas, A=8 min, B=5 min, critério apenas menor tempo; não representar trânsito, distância ou recomendação real. Escolha B sob condição, diferença3min, valores imutáveis. Não é template ou experimento perceptual. 
## Direção e beats
| Intervalo | s | modo / alvos | intenção e handoff |
|---|---|---|---|
| [0,90) | 0–3 | single header | estabelecer exemplo fictício, marcador espera |
| [90,180) | 3–6 | single token | marcador inicia análise; cartões entram subordinados [150,180) |
| [180,330) | 6–11 | relational panel-A + panel-B; axis/header suporte | comparação, ambos operandos íntegros; B leva menos tempo |
| [330,390) | 11–13 | single decision; A/B/axis suporte | “Só pelo tempo, escolha B.” e anel destino |
| [390,480) | 13–16 | single token; decision/target suporte | confirmação gráfica, marcador segue |
| [480,600) | 16–20 | single summary; dados/decision suporte | “Compare pelo mesmo critério.”; repouso 120f |
6 beats cobrem 600f, 5 transferências de intenção (não sacadas medidas), relação b3 requer dois operandos, não olhar simultâneo. Legacy focusLayerId panel-A como âncora v0.2, B não opcional. 14 layers (13 visuais + camera), 9 eventos, 8 ações V0/V1, 5 V2. Densidade varia entre entrada de cartões e análise/hold. 
## Geometria
Fundo #14212B, cards #253743, texto #F7F4E9, A #F1C75B, B #77C9D0, decor #6E8C97. Safe rect [96,54,1728,972] (5% graphics margin chosen, not standard universality). Header baseline(960,145) size56, envelope [160,75,1600,100]; decision baseline(1760,277) right aligned size48 envelope [1040,205,720,95]; summary baseline(960,950) size62 envelope [160,870,1600,110]. Font Inter4.1 OFL candidate reference, exact font/hash/ink/shaping pending; no glyph measurements. Text and values raw/NFC stable. 
Cards A/B opaque rect [300,340,1320,130] and [300,520,1320,130], group alpha ramps from0→1 [150,180), full at179, semantic comparison starts180. Label Rota A/B left baseline(350,y+82), envelope [330,y+25,300,85]; values “8 min”/“5 min” baseline(1260,y+82), envelope [1240,y+25,300,85]; both font48. Bars [680,y+42,48*value,40], x680 zero, A width384 ends1064, B240 ends920, ratio1.6, difference144px. Axis domain[0,10], range[680,1160], y675, ticks0/5/10 x680/920/1160, labels baseline710; envelope [650,660,570,62]. All card/axis layouts fixed, no value interpolation; reveal alpha group not length, no real data before/after. 
Rail [220,778,1320,4] behind marker, ring [1460,740,80,80] visible f330, choice symbolic; marker rounded square56×56, object o-marker same all600f; no quantitative count. Moves (250,780)→(600,780) [90,180), (600,780)→(1500,780) [390,480), holds else; smoothstep n=90 u=(f-a)/89, x lerp. Endpoints f179/f479; semantic events f180/f480. R004 no camera double projection. At f134 u44/89, x≈422.05; f434 u44/89 x≈1042.42; exact sampled results in handoff. At arrival marker/ring overlap intended. Ring not fake physical contact. 
Three outlined decor rectangles 120×50 (envelope includes stroke), opacity.65, below panels in paint order, no semantic information. d1 [110,360]→[220,360] [30,90), d2 [1660,540]→[1580,540] [90,150), d3 [110,600]→[220,600] [180,240). They partly overlap card envelopes at end, lower z, not higher opaque blockers. No unsafe flashes or camera shake. 
## Events/actions
e-open0→e-decor-early30; e-analyse90→e-reveal150→e-compare180→e-probe210 (nominal V1 cue only); e-compare180→e-decide330→e-confirm390→e-rest480. e-compare also depends on e-analyse+90; declared after/derive. Action tracks 3 decor position, 2 marker position, 3 card/axis alpha, replace/hold, unique channels and continuity. Header/decision/summary/target births at specified events, no extra tracks; no alpha transition on full text births. 
## Planned ROI and exposure
Each beat target projected AABB+12px, not fixation target. b3 target ROI list A [288,328,1344,154], B [288,508,1344,154]; unpadded card gap50px, padded gap26px; union area 2×1344×154=413952 px² (not bounding rectangle including gap). Axis required support, its envelope may touch padded ROI; not a blocker. Header/decision/summary envelopes separated; token rail and target ring expected overlap; no claim actual ink. 
W_geom for full alpha and planned layout/bounds/nominal contrast/no unrelated higher opaque envelope overlap: header [0,600), card/axis [179,600), decision [330,600), summary [480,600), subject to pending font/visibility. W_focus requested header [0,90), relational intersection cards+axis [180,330), decision [330,390), summary [480,600). Counts90/150/60/120=420 focal-text-window frames across disjoint beats (14s nominal, not reading duration); each window separately. Joint comparison 150f=5s, not sum A+B+axis. W_quiet relational subset excludes unrelated visible-change layer relative f−1; not “effective attention time.” 
## Variants
V0 decor staggered; only d3 changes in b3. V1 negative all three decorative tracks moved to [210,270), trigger e-probe, same 60f/path/opacity/endpoints, same data, messages, frame count, target/reading windows. Changed prior poses and timing are confounds; not actual gaze. V2 removes all three decorative layers and tracks, quiet b3; changes texture/mass as well as motion. In all variants same core actions and values. Base and negative decor move 59 nonzero-step samples each track, same duration. Expected b3 visible decor changed layer-frames 59/177/0; distinct changing frames59/59/0; quiet91/91/150; peak decor changes1/3/0. Thus peak/count and quiet capture different dimensions. V1 is safe negative competition design, not proven worse. 
## Checks
Re-read remote JSON, validate references, beats, events, intervals, from/to, action overlap, data/units/baseline, windows, nominal contrast, safe bounds, ROI union and overlap (lower decor vs higher blockers), visible changes and final pause (summary appears f480; f481..599 identical, f480 first held sample). Sample 600f ×3 variants with deterministic state; compare reverse/permuted access within same process; selected negatives in data checks. No render, actual visibility, font fit, gaze, comfort, comprehension or preference measured. Handoff records results.

## Resultados de análise documental (não perceptuais)
Manifesto recuperado do commit 972b14b053ca05ecbe37cf046334d75e8f0b9956. 1800 amostras e 3600 comparações same-process (reverse + permuted frame order). Sem erros nos checks feitos; 12 microchecagens negativas selecionadas. 
| Proxy | V0 | V1 | V2 |
|---|---:|---:|---:|
| actions / layers (incl camera) | 8 / 14 | 8 / 14 | 5 / 11 |
| peak active writers / changing layers no shot | 4 / 4 | 4 / 4 | 4 / 4 |
| b3 peak unrelated changed layers | 1 | 3 | 0 |
| b3 competing layer-frames | 59 | 177 | 0 |
| b3 frames with competition | 59 | 59 | 0 |
| b3 quiet frames | 91 | 91 | 150 |
| b3 decorative track onsets | 1 | 3 | 0 |
| b3 max decor overlap with unpadded targets (px²) | 6000 | 6000 | 0 |
| b3 max decor overlap with padded ROI union (px²) | 7800 | 7800 | 0 |
| modeled unrelated higher opaque overlap max on targets (px²) | 0 | 0 | 0 |
| min visible non-bg envelope safe margin (px) | 14 | 14 | 21 |
| min focal ROI safe margin (px) | 9 | 9 | 9 |
| min unoccupied safe envelope area (px²) | 873316 | 873316 | 885316 |
A/B target envelopes disjoint, b3 ROI union413952px². Decor overlap up to7800/413952≈1.88% do ROI por área, não percentual de obstrução ou atenção; decor z inferior. Não há maior oclusor opaco não relacionado nos envelopes modelados (cards/token); isso não prova pixel visibility. Max marker step15.167901px/f nas três variantes, não limite de conforto. F134 x422.050686, f434 x1042.416050. Nominal CR text/bg14.874574:1, text/panel11.177986:1, barA/panel7.654837:1, barB/panel6.476344:1, cores sólidas em alpha1. Não medir texto em fade como legível. 
W_geom counts header600, A421, B421, axis421, decision270, summary120; janelas solicitadas90/150/60/120 em todas. A/B/axis first full f179, relation starts f180. W_quiet apenas proxy de mudanças, não atenção. Across shot, b1..b6 changed layer-frames V0=[59,235,59,2,89,1], V1=[0,176,177,2,89,1], V2=[0,176,0,2,89,1]; mudança de presença summary f480 é onset de conteúdo final, estado held desde essa amostra até599; não alegar delta0 na fronteira 479→480. 
Interpretation: V1 triples competing layer-frames in b3 while duration with any competition and full exposure remain equal; peak global and max geometric overlap are identical V0/V1. A global single score would miss scheduling; compare by beat and feature. V2 also changes composition, not isolated motion. No human result or preferred variant.
