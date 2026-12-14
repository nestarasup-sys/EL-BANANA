# Implementação e relatório de testes

## Arquivos

- `12-visual-lab/infrastructure/V006/src/geometry.ts`: transforms hierárquicos, FK/IK, diagnóstico de alcance/limites, amostragem cúbica por arco, attachment, gate de morph, squash e apoio por centro/borda.
- `scene.ts`, `Film.tsx`, `Root.tsx`: timeline original e quatro composições Remotion de 18 s.
- `studies.ts`, `LAB003Gallery.tsx`: vinte estados e galeria visual de cinco segundos.
- `b01-joints.ts`: extensão separada do fixture estático.
- Testes `.test.ts`, `scripts/state-hash.mjs` e `scripts/validate_output.py`.

## Ambiente e comandos reais

Node 24.22.3, npm 12.2.2, Python 3.12.10, FFmpeg/ffprobe 8.1.2 Windows; Remotion e Chrome Headless Shell instalados apenas em `infrastructure/V006/node_modules` ignorado pelo Git. `npm ci --ignore-scripts --no-audit --no-fund` instalou as dependências exatas de `package-lock.json`; nenhum lifecycle script foi executado.

- `npm run typecheck`: passou (TypeScript 5.7.3, inclui fonte e testes TS/TSX).
- `npm test`: passou, 24 testes / 0 falhas; inclui geometria, 540 frames, quatro variantes, contato em todos os frames, determinismo fora de ordem e em novo processo, B01 preservado, holds e negativos.
- `python -m unittest scripts.test_validate_output -v`: passou, 2 testes. A execução inválida sem vídeo foi testada e gravou `valid=false` no `GITHUB_OUTPUT`.
- `node --experimental-strip-types scripts/state-hash.mjs`: produziu SHA-256 para V0–V3, 20 estudos × 150 frames e B01-JOINTS.
- Remotion gerou V0, controle FK V1, waypoint rival V2, câmera fixa V3 e a galeria. A amostra independente `--frames=0,270,539` foi renderizada duas vezes e os PNGs comparados por SHA-256.
- `ffprobe` e `validate_output.py`: V0 teve 640×360, 30/1 fps, 540 frames, 18.000 s, sem áudio, decode integral exit 0; 540 hashes MD5 de pixels foram registrados. O gate de artifacts passou dentro dos limites de 25 MB por vídeo / 50 MB por conjunto.

Os comandos de render, caminhos, hashes SHA-256 e resultados ficam em [RENDER_MANIFEST.json](RENDER_MANIFEST.json). Os MP4/PNG foram mantidos fora do Git em `infrastructure/V006/outputs/`.

## Observações e limites

Playback e frames V0 foram inspecionados em 18 janelas de um segundo; isso levou à separação inicial da mão e da semente. Os comparativos V1–V3 foram renderizados e tiveram metadata verificada, mas não tiveram crítica perceptual individual. O contato deliberadamente cobre círculo/plataforma e âncora da pinça; não modela colisões complexas. Não foi executado benchmark.
