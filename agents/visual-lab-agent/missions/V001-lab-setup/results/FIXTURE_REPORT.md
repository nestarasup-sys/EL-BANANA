# V001 — Fixtures neutras B01–B04

O conjunto foi escrito a partir do plano R001 com `1920×1080`, `30 fps`, intervalos half-open e seed `709`. É especificação engine-agnostic, sem adapter, renderizador ou saída visual. Smoke pequeno é separado das entradas de benchmark.

| Caso | Conteúdo fixado | Limitação intencional |
|---|---|---|
| B01 | 150 frames; fundo/paleta; 3 camadas de parallax `−60/120/240 px`; path de stroke; morph entre um segmento cúbico e endpoints correspondentes; 3 juntas | Geometria não foi desenhada nem comparada entre engines. |
| B02 | 150 frames; `AÇÃO`, `CIÊNCIA`, `VOCÊ` em NFC; baselines `(200,300)`, `(200,540)`, `(200,780)`; 100 px, peso 600, stagger 6 frames; máscara retangular 30 frames; último texto associado ao path | Família/arquivo/hash da fonte permanece nulo e bloqueado por licença. Shaping, ligaturas, legibilidade e curva não foram renderizados. |
| B03 | 150 frames; 100/1.000/5.000 partículas; xorshift32 unsigned seed 709; posição inicial e velocidades inteiras `−2..2 px/frame`; casos maiores preservam o prefixo do array maior; onda e barras definidos | O gerador não é engine. Só são medidos inputs estáticos. |
| B04 | 300 frames / 10 s; A `[0,120)`, B `[120,225)`, C `[210,300)`; hard cut A/B; crossfade B/C em `[210,225)` com 15 frames; PCM mono 48 kHz, 1600 amostras/frame e 480.000 amostras; senos 440/660 Hz e impulsos | PCM é especificação, não arquivo de áudio. Encode/priming AAC, sincronismo decodificado e qualidade da transição não foram testados. |

B05 permanece no plano R001 e não foi alterado. B06/B07 são posteriores. Nenhuma comparação, vídeo, imagem, fonte ou áudio foi gerado a partir das fixtures.

## Validação e hashes SHA-256

Comando: `python -B 12-visual-lab/infrastructure/V001/validate_fixtures.py` — **exit 0**, status `pass`, sem erros. O teste confirmou IDs, dimensões, fps, seed, intervalos, control points, palavras, fonte bloqueada, tamanhos das três populações, bounds, reprodução do gerador e parâmetros de áudio/overlap.

| Arquivo | SHA-256 |
|---|---|
| `B01.json` | `4130f8c4b20880c4a430482881d19e16314ef9b6abfbd421e471c53c1f630b06` |
| `B02.json` | `b876762e5fc26a7ba2f77e8603d88bfabaca8cfb28f1103e027c6fce2170f882` |
| `B03.json` | `211054377022758d6adc4a6f0e0a778c2d94ece99b1deb9cabc9d5bc0fc9070c` |
| `B03_positions.json` | `4d3ccf7c7a0382cee3e3eba791288cdd7ff8474971a6aaab083c0797a5fe69c0` |
| `B04.json` | `e1d2020b53754c67928fc2cbb5ad5e44e2dacdeba8b3866764858fa385cb2fa3` |
