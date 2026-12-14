# Workspace experimental V007

Biblioteca de motion graphics procedural, estudos LAB-004 e a composição autoral *O sinal que deixa a forma*. [Missão](../../../agents/visual-lab-agent/missions/V007-motion-graphics/MISSION.md) · [direção de arte](design/art-direction.json) · [storyboard](design/storyboard.json) · [resultados](../../../agents/visual-lab-agent/missions/V007-motion-graphics/results/README.md).

## Ambiente

Node 24.22.3, Remotion 4.0.549, React 18.3.1, TypeScript 5.7.3. O lockfile prende as dependências; `node_modules/`, previews e renders ficam ignorados. O browser Headless Shell do Remotion é armazenado sob este workspace.

```powershell
npm ci --ignore-scripts --no-audit --no-fund
npx remotion browser ensure
npm test
npm run test:python
npm run typecheck
python scripts/validate_design.py
node --experimental-strip-types scripts/state-hash.mjs
```

## Renderização local

Os quatro IDs Remotion são `V007SignalTakesForm`, `V007SignalTakesFormV1`, `V007SignalTakesFormV2` e `V007Lab004Gallery`. Filme e variantes têm 600 frames, 30 fps e 640×360; cada comando usa um worker e `--is-production=false`.

```powershell
npm run render
npm run render:v1
npm run render:v2
npm run render:gallery
```

Para repetir as rasterizações de transição e repouso, renderize os frames `0,89,90,150,209,210,300,359,360,449,450,451,599` em `outputs/repeat-a` e `outputs/repeat-b`, depois execute `python scripts/validate_samples.py`. O script de contato compara as três variantes em doze frames e `python scripts/validate_output.py` inspeciona duração, fps, dimensão, decode integral, hashes do MP4, sequência de hashes dos pixels decodificados, repouso raster e os limites de artifacts.

## Biblioteca

- `rng.ts`, `geometry.ts`, `patterns.ts`, `noise.ts`: PRNG endereçável por seed/ID/canal; geometrias limitadas, jitter, Poisson, Voronoi, tesselação, onda, roseta e fBm coerente.
- `particles.ts`, `fields.ts`: caps, janela de vida semiaberta, partículas analíticas por frame, vetores em px/frame e RK2 limitado.
- `network.ts`: topologia fixa, caminho BFS, distância ponderada e layout de força pré-calculado.
- `data.ts`, `morph.ts`: barras de baseline zero que preservam IDs/valores e morph apenas entre topologias compatíveis.
- `b03-fields.ts`, `b03-data.ts`: extensões aditivas separadas; a fixture B03 v0.1 continua somente leitura.
- `scene.ts`, `Film.tsx`, `LAB004Gallery.tsx`: cena com foco explícito, três controles equivalentes e vinte cartões A/B do LAB-004.

## Limites

Sem imagens/vídeos externos, relógio, `Math.random`, animação CSS, dado factual, engine definitiva ou benchmark. A galeria usa valores sintéticos rotulados. A proposta em `ci/workflow-proposal.yml.example` permanece inativa e só libera artifacts quando todas as etapas passam e o validador retorna `valid=true`.
