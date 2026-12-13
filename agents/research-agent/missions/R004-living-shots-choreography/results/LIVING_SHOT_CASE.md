# LS-R004-01 — A oficina de uma peça
Status proposed / not_rendered. Manifesto irmão LIVING_SHOT_CASE.json, não schema aprovado. EVD-R004-028–037. 20s/30fps/600f [0,600), 1920×1080, seed709, um plano sem cortes. Cenário ilustrativo, não processo de segurança industrial real: a peça só é liberada após verificar forma e disponibilidade da rota. Animação 2D para peça/prensa, motion graphics para trilho e estados, tipografia cinética para conclusão editorial (assentamento curto, texto integral). Sem áudio gravado e fonte ainda não selecionada/licenciada. Não impor número de beats. 
Mundo contínuo: peça 96×96 amarela em (430,570) → estação (920,570) → bandeja (1450,570). Cantos raio 8→34, sem alterar identidade/dado. Rig prensa em (920,430), mordente 130×48 local [0,0]→[0,68]; borda inferior y=454→522, contato com borda superior da peça 522 em f195. Moldura sem fill interior. Painel screen [1230,90,530,180], Forma/Rota, PENDENTE→OK, condições categóricas fictícias, sem métricas. Summary center inicial (960,887) e final (960,875), bbox planejado final [280,825,1360,100], ícone quadrado arredondado 42×42 no centro local (-650,0); fonte real não medida. Aprendizado da revisão R003: explicitar posições e condições em vez de estado ambíguo; este não é o pacote de R003. 

## Beats e handoffs
| Beat | Frames | Segundos | Foco | Intenção | Handoff | Energia planejada |
|---|---|---|---|---|---|---|
| b01 | [0,75) | 0–2.5 | feed | Estabelecer oficina | peça já visível ao lado da origem; trilho conduz à estação | curiosidade |
| b02 | [75,180) | 2.5–6 | piece | Levar mesma peça à prensa | direção direita; contato próximo | cresce |
| b03 | [180,270) | 6–9 | piece | Transformar a peça | mordente toca; cantos arredondam | concentração |
| b04 | [270,360) | 9–12 | checks | Verificar forma e rota | dois estados categóricos de pendente a OK | clareza |
| b05 | [360,465) | 12–15.5 | piece | Liberar e acompanhar | mesmo ID e forma, até bandeja | retoma |
| b06 | [465,525) | 15.5–17.5 | tray | Mostrar chegada | repouso na bandeja, realce após chegada | alívio |
| b07 | [525,600) | 17.5–20 | summary | Fixar conclusão | texto íntegro desde f525, assentamento 12px até f539, repouso f540..599; oficina permanece | repouso |
75+105+90+90+105+60+75=600; f global=local neste caso, se inserido F=shot.start+f. Foco muda por posição, relação causa/reação, estado e motivo, não corte. Painel focal composto dois campos em B4, subalvos relacionados. Cam nunca foco. Texto final entra integralmente em f525, assenta 12px em [525,540) e segura 60f [540,600); não é duração ótima comprovada. Mundo não reinicia, identidade preservada. 
## Camadas
| Layer | ObjectId | Espaço/papel | Lifetime | Z | Geometria |
|---|---|---|---|---:|---|
| bg | — | screen/ambient | [0,600) | 0 | rect |
| grid | — | world/ambient | [0,600) | 1 | procedural-dot-grid |
| rail | o-rail | world/secondary | [0,600) | 10 | line |
| feed | o-feed | world/primary | [0,600) | 20 | roundedRect |
| station | o-station | world/secondary | [0,600) | 22 | frame-outline |
| tray | o-tray | world/primary | [0,600) | 23 | roundedRect |
| trail | — | world/secondary | [0,600) | 24 | line |
| jaw | o-station | world/secondary | [0,600) | 30 | roundedRect |
| piece | o-piece | world/primary | [0,600) | 31 | roundedRect |
| halo | — | world/secondary | [0,600) | 32 | ring |
| checks | o-checks | screen/primary | [0,600) | 40 | categorical-panel |
| summary | o-summary | screen/primary | [525,600) | 50 | text |
| cam | — | logical/camera | [0,600) | -1 | câmera lógica |
13 layers (12 visuais + câmera), 7 objetos, 2 grupos transform-only. Jaw/station partes do mesmo objectId; piece mantém o-piece; summary novo ID e motif link. Grid world depth .35 overscan, demais world d=1; screen bg e HUD sem câmera. Rastro recortado world bounds [400,510,1080,120], alpha baixa. Halo anel, sem fill. Grid regular, seed reservado sem sorteio. 
## DAG
| Evento | f | Dependências mínimas | Significado |
|---|---:|---|---|
| e-ready | 0 | — | peça em repouso |
| e-dispatch | 75 | e-ready+75 | envio iniciado |
| e-station | 180 | e-dispatch+105 | peça chegou à estação |
| e-contact | 195 | e-station+15 | mordente toca peça |
| e-shaped | 240 | e-contact+45 | forma concluída |
| e-check-form | 270 | e-shaped+30 | forma OK no cenário |
| e-check-route | 315 | e-check-form+45 | rota disponível no cenário |
| e-release | 360 | e-check-route+45, e-check-form+0 | ambos checks OK; liberação |
| e-arrive | 465 | e-release+105 | chegada à bandeja |
| e-summary | 525 | e-arrive+60 | síntese e repouso |
Liberação depende de ambos estados OK em f360. Forma muda após contato f195; chegada f465 após endpoint f464; halo só depois. 
| Ação | Canal | Intervalo | From → To | Trigger |
|---|---|---|---|---|
| a-grid | grid.offset | [0,180) | [0,0] → [18,0] | e-ready+0 |
| a-piece-in | piece.position | [75,180) | [430,570] → [920,570] | e-dispatch+0 |
| a-cam-pan | cam.center | [75,180) | [960,540] → [1000,540] | e-dispatch+0 |
| a-cam-zoom | cam.zoom | [75,180) | 1 → 1.08 | e-dispatch+0 |
| a-trail-on | trail.alpha | [87,120) | 0 → 0.24 | e-dispatch+12 |
| a-trail-off | trail.alpha | [150,180) | 0.24 → 0 | e-dispatch+75 |
| a-jaw-down | jaw.position | [180,196) | [0,0] → [0,68] | e-station+0 |
| a-shape | piece.cornerRadius | [195,240) | 8 → 34 | e-contact+0 |
| a-jaw-up | jaw.position | [240,270) | [0,68] → [0,0] | e-shaped+0 |
| a-form-ok | checks.form | [270,271) | "pending" → "ok" | e-check-form+0 |
| a-route-ok | checks.route | [315,316) | "pending" → "ok" | e-check-route+0 |
| a-piece-out | piece.position | [360,465) | [920,570] → [1450,570] | e-release+0 |
| a-cam-back | cam.center | [360,465) | [1000,540] → [960,540] | e-release+0 |
| a-cam-unzoom | cam.zoom | [360,465) | 1.08 → 1 | e-release+0 |
| a-halo-on | halo.alpha | [465,480) | 0 → 0.32 | e-arrive+0 |
| a-halo-expand | halo.scale | [465,505) | 1 → 1.15 | e-arrive+0 |
| a-halo-off | halo.alpha | [480,505) | 0.32 → 0 | e-arrive+15 |
| a-summary-settle | summary.position | [525,540) | [960,887] → [960,875] | e-summary+0 |
Replace e post hold; smoothstep exceto enums step. B2 peça, câmera, grade/rastro simultâneos; B3 mordente e transformação; B4 fundo/câmera estáveis e checks espaçados; B5 peça e retorno da câmera; B6 halo; B7 título assenta 15f e todos imóveis nos 60f finais. Cam trajeto discreto em pan/zoom porque acompanha transporte e reabre contexto, não movimento por preencher. Foco piece visível planejado, contato sem oclusão central; painel separado da faixa de ação. Validar em preview. 
## Cálculos por frame
n=b-a>=2, u=(f-a)/(n-1), e=3u²-2u³; interpolar, hold após endpoint; step assume to em f=a. Câmera p_screen=(960,540)+z*(p_world-c), theta=0. Valores analíticos arredondados, sem render:
| f | peça world | raio | centro cam | zoom | peça screen | forma | rota |
|---:|---|---:|---|---:|---|---|---|
| 0 | [430,570] | 8 | [960,540] | 1 | [430,570] | pending | pending |
| 75 | [430,570] | 8 | [960,540] | 1 | [430,570] | pending | pending |
| 127 | [675,570] | 8 | [980,540] | 1.04 | [642.8,571.2] | pending | pending |
| 179 | [920,570] | 8 | [1000,540] | 1.08 | [873.6,572.4] | pending | pending |
| 180 | [920,570] | 8 | [1000,540] | 1.08 | [873.6,572.4] | pending | pending |
| 195 | [920,570] | 8 | [1000,540] | 1.08 | [873.6,572.4] | pending | pending |
| 217 | [920,570] | 21 | [1000,540] | 1.08 | [873.6,572.4] | pending | pending |
| 239 | [920,570] | 34 | [1000,540] | 1.08 | [873.6,572.4] | pending | pending |
| 270 | [920,570] | 34 | [1000,540] | 1.08 | [873.6,572.4] | ok | pending |
| 315 | [920,570] | 34 | [1000,540] | 1.08 | [873.6,572.4] | ok | ok |
| 360 | [920,570] | 34 | [1000,540] | 1.08 | [873.6,572.4] | ok | ok |
| 412 | [1185,570] | 34 | [980,540] | 1.04 | [1173.2,571.2] | ok | ok |
| 464 | [1450,570] | 34 | [960,540] | 1 | [1450,570] | ok | ok |
| 465 | [1450,570] | 34 | [960,540] | 1 | [1450,570] | ok | ok |
| 525 | [1450,570] | 34 | [960,540] | 1 | [1450,570] | ok | ok |
| 599 | [1450,570] | 34 | [960,540] | 1 | [1450,570] | ok | ok |
f127 u=.5, p=(675,570), c=(980,540), z1.04, screen=(642.8,571.2). f217 raio21. f412 p=(1185,570), c=(980,540), z1.04, screen=(1173.2,571.2). C0: f179/180 mesma posição, f464/465 mesma posição; smoothstep derivada zero nos endpoints analíticos. Contato jaw bottom=430+68+24=522; peça top=570-48=522. Safe area EBU TV 16:9 candidata: ação [67.2,37.8]..[1852.8,1042.2], gráfico [96,54]..[1824,1026]. Peça centro x conservador [344.4,1489.2], meio tamanho <=51.84, y [570,572.4], dentro de margens; painel max x1760/y270 e summary x1640/y937 no início e y925 no final, planejados dentro. Não prova glifos/oclusão. 
## Alternativas
V0 base; V1 retira quatro tracks de cam, mantém identidade/projeção fixa; V2 retira grade animada, rastro e halo (seis ações, duas layers), grade fica estática. Todos 600f, mesmo conteúdo, estados, foco, eventos, fonte, ordem. V1 também reduz parallax induzido; V2 altera mais de uma variável, isolar no LAB. V1 pode preservar contexto, V0 pode focalizar, V2 pode reduzir distração ou perder atmosfera; sem preferência. Pico de intervalos ativos por canal V0=5, V1=3, V2=3, inclui endpoints de derivada zero, exclui holds, não mede saliência. 
## Conferência documental
IDs únicos, beats contíguos/lifetime focal, layers/refs, DAG/offset, intervalos/actions, ausência de overlap replace, from/to e endpoints, predicados nas três variantes, pausa sem ações a partir de f540, amostras e contagem calculadas com manipulação JS de dados, sem engine. JSON recuperado de commit e parseado; validação estrutural repetida. Em cada uma das três variantes, as 600 amostras do centro da peça e da câmera foram avaliadas analiticamente; a bbox conservadora da peça permaneceu dentro da action safe rect candidata. Não se avaliou oclusão real ou raster. Frames críticos 0, 74, 75, 87, 119, 120, 149, 150, 179, 180, 194, 195, 196, 239, 240, 269, 270, 271, 314, 315, 316, 359, 360, 464, 465, 479, 480, 504, 505, 524, 525, 539, 540, 599. Sem pixel, bbox real, fonte ou percepção medida.

Amostra adicional: summary position f525=[960,887], f539=[960,875], f540 e f599=[960,875]; título inteiro e motivo gráfico presentes durante todo b07. Não inferir leitura da posição. Ações totais: 18. O manifesto acrescenta plannedROI por beat (âncora na geometria focal, padding de 24px para peça e 16px para demais focos, projetado para screen quando world, somente estimativa) e predicados adicionais em f270 (raio 34, peça na estação, mordente retraído) e f315 (forma OK, peça ainda na estação). Os cinco conjuntos de predicados foram conferidos nas três variantes; não são teste industrial. O ícone de síntese é novo desenho ligado por motifId, não objeto físico o-piece.
