# V002 — Testes e QA visual

## Executado

| Comando | Exit | Resultado |
|---|---:|---|
| `python -B -m unittest discover -s 12-visual-lab/infrastructure/V002/tests -v` | 0 | 12 testes relatados; 11 passaram, o teste de symlink foi skip porque o host negou criação de symlink. Abrange estado B01, endpoints, ordem arbitrária, invalidez de frame, SVG estrutural, allowlist, missing/unexpected/nested/size e guard de upload, além da condição estática da proposta. |
| `python -B 12-visual-lab/infrastructure/V001/validate_fixtures.py` | 0 | `status=pass`, zero erros; validação estrutural B01–B04. |
| `python -B -m unittest discover -s 12-visual-lab/infrastructure/V001/tests -v` | 0 | 11 testes passaram. |
| `python -B -m unittest discover -s tests -v` | 0 | 14 testes passaram. |
| Inventário `python -B 12-visual-lab/infrastructure/V001/inventory.py --output .../ENVIRONMENT.json` | 0 | Snapshot sanitizado coletado em branch V002; sandbox/egress continuam não verificados. |

## Hashes

Fixture B01 SHA-256: `516fbe7ee7e20f43d96082b53c4e64959126da23d5a9bb4fb2632648eb7b88de`. Hashes SHA-256 de estado canônico foram calculados e registrados no `RENDER_MANIFEST.json` para frames 0, 37, 74, 112 e 149. Serialização SVG repetida no mesmo runtime produz string idêntica para esses frames. São hashes de estado/código SVG, não hashes de pixel; não há PNG, vídeo ou frame decodificado porque nenhum renderer foi executado.

## Não executado / bloqueado

Playwright/Chromium, Remotion, FFmpeg/ffprobe, screenshot, frames PNG, render completo 150f/5s, contact sheet, preview MP4/MKV, contagem de frames decodificados e revisão do movimento. Motivos: isolamento/egress/limites do host não comprovados (G-SEC), revisão de browser e dependências não fixadas, build FFmpeg GPL sem proveniência verificada; além disso elegibilidade específica da licença Remotion não confirmada. Sem teste de symlink real: Windows negou criá-lo; código rejeita `lstat()` tipo symlink, mas esse ramo precisa ser testado em ambiente que permita symlinks.

## QA visual

`unknown`. O SVG foi serializado e validado estruturalmente como XML; não foi rasterizado nem exibido. Não declaro dimensões de pixels efetivamente renderizados, ausência de clipping na imagem final, qualidade, ritmo ou aprovação estética. Nenhum tempo/memória foi medido; não é benchmark.
