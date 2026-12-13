# A2D-R006-01 — O sinal encontra seu lugar
Proposed/not_rendered, 18s/540f/30fps, 1920×1080, seed709; um plano contínuo, 2D dominante, motion secundário, sem texto/áudio: relação espacial é a mensagem, não quota de famílias. Mecanismo vetorial autoral deposita sinal amarelo em plataforma elevada; após liberar, arredondamento e confirmação verde. Estado categórico fictício, não dado ou processo industrial. Housing estreito, silhueta assimétrica, cápsulas e discos, espaço livre para gesto e contraste figura/fundo. 
## Rig e cenário
Root (720,500), escala1, theta0, L1=220,L2=180px, shoulder [-150,90]°, elbow [20,155]°, ramo positivo, y-down. Wrist terminal, grip contrarrotaciona para world-down, sensor estilizado indica intenção (não gaze). Housing [650,480,90,340], segmentos largura46 com cap redondo, juntas raio25, envelope simplificado cápsula raio25. Source top (920,680), platform [870,680,100,24]; destination top (1060,500), [1010,500,100,24]. Sinal 64×60 anchor top-center, raio 8→30, fundo dot-grid d=.35, objetos físicos d=1. Grip anchor=wrist, sinal top; overlap visual intencional nessa região; não simulação física. 
| Pose | Target world | q1° | q2° | Elbow world |
|---|---|---:|---:|---|
| rest | 780,720 | 27.411 | 111.324 | 915.300, 601.282 |
| anticipation | 770,700 | 26.124 | 118.920 | 917.526, 596.869 |
| approach | 840,580 | -20.865 | 139.251 | 925.572, 421.642 |
| grasp | 920,620 | -15.722 | 109.471 | 931.769, 440.385 |
| arc-high | 950,320 | -76.022 | 86.743 | 773.142, 286.515 |
| arc-low | 950,390 | -69.335 | 101.507 | 797.639, 294.155 |
| deposit | 1060,440 | -37.136 | 60.997 | 895.386, 367.185 |
| retract-waypoint | 900,380 | -82.409 | 115.423 | 749.063, 281.928 |
c=(d²−220²−180²)/(2·220·180), q2=+acos(c), q1=atan2(y,x)−atan2(180sin q2,220+180cos q2), alvo relativo à raiz. FK q1=0°,q2=90°→E=(940,500), W=(940,680). Alvo (1120,500) d400 singular; (1170,500) d450>400 inalcançável, nearest radial unconstrained (1120,500), residual50; (720,500) d0<40 sem direção única; reject contact/replan. Ramo negativo geométrico possível no interior, não atende limite positivo do caso. 
## Beats
| Beat | Frames | s | Foco | Intenção |
|---|---|---|---|---|
| b01 | [0,90) | 0–3 | rig | Estabelecer a estação e a intenção |
| b02 | [90,180) | 3–6 | rig | Alcançar e estabelecer contato |
| b03 | [180,300) | 6–10 | signal | Transferir sinal pela trajetória |
| b04 | [300,390) | 10–13 | signal | Depositar, liberar, transformar |
| b05 | [390,540) | 13–18 | signal | Confirmar consequência e repousar |
90+90+120+90+150=540; F=shot.start+f; terminal 540 não amostra. 7 layers (6 visuais + cam), 4 objetos, 3 juntas (2 atuadas). Foco/lifetime não visibilidade real. 
## Eventos e ações
| Evento | f | Dependência |
|---|---:|---|
| e-open | 0 | — |
| e-anticipate | 30 | e-open+30 |
| e-reach | 90 | e-anticipate+60 |
| e-approach-waypoint | 120 | e-reach+30 |
| e-grasp | 150 | e-reach+60, e-approach-waypoint+30 |
| e-lift | 180 | e-grasp+30 |
| e-arc | 240 | e-lift+60 |
| e-place | 300 | e-arc+60 |
| e-release | 330 | e-place+30 |
| e-active | 360 | e-release+30 |
| e-retract-waypoint | 360 | e-release+30 |
| e-settle | 390 | e-active+30, e-retract-waypoint+30 |
| e-rest | 420 | e-settle+30 |
| Ação | Canal | Intervalo | From→To | Trigger |
|---|---|---|---|---|
| a-anticipate | rig.target | [30,60) | [780,720]→[770,700] | e-anticipate+0 |
| a-sensor-cue | rig.sensorDeg | [30,60) | 0→25 | e-anticipate+0 |
| a-reach | rig.target | [90,120) | [770,700]→[840,580] | e-reach+0 |
| a-reach-final | rig.target | [120,150) | [840,580]→[920,620] | e-approach-waypoint+0 |
| a-grasp | rig.grip | [150,151) | "open"→"closed" | e-grasp+0 |
| a-cam-pan | cam.center | [180,240) | [960,540]→[1000,520] | e-lift+0 |
| a-cam-zoom | cam.zoom | [180,240) | 1→1.08 | e-lift+0 |
| a-lift | rig.target | [180,240) | [920,620]→[950,320] | e-lift+0 |
| a-place | rig.target | [240,300) | [950,320]→[1060,440] | e-arc+0 |
| a-cam-back | cam.center | [330,390) | [1000,520]→[960,540] | e-release+0 |
| a-cam-unzoom | cam.zoom | [330,390) | 1.08→1 | e-release+0 |
| a-morph | signal.cornerRadius | [330,360) | 8→30 | e-release+0 |
| a-release | rig.grip | [330,331) | "closed"→"open" | e-release+0 |
| a-retract | rig.target | [330,360) | [1060,440]→[900,380] | e-release+0 |
| a-active | signal.state | [360,361) | "inactive"→"active" | e-active+0 |
| a-confirm-on | confirm.alpha | [360,375) | 0→0.45 | e-active+0 |
| a-retract-final | rig.target | [360,390) | [900,380]→[780,720] | e-retract-waypoint+0 |
| a-confirm-off | confirm.alpha | [375,390) | 0.45→0 | e-active+15 |
| a-sensor-settle | rig.sensorDeg | [390,420) | 25→0 | e-settle+0 |
E=3u²−2u³, u=(f-a)/(b-a-1), step1f=to, post hold; endpoint b−1, conclusão b. Trajetória piecewise straight com waypoints e parada breve em cada emenda, C0 e tangentes contínuas no limite ideal de easing (não arco Bézier nem velocidade constante). Se movimento parecer mecânico, rival curva suave com clearance/reach revalidados. Aproximação via [840,580] evita plataforma; wrist chega f149, grip fecha f150, espera f179; sinal owner world [0,150), rig wrist [150,330), world destination [330,540). Source support [0,180), destination support [300,540); f179/180 e f299/300 mesmas poses; f329/330 mesma posição, grip abre antes da retração, first sample f330 ainda no destino. Retração via [900,380] antes de rest. Derivar posição de attachment, sem writer duplo. 
Morph após release: radius 8→30 [330,360), width/height e top/bottom fixos; topologia rounded rect constante, área muda motivadamente, não material físico. State active f360 após endpoint f359; ring pulse [360,390); sensor settle [390,420); pausa [420,540)=4s. Forma e anel além de cor. 
## Controles
V0 pan/zoom modesto [180,240) e volta [330,390); V1 câmera identidade (4 tracks removidos, também altera parallax); V2 waypoint baixo [950,390] em vez de [950,320], mesma câmera e endpoints, confounds comprimento/spacing/poses. Mesmos 540f, mensagem, eventos, contatos e estado final, nenhuma superioridade declarada.
| Variante | Ações | Resíduo IK máximo px | Erro contato máximo px | q1 range° | q2 range° | Folga mínima cápsulas/plataformas px | Pico ações |
|---|---:|---:|---:|---|---|---:|---:|
| V0 | 19 | 1.61e-13 | 1.14e-13 | -82.41..27.41 | 61.00..143.84 | 4.292 | 5 |
| V1 | 15 | 1.61e-13 | 1.14e-13 | -82.41..27.41 | 61.00..143.84 | 4.292 | 3 |
| V2 | 19 | 1.61e-13 | 1.14e-13 | -82.41..27.41 | 61.00..143.84 | 4.292 | 5 |
Amostras JS 540 por variante: IK residual/limits, contact/support, attachment seams, anchors projetados expandidos 48z dentro action-safe, cápsulas radius25 versus rects plataformas (distância mínima segmento-retângulo menos raio), AABB do sinal vs plataformas (interseção de área ≤1e-6 px² por arredondamento), writer seams, pausa. min |sin q2| 0.590/0.590/0.590; max angular delta/frame 8.199/8.199/8.199°, proxy. Prévia análise geométrica local com biblioteca de geometria preexistente, sem instalação, replanejou staging; cálculo independente JS acima. Não prova collision-free: não testados housing, gripper vs signal, self-intersection geral, sweep entre frames, stroke real, raster/occlusion, física, conforto. Grip residual por construção; support é verificação independente. Frames críticos 0, 29, 30, 59, 60, 89, 90, 119, 120, 149, 150, 179, 180, 239, 240, 299, 300, 329, 330, 359, 360, 374, 375, 389, 390, 419, 420, 539. Revalidação do JSON e demais arquivos recuperados do commit 20211b5f7d65e105100e862fc19d7bb6a1785a7d concluída: IDs/ranges, DAG, joints/pivots, action writers/trigger/from-to, attachment partition e referências, four event predicates, 540 frames/variante, mesmo residual IK e folga, overlap0; contato/handoff residual0 nesta formulação (<=1.14e-13 px no cálculo inicial). Ramo negativo do grasp q1=77.649900°, q2=-109.471221° verificado; outer/inner unreachable e extensão singular conferidos. Checks de dados passaram; não suíte de schema oficial. O intervalo de suporte declara a restrição ativa, não nega toque geométrico na amostra de lift f180. Folga pequena (4.29px) e pico de Δq 8.20°/frame merecem inspeção de pose e timing, não limites universais. A estação ocupa região relativamente compacta do quadro; rival de escala/enquadramento deve ser revisado no preview, sem assumir clareza.
