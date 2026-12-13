# Handoff V001

Estado: **submitted**, aguardando revisão do Orquestrador Geral. A Issue #12 permanece aberta.

Branch: `lab/V001-lab-setup`

PR: [#16](https://github.com/nestarasup-sys/EL-BANANA/pull/16), vinculada à Issue #12 sem closing keyword.

Commit inicial de entrega: `6447db69193033c3081440cb0b3c9987d598612e`. O head mais recente está na PR.

## Entregáveis

- [Sumário executivo](EXECUTIVE_SUMMARY.md)
- [Inventário real](ENVIRONMENT.json)
- [Dependências e licenças](DEPENDENCIES_AND_LICENSES.md)
- [Segurança e orçamento](SECURITY_AND_RESOURCE_PLAN.md)
- [Fixtures e hashes](FIXTURE_REPORT.md)
- [Testes e smoke](TEST_REPORT.md)
- [Plano de CI/artifacts](CI_AND_ARTIFACT_PLAN.md)
- Infraestrutura reproduzível em `12-visual-lab/infrastructure/V001/`

## Ambiente e validações reais

Windows 11 AMD64, Python 3.12.10, Node 24.22.3, Git 2.55.0, PowerShell 7.6.9; Chrome/Edge e FFmpeg/ffprobe disponíveis. Limites e ressalvas no inventário. O smoke passou: FFV1/PCM, 60 frames decodificados, 2 s, checksums registrados e scratch removido. Testes: 14 existentes e 11 V001 passaram; código de saída zero. A PR acionou o workflow ativo `R&D validation`, que passou e enviou o artifact existente `rd-validation` (514 bytes, expiração 2026-12-27). A proposta V001 não foi executada.

## Segurança, licença e gates

- **G-ENV:** inventário local registrado; equivalência com runner futuro continua desconhecida.
- **G-SEC:** pendente de revisão; sandbox local, egress geral e contenção do host não foram comprovados.
- **G-LICENSE:** pendente; Remotion, fonte B02, transitivas e build futuro exigem confirmação. O smoke usou build local GPL com FFV1/PCM e sem redistribuição; sua origem exata não foi verificada.
- **G-FIXTURE:** fixtures e validações executadas; prontas para avaliação do orquestrador, não autoaceitas.
- **G-CI:** proposta manual inativa, pins SHA completos e allowlist JSON; nenhum run da proposta. O workflow ativo existente passou automaticamente pela PR e enviou seu próprio artifact JSON.

## Decisões solicitadas

Revisar os resultados, os limites de segurança/licença e a proposta de automação. Determinar se G-ENV/G-FIXTURE podem avançar e o que é necessário para fechar G-SEC/G-LICENSE/G-CI.

## Próximo passo proposto

Aguardar revisão e instruções. V002 não foi iniciada nem está autorizada por este handoff.
