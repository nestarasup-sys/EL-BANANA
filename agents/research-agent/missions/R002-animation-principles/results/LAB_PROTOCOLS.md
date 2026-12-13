# R002 — Protocolos LAB-001, 003, 006 e interface 007
Estado: propostos, não executados. EVD-R002-015–028,030–038. Não instalar engine, não renderizar, não mudar CI nesta missão. Após autorização do orquestrador e gate de licença/ambiente R001, implementar apenas estudos descartáveis; R005/R006/R004/R008 refinam os respectivos casos.

## Controles comuns
30 fps, 1920×1080, DPR 1, seed 709, sRGB, fundo #14212b e primeiro plano #f7f4e9, acento #f4d35e, fonte licenciada e hash (a selecionar), entrada JSON autoral e IDs estáveis. Fixar renderer, OS/browser, CPU/GPU, font/shaping, codec, commit e lockfile. Render comparável com mesmas dimensões/duração/paleta/objetos/áudio (sem áudio inicial), mudar uma variável por vez salvo técnica que exija outra geometria, registrar confound. Não misturar cache/hardware. Repetir 2 sequências em ambiente fixo e frames em ordem invertida/embaralhada para determinismo; se performance futura autorizada, 3 frios e 3 quentes conforme G2, sem extrapolar. Controles negativos de clipping, teleporte e competição sem risco real de flashes. Revisar em velocidade normal, depois frames críticos, rubrica em ANTI_PATTERNS_AND_RUBRIC; critérios técnicos primeiro, depois arte. Variações não são presets definitivos.

## LAB-001 — 20 modos de uma palavra (PT-BR)
Hipótese: expressão muda sem sacrificar compreensão se janela estável, geometria e segmentação forem controladas. Fixture 'AÇÃO' (NFC e NFD equivalente), segunda rodada 'CIÊNCIA'/'VOCÊ' para acentos; mesmo baseline x=360,y=570, font-size 140, alvo 150 frames; ação principal [15,75), hold [75,150), a menos que explicitamente testar hold. Posição inicial e final fixadas, variação de entrada por técnica. Controle T01 estático; T02 linear. Variações:
| ID | técnica | variável/contraprova |
|---|---|---|
| T01 | estático | controle de leitura |
| T02 | translate linear | 180px, sem easing |
| T03 | translate smoothstep | mesma distância e tempo |
| T04 | reveal ease-out | máscara retangular, palavra íntegra |
| T05 | stagger graphemes | offsets 0/4/8/12; manter shaping |
| T06 | stagger grupos | mesma duração, agrupamento semântico |
| T07 | opacidade monotônica | não oscilar |
| T08 | antecipação de cue | sublinha prepara região |
| T09 | escala de grupo | pivot baseline, sem crop |
| T10 | sublinha pós-ação | secundário sem competir |
| T11 | trajetória linear | distância fixada |
| T12 | trajetória curva | mesma distância arc length, orientação controlada |
| T13 | squash s=1.12 | restaura no hold |
| T14 | squash s=1.30 | contraste experimental, não usar se leitura falha |
| T15 | eixo wght | limites fvar, remeasure |
| T16 | eixo wdth | se fonte oferece, caso contrário N/A |
| T17 | reveal por clip de glyph run | preservar diacríticos |
| T18 | fragmentação deliberada de cluster | negativo em fixture isolada, não publicar |
| T19 | poses-chave com detalhe seeded | baseline e janela iguais |
| T20 | snap discreto / hold | ritmo stepped intencional |
Previews esperados: frame 0,14,15,30,45,60,74,75,149 e extremos de deformação; contact sheet e vídeo completo. T01/T02 e variantes em ordem cega. Medir janela totalmente legível, extents/clipping, texto transcrito por revisor PT-BR, tempo/posição dos onsets, fallback, hashes, glyph-run logs (se disponível), legibilidade no tamanho de entrega. Gate: texto alvo correto durante hold, sem clipping/fallback não autorizado, NFC/NFD equivalentes semanticamente, distinguir técnica sem depender de cor/texto trocado. Se rótulo desconhecido não inventar resultado. Rubrica intenção/legibilidade/foco >=2 mediana proposta; negativo deve detectar falha. Fonte variável U até selecionar e testar. Não resolver R005.

## LAB-003 — 20 transformações
Hipótese: correspondência e continuidade semântica melhoram a leitura de morph, não basta igualar quantidade de segmentos. Fixture 150f, origem e alvo autorais centrados (960,540), caixa 320×320, stroke 6px, fill constante, ação [30,120), hold início/fim. Representar círculo e quadrado arredondado em quatro cúbicas (círculo: r=160, kappa=4*(sqrt(2)-1)/3), landmarks cardinal; orientar ambos clockwise, começar topo. Exportar control arrays JSON exatos antes da execução. Comparar mesmos pares/tempo dentro de cada grupo, não comparar throughput de pares diferentes.
| ID | transformação | controle/variação |
|---|---|---|
| M01 | círculo→quadrado arredondado | controle de interpolação linear de controles |
| M02 | mesmo par | smoothstep tempo |
| M03 | mesmo par | landmarks deslocados corretamente |
| M04 | mesmo par | start point deslocado incorretamente (negativo) |
| M05 | mesmo par | winding oposto (negativo) |
| M06 | quadrado→losango | preservar centro e identidade |
| M07 | mesmo par | decompor rotação vs morph |
| M08 | disco→elipse→disco | área preservada (s=1.2) |
| M09 | mesmo par | área muda intencionalmente, comparar percepção |
| M10 | braço articulado→pose | pivôs/ossos constantes |
| M11 | mesmo par | interpolar vertices sem rig (negativo) |
| M12 | barra→marcador | transformação em fases, eixo estável |
| M13 | mesmo par | interpolar direto, verificar semântica de dados |
| M14 | anel→disco | topologia distinta: máscara ou fases |
| M15 | mesmo par | forçar contorno incompatível (negativo) |
| M16 | dois nós→agrupamento | IDs preservados, grupo sem fusão enganosa |
| M17 | mesmo par | trocar IDs por índice (negativo) |
| M18 | ícone→letra estilizada | preservar intenção e glyph final legível |
| M19 | mesmo par | crossfade semântico como alternativa |
| M20 | mesmo par | corte motivado como controle sem morph |
Previews: 0,29,30,52,75,97,119,120,149 e extremos de área/curvatura; outline overlay de origem/target só no QA. Métricas: continuidade C0/C1 quando exigida, área signed por subpath, centro, landmarks, interseções e winding, bbox, valor→marca para M12/13, identidade relatada por revisor, custo futuro. Gate: endpoints coincidem com especificação, nenhuma autointerseção/clipping/ocultação não planejada; se topologia muda, registrar técnica explícita e leitura; negativo detectado, não renderizar como produção. Tempo e curva não são prova de equivalência visual. R006 aprofundará rigs/morph.

## LAB-006 — Coreografia de objetos (480 frames, 16s)
Fixture exatamente o caso de MOTION_GRAMMAR §5; usar DAG, posições e beats. Hipótese: ações escalonadas por causa e foco permitem mais informação sem elevar cortes; não presumir que todo movimento subordinado melhora.
C0: composição estática com estados-chave discretos nos mesmos boundaries (controle informativo, sem corte); C1: plano vivo com onsets simultâneos no lançamento e reação (competição deliberada, mantém causa); C2: plano vivo base, DAG e handoffs; C3: C2 sem câmera; C4: C2 sem ambiente/rastro; C5: C2 com follow-through lag 0/3/6f, amplitude 0/5/12% em subcasos de uma variável; C6: C2 com amortecimento crítico vs subamortecido (zeta=1/0.7, w0=12 rad/s como estímulos de teste, ajustar hold se erro exceder tolerância), comparar mesma duração ou registrar diferença; C7: C2 com pausa final removida (mesmos frames, movimento residual sem função; comparar leitura); C8: C2 com fluxo linear em trilho vs easing; C9: C2 com 100 partículas procedurais em rastro, mesmo seed, comparar custo/claridade; C10: C2 com troca de ID/teleporte programada (negativo técnico em manifest); C11: C2 com gráfico adicional de valores [20,40,30] usando alturas 5px por unidade, halo separado e variante negativa com deformação de barra; comparar invariantes. C12: C2 com reação antecipada inválida (evento antes de chegada), detectar na validação sem render. Não tratar diferenças informacionais de C0 como resultado causal isolado; perguntar compreensão de mesma mensagem, registrar desenho experimental.
Previews críticos 0,47,48,74,75,100,149,150,165,204,224,225,249,250,329,330,345,389,419,420,434,435,479, além de vídeo 16s e contact sheet. Log event DAG, ROI/bbox por frame, posição de energy-A, velocidade/tangentes, onsets e concorrência por papel, handoff, tempo de leitura, câmera world/screen, repouso, CPU/RSS após autorização. Perguntas de revisão sem revelar hipótese: quem iniciou transferência, quando chegou, qual elemento era foco em cada beat, o que significou texto, houve desconforto/necessidade de rever? Comparar variantes em ordem cega. Gate técnico 480 frames, seis beats válidos, pacote persistente, chegada f=150, nenhuma reação antes da causa, foco visível, dados corretos, hashes repetidos. Gate artístico: rubrica foco/coreografia/continuidade/repouso/legibilidade >=2 mediana proposta e ausência de 0 crítico. Se C2 não supera C0/C1 em compreensão ou preferência, registrar contraprova; não rejeitar estático como linguagem. Custo sem números até medição.
 
## Interface LAB-007 (não execução e não escopo de R004)
LAB-007 exige plano vivo de 20s, 600f, 30fps. Reusar somente vocabulário e contrato do caso de 480f, não esticar keyframes cegamente. Proposta: inserir beat de 120f após relação para nova consequência semântica (ex.: comparação de dois destinos por mesmos IDs), recalcular beats/ações/foco/eventos; R004/R008 decide coreografia, câmera e novo briefing. Manter plano contínuo, pausa motivada e verificar sem cortes disfarçados, sem obrigação de movimento contínuo. Interface: shotSpec, eventGraph, actionChannels, focusMap, object continuity states, font/seed manifest, rubrica e medidas de LAB-006; teste E01 determinismo, E06 se áudio. Sem código/novos arquivos fora da missão. Não declarar estudo 007 concluído.

## Artefatos futuros e orçamento
Seguir 12-visual-lab/PROTOCOL: studies/LAB-XXX/README.md, src/, manifest.json, metrics.json, review.md após autorização, comandos/versões/seed, environment, hashes, frame samples, contact sheet e MP4 em artifacts temporários com checksum/expiração; não Git binário. Antes de executar, aprovar dependências/isolamento sem segredos/rede desnecessária e orçamento. Propor smoke de 640×360 para checar semântica sem extrapolar, depois 1080p; limite de tempo e disco definido pelo runner aprovado; interromper e registrar falha, não imputar zero. Nenhuma estimativa de tempo real ou custo. Nenhum render/artifact/log de experimento existe.
