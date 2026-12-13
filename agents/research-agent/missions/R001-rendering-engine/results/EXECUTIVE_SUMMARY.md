# R001 — Sumário executivo
Data: 2026-12-13 | Gate G1 | Estado: submitted, revisão pendente | Issue #1

## Problema
Transformar storyboard de 25 planos/60 s em vídeo code-only, sem templates repetidos, com 2D, tipografia cinética e motion graphics, frames exatos, QA e MP4. A engine é distinta do agente de criação; capacidade de produzir cenas não implica qualidade artística.

## Recomendação provisória
Testar Remotion 4.0.549 + React/TS e SVG/Canvas como primeira hipótese (EVD-001–013): timeline por frame, composição, render de frames e tooling reduzem a superfície que teríamos de desenvolver. Não aceitar ADR. A licença é gate independente e a arquitetura deve manter uma alternativa desacoplada. Em paralelo, testar um backend mínimo SVG/Canvas + Playwright + FFmpeg como controle e fallback (EVD-030–040,057). Avaliar Motion Canvas como alternativa criativa se o spike headless funcionar; Manim como renderizador especializado de diagramas; PixiJS como extensão para partículas, Three.js apenas se geometria 3D/shader justificar (EVD-014–029,041–051). Nenhum é descartado sem teste ou motivo.

## Riscos e lacunas
Remotion: licença própria e mudança anunciada para v5, custo de automação, browser, concorrência e flicker. Motion Canvas: última estável de 2024 e seek por replay; automação sem UI não comprovada. Manim: lifecycle sequencial, Cairo/OpenGL não equivalentes por hipótese, composição externa. Custom: construir timeline, captura, áudio, retries, QA e previews. WebGL: readback, software fallback, textura/fontes e GPU. Todos: segurança de código gerado, determinismo entre máquinas, licenças transitivas e performance não medida (EVD-057–061).

## Decisão solicitada
Autorizar G2 somente após revisar este dossiê e elegibilidade/licença. Executar E01/E02/E06 em ambiente fixado; comparar qualidade antes de tempo. O resultado não fecha G1 nem aprova engine. Matriz é qualitativa e parcial, sem ranking definitivo. Sete entregáveis em results/; sem benchmark, instalação ou render neste G1.
