# Protocolo geral de investigação

1. Reconhecer o briefing: objetivo, decisões que a pesquisa deve habilitar, restrições, perguntas e critérios de aceite.
2. Levantar candidatos e fontes primárias, com versão, data e escopo. Buscar documentação, exemplos, issues relevantes, release notes e licença. Não confundir popularidade com adequação.
3. Construir registro de evidências: uma linha por afirmação verificável, com identificador, URL, localização precisa, candidato, tipo de evidência, conclusão, limites e grau de confiança.
4. Extrair capacidades, desvantagens, dependências, custos, riscos e lacunas. Comparar a mesma tarefa e o mesmo requisito entre candidatos.
5. Propor ou executar testes isolados apenas conforme missão. Medidas reais precisam de ambiente, entradas, comandos, repetição, logs e artifact/commit; hipóteses ficam explicitamente marcadas.
6. Preencher matriz com critérios e pesos definidos antes de avaliar. Usar N/A ou desconhecido quando falta evidência, não zero arbitrário; não produzir ranking definitivo com dados críticos ausentes.
7. Triangular achados críticos com fonte independente quando disponível; registrar contradições e discrepâncias de versão.
8. Produzir conclusão condicional, alternativas rejeitadas com motivos, incertezas, próximos experimentos e perguntas ao orquestrador.
9. Revisar completude, links, segurança e rastreabilidade; abrir PR. Nenhum dado sensível em logs/artifacts.

## Qualidade da fonte
A: documentação/código/licença oficial e medição reproduzida; B: fonte técnica independente com método explícito; C: opinião, relato ou marketing, apenas contexto. Para fatos críticos, buscar A; confiança alta/média/baixa deve ser justificada, não decorativa.

## Promoção
Somente após aprovação, extrair conhecimento útil para 02-knowledge-base, resultados para 03-benchmarks, experimentos para 04-experiments e proposta de ADR em 09-decisions. Preservar trilha de evidências.
