# R003 — QA e protocolos LAB-002/005/008
Estado: propostos, não executados. EVD-R003-008–023,024–032. R002 rubrica é base conceitual; não pontuar arte sem preview. V001 independente. Este arquivo não altera estudos, agente Visual Lab, workflows ou engine. Execução depende de autorização, licença, ambiente e responsáveis.

## 1. Diagnóstico de anti-padrões
| Sinal observável | Severidade proposta | Correção / verificação futura |
|---|---|---|
| corte sem novo sentido, só quota | maior | comparar KEEP/TRANSFORM e registrar razão; rever ritmo em movimento |
| rajada ilegível, texto compete com som | maior/bloqueante se informação perdida | reduzir proposições por plano, hold, HUD persistente, teste de leitura real |
| plano vivo estático sem função | maior | explicitar espera/repouso ou condensar; não animar para preencher |
| tudo se move ao mesmo tempo | maior | priorizar foco, escalonar onsets, reduzir estímulo secundário |
| transição ornamental repetida | maior | corte seco controle; usar efeito somente se narrativa pede |
| teleporte interno ou corte em ação duplica impacto | bloqueante se não motivado | IDs, fase e evento, frames ±1, world/screen state |
| cruzamento de eixo confunde direção | maior | mapa/reestabelecimento ou cue de inversão; não impor 180° a abstrato |
| match visual sugere causa/dado falso | bloqueante | motivo ≠ identidade; legenda e escala; checar tarefa |
| elipse omite condição essencial | bloqueante | repor evento/cue temporal, mesma mensagem |
| close ilegível ou perde contexto | maior | comparar wide/insert/pan, safe area e crop |
| câmera oscila, zoom sem motivo | maior; bloquear se risco de conforto | fixar/atenuar, testar variante sem câmera |
| cada batida gera corte | maior | frase, evento e foco acima de grid musical; comparar offbeat |
| locução fictícia tratada como real | bloqueante | status hypothetical, alinhar arquivo real autorizado |
| duração, overlaps, frames/beat incorretos | bloqueante | intervalos semiabertos, ffprobe, sem soma duplicada |
| fadiga, flashes, contraste perigoso | bloqueante se limiar/risco | análise qualificada WCAG referência; remover, não expor revisores a negativos perigosos |
| pausa confundida com erro ou silêncio faltante | maior | motivo, estado estável, manifesto áudio; ausência de arquivo é erro separado |

## 2. Gates técnicos e rubrica artística
Gates pass/fail/unknown, antes de avaliação artística: D/fps/frame count, intervals & coverage, exact somente solicitado, frame local/global, seed/repetição/hash raw no ambiente fixo, foco/lifetime/visibilidade e oclusão, evento/ID/causa, dados/escala e glyph run íntegros, fontes/licenças, áudio real ou marca provisória honesta, sync/PTS/codec/duração após render, flashes analisados no maior display previsto e conforto de câmera. Flash não é corte; aplicar teste geral/vermelho e área/luminância conforme 023 em contexto de distribuição, sem certificação por número de cortes; não renderizar estímulos deliberadamente perigosos. Distância de tela e público variam. 
Rubrica proposta 0 = falha de comunicação, 1 = parcialmente adequada com falha, 2 = adequada ao briefing, 3 = clara e expressiva; N/A justificado, unknown se sem preview. Sem ranking total ou pesos universais. Dimensões: intenção de cada corte/hold; clareza de evento; ritmo e contraste; orientação espacial/causal; handoff e foco; legibilidade e informação; relação imagem/áudio; conforto; coerência estética e originalidade. Para cada, registrar frame/beat, evidência observada e correção; não inferir gosto por duração ou detecção de corte. Critério piloto proposto: gates aplicáveis passam, nenhuma dimensão crítica 0, mediana crítica >=2; divergência >1 exige discussão. Não aprovação automática. 
Métricas futuras: distribuição de duração (mediana, amplitude), cuts/beat starts/onsets por janela, concorrência por papel, informação nova, erro de estado em emenda, ROI oclusão, janela legível, transcrição/compreensão PT-BR, evento/latência de reação, deslocamento de câmera normalizado, análise de flash, áudio/PTS, custo e falhas. Proxies não medem olhar nem beleza. Review normal sem pausar, depois frames críticos, replay; pilotos com revisores independentes (propor 3–5 como triagem, não amostra representativa), variantes sem rótulo em ordem randomizada/counterbalanced; registrar discordâncias e público/dispositivo/experiência. Não publicar dados pessoais, usar agregados consentidos; nenhum experimento com pessoas nesta missão. 
Controles comuns: 30fps, 1080p, seed 709, autoral code-only, mesmo input/paleta/font hash/áudio e tempo dentro de par, fixar ambiente, renderer e versões após G2. Frames raw repetidos e ordem arbitrária, sem extrapolar de smoke. Se comparação alterar mais de uma variável registrar confounds. Sem medição/custo real. 

## 3. LAB-002 — 20 decisões de câmera virtual
Hipótese: mudanças de enquadramento motivadas podem substituir cortes sem sacrificar orientação, mas câmera gratuita pode prejudicar leitura. Fixture autoral 180f/6s: A=(420,540), B=(960,360), C=(1500,540), pacote A→C via B; f0–29 contexto, f30–119 trajetória, f120–179 resultado/hold. Texto de 2 palavras em HUD; mesmo conteúdo. Escolher amplitudes abaixo só como contrastes de teste, não limiares de conforto. R004 decide implementação, não esta missão. 
| ID | Variante | intenção / controle |
|---|---|---|
| C01 | fixa ampla | baseline, relações simultâneas |
| C02 | fixa detalhe | ganho de escala vs contexto, registrar diferença |
| C03 | pan horizontal 120px | seguir pacote |
| C04 | pan horizontal 240px | contraste de amplitude |
| C05 | pan vertical 100px | revelar B |
| C06 | pan diagonal | seguir trajetória |
| C07 | zoom 1→1.1 | detalhe |
| C08 | zoom 1→1.25 | contraste de escala |
| C09 | zoom out 1.2→1 | reestabelecer |
| C10 | tracking de pacote | alvo no ROI |
| C11 | tracking com lead room | espaço na direção |
| C12 | tracking atrasado | testar legibilidade/reorientação |
| C13 | pan com hold | repouso na chegada |
| C14 | rotação leve 3° | hipótese expressiva, não necessidade |
| C15 | parallax duas camadas | relação de profundidade |
| C16 | parallax três camadas | manter identidade e medir concorrência |
| C17 | pan+zoom | teste composto, confound registrado |
| C18 | corte para detalhe | rival do movimento, mesmo evento |
| C19 | staging fixo com máscara de detalhe | rival sem câmera |
| C20 | movimento sem propósito, pequeno | negativo artístico não perigoso; não usar shake/flash agressivo |
Frames 0,29,30,60,90,119,120,150,179 e extremos de crop; vídeo inteiro e overlay ROI só no QA. Comparar C03/04,07/08,10/11,15/16,18/19,01/20. Controlar trajetória, tempo, fonte, paleta; caso detalhe muda relação espacial, marcar informação potencialmente perdida. Métricas: target visibility, clipping/margens definidas no briefing, world/screen continuity, deslocamento/zoom/rotação por frame, tempo estável, legibilidade, conforto percebido e hashes. Gate: duração 180f, alvo visível no beat, HUD íntegro, nenhum salto indevido, sem risco de flash; rubrica foco/orientação/conforto >=2 piloto. Se corte comunica melhor, não forçar câmera. C20 só se seguro. 
## 4. LAB-005 — 20 cortes/transições motivados
Hipótese: mecanismo mais simples suficiente pode preservar informação; transição elaborada só se relação pede. Fixture autoral 180f: plano A prepara pacote [0,90), B mostra destino/reação [90,180); evento F90, mesmo estado e proposição; usar cue textual se elipse ou metáfora, comparar em grupos equivalentes. Overlap visual futuro exige contrato explícito: teste conceitual A duration 96, B 96, overlap 12 →180, início B=84, fim A=96; âncora F90 no overlap, preservar cobertura e foco, não aplicar automaticamente em fixture v0.2. Se gate de overlap indisponível, N/A ou máscara em composição única, nunca fingir execução.
| ID | mecanismo | condição ou controle |
|---|---|---|
| T01 | corte seco | baseline |
| T02 | corte em ação | fase contínua |
| T03 | match forma | círculo→motivo, IDs distintos |
| T04 | match posição | ROI semelhante |
| T05 | match direção | vetor preservado |
| T06 | cue/seta→alvo | expectativa |
| T07 | reação | causa já visível |
| T08 | insert | detalhe necessário |
| T09 | cutaway | consequência, voz mantém relação |
| T10 | elipse sinalizada | tempo omitido explícito |
| T11 | jump cut deliberado | ruptura marcada |
| T12 | contraste composicional | mudança de função, sem flash |
| T13 | dissolve | overlap 12f condicionado |
| T14 | wipe por objeto | máscara motivada, se overlap não autorizado usar plano único e rotular |
| T15 | morph interno | rival sem corte, preservar identidade |
| T16 | continuidade de HUD | mesma frase nos dois planos |
| T17 | J-cut | som novo começa F78, visual F90 |
| T18 | L-cut | som anterior termina F102, visual F90 |
| T19 | match errado de eixo/ID | negativo técnico, detectar sem alegar efeito |
| T20 | transição ornamental sem função | negativo estético seguro, comparar T01 |
T17/18 áudio sintético autoral, manifest sample anchors a 48kHz, sem fala real fingida; F78=124800 amostras, F90=144000, F102=163200. Testar dry áudio, J/L e mesma duração; PTS e priming ver E06 R001 após autorização. F0,77/78,83/84,89/90,95/96,101/102,120,179; event state, ID, ROI, rótulo e leitura antes/depois, quantidade de planos/frames, alpha/overlap, sync e rubrica intenção/continuidade. T10/11 e T03 podem mudar relação temporal/semântica: comparar com controles de mesma relação e registrar que não isolam efeito de corte. T19 não deve passar integridade; negativo não é conteúdo final. Não usar dissolve sobre texto que não pode ser lido. 
## 5. LAB-008 — montagem de alta intensidade e repouso
Hipótese: contraste de rajada e hold pode organizar pressão e compreensão, mas taxa alta sozinha não garante energia. Fixture primária R003 [0,1800) TIMELINE_CASE A/B/C, com mesmos 15 beats/eventos. Mini fixture de 12s/360f para ablações: quatro unidades simples [0,60),[60,120),[120,180),[180,240), síntese estável [240,360). Um ícone/rótulo curto por unidade, mesma paleta e fundo estável, sem estímulo perigoso; estado canônico A/B/C/D. Controle R0 composição contínua com handoffs; R1 cortes nas três fronteiras 60/120/180 + corte para repouso 240; R2 igual R1 mas elimina somente corte F120 (transformação interna); R3 igual R1 mas hold final visual muda para movimento residual discreto sem informação nova (controle repouso); R4 igual R1 e música ausente; R5 igual R1 com música autoral em acentos alinhados a alguns eventos; R6 mesma música deslocada de forma explícita (não mexer nas fronteiras ou fala; sem clip); R7 mesma frequência de corte mas staging com hierarquia fraca (negativo seguro, sem flash); R8 ritmo visual interno mais intenso com mesmos cortes e informação. Não misturar variáveis para inferência isolada; R0/R1 são diferença composta, R1/R2 isola uma fronteira tanto quanto possível, R1/R3 testa repouso, R4/R5 áudio, R5/R6 alinhamento. 
Revisar 60s A/B/C em ordem cega, mini fixture em pares. Frames críticos do caso e 0,59/60,119/120,179/180,239/240,300,359 da mini; preview completo e contact sheet. Métricas: cortes/s, onsets, contraste entre blocos, tempo legível, transcrição/recall de ordem/causa, foco relatado por beat, reorientação, desconforto autorrelatado, flash analysis apropriada, áudio/sync, logs/custo se autorizado. Critério: duração exata, mesmas informações essenciais, ausência de falhas bloqueantes e flash excessivo, rubrica compreensão/ritmo/repouso/foco adequada; não exigir que rajada seja favorita. Se contínuo melhor para tarefa ou diferença nula, registrar. Não fazer teste de desconforto provocando estímulo perigoso. R008 aprofundará percepção e avaliação. 

## 6. Artefatos futuros e governança
Após autorização, Visual Lab Agent (não R003) executa estudos conforme PROTOCOL: README, src, manifest, metrics, review; hashes/versões, comandos, logs, frames e MP4 em artifacts com retenção/checksum/licença. Fixar fontes/áudio, isolamento, orçamento e ambiente G2 antes. Nenhuma instalação, benchmark, render, execução de QA de vídeo ou workflow acionado manualmente aqui. R004 câmera/continuidade, R008 atenção e R009 metáfora/narrativa aprofundarão lacunas somente quando liberadas.
