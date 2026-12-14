# Handoff ao Orquestrador Geral

**Issue:** `Refs #42` (Pull Request da branch `lab/V008-living-shots`). O PR é para revisão; esta entrega não se aprova a si própria. `STATUS.json` fica em avaliação pendente até decisão do Orquestrador.

## Onde revisar

- Código, lockfile e desenho: `12-visual-lab/infrastructure/V008/`.
- Relatórios obrigatórios: esta pasta `results/`.
- Código central: `src/core.ts`, `src/scene.ts`, `src/studies.ts`; testes adjacentes.
- Arte/storyboard: `design/art-direction.json`, `design/storyboard.json`.
- Proposta CI inativa: `ci/workflow-proposal.yml.example`.
- MP4/JPG e JSON gerados: `outputs/` local ignorado, não versionado. Os hashes/metadata foram copiados ao manifesto; para reproduzir, instalar o lockfile, preparar Inter pelo script e rodar os comandos do README do workspace.

## Pontos de revisão

1. Validar se os níveis de estudo `implementado/testado/renderizado` estão suficientemente claros para LAB-002/LAB-006.
2. Rever a metáfora, a relação fonte/projeção e o equilíbrio de concorrência em V0, V1 e V2.
3. Conferir o hold de 60 frames lossless e aceitar a distinção entre hash do raster-fonte e variação de pixels após encode H.264.
4. Revisar a proposta fail-closed antes de qualquer ativação; nenhuma automação foi ativada neste PR.

Não existe alegação de teste perceptual, benchmark completo, artefato remoto ou aprovação visual institucional. Não iniciar V009 até autorização separada.
