# Handoff V007

## Revisão do Orquestrador

Branch `lab/V007-motion-graphics`, PR draft a criar contra `main`, com referência `Refs #38`. O estado de aprovação permanece pendente; esta entrega não aprova a si mesma. Issue #38 deve permanecer aberta até decisão do Orquestrador.

## Onde revisar

- Biblioteca e composições: `12-visual-lab/infrastructure/V007/src/`.
- Direção e storyboard: `12-visual-lab/infrastructure/V007/design/`.
- Gate, hashes e amostras: `12-visual-lab/infrastructure/V007/scripts/`.
- Workflow é somente exemplo inativo: `12-visual-lab/infrastructure/V007/ci/workflow-proposal.yml.example`.
- Evidência final e ressalvas: `RENDER_MANIFEST.json` e `IMPLEMENTATION_AND_TEST_REPORT.md` nesta pasta.

## Decisões pendentes

1. Revisar a direção de arte e decidir se a passagem entre rede e roseta deve se tornar um morph explícito.
2. Avaliar se o H.264 com compressão lossy é suficiente para o repouso visual ou se uma política de exportação de qualidade diferente é necessária. O PNG de origem é idêntico no intervalo; não foi feito benchmark de codecs.
3. Revisar o pacote Ubuntu/apt de FFmpeg e somente então considerar promover a proposta CI. A execução remota não foi iniciada pelo Visual Lab.
4. Confirmar o escopo dos controles G04/G08 parciais antes de qualquer missão subsequente.

Nenhuma ação de V008 foi iniciada. O material fica aguardando avaliação humana do Orquestrador.
