# Workspace V008

PoC descartável de câmera, coreografia multicamadas, estudos e composição Remotion para a [missão V008](../../../agents/visual-lab-agent/missions/V008-living-shots/MISSION.md). Não é a engine do produto.

## Reproduzir localmente

Requer Node 24.22.3, Python 3.12, FFmpeg/ffprobe, Chrome headless preparado pelo Remotion e acesso ao release oficial Inter 4.1. Não use segredos, engine paga ou assets de imagem externos.

```powershell
npm ci --ignore-scripts --no-audit --no-fund
npm run font:stage
node_modules/.bin/remotion browser ensure
npm run design:validate
npm test
npm run test:python
npm run typecheck
npm run state:verify
npm run render
npm run render:v1
npm run render:v2
npm run render:gallery
npm run render:choreo
python scripts/make-contact-sheets.py
python scripts/validate_output.py
python scripts/guard-artifacts.py
```

Para testar raster repetido e repouso, crie `outputs/repeat-a`, `outputs/repeat-b` e `outputs/rest`; renderize os frames críticos `[0,89,90,179,180,239,240,329,330,419,420,479,480,539,540,599]` duas vezes e `[540,600)` uma vez com `remotion render ... --sequence --image-sequence-pattern='frame-[frame].[ext]' --image-format=png --concurrency=1`, depois rode `python scripts/validate_samples.py`. O nome `--sequence` é necessário para produzir PNGs; sem ele o CLI cria um arquivo de vídeo.

Inter é obtida e validada por hash pelo `scripts/stage-font.py`, em pastas ignoradas `font-cache/` e `public/fonts/`. MP4, JPG, TTF, PNGs, cache e resultados locais estão no `.gitignore`; publique arquivos somente por fluxo revisado. `ci/workflow-proposal.yml.example` é uma proposta **inativa** fora de `.github/workflows`.

## Arquitetura

- `src/core.ts`: matriz/inversa, ROI, tempo, DAG, writers, attachments, IK/contact, lifetime e seed.
- `src/scene.ts`: composição determinística frame-indexed e variantes V0/V1/V2.
- `src/studies.ts`: LAB-002 C01–C20 e LAB-006 C0–C12/K01–K16.
- `src/Film.tsx`: Living Shot; `StudiesGallery.tsx`: seleção de estudos renderizada.
- `design/`: direção e storyboard pré-registrados antes da implementação.
- `scripts/`: gates de design, estado, raster, mídia e allowlist.

Saídas observadas e limites estão em [resultados V008](../../../agents/visual-lab-agent/missions/V008-living-shots/results/README.md).
