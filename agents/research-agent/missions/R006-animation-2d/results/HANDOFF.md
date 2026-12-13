# Handoff R006
Estado submitted | review pending | Issue #24 aberta | branch research/R006-animation-2d. Base 3ac4ca8090b37e90fefc144d09be4a6d8d3d47a6. PR a registrar após abertura. Não fechar issue/merge.
## Achados
32 evidências (29 documented, 2 inferred, 1 unknown), 42 técnicas; rig/geometry/atuação separados, FK/IK 2R derivada, constraints/branch/singularities/targets e contact world, pose/locomoção/expressão, procedural design, morph/skin/curves/topology. R002–R005 preservadas. 
## Contrato e caso
Animation2DLayerSpec v0.3 candidato, v0.2 autoridade. A2D-R006-01 540f/30fps, 1 plano, 5 beats, 7 layers, 4 objetos, 3 juntas (2 atuadas), 13 eventos, 19 ações base, 3 variantes, pausa120f. Mecanismo e sinal persistente, grip/source/destination support, release→radius morph→state active. V1 fixed camera, V2 low waypoint. Sem texto/áudio por intenção, 2D+motion. 
## QA e cálculos
1.620 amostras analíticas (540/variante), IK residual/limites/branch, contact/support, seams, simplified capsule/platform clearance and signal AABB overlap, projected anchor margins, pause. Initial staging reworked; JS calculation and local geometry analysis, no install/engine. Remote validation pending. LAB-003 M01–M20, LAB-006 C0–C12 preserved + K01–K16, LAB-007 interface and separate B01-JOINTS proposal. 
## Entregáveis
EXECUTIVE_SUMMARY.md; TECHNICAL_REPORT.md; EVIDENCE.csv; ANIMATION_2D_GRAMMAR.md; RIGGING_AND_GEOMETRY.md; TECHNIQUES.csv; ANIMATION_2D_LAYER_SPEC.md; ANIMATION_2D_CASE.md/.json; QA_AND_LAB_PROTOCOLS.md; HANDOFF.md.
## Lacunas e contraprovas
Abstract/author pages for several papers, Lasseter selected pages; not full re-audit of prior missions. Juckett intermediate sign typo corrected by independent derivation. Norms rolling/draft not renderer guarantees. IK reach != collision free; grip contact by construction; platform support independently checked, capsule approximation min4.292px, no complete collision/sweep/raster. High angular step proxy requires review; waypoint path intentionally stops, smoother path rival. V1 also parallax, V2 different path length/spacing; no causal ranking. LBS collapse, morph topology, footplants wrong annotation, movement perception context. Real aesthetics/comfort/performance/determinism unknown. 
## Não executado
No engine, installation, render, smoke, benchmark, human study, CI manual, video artifact, schema/ADR/gate or Lab modification. Uso pessoal ADR-0007: provenance/basic license only, no commercial study. R007 not started. 
## Decisões solicitadas
Audit math, manifest and evidence, approve documentally or request revisions. If accepted promote index separately; future experiments after authorization, validate full collision and camera/pose in preview, compare branches and trajectory alternatives, version contract/adapters. R008 attention/R010 taste pending, R007 awaits order.
