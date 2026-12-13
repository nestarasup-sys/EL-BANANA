# R003 — Revisão do orquestrador, 2026-12-13
Decisão: accepted como pesquisa documental com ressalvas. PR #14, head auditado 2a03492b8b3c18bb6dacd4059c5b90efc049549c, merge 0114b2440e0f95b988c9c7eb5b18bc19b062f9d1. Não é aprovação de qualidade artística ou de engine.

## Auditoria
- [x] Oito entregáveis, questões cobertas, lacunas e contraprovas explícitas.
- [x] 32 evidências únicas (27 documented, 3 inferred, 2 unknown), 34 técnicas únicas; CSVs 10/8 colunas sem referências órfãs no catálogo.
- [x] Conferência amostral de fontes: Yale Film Analysis (https://filmanalysis.yale.edu/editing/), Smith/AToCC (https://ualresearchonline.arts.ac.uk/id/eprint/21187/), Magliano/Zacks (https://pubmed.ncbi.nlm.nih.gov/21972849/ ; https://onlinelibrary.wiley.com/doi/10.1111/j.1551-6709.2011.01202.x). Taxonomia e relação de ação/atenção apoiam princípios, não comprovam eficácia em vídeo procedural.
- [x] Árvore CUT/KEEP/TRANSFORM/PAUSE, critérios e exceções sem quota rígida; ritmo interno, montagem, informação, som e energia separados.
- [x] Três famílias e híbridos, continuidade, foco, leitura e áudio hipotético corretamente rotulado.
- [x] Verificação programática das tabelas do caso: A=9, B=15, C=4 planos; todas 1800 frames, intervalos contíguos, 15 beats A–O em ordem e correspondência exata dos intervalos locais/globais. A contém dois planos vivos de 480f e rajada de quatro planos de 60f. C contém plano contínuo de 720f. Contagem de cortes 8/14/3, distinta de contagem de planos.
- [x] Protocolos LAB-002/005/008, ablações, rubrica e riscos de conforto; não executados.
- [x] Diff limitado à missão; sem instalação, render, alterações na V001, decisão de engine ou fechamento de G1/G2.

## Ressalvas e aplicação
A hipótese A aproxima-se da visão aprovada, mas nenhum preview, avaliação de público ou comparação de eficácia foi realizado. As alternativas alteram enquadramento e staging, logo não isolam só frequência de cortes. Metadados/abstracts de algumas fontes não equivalem à leitura integral; auditoria externa amostral. Foco planejado não é gaze; marcas de áudio são hipotéticas; não adotar tempo de leitura ou taxa de cortes universal. Para transformar o caso em fixture executável, esclarecer a localização do pacote em F900–1080: permanece antes do portão no lado A (não no nó A), retorna ao nó A até F1140; explicitar os estados no contrato. Não usar a frase final fora da condição ilustrativa de rota livre. Esses pontos não bloqueiam aceite documental; exigir antes de render.
Pseudocontrato candidato, não substitui v0.2 nem valida engine. Promover índice curado; liberar R004. Visual Lab V001 não muda de escopo; protocolos só executáveis após dependências e autorização. G1/G2 abertos.
