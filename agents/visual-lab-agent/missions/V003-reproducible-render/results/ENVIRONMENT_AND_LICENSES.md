# V003 — Ambiente remoto e licenças

## Execução autorizada observada

Workflow `.github/workflows/lab-b01-preview.yml`, branch `main`, run [#1 / ID 49148959272](https://github.com/nestarasup-sys/EL-BANANA/actions/runs/49148959272), head `a0eb712e33786fa9343f7b89e683a1c51c30af9d`, evento `push`, 2026-12-13 18:46:43 UTC. Runner label `ubuntu-24.04`; logs indicam CPython 3.12. O job `preview` falhou.

V002 unit tests: success, 12 testes e o teste de symlink passou no runner Linux. O passo `Reviewed B01 preflight and render` falhou na primeira chamada `dpkg-query -W -f=${Package} ${Version} ffmpeg`, `CalledProcessError`, exit 1. O script não avançou para confirmar `FF`, `FP`, `ffmpeg -version`, flags de build, licença, decodificador librsvg nem encoder FFV1. Não concluo a partir deste erro isolado que nenhum executável FFmpeg exista; o preflight aprovado não conseguiu demonstrar o pacote Debian esperado. O upload `Upload verified preview only` foi skipped. API retornou zero artifacts para run #1 e a busca de artifacts de preview também retornou zero.

Checkout action pin no workflow: `actions/checkout@11bd71901bbe5b1630ceea73d27597364c9af683`; upload pin: `actions/upload-artifact@ea165f8d65b6e75b540449e92b4886f43607fa02`. Upload tem condição fail-closed `success() && steps.render.outcome == 'success'`. A execução demonstra que falha de render não gerou artifact.

## Segurança e licença

Execução em VM hospedada efêmera foi autorizada especificamente para esse CLI revisado. O workflow não declara isolamento forte nem prova bloqueio de egress; o programa restringe inputs a arquivos locais e configura FFmpeg para `file,pipe`. Nenhuma credencial foi lida/exposta além do checkout read-only transitório configurado sem persistência. Nenhum pacote foi instalado, serviço pago usado ou dispatch adicional feito.

Licença/proveniência do FFmpeg da imagem não foram verificadas porque o package query falhou. Portanto não há encode autorizado comprovado nesta execução. Remotion, Playwright/Chromium, H.264 e outros encoders continuam fora desta autorização. Nenhum binário foi redistribuído.

## Referência separada: prova do Orquestrador

`12-visual-lab/infrastructure/V003/orchestrator-preview.json` documenta ambiente externo: Python 3.13.5, CairoSVG 2.8.2, FFmpeg 7.1.5 Debian/libx264, vídeo H.264 640×360, 30 fps, 150 frames, 5,000 s, 106.103 bytes, SHA-256 `90c353153a1011b391392a1283a1668203fc46ea3c786de1a811c0a7076c4bb9`. O próprio manifesto ressalva reconstrução manual, arc length aproximado e comparação de pixels no mesmo processo apenas. Essa mídia não está no artifact do run #1 nem no workspace local (`outputs/` ausente); não pude verificar arquivo, frames, reprodução entre processos ou aparência diretamente. Registro esses valores como **documented**, não `measured_by_V003`.
