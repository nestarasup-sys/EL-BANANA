# Entregáveis e caminhos

Todos os arquivos abaixo devem ser criados sob results/ desta missão; templates existentes não contam como pesquisa entregue.

| Arquivo | Conteúdo obrigatório |
|---|---|
| EXECUTIVE_SUMMARY.md | problema, recomendação provisória, top alternativas, riscos, lacunas, próximo passo |
| TECHNICAL_REPORT.md | respostas por candidato às perguntas, evidências e contraprovas, arquitetura e complementos |
| EVIDENCE.csv | ID, candidato, afirmação, tipo, URL, versão, data, localização, confiança, limitações |
| COMPARISON.csv | critérios, pesos, scores ou unknown, IDs de evidência, justificativa e gates |
| LICENSES.md | licenças/versionamento, condições comerciais/SaaS, dependências, fontes, codecs, custos e pontos a revisar |
| EXPERIMENT_PLAN.md | protocolo refinado para E01/E02/E06, comandos previstos, métricas, ambiente, orçamento e critérios |
| HANDOFF.md | estado, arquivos, decisões propostas, lacunas, riscos, testes reais executados/não executados, próximo passo e PR |

Se houver smoke test autorizado e possível, incluir results/smoke-tests/ com código mínimo, ambiente, comandos, resultados e logs. Nenhum binário grande no Git; link de artifact quando realmente publicado. Registrar origem e licença de tudo.

## Matriz
Pesos propostos (herdados de 03-benchmarks): expressividade 25%, determinismo 20%, integração com agentes/código 15%, performance 15%, composição/áudio 10%, manutenção/ecossistema 10%, licença/custos 5%. Critério eliminatório prevalece sobre nota. Escala 1–5 com âncoras em evidência: 1 inviável, 2 forte limitação, 3 adequado com esforço, 4 adequado, 5 excelente comprovado. Desconhecido não é nota 0. Não normalizar pesos desconhecidos sem revelar cobertura; não dar vencedor definitivo com requisitos críticos sem evidência.

## Registro
Usar templates/ como ponto de partida. Todas as conclusões referenciam EVD-XXX. A entrega é submetida via PR vinculada à Issue #1; manter issue aberta. Não alterar resultados aceitos ou ADRs por conta própria.
