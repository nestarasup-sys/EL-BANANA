# Relatório de implementação e testes

## Inventário do host

Executado em Windows PowerShell, sem ambiente descartável disponível. Node `v24.22.3`; npm `12.2.2`; Python `3.12.10`; FFmpeg e FFprobe `8.1.2-full_build-www.gyan.dev`. `node_modules/` não existe, `tsc` não está disponível como comando e Docker/Podman não estavam disponíveis no inventário da missão. O lockfile foi preparado com `npm install --package-lock-only --ignore-scripts --no-audit --no-fund`; não houve `npm install`, lifecycle script, instalação global ou download de engine.

Dependências declaradas/pinadas: Remotion, CLI e `@remotion/fonts` 4.0.549; React/React DOM 18.3.1; TypeScript 5.7.3. As versões de pacote no lockfile não significam que tenham sido instaladas ou executadas.

## Comandos e resultado final

| Comando | Resultado observado |
|---|---|
| `npm test` | Exit 0; 29 testes passaram, 0 falharam. Node test runner incluiu correções V004, timeline, unicode PT-BR, 20 estados LAB-001, storyboard e B02. |
| `npm run test:validator` | Exit 0; 3 testes Python passaram: vídeo ausente é rejeitado com `pass=false`, path externo é bloqueado e upload requer sucesso mais `pass=true`. |
| `python -m py_compile scripts/validate_output.py scripts/test_validate_output.py` | Exit 0. |
| `git apply --check 12-visual-lab/infrastructure/V005/patches/v004-motion-and-renderer.patch` | Exit 0. Patch compatível com os arquivos de origem V004. |
| `npm run state-hash` | Exit 0; 450 estados de composição, 2.400 estados LAB-001. SHA-256 de estado em `RENDER_MANIFEST.json`. |
| `npm run typecheck` | Exit 1 antes de executar compilação: `tsc` não reconhecido. Não foi instalado. |
| `npm run font-lock-check` | Exit 1 esperado: SHA-256 revisado ausente para os dois arquivos oficiais. |
| `npm run font-check` | Exit 1 esperado: os dois ZIPs e os dois arquivos de fonte não estão staged. O script informa os assets ausentes. |
| Render Remotion | **Não executado**: dependências e assets exatos não estão disponíveis em executor descartável autorizado. |
| FFprobe de mídia/render, decodificação total, frames, contact sheet e hash de pixels | **Não executados**: nenhum vídeo experimental foi criado. |

Na primeira execução dos testes do validator, o caso sem vídeo revelou `UnboundLocalError` ao montar a lista de artifacts antes de gravar `GITHUB_OUTPUT`. O validator foi corrigido para inicializar os caminhos antes da validação e manter todos os outputs confinados ao diretório autorizado; os três testes foram repetidos e passaram.

Uma tentativa de preparar uma cópia temporária local para typecheck foi rejeitada pelo executor antes de iniciar; nenhum pacote foi instalado e nenhuma pasta temporária foi criada. O typecheck continua pendente para um runner efêmero revisado.

## Hashes de estado

- Timeline tipográfica, 450 estados: `a3d613fd58be02673782d7cd182ed55b3e3a20476845036654f434816bf4f9ec`.
- Grade dos estudos T01–T20, 2.400 estados: `7d3d7300470f7f55eb38a37d9fe74c942f448d9852e6cf991929cb70d5c3437b`.

São hashes JSON de estados determinísticos, não hashes de frames ou pixels. O teste inicia processo Node separado e consulta frames fora de ordem. O relatório não contém benchmark nem tempo de render.
