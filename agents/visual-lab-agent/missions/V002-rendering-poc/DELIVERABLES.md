# Entregáveis V002
Em results/:
| Arquivo | Conteúdo |
|---|---|
| EXECUTIVE_SUMMARY.md | resultado por candidato e bloqueios |
| PREFLIGHT_AND_LICENSES.md | gates e evidências prévias por componente, versões e licenças |
| ENVIRONMENT.json | ambiente real, isolamento/limites observados, ferramentas e restrições, sem dados privados |
| ADAPTER_REPORT.md | arquitetura experimental, especificação B01 comum, diferenças, código e comandos |
| RENDER_MANIFEST.json | inputs/seed/frame ranges, outputs reais, hashes, ffprobe, métricas e status pass/fail/not_run por candidato |
| TEST_AND_VISUAL_REPORT.md | testes, exit codes, hashes de frames, revisão visual real ou unknown, falhas e limitações |
| CI_AND_ARTIFACT_PLAN.md | proposta corrigida, testes fail-closed, pins, tamanho/retenção, links somente reais |
| HANDOFF.md | PR, gates, riscos, resultados, bloqueios e decisão solicitada para V003 |
Workspace: README, código autoral dos adapters, testes, manifesto de dependências, lockfile real se autorizado, proposta CI inativa e helper/testes de orçamento. Não adicionar binários, node_modules, secrets, logs privados ou lockfiles fictícios. Se execução bloqueada, incluir implementação autoral revisável quando possível e marcar manifest not_run, sem preencher valores inventados.
