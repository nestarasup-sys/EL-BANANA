# V003 — Testes e inspeção visual

## Workflow autorizado

Run #1 executou `python3 -B -m unittest discover -s 12-visual-lab/infrastructure/V002/tests -v` no runner Ubuntu 24.04: exit 0, 12 testes passaram, inclusive symlink. É execução Linux real do workflow, corrigindo a lacuna local da V002. O passo de render falhou no package query do FFmpeg. A etapa de upload foi skipped e a consulta REST aos artifacts do run retornou `[]`.

## Testes locais de regressão

Executados em Windows apenas os testes stdlib que não iniciam engine/browser/encoder:

- `python -B -m unittest discover -s 12-visual-lab/infrastructure/V001/tests -v`
- `python -B -m unittest discover -s tests -v`
- auditoria stdlib de bytes do Git/checkout e recomputação dos cinco hashes de estado.

Resultados: ambas as suítes saíram com exit 0; 11 testes V001 passaram e 14 testes existentes passaram. Validação JSON do `STATUS.json` e `RENDER_MANIFEST.json` também terminou com exit 0. Não executei V002 suite no host porque o runner remoto autorizado já executou todos os testes, incluindo symlink.

## Inspeção visual e artefatos

Não foi possível baixar/abrir mídia do Orquestrador: nenhum artifact do workflow B01 existe, o diretório local `12-visual-lab/infrastructure/V003/outputs/` está ausente, e a conversa disponibiliza apenas o manifesto JSON. Logo QA visual V003 = `unknown`; clipping, anti-aliasing, reveal, morph, parallax, joints e reprodução em movimento não foram diretamente observados por mim. Os dados técnicos da prova externa permanecem `documented`, não verificados pelo arquivo.

Nenhuma imagem, MP4, preview ou contact sheet foi produzido por V003. Sem métricas de tempo/memória, sem benchmark.
