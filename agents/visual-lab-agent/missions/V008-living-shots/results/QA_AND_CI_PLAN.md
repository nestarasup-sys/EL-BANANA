# QA e proposta de execução remota

## Gates locais executados

O plano de execução local foi `npm ci` sob o modo autorizado sem scripts de lifecycle, stage de fonte com tamanho/hash pinados, gate de fonte no primeiro mount, design validator, testes, typecheck, estado em múltiplas ordens, renders seriais, stills duplicados, raster de repouso, contact sheets, ffprobe/full decode, allowlist e byte budgets. Versões e hashes estão em [RENDER_MANIFEST.json](RENDER_MANIFEST.json); relatos em [IMPLEMENTATION_AND_TEST_REPORT.md](IMPLEMENTATION_AND_TEST_REPORT.md).

`validate_output.py` falha se um vídeo/contato/report estiver ausente, tiver formato ou duração incorreta, decodificação incompleta, áudio, limite excedido ou PNG repetido/repouso divergente. `guard-artifacts.py` falha se a validação não tiver `valid=true`, faltar/sobrar um arquivo, houver link simbólico/arquivo especial, arquivo vazio ou orçamento excedido. Teste Python verifica que um validador falho impede o guard e que um arquivo não revisado não passa.

## Proposta inativa

`12-visual-lab/infrastructure/V008/ci/workflow-proposal.yml.example` não fica em `.github/workflows` e não é executável pelo GitHub Actions. Requer revisão/ativação do Orquestrador.

- `workflow_dispatch` apenas na branch main; checkout do SHA exato, credenciais persistentes desligadas e permissões `contents: read`.
- Pin de Node; instala lockfile com `npm ci --ignore-scripts`; registra candidato do FFmpeg no Ubuntu, roda browser oficial, testes e typecheck.
- Cinco renders seriais com concorrência 1, timeout por render e timeout global limitado. Re-renderiza amostras em sequência PNG com `--sequence`, inclusive `[540,600)`; compara PNGs antes de qualquer upload.
- Validação de mídia → guard de arquivo regular/allowlist → upload. `upload-artifact` só pode iniciar com `success()`, saída `valid == 'true'` e guard aprovado. `if-no-files-found: error`, retenção 7 dias, compressão zero para MP4/JPEG.
- O único conjunto permitido tem os cinco MP4s, três JPGs, `validation.json`, `state-hash.json` e `repeated-stills.json`; limite 25 MB por vídeo e 50 MB no conjunto.

O workflow remoto não foi ativado nem executado nesta missão. O pacote local foi validado no Windows indicado; comportamento de Ubuntu/Actions é uma proposta a confirmar pelo Orquestrador.
