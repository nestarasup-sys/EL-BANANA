# V002 — Sumário executivo

**Estado:** `submitted` com execução dos renderizadores bloqueada pelos gates do host. Branch de entrega `lab/V002-rendering-poc`, base `main` no commit `f1b1dab7d2ac04a9d0d07df7d4f958108521eceb`. A Issue #18 permanece aberta; esta PR a referencia sem fechá-la.

## Resultado por candidato

| Candidato | Resultado | Evidência |
|---|---|---|
| Backend autoral SVG + Playwright/Chromium + FFmpeg | Adapter puro de estado B01 e serializador SVG escritos e testados com stdlib. Renderer/browser/encoder não executados: G-SEC não demonstrável neste host; procedência/licença do FFmpeg local também não liberadas. | `12-visual-lab/infrastructure/V002/b01_state.py`, `TEST_AND_VISUAL_REPORT.md` |
| Remotion + React/TypeScript | `blocked_license` e `blocked_security`; nenhuma dependência instalada ou executada. A elegibilidade concreta do operador/projeto para licença sem custo não foi confirmada, e o host não satisfaz o gate de isolamento. | `PREFLIGHT_AND_LICENSES.md` |

O adapter fixa a especificação geométrica experimental, produz estado por frame e serializa SVG com output declarado 640×360 (viewBox da fixture 1920×1080). Testes de estado/dados passaram; nenhum SVG foi rasterizado, nenhum frame de vídeo foi decodificado e não há aprovação visual. Portanto não há render B01 demonstrado, preview/contact sheet/vídeo nem comparação entre candidatos. O manifesto marca explicitamente ambos `not_run`.

## Trabalho concluído

- Snapshot sanitizado do ambiente V002 e hash da fixture B01 imutável registrados.
- Código autoral e testes de estado, ordem arbitrária, frames inválidos, objetos essenciais, endpoints, easing e dimensões SVG estrutural.
- Proposta CI copiada para V002 e corrigida para fail-closed; teste de lógica de upload cobre outcome sucesso/falha/skip/ausente. Nenhum workflow ativo foi alterado ou ativado.
- Validação V001 e suíte existente executadas de novo, com sucesso.
- A PR acionou automaticamente o workflow ativo já existente; run #28 terminou success e publicou apenas o artifact `rd-validation` (514 bytes), sem mídia V002.

Próximo passo recomendado: disponibilizar um runner/job efêmero isolado com rede de instalação allowlisted, render offline, limites medidos e licença confirmada para cada stack. Nenhum benchmark completo ou V003 foi iniciado.
