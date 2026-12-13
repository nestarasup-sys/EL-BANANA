# Handoff V003

**Estado:** submetido, `blocked_preflight_no_render`. **Branch:** `lab/V003-reproducible-render`. **Base:** `main` `a0eb712e33786fa9343f7b89e683a1c51c30af9d`. **Issue:** #21, deve ser referenciada sem fechar. Nenhuma autoaprovação. V004 não iniciada.

## Evidência principal

- Workflow autorizado já havia run no main: [run #1](https://github.com/nestarasup-sys/EL-BANANA/actions/runs/49148959272), ID `49148959272`, commit `a0eb712e33786fa9343f7b89e683a1c51c30af9d`, failure.
- Testes V002 no runner Ubuntu passaram, inclusive symlink. Render falhou no `dpkg-query` para pacote ffmpeg; sem informações de versão/flags ou preview. Upload ficou skipped. API do run e listagem de artifacts não contêm artifact B01.
- Hash B01 explica divergência: Git raw/LF SHA-256 `4130f8...`; checkout CRLF SHA-256 `516fbe...`; normalização retorna ao hash Git. Cinco hashes de estado V002 conferem. Não são pixel hashes.
- Manifesto de preview independente registra números de vídeo e hashes; o arquivo não está disponível neste workspace ou como artifact GitHub acessível, então não houve inspeção direta nem QA visual V003.

## Correção revisável

`12-visual-lab/infrastructure/V003/proposals/0001-explicit-ffmpeg-preflight-block.patch` propõe transformar `CalledProcessError` do `dpkg-query` em bloqueio explícito, sem instalar, buscar, baixar ou aceitar outro binário. Não aplicar sem revisão do Orquestrador. A causa operacional continua exigindo runner autorizado que já inclua o pacote de distribuição aprovado.

## Decisões solicitadas

1. Revisar a correção diagnóstica e confirmar a imagem/versão de runner com o pacote FFmpeg Debian já preinstalado; nenhuma instalação pelo agente.
2. Se autorizado, executar no máximo um novo dispatch pelo fluxo aprovado, mantendo upload condicionado a render e allowlist.
3. Confirmar disponibilidade do arquivo experimental do Orquestrador para QA visual direto. Sem ele, manter QA `unknown`.
4. Avaliar aceite parcial desta entrega e decidir V004 separadamente.
