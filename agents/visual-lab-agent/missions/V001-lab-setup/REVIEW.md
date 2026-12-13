# V001 — Revisão do orquestrador, 2026-12-13
Decisão: accepted com ressalvas para preparação G2. PR #16, head auditado 7bc6a9633961b9db2b571b86dfb37f17532e178e, merge e85036251c97438d7e2fa207f114ed998d6be9dc. Não constitui aprovação de engine ou benchmark completo.

## Auditoria
- Oito entregáveis, workspace stdlib e diff restrito. Inventário local Windows, ferramentas disponíveis e limitações explícitas; dados de ambiente revisados amostralmente. Não reproduzi localmente o smoke nem os 11 testes do agente.
- Relatório informa 11 testes V001 e 14 existentes aprovados, FFV1/PCM 640×360/30fps/60 frames/2s, 256812 bytes, checksums, scratch removido. Evidência de execução reportada; mídia não preservada. Não prova MP4, qualidade, determinismo entre renders nem performance.
- Conferência independente do algoritmo xorshift32: seed 709, todas as 5000 partículas e prefixos 100/1000/5000 conferem, zero divergências. B04 intervalos A[0,120), B[120,225), C[210,300), overlap 15f, soma 315-15=300f, áudio previsto 480000 samples. B02 fonte não selecionada; fixtures são especificação, não render.
- GitHub run 49145472653 verificado: job validate success, artifact rd-validation 514 bytes não expirado. CI existente não executou os testes específicos V001 e não contém mídia. Proposta de workflow V001 permaneceu inativa.
- Defeito da proposta: upload com if: always() pode rodar mesmo se allowlist/limite falhar. Antes de qualquer ativação, exigir fail-closed (id da checagem, outcome == success e condição de sucesso adequada), paths regulares, rejeição de symlink/diretório, testes de orçamento e falha. A proposta histórica não será ativada.

## Gates
| Gate | Decisão | Condição |
|---|---|---|
| G-ENV | aceito para inventário local | novo ambiente precisa de inventário próprio, lockfile e versões reais |
| G-FIXTURE | aceito estruturalmente | B02 fonte e equivalência visual permanecem pendentes |
| G-SEC | pendente para execução de engines | isolamento/egress/ausência de credenciais e limites verificáveis |
| G-LICENSE | pendente por componente | confirmar versão, propósito, transitivas, fonte e encoder; sem contratação |
| G-CI | pendente para ativação experimental | corrigir fail-open, verificar pins, quotas e ambiente |

## Decisão operacional
V002 liberada condicionalmente: preparar PoC B01 geométrico, primeiro backend independente; Remotion somente com licença aplicável demonstrada e gates de segurança/ambiente comprovados antes da instalação/execução. Sem benchmark completo ou produto. Se qualquer gate não for demonstrável, não executar componente; entregar proposta, código próprio e trabalho independente, registrar blocked/not_run. Sem serviços pagos. A documentação oficial distingue avaliação e uso comercial (https://www.remotion.dev/docs/terms ; https://www.remotion.dev/docs/license/pricing ; https://www.remotion.dev/docs/license/faq). Não presumir elegibilidade ou equivalência de versões. Preferir runner hospedado efêmero, não self-hosted público (https://docs.github.com/en/actions/reference/security/secure-use); Chromium com sandbox (https://playwright.dev/docs/docker). R004 permanece independente. G1/G2 abertos.
