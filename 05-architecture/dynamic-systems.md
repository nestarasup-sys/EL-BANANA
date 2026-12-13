# Sistemas de direção dinâmica (propostos)
Engine-agnostic; decisão tecnológica depende de R001/G2.

| Sistema | Entrada | Saída / responsabilidade |
|---|---|---|
| Dynamic Pacing System | roteiro, duração, áudio, intenção | mapa de energia, blocos de cortes rápidos, planos longos, pausas, duração exata |
| Multi-layer Choreography | plano, beats, motivos | ações simultâneas, intervalos locais, prioridade, dependências, reação |
| Virtual Camera System | composição, foco e espaço | pan, zoom, rotação, tracking, parallax; transformação por frame, margens seguras |
| Visual Metaphor Engine | conceito, intenção narrativa | metáforas originais, relação semântica e proposta de representação |
| Attention Director | beats, camadas, hierarquia | foco dominante, handoffs, contraste, escala, posição e movimento controlados |
| Visual Taste Library | pesquisa e referências licenciadas | verbetes de princípios, estilos, exemplos autorais e crítica fundamentada |
| Object Continuity System | identidade de objetos, estado e handoffs | IDs persistentes, transformações, entrada/saída, posição/forma/cor e continuidade |
| Motion Language System | intenção, energia, propriedades | gramática de timing, spacing, peso, antecipação, elasticidade, inércia e reação |

## Contrato temporal
Vídeo usa frames globais; plano usa frames locais; beats delimitam intervalos de atenção; camadas podem sobrepor beats; ações/câmera são funções determinísticas do frame local. Cenas e sequências agrupam planos. Usar IDs estáveis para rastrear objetos. Overlap de transição exige contrato futuro explícito; fixture v0.2 usa cortes secos e não pretende implementar overlap.

## Pipeline
Brief → roteiro → metáforas e direção de arte → pacing/decupagem → beats/foco → composição/câmera/coreografia/continuidade → especialistas de código → montagem/som → crítica e QA → render. Compartilhar o mesmo storyboard; não criar um agente runtime para cada sistema sem evidência de benefício.
## Riscos
Sobrecarga de movimentos, competição visual, câmera nauseante, objetos que teleportam, timeline frágil, densidade que prejudica leitura, custo de partículas/camadas. Mitigar com rubricas, orçamento de render, previews e testes. Sistemas não implementados.
