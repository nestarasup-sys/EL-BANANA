# Workspace experimental V006

Biblioteca experimental procedural 2D, vinte estudos LAB-003 e o PoC articulado *A semente encontra seu lugar*. [Missão](../../../agents/visual-lab-agent/missions/V006-animation-2d/MISSION.md) · [resultados](../../../agents/visual-lab-agent/missions/V006-animation-2d/results/README.md).

## Requisitos fixos

Node 24.22.3, Remotion 4.0.549, React 18.3.1, TypeScript 5.7.3 e FFmpeg/ffprobe disponíveis localmente. O lockfile fixa as dependências npm. Use `npm ci --ignore-scripts --no-audit --no-fund`; o browser Remotion é instalado por `npx remotion browser ensure` no workspace local.

## Comandos

```powershell
npm test
npm run typecheck
python -m unittest scripts.test_validate_output -v
node --experimental-strip-types scripts/state-hash.mjs
npm run render
npm run render:control
npm run render:path
npm run render:camera
npm run render:gallery
```

O primeiro filme tem 540 frames; a galeria dura 150 frames. Para revisão determinística dos frames 0, 270 e 539:

```powershell
npx remotion render src/index.tsx V006SeedFindsPlace outputs/repeat-a --frames=0,270,539 --image-sequence-pattern="frame-[frame].[ext]" --image-format=png --concurrency=1 --overwrite
```

`scripts/validate_output.py` verifica o vídeo V0, decode de todos os frames, amostras independentes, estados, folha de contato e limite de artifacts. `outputs/`, `node_modules/`, previews e PNGs são ignorados pelo Git. O workflow em `ci/workflow-proposal.yml.example` é apenas proposta fora de `.github/workflows`; o Orquestrador deve revisar o pin de FFmpeg e decidir sua ativação.
