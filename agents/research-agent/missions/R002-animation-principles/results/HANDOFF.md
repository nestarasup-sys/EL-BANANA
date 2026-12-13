# Handoff R002
Estado: submitted | review pending | Issue #10 (aberta) | branch research/R002-animation-principles. Base main 3c57474bca0f2e8e09f9e10add7a301c9075d85a. PR de revisão: https://github.com/nestarasup-sys/EL-BANANA/pull/11. Commit do dossiê submetido: 7bf57528853c7b1fa5449b8cd08e8eeb614e98fa. Este handoff registra a PR em commit posterior. Não fechar issue nem merge. 
## Achados
12 princípios contextualizados; diferença histórica de 11 itens em Lasseter e 12 na tradição pedagógica (EVD-R002-001–014). Curvas e física por frame (015–018), texto e dados íntegros (019–022,025–026), atenção não reduzida a saliência (023–024), conforto (027–028), requisitos v0.2 (030–032). Gramática e catálogo são inferências, não desempenho comprovado (033–038).
## Entregáveis
EXECUTIVE_SUMMARY.md, TECHNICAL_REPORT.md, EVIDENCE.csv (38 registros), MOTION_GRAMMAR.md, TECHNIQUES.csv (46 técnicas), ANTI_PATTERNS_AND_RUBRIC.md, LAB_PROTOCOLS.md, HANDOFF.md. Caso 16s, 480f, seis beats e oito camadas; LAB-001 20 variações; LAB-003 20; LAB-006 controles e ablações; interface 007 de 600f. Exemplos são autorais e conceituais.
## Aplicação à direção
Motion Language System recebe intenção e gera propostas de ação por frame; Choreography resolve DAG e blend, Attention Director planeja foco e handoff, Object Continuity preserva IDs/estado, Visual Taste guarda exemplos e contraexemplos. Pacing e Camera usam a mesma timeline sem criar cortes artificiais. Não implementar esses módulos nem criar processos autônomos novos.
## Lacunas e contraprovas
Livro clássico apenas metadados da editora, não leitura integral; papers Lasseter, Itti e Tversky consultados com páginas inspecionadas (cópia institucional de Tversky após falha na editora); Smith e Heer consultados por abstract/descrição de figura, não leitura integral. Normas não garantem compatibilidade de renderer. Sem parâmetros universais, efeito quantitativo ou julgamento visual; estilo, cultura, leitura, conforto e custo desconhecidos. R001 licença/engine pendentes; sem claims de compatibilidade.
## Testes realmente realizados
Leitura documental e revisão estrutural dos IDs/catalogo/paths. Conferência aritmética dos intervalos e composição do caso, não render. Nenhuma engine instalada, nenhum smoke, benchmark, estudo, render, CI disparado manualmente ou artifact de vídeo. Não interpretar exemplos analíticos como resultados experimentais.
## Solicitação ao orquestrador
Revisar adequação à v0.2, fórmulas, catálogo, critérios de rubrica e limites operacionais; decidir se aceita como pesquisa documental, se pede correção ou autoriza LABs após G2/licença. Escolher fonte, ambiente, critérios de conforto, revisores e orçamento antes de render. Aprovar eventual promoção à knowledge-base separadamente. 
## Próximos trabalhos (não iniciados)
R003 edição e ritmo; R004 coreografia/câmera e LAB-007; R005 tipografia e LAB-001; R006 morph e LAB-003; R008 atenção; todos dependem de autorização. Não iniciar R003. Nenhum ADR ou gate aprovado por este agente.
