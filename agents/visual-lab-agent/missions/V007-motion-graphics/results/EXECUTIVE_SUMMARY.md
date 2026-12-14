# V007 — resumo executivo

**Estado:** entregue para revisão do Orquestrador; aprovação artística e da missão pendente. **Branch:** `lab/V007-motion-graphics`. **Issue:** #38 (referência, não encerrada).

Implementei uma biblioteca experimental Remotion/React/TypeScript, os vinte estudos C01–C20 do LAB-004 e uma composição autoral de 20 segundos, 600 frames, 30 fps e 640×360. O living shot cobre a duração inteira e termina com repouso visual de 150 frames. V1 reduz concorrência decorativa; V2 substitui as partículas por contornos do mesmo campo.

Testes finais: 10 testes TypeScript, 2 testes Python do gate de artifacts, typecheck, validação do storyboard, replay integral direto/reverso/embaralhado e hash de estado em dois processos. Renderizei V0, V1, V2 e a galeria; `ffprobe` confirmou os três filmes em 20 s, 30 fps, 640×360 e 600 frames decodificados. O validador foi aprovado e calculou 0,98 MB para os três vídeos e a folha comparativa.

A revisão do MP4 V0 percorreu o vídeo em amostras a cada 0,5 s. A trajetória segue n0→n1→n3, a rede se acentua, a roseta entra enquanto a rede recua e o repouso permanece imóvel na revisão. Os PNGs diretamente renderizados em f450, f451 e f599 coincidem byte a byte. H.264 CRF 19 apresentou 12–18 hashes de pixels decodificados distintos no trecho estático; esse efeito do codec está registrado no manifesto e não é descrito como movimento da cena.

A proposta de GitHub Actions está fora de `.github/workflows`, sem ativação. O upload requer sucesso de todos os gates e retorno explícito `valid=true`, com paths de artifacts enumerados. Sem imagens/vídeos externos, dado factual, benchmark, serviço pago ou alteração de workflow ativo.

## Pacote

Consulte `GENERATIVE_GRAPHICS_LIBRARY.md`, `LAB004_STUDIES.md`, `IMPLEMENTATION_AND_TEST_REPORT.md`, `POC_AND_STORYBOARD.md`, `RENDER_MANIFEST.json`, `QA_AND_CI_PLAN.md` e `HANDOFF.md`. As saídas de mídia locais ficam em `12-visual-lab/infrastructure/V007/outputs/` e são ignoradas pelo Git.
