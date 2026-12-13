# Estudo temporal autoral — “Quando um caminho fecha”
Conceito de vídeo explicativo 60s, 30fps, 1800 frames, 1920×1080, seed 709. Brief auto, sem contagem prescrita. Mensagem idêntica nas três versões: **quando uma rota de uma rede fica indisponível, se houver alternativa livre, a entrega pode ser redirecionada.** Modelo ilustrativo, sem alegar algoritmo de roteamento real, latência, capacidade medida ou dados reais. Não reproduzir filme, mídia ou fonte externa. A paleta e os enquadramentos são propostas, não imagens renderizadas.
Mapa world: A=(280,540), B=(960,240), C=(1640,540); rota direta A→C com portão em (960,540); alternativa A→B→C. Pacote amarelo packet-A, origem/destino azul, linha de desvio ocre; fundo #14212b, texto #f7f4e9. Fonte a licenciar (PT-BR). Node/edge IDs estáveis, gate-direct sempre no mesmo world, map-main e map-alt são camadas que podem mostrar o mesmo grafo, não dados novos. status-label “LIVRE” é condição de cenário, não medição. Switch seleciona alternativa em F930, não transporta pacote instantaneamente. Packet-A inicialmente em A, em F480 está parado antes do gate, por exemplo x=840; hold até F1080; de F1080 até F1140 retorna A em trajetória explícita, até F1260 alcança B, chega C em F1320 e mantém estado; reação C em F1320 após contato. Sem interpolar tempo diegético como real. Fonte/tamanhos/layout não validados. 
Sequência S1 abertura/cena contexto A–B, S2 causal/cena caminho C–F, S3 decisão/consequência G–M, S4 conclusão N–O. Proposição e eventos são fixos nas alternativas; os beats são unidades de atenção canônicas usadas como estímulos, podem ser reavaliados por público. F global [0,1800), local f=F-shot.start. Todos os planos hard-cut, sem overlap visual; áudio pode atravessar. Cada focal layer listada existe e está planejada visível desde início ao fim de seu beat; quando em mais de um plano use layerId local distinto e mesmo objectId quando aplicável. Foco não prova atenção real.
 
## 1. Beats canônicos e handoffs (mesmos em A/B/C)
| Beat | Frames globais [a,b) | Segundos | Intenção | Foco | Família | Acontecimento | Handoff | Energia planejada |
|---|---|---|---|---|---|---|---|---|
| A | [0,120) | 0–4 | Pergunta | label-question | tipografia | “E se o caminho fechar?” | motivo circular à direita; pergunta abre contexto | curiosidade |
| B | [120,240) | 4–8 | Orientar | map-main | motion | mapa A origem, B desvio, C destino; dois caminhos | origem A ganha contraste; texto lateral fixo | calma |
| C | [240,360) | 8–12 | Emitir | packet-A | 2D | pacote sai de A na rota direta | cor e ID packet-A; direção direita | cresce |
| D | [360,480) | 12–16 | Percorrer | packet-A | 2D | pacote segue ligação direta, aproxima-se do bloqueio | trilho conduz olhar ao portão | cresce |
| E | [480,600) | 16–20 | Obstrução | gate-direct | 2D | pacote para antes de portão fechado; não atravessa | portão e pacote próximos; motivo de barreira | tensão |
| F | [600,720) | 20–24 | Diagnosticar | map-main | motion | visão geral mantém pacote parado e rota B disponível | realçar rota B sem mudar a geometria | tensão |
| G | [720,780) | 24–26 | Isolar obstáculo | gate-direct | 2D | detalhe do portão fechado; pacote permanece parado | forma retangular aponta para o caminho alternativo | alta |
| H | [780,840) | 26–28 | Identificar desvio | map-alt | motion | destacar duas ligações via B; sem novo texto longo | linha ocre leva a indicador de disponibilidade | alta |
| I | [840,900) | 28–30 | Confirmar condição | status-label | tipografia | “LIVRE” ao lado de B; condição ilustrativa | contorno e palavra apontam à seleção | alta |
| J | [900,960) | 30–32 | Selecionar | switch-route | motion | seleção muda para rota via B, pacote ainda em A-side | direção do novo caminho conduz quadro amplo | alta |
| K | [960,1080) | 32–36 | Pausa de decisão | map-main | motion | mapa estável, rota B selecionada; pacote imóvel | repouso prepara movimento; sem estímulo novo | repouso |
| L | [1080,1260) | 36–42 | Redirecionar | packet-A | 2D | pacote volta ao ponto de bifurcação se necessário e segue B | mesmo ID e rota explícita; sem teleporte | retoma |
| M | [1260,1440) | 42–48 | Chegada | node-C | motion | pacote chega C em F1320; C reage só após chegada | halo discreto, mapa todo legível | alívio |
| N | [1440,1620) | 48–54 | Síntese | label-summary | tipografia | “Uma rota alternativa mantém a entrega.” | círculo de C liga motivo editorial | resolução |
| O | [1620,1800) | 54–60 | Encerrar | label-summary | tipografia | mesma frase, mapa em miniatura estável | hold final; sem nova proposição | repouso |
A e N/O: texto integralmente visível em todo beat; nenhuma máscara cobre palavra. I: uma palavra “LIVRE” visível [840,900), sem outro texto novo; janela de 2s apenas candidata, validar PT-BR. B: mapa com rótulos A/B/C e legenda curta, manter visível; não rotacionar família. O repete mesma proposição sem nova entrada; se mais cortes B, HUD conserva posição e legibilidade, corte muda escala do motivo de mapa, não reanima frase. Em versões contínuas, layer focal começa antes ou exatamente no beat com contraste suficiente; secundários apoiam; oclusão e percepção a validar. 
## 2. Três decupagens completas
### A — principal
| Plano | Intervalo global | Duração f | Beats locais | Razão |
|---|---|---:|---|---|
| A01 | [0,120) | 120 | A:[0,120) | gancho editorial |
| A02 | [120,240) | 120 | B:[0,120) | estabelecer mundo distinto |
| A03 | [240,720) | 480 | C:[0,120); D:[120,240); E:[240,360); F:[360,480) | causa e bloqueio no mesmo espaço; living |
| A04 | [720,780) | 60 | G:[0,60) | insert de obstáculo |
| A05 | [780,840) | 60 | H:[0,60) | match de direção para rota B |
| A06 | [840,900) | 60 | I:[0,60) | detalhe textual breve |
| A07 | [900,960) | 60 | J:[0,60) | decisão gráfica em corte |
| A08 | [960,1440) | 480 | K:[0,120); L:[120,300); M:[300,480) | reestabelecer, pausa e trajetória contínua; living |
| A09 | [1440,1800) | 360 | N:[0,180); O:[180,360) | síntese editorial e repouso |
Soma: 120+120+480+60+60+60+60+480+360=1800; 9 planos, 8 cortes internos; fronteiras F=120, 240, 720, 780, 840, 900, 960, 1440. Média descritiva 6.667 s/plano (não meta).

### B — mais cortes
| Plano | Intervalo global | Duração f | Beats locais | Razão |
|---|---|---:|---|---|
| B01 | [0,120) | 120 | A:[0,120) | gancho |
| B02 | [120,240) | 120 | B:[0,120) | contexto |
| B03 | [240,360) | 120 | C:[0,120) | emitir em plano médio |
| B04 | [360,480) | 120 | D:[0,120) | corte em ação para detalhe |
| B05 | [480,600) | 120 | E:[0,120) | insert portão |
| B06 | [600,720) | 120 | F:[0,120) | reestabelecer |
| B07 | [720,780) | 60 | G:[0,60) | macro obstáculo |
| B08 | [780,840) | 60 | H:[0,60) | mapa do desvio |
| B09 | [840,900) | 60 | I:[0,60) | detalhe LIVRE |
| B10 | [900,960) | 60 | J:[0,60) | seleção |
| B11 | [960,1080) | 120 | K:[0,120) | wide de repouso |
| B12 | [1080,1260) | 180 | L:[0,180) | tracking por novo ângulo |
| B13 | [1260,1440) | 180 | M:[0,180) | detalhe chegada |
| B14 | [1440,1620) | 180 | N:[0,180) | síntese |
| B15 | [1620,1800) | 180 | O:[0,180) | novo quadro mantendo frase e leitura |
Soma: 120+120+120+120+120+120+60+60+60+60+120+180+180+180+180=1800; 15 planos, 14 cortes internos; fronteiras F=120, 240, 360, 480, 600, 720, 780, 840, 900, 960, 1080, 1260, 1440, 1620. Média descritiva 4.000 s/plano (não meta).

### C — menos cortes
| Plano | Intervalo global | Duração f | Beats locais | Razão |
|---|---|---:|---|---|
| C01 | [0,240) | 240 | A:[0,120); B:[120,240) | gancho em HUD e mapa revelado no mesmo mundo |
| C02 | [240,720) | 480 | C:[0,120); D:[120,240); E:[240,360); F:[360,480) | causa e bloqueio contínuos |
| C03 | [720,1440) | 720 | G:[0,60); H:[60,120); I:[120,180); J:[180,240); K:[240,360); L:[360,540); M:[540,720) | reestabelecer mapa e trocar foco internamente; pausa e consequência no mesmo plano |
| C04 | [1440,1800) | 360 | N:[0,180); O:[180,360) | síntese editorial e repouso |
Soma: 240+480+720+360=1800; 4 planos, 3 cortes internos; fronteiras F=240, 720, 1440. Média descritiva 15.000 s/plano (não meta).
 
**A — principal.** Rajada [720,960) de quatro planos de 60f; três cortes internos em 4 planos e entrada/saída em fronteiras externas; não contar 4 cortes internos. Cada um isola uma informação (portão, desvio, condição, seleção). Primeiro Living Shot A03 [240,720), 16s, quatro beats, fundo/trilhos, pacote, gate e câmera lógica; segundo A08 [960,1440), 16s, pausa e redirecionamento/chegada, três beats. A09 [1440,1800) mantém frase e repouso. A06 I dura 2s; se leitura falhar, redistribuir dentro de bloco mantendo total e mensagem, não declarar suficiente. A03 mostra causa sem corte; A08 mantém reação observável, sem movimento obrigatório. 
**B — mais cortes.** Todos os limites de beat viram cortes, deliberadamente para contraste experimental. Mantém semântica e áudio, muda escala/ponto de vista: E/F reestabelece mapa, D segue fase de C, L/M preserva chegada F1320 no plano M. Corte N/O mantém HUD e altera tamanho do motivo, controle de corte possivelmente gratuito; hipótese de maior isolamento de detalhes e maior reorientação, não vantagem comprovada. 
**C — menos cortes.** C01 pergunta sobre mapa revelado (sem reset), C02 mesmo mundo causal, C03 [720,1440) 24s mantém mapa com foco alternando portão/rota B/status/switch, depois repouso, movimento e chegada; painel de detalhe pode abrir/fechar sem teleportar câmera. C04 conclusão e hold. Hipótese: contexto mais estável, mas custo de staging e leitura de detalhe possivelmente maior; se painel oculta mapa, redesenhar. Não usar cortes escondidos para forçar contagem. 
## 3. Camadas, causalidade e câmera
Em todo plano que representa a rede, base de mapa e nós visíveis salvo detalhe justificado; objetos são projetados por world state canônico. LayerId pode ter prefixo shotId; objectId de packet-A, gate-direct, node-C, edge-AB/BC persistente. Tipografia em screen space; camera layer lógica. Para A03 (local 0..480): bg/map [0,480), packet [0,480) primary, gate [0,480) secondary até E quando foco, routeAlt [0,480) secondary, cam [0,480) lógica; packet move [0,240), para em f240; gate está visível e recebe foco [240,360); map foco [360,480); câmera candidata pan discreto acompanhando packet [30,180), volta ao mapa em [300,360), sem ocultar gate/labels. Eventos emissão F240, aproximação F360, bloqueio F480, diagnóstico F600. Nenhum teleporte; avaliar trajetória/curvas R002 depois.
A08: bg/map, routeAlt, packet, C, text/labels, cam existem [0,480); foco map [0,120), packet [120,300), C [300,480). Hold [0,120) (F960..1079), packet move a partir f120, volta A f180, B f300; chegada f360, reação depois (f360+). Beat M em A08, f300..359 mostra C à espera com pacote visível em aproximação, depois halo em C; isso é antecipação, não reação antes da chegada. C03 versão menos cortes mantém as mesmas posições/eventos e ações secundárias, altera apenas staging/forma de apresentar G–J; não animar trajetória falsa durante pausa. Em B cortes, mostrar estado de packet-A coerente em cada f boundary; se detalhe esconde pacote, world state continua. 
Handoffs de corte A: F120 pergunta→mapa via motivo circular, nova identidade (não mesmo objeto); F240 mapa→packet via nó A e direção; F720 mapa→insert gate com posição esperada, mesmo gate; F780 gate→rota alternativa por contraste de linha; F840 rota→“LIVRE” junto a B; F900 texto→seleção, mantém status e direção; F960 seleção→wide com rota já escolhida, sem movimento; F1440 C→título via motivo circular, sem alegar identidade. 
Raccord B: adicionais F360 (mesma ação, fase e vetor), F480 (fim de movimento, gate), F600 (wide), F1080 (início do retorno, sem duplicar contato), F1260 (chegada a B, destino C antecipado; F1320 contato), F1620 (frase mantém posição), F120 e demais iguais às relações canônicas. C: cortes F240/720/1440; demais handoffs internos por foco, cue e máscara de detalhe. Todas as transições são cortes secos (match/cutaway como relações, não efeitos sobrepostos). No futuro, se dissolve, recalcular overlap sob contrato aprovado. 
## 4. Som e marcas hipotéticas — NÃO gravado, NÃO alinhado
Mesmos marcadores em todas as versões, sem áudio externo. Proposta de roteiro de locução (janelas candidatas, não timestamps reais de fala):
| Frames | Conteúdo/efeito planejado |
|---|---|
| [15,110) | “E se o caminho fechar?” |
| [130,225) | “Há uma origem, um destino e dois caminhos.” |
| [250,455) | “O pacote segue pela rota direta.” |
| [490,690) | “Se ela fecha, a entrega fica parada.” |
| [705,950) | “Procure um caminho alternativo que esteja livre.” |
| [960,1080) | pausa de locução; ambiente baixo ou silêncio deliberado |
| [1090,1410) | “Selecione o desvio e siga até o destino.” |
| [1450,1600) | “Uma rota alternativa mantém a entrega.” |
| [1600,1800) | repouso; silêncio ou cauda discreta antes de terminar |
SFX sintéticos candidatos: preparação F228, emissão F240, obstáculo F480, cue antecipatório F708, seleção F930, cauda anterior até F972 (se mantida, pausa de fala continua, não silêncio absoluto), chegada F1320, settle F1350. Música hipotética sem BPM imposto: entrada esparsa, densificação discreta durante G–J, redução em K, retorno moderado e final quieto. F708 antes de corte 720 e cauda 972 depois de 960 ilustram J/L quando fonte sonora realmente pertencer à próxima/anterior cena; em versão com ausência de corte na mesma fronteira, são apenas cue/continuidade, não inventar J/L. Todos os frames são marcas de storyboard, não waveform; futuras gravações podem exigir replanejamento. No silêncio, manter mensagem compreensível por imagem/legendas, sem depender de SFX. Se sem áudio, não reivindicar sincronia. 
## 5. Comparabilidade e critérios
Fixar mensagem, ordem e horários dos 15 beats, states/eventos, texto, paleta, resolução, fps, seed, locução real quando existir e áudio igual entre A/B/C; escolher framing e movimentos coerentes com decisão de cada versão. Não confundir equivalência de proposições com equivalência visual: há diferenças de escala e transições, análise composta. Relatar confounds; para isolar taxa de cortes, usar ablação LAB-008 com mesmos estados e conteúdo e variar uma fronteira por vez. Não medir 1/f com tão poucos planos. Cortes por minuto 8/14/3 respectivamente; 14 fronteiras internas de beats em cada (não 15 cortes), densidade semântica por proposições fixada, onsets, energia percebida, tempo de leitura, custo e atenção desconhecidos. 
Checar boundaries de cada versão ±1, em especial F479/480, F719/720, F929/930, F959/960, F1079/1080, F1139/1140, F1259/1260, F1319/1320, F1439/1440, F1619/1620, F1799. Perguntas sem rótulo de versão: o que bloqueou o pacote? Havia alternativa? Por que ficou parado? Quando/como chegou? A conclusão foi lida? Onde atenção se perdeu? Nenhuma preferência ou qualidade atribuída. Validar foco e continuidade em preview futuro, não apenas cobertura aritmética.
