# V002 — CI e artifacts

## Correção fail-closed

Nova proposta em `12-visual-lab/infrastructure/V002/workflow-proposal.yml`, mantida fora de `.github/workflows/`; a proposta V001 histórica permaneceu intocada e nenhum workflow ativo foi alterado/ativado.

O passo de upload exige `success()` e outcomes `success` para o passo de validação e `budget_check`. A checagem de orçamento roda com `always()` para produzir seu resultado, mas isso não autoriza o upload. Falha, skip, outcome ausente ou etapa prévia malsucedida tornam `success()`/predicados falsos. `if-no-files-found: error`; allowlist exata de dois JSONs; recusa diretório, nested entry, symlink, tipo não regular, arquivo inesperado, arquivo ausente e total acima de 50.000.000 bytes. Retenção 7 dias, sem ocultos, sem logs crus ou mídia.

O código `check_artifact_budget.py` e teste `upload_allowed()` exercitam sucesso completo e falha/skip/ausência para os outcomes. Testes de budget executaram: allowlist válida passa; arquivo extra, excesso de bytes, arquivo ausente e diretório falham. Teste estático também verifica que a proposta usa os outcomes e não usa `always()` no upload. Symlink foi tentado mas não pôde ser criado pelo host, ficando `skip` documentado. A proposta não foi executada no Actions. Pins herdados de V001: checkout v7.0.1 `3d3c42e5aac5ba805825da76410c181273ba90b1` e upload-artifact v7.0.2 `cf430e030ddbb5b0abf93d22962f4752f3646cd9`; sem revalidação de workflow em CI nesta missão.

## Mídia V002

Sem PNG, preview, contact sheet ou vídeo, portanto nenhum artifact audiovisual foi publicado. A proposta só permite JSON sanitizado de inventário/validação e não deve ser promovida sem revisão do Orquestrador e confirmação de orçamento/quotas. Execuções autorizadas futuras devem adicionar manifest/hash e mídia apenas depois de inspeção de conteúdo, allowlist, teto 50 MB, retenção e aprovação específica. Não há link/run V002 a declarar.

Ao criar a PR, o workflow preexistente `R&D validation` rodou automaticamente (run #28, success) e publicou seu artifact `rd-validation` de 514 bytes, digest `sha256:4ca27c6a44cde5b718b172176c258497395fe8b38c7c3949ff548cdf4ffc4e3f`, expiração 2026-12-27 18:39:19 UTC. Isso não veio da proposta V002 e não inclui mídia experimental.
