# Relatório de implementação e testes

## Ambiente observado

- Windows local, Node `v24.22.3`, npm `12.2.2`.
- Dependências `npm ci --ignore-scripts --no-audit --no-fund`; `npm ls --depth=0` confirmou `@remotion/cli/remotion 4.0.549`, React/React DOM `18.3.1`, TypeScript `5.7.3` e tipos pinados no package.
- Browser Headless Shell instalado pelo Remotion no workspace V007: Chromium `158.0.8127.2`.
- FFmpeg e ffprobe locais `8.1.2-full_build-www.gyan.dev`. A proposta remota referencia o pacote Ubuntu `6.1.1-3ubuntu5` já observado no workflow V006 do repositório; disponibilidade precisa ser verificada no runner no momento da revisão.
- `npx remotion compositions src/index.tsx` listou quatro composições 640×360 / 30 fps / 600 frames. O servidor Studio compilou; a inspeção de movimento foi feita em vídeo exportado, sem alegar inspeção interativa do Studio.

## Verificações executadas

| Comando/verificação | Resultado real |
| --- | --- |
| `npm test` | 10 testes passaram; 0 falharam. Inclui caps, geometria, campos, topologia, dados, B03, variantes e repouso. |
| Replay G14 integral | Para V0/V1/V2, 600 estados foram comparados na ordem crescente, decrescente e em permutação determinística. Passou. |
| Fresh process | `scripts/state-hash.mjs` executado em dois processos independentes; as saídas foram idênticas. Hash cobre 600 estados de cada variante. |
| `npm run typecheck` | `tsc --noEmit` passou. |
| `npm run test:python` | 2 testes do allowlist passaram. |
| `python scripts/validate_design.py` | Beat intervals contíguos, 600f, Living Shot, 150f de repouso e variantes equivalentes passaram. |
| Fixture B03 | Os arquivos originais não têm diff. Prefixos 100 de contagens 100/1.000/5.000, movimento modular, senoide e barras passaram. |
| API de aleatoriedade/tempo | Busca no source não encontrou `Math.random`, relógio, timers ou CSS animation. |

## Renders e playback

Remotion exportou V0 (`v007-v0-signal-form.mp4`), V1 (`v007-v1-low-concurrency.mp4`), V2 (`v007-v2-contours.mp4`) e a galeria LAB-004 (`v007-lab004-gallery.mp4`), cada um com 600 frames, 20,00 s e 30/1 fps. FFmpeg decodificou integralmente cada variante; o gate validou ausência de áudio, dimensão 640×360, hash do MP4, sequência de hash por pixels, limite de 25 MB/arquivo e 50 MB do conjunto aprovado. Os 3 filmes somam 976.254 bytes; com a folha de comparação de 32.605 bytes, 1.008.859 bytes. A galeria tem 285.695 bytes e também foi inspecionada com ffprobe.

O MP4 V0 foi revisado em amostras de 0,5 s ao longo dos 20 segundos. O ponto percorre n0→n1→n3, a rede se desenha por arestas declaradas, os anéis chegam ao contato, a rede perde força enquanto a roseta aparece e a imagem assenta após 15 s. Não observei salto nos pontos revisados. A folha de contato mostra V0/V1/V2 em 12 tempos; a folha da galeria cobre suas cinco páginas.

## Repouso e ressalvas

O estado vetorial de f450 a f599 foi igual após normalizar somente o campo de índice do frame. Rasterizações PNG independentes em f450/f451/f599 foram byte-idênticas em duas execuções e também iguais entre si. No H.264 CRF 19, a saída decodificada mostrou 12, 18 e 13 hashes de pixel distintos no repouso para V2, V1 e V0, respectivamente. O vídeo observado permanece visualmente imóvel; como a compressão lossy introduz diferenças de pixel, a evidência de repouso exato usa estado e PNG direto, e o manifesto deixa explícita essa diferença.

G04 não executou benchmark. G08 não implementa detector automático de aliasing; G01–G18 e os dois casos parciais estão qualificados no relatório da biblioteca. A inspeção de frames e playback é QA técnica/qualitativa desta entrega, não aprovação do Orquestrador, estudo de atenção, medida de legibilidade ou aprovação final da direção de arte.
