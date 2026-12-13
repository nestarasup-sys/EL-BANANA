# R002 — Anti-padrões e rubrica
Proposta para revisão, não calibração medida. EVD-R002-004–017,018–028,030–038. Gates técnicos são distintos de gosto; severidade B bloqueante, M maior (revisão obrigatória), m menor/ajuste. Exceções narrativas devem ser registradas; integridade e segurança não podem ser dispensadas por estética.
| Sinal observável | Severidade | Diagnóstico / correção | Verificação |
|---|---|---|---|
| Teleporte/jump no mesmo ID | B se não motivado | comparar posição world e screen na emenda; alinhar endpoints, preservar v se continuidade; impacto/corte justificado é diferente | C0/C1 e frames ±1, preview |
| Estado varia por ordem de frame | B | eliminar relógio, rAF, RNG não seeded; freeze inputs, cache por identidade | hash RGBA no ambiente fixo e ordem embaralhada |
| Overlap de propriedades com writers | B | DAG, blend explícito e ordem estável | validar canais, ciclos, intervalos |
| Beat sem foco ativo / frame faltante | B | corrigir lifetime e partição; não inserir corte para compensar | soma D, coverage, IDs e ffprobe futuro |
| Dado distorcido por spring/scale | B | separar halo/decoração de marca quantitativa; preservar escala e unidade | amostrar valor→geometria, estados finais e leitura |
| Acento separado, fallback, clipping de texto | B se conteúdo perdido | NFC e graphemes, shaping, medir extents em eixo; manter palavra íntegra | strings e bounding boxes, revisão PT-BR |
| Morph torcido, buraco vira sólido | M/B conforme significado | landmarks, winding, decompor fases; alternativa por máscara | interseções, área e silhouette por frame |
| Todas ações com mesmo ease | M | distinguir impulso, passagem, parada e hold; linear válido | v[f], a[f], A/B com tempo igual |
| Overshoot repetido e settle interminável | M | reduzir amplitude, aumentar damping ou curva finita; validar erro/velocidade | max desvio e janela de assentamento |
| Stagger tipo escada em todo texto | M | agrupar semanticamente, variar ordem, reservar hold | max end, leitura de palavra/frase |
| Foco compete com fundo ou texto | M | reduzir contraste/escala/velocidade de secundário, separar onsets | ROI, ordem de foco narrada, review no tempo |
| Ação secundária imperceptível no pico | M se necessária | antecipar ou atrasar; se dispensável, remover | compare variantes, pergunta de compreensão |
| Movimento gratuito durante pausa | M | hold completo ou ambiente mínimo motivado | energia local, propósito e review |
| Câmera sem motivo, shake, zoom conflitante | M/B se desconforto | estabilizar, reduzir parallax, comparar sem câmera | deslocamento tela normalizado, review conforto |
| Flash excessivo | B | não gerar estímulos de risco; checar flash geral/vermelho, reduzir frequência/área/luminância ou remover | análise apropriada à distribuição; WCAG referência, não certificação |
| Pose sem suporte, foot sliding | M | pivô/contato fixo, hierarquia local | erro posição pé/junta, revisão de silhueta |
| Ação sem consequência ou reação antes da causa | M | agenda eventos e IDs; diferenciar simultaneidade de causalidade | ordem event log, interpretação |
| Repetição de composição disfarçada | M | variar direção, escala, layout ou motivo; repetir deliberadamente se narrativo | comparação de beat/shot e intenção, não só distância de pixels |

## Gating técnico (pass/fail/unknown)
1. Frames inteiros, partição beats, cobertura focal e layers válidos; duração exata, IDs e dependências; nenhuma referência circular.
2. Repetição determinística por frame e seed em ambiente fixo, amostras arbitrárias; erro de encoding separado de raw frames. NaN/inf, escala inválida, clipping não previsto e fonte ausente são falhas. 
3. Valores/dados e texto corretos; glyph/fonte e contorno checados. Descontinuidade registrada. Direitos/licenças e isolamento antes de executar. 
4. Conforto: triagem de flashes geral/vermelho conforme EVD-R002-027; política conservadora proposta de não criar conteúdo com flashes rápidos, revisar pares de transições e áreas; não testar negativo perigoso em pessoas. SC2.3.3 é interação web, não um limiar de câmera (028). Sem garantia de segurança por métrica simples.
5. Render/encode/custo futuros: ffprobe, logs, RSS, tempo, hashes; unknown sem execução. Nenhum gate aprovado nesta pesquisa.

## Rubrica artística proposta
Pontuar separadamente, 0=contraria intenção/não legível; 1=parcial com falha clara; 2=adequado ao briefing; 3=claro, expressivo e coeso. N/A só com justificativa (ex.: sem texto); unknown se preview indisponível. Sem peso universal.
| dimensão | pergunta âncora para 0→3 | proxy não substitutivo |
|---|---|---|
| intenção | ação gratuita → propósito identificável sem explicação | correspondência intent/event |
| foco/staging | concorrência sem leitura → handoff percebido | oclusão ROI, onsets, contraste local |
| timing/spacing | trancos ou tempo insuficiente → ritmo intencional | v/a, duration, hold |
| peso/elasticidade | material incoerente → resposta expressiva coerente | overshoot, settle e contato |
| legibilidade/fidelidade | palavra/dado errado → leitura e comparação claras | extents, valor→marca, janela |
| continuidade | identidade perdida → transformação reconhecível | ID/posição/tangente |
| coreografia | ações sem relação → causa/reação e camadas subordinadas | dependências e concorrência por papel |
| contraste/repouso | ruído permanente → pausas justificadas | onsets por janela, movimento em ROI |
| conforto/câmera | desconforto claro → movimento motivado e suportável | velocidade e escala normalizada, flash analysis |
| appeal/coerência | estilo incoerente → design original e apropriado ao público | nenhum proxy único; crítica contextual |
Protocolo: revisão em velocidade normal, sem pausar primeiro; narrar foco percebido e causa em cada beat, transcrever texto, depois inspeção f críticos e replay. Se possível, 3 revisores independentes como piloto (não amostra representativa), variantes em ordem randomizada com rótulos neutros; registrar nota por dimensão, comentário, divergência e contexto. Não usar avaliação multimodal como medida objetiva de olhar; calibrar concordância e registrar limitações. Critério proposto para comparação: todos gates técnicos aplicáveis passam, nenhuma dimensão crítica 0, mediana por dimensão crítica >=2 no piloto; sem média que esconda falha; divergência >1 pede revisão. Aprovação final do orquestrador. Sem scores atribuídos aqui.
Métricas: cortes/min, beats/min e onsets/min por papel; concorrência A(f)=#ações não hold naquele frame; max/mediana A; energia proxy por soma de deslocamentos normalizados em ROI ponderados por área (sem peso de atenção validado); frame de evento e latência reação; distância e ângulo em emendas; erro de baseline e área de oclusão; tempo de leitura estável; custo por layer/partículas. Não transformar densidade ou número de movimentos em meta; muitos objetos estáticos podem ter complexidade alta. Métricas não detectam metáfora, gosto, entendimento ou desconforto individual.
