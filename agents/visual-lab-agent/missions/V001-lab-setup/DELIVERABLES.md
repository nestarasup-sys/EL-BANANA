# Entregáveis V001
## Na pasta results/
| Arquivo | Conteúdo |
|---|---|
| EXECUTIVE_SUMMARY.md | pronto/bloqueado por frente, decisões solicitadas |
| ENVIRONMENT.json | inventário real, versões, ambiente e limitações, sem dados sensíveis |
| DEPENDENCIES_AND_LICENSES.md | tabela de candidatos, fontes, versões, licenças, condições e gates |
| SECURITY_AND_RESOURCE_PLAN.md | isolamento verificado/proposto, permissões, limites, riscos e orçamento |
| FIXTURE_REPORT.md | B01–B04, equivalência prevista, validações, entradas, hashes, negativos |
| TEST_REPORT.md | comandos, resultados reais, exit codes, smoke pass/fail/not_run, logs sanitizados e checksums |
| CI_AND_ARTIFACT_PLAN.md | fluxo manual proposto, permissões, limites, retenção, links somente se reais |
| HANDOFF.md | PR/commit, decisões, entregáveis, bloqueios, gates, próximos passos V002 |

## No workspace 12-visual-lab/infrastructure/V001/
README com reprodução; scripts de inventário e validação; fixtures JSON e gerador quando necessário; testes stdlib; manifest de dependências propostas; workflow-proposal.yml inativo. Nomeação flexível se documentada. Não criar package lock fictício ou binário. Se ferramenta faltar, entregar scripts e marcar testes não executados; não alegar execução. Nenhum engine adapter neste gate. Templates são ponto de partida, não evidência.
