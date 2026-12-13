# R004 — Revisão do orquestrador, 2026-12-13
Decisão: accepted como pesquisa documental com ressalvas. PR #17, head f24727c1236e5001edeaafa2b0538c833029cedb, merge aaab2d29bda15c53d95fa0bb2ccf141c7bad8426. Não aprova schema v0.3, engine ou qualidade visual.

## Auditoria
- Dez entregáveis e diff limitado à missão. 37 evidências únicas (31 documented, 4 inferred, 2 unknown), CSV com dez colunas. Conferência amostral de https://www.w3.org/TR/css-transforms-1/ , https://www.w3.org/TR/web-animations-1/ e https://docs.python.org/3.12/library/graphlib.html ; especificações W3C em status draft/CR, não garantia de implementação.
- Gramática de coreografia separa timeline, DAG temporal, árvore de transforms, DAG de leitura e paint order. Modelo de câmera explicita convenções, inversão, parallax, HUD, pivô e exemplos. Contrato candidato preserva v0.2, sem mudar schemas.
- Conferência independente em JS de dados: sete beats contíguos cobrindo 600f; lifetime de foco, dez eventos resolvidos sem ciclo ou offset incorreto, 18 ações dentro de lifetime e trigger; continuidade from/to e ausência de overlap replace nos canais testados. Em V0/V1/V2, cinco conjuntos de predicados semânticos passam por variante; 600 amostras analíticas de posição projetada da peça por variante, margem mínima 314.8px para bbox conservadora dentro do action-safe adotado; pico de canais ativos 5/3/3, nenhuma ação após f540. Zero erros nas verificações realizadas. Não é suíte de schema oficial ou validação de raster.
- Caso 20s/30fps, um plano, 13 camadas (12 visuais e câmera lógica), sete objetos, três famílias, pausa final 60f. Variantes sem câmera e com menos decoração. Protocolos LAB-002/006/007 refinados; negativos propostos, não executados.
- Nenhuma instalação, render, benchmark, alteração de V002/CI/ADR/schema ou início de R005.

## Ressalvas
Fontes parcialmente acessíveis por abstract/índice, AToCC direto bloqueado conforme pesquisador. Auditoria de fontes amostral; não revisão de todas as fórmulas ou de cada referência. Foco/lifetime não demonstra visibilidade, oclusão, legibilidade ou olhar real. Fonte pendente bloqueia render do caso. Ações simultâneas não equivalem a movimento efetivo; métricas de segurança e qualidade exigem preview. Variantes alteram múltiplas variáveis, portanto não isolam efeitos. Explicitamente distinguir dois conceitos de tempo: endpoint visível f=b-1 e evento de conclusão em f=b; documentar em adapter, sem presumir física real. O modelo de prensa é ilustrativo, não procedimento de segurança industrial. O contrato candidato precisa de versionamento, compatibilidade, teste de negativos, migração, adapters, convenções de cor e precisão antes de aprovação.

## Decisão operacional
Promover índice curado, não schema v0.3. Preparar R005 (tipografia e legibilidade, inclusive fonte de B02 e do Living Shot). V002 continua independente, sem alteração de gates. LABs só quando missões V dependentes autorizadas. G1/G2 continuam abertos.
