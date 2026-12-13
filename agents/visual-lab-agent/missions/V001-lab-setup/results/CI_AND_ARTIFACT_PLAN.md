# V001 — Plano de CI e artifacts

## Proposta manual inativa

O arquivo [workflow-proposal.yml](../../../../../12-visual-lab/infrastructure/V001/workflow-proposal.yml) está no workspace experimental, fora de `.github/workflows/`, portanto não é executável pelo GitHub Actions. Ele propõe `workflow_dispatch` manual, execução apenas se a referência for `main`, runner hospedado `ubuntu-24.04`, timeout de 10 minutos e permissões `contents: read`.

O checkout é sem persistência de credenciais. Não se propõe PAT, segredo de repositório ou `pull_request_target`. O checkout usaria o token transitório de somente leitura normalmente fornecido ao job, sem deixá-lo em `.git/config`. As ações estão pinadas a commits completos revisados em 2026-12-13:

- `actions/checkout` v7.0.1 — `3d3c42e5aac5ba805825da76410c181273ba90b1` ([release](https://github.com/actions/checkout/releases/tag/v7.0.1), [commit](https://github.com/actions/checkout/commit/3d3c42e5aac5ba805825da76410c181273ba90b1));
- `actions/upload-artifact` v7.0.2 — `cf430e030ddbb5b0abf93d22962f4752f3646cd9` ([release](https://github.com/actions/upload-artifact/releases/tag/v7.0.2), [commit](https://github.com/actions/upload-artifact/commit/cf430e030ddbb5b0abf93d22962f4752f3646cd9)).

Os dois arquivos LICENSE das tags declaram MIT. Revalidar SHA, runtime da action, segurança e quotas antes de ativação; os pins atuais não constituem run nem aprovação do fluxo.

## Saída permitida

O fluxo de setup produziria somente `environment.json` e `fixture-validation.json`, ambos gerados pelos scripts que sanitizam os dados. O helper `check_artifact_budget.py` rejeita arquivos inesperados, faltantes e mais de 50.000.000 bytes. A proposta carrega apenas esses JSON, com compressão nível 6, sem arquivos ocultos e retenção de 7 dias. Não inclui logs crus, vídeo, preview, frame, fonte, binário ou dump de ambiente. Nenhum artifact foi criado/uploadado nesta missão.

Futuras imagens, frames, vídeos, manifests de render e logs exigem allowlist, limites de tamanho/retention, licença de codecs/fontes, política de conteúdo e aprovação próprias; não fazem parte deste workflow de setup.

## Revisão antes de ativar

Confirmar custo/quota da conta, runner e duração, branch de execução, limites de artifact e se o token read-only é suficiente. Revisar se o runner e seus processos são efêmeros e sem segredos. Só depois de aceite dos gates, o Orquestrador pode mover/adaptar a proposta para `.github/workflows/`; V001 não o faz.
