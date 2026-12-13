# A2D-R006-01 — O sinal encontra seu lugar
Proposed/not_rendered, 18s/540f/30fps, 1920×1080, seed709; um plano contínuo, 2D dominante, motion secundário, sem texto/áudio (a relação espacial é a mensagem, não quota de famílias). Mecanismo autoral abstrato deposita sinal amarelo em plataforma elevada; após liberar, arredondamento e confirmação verde. Estado categórico fictício, não dado ou procedimento industrial. Paleta e composição no JSON. 
## Rig e cenário
Root world (720,500), escala1, theta0, L1=220, L2=180 px, shoulder limits [-150,90]°, elbow [20,155]°, ramo positivo, y-down; wrist terminal, grip counter-rotated em world-down (orientação de ponta independente). Housing [650,480,140,340], ombro e cotovelo discos, segmentos cápsulas; sensor estilizado aponta cue, não gaze. Source top (920,680), destination (1010,500); sinal 64×60 ancorado no topo, radius 8→30, fundo overscan dot-grid d=.35, objetos físicos d=1. Não alegar anatomia/colisão física. Grip anchor = wrist, sinal top; shape do grip e integração da plataforma exigem visual QA. 
| Pose | Target world | q1° | q2° | Elbow world |
|---|---|---:|---:|---|
| rest | 850,700 | 10.969 | 107.564 | 935.980, 541.863 |
| anticipation | 810,710 | 19.521 | 111.168 | 927.354, 573.515 |
| grasp | 920,620 | -15.722 | 109.471 | 931.769, 440.385 |
| arc-high | 980,340 | -67.223 | 80.992 | 805.173, 297.156 |
| arc-low | 930,420 | -68.590 | 112.493 | 800.307, 295.181 |
| deposit | 1010,440 | -48.955 | 85.002 | 864.464, 334.078 |
IK: c=(d²−220²−180²)/(2·220·180), q2=+acos(c), q1=atan2(y,x)−atan2(180sin q2,220+180cos q2), target relativo à raiz. Exemplo FK q1=0°,q2=90° → E=(940,500), W=(940,680) (exemplo algébrico não pose do caso). Target (1120,500) d400, extensão singular, rejeitar para contato; (1170,500) d450 >400, inalcançável; nearest unconstrained radial (1120,500), resíduo50, não declarar grip. Target (720,500) d0<40, sem direção única; rejeitar. Ambos ramos geométricos possíveis em alvo interno, negativo não atende limite positivo do caso. 
## Beats
| Beat | Intervalo | Tempo s | Foco | Intenção |
|---|---|---|---|---|
| b01 | [0,90) | 0–3 | Estabelecer a estação e a intenção | rig |
| b02 | [90,180) | 3–6 | Alcançar e estabelecer contato | rig |
| b03 | [180,300) | 6–10 | Transferir sinal pela trajetória | signal |
| b04 | [300,390) | 10–13 | Depositar, liberar, transformar | signal |
| b05 | [390,540) | 13–18 | Confirmar consequência e repousar | signal |
90+90+120+90+150=540. Camada focal permanece em lifetime, oclusão real desconhecida. F=shot.start+f. Endpoint visível b−1, evento de conclusão b. 
## Eventos e ações
| Evento | f | Dependência |
|---|---:|---|
| e-open | 0 | — |
| e-anticipate | 30 | e-open+30 |
| e-reach | 90 | e-anticipate+60 |
| e-grasp | 150 | e-reach+60 |
| e-lift | 180 | e-grasp+30 |
| e-arc | 240 | e-lift+60 |
| e-place | 300 | e-arc+60 |
| e-release | 330 | e-place+30 |
| e-active | 360 | e-release+30 |
| e-settle | 390 | e-active+30 |
| e-rest | 420 | e-settle+30 |
| Ação | Canal | Intervalo | From→To | Trigger |
|---|---|---|---|---|
| a-anticipate | rig.target | [30,60) | [850,700]→[810,710] | e-anticipate+0 |
| a-sensor-cue | rig.sensorDeg | [30,60) | 0→25 | e-anticipate+0 |
| a-reach | rig.target | [90,150) | [810,710]→[920,620] | e-reach+0 |
| a-grasp | rig.grip | [150,151) | "open"→"closed" | e-grasp+0 |
| a-lift | rig.target | [180,240) | [920,620]→[980,340] | e-lift+0 |
| a-place | rig.target | [240,300) | [980,340]→[1010,440] | e-arc+0 |
| a-cam-pan | cam.center | [180,240) | [960,540]→[1000,520] | e-lift+0 |
| a-cam-zoom | cam.zoom | [180,240) | 1→1.08 | e-lift+0 |
| a-release | rig.grip | [330,331) | "closed"→"open" | e-release+0 |
| a-retract | rig.target | [330,390) | [1010,440]→[850,700] | e-release+0 |
| a-morph | signal.cornerRadius | [330,360) | 8→30 | e-release+0 |
| a-active | signal.state | [360,361) | "inactive"→"active" | e-active+0 |
| a-confirm-on | confirm.alpha | [360,375) | 0→0.45 | e-active+0 |
| a-confirm-off | confirm.alpha | [375,390) | 0.45→0 | e-active+15 |
| a-cam-back | cam.center | [330,390) | [1000,520]→[960,540] | e-release+0 |
| a-cam-unzoom | cam.zoom | [330,390) | 1.08→1 | e-release+0 |
| a-sensor-settle | rig.sensorDeg | [390,420) | 25→0 | e-settle+0 |
Smoothstep E=3u²−2u³, u=(f-a)/(b-a-1), step 1f=to, hold. Alvos piecewise straight com dois segmentos e parada breve no apex (C0/C1 contínua em limite ideal de easing, não velocidade constante; se desejar arco curvo, variante futura com Bézier e checagem reach). Anticipation f30..59, alcance f90..149; f150 grip fecha após wrist chegar, hold até f179. Sinal owner world [0,150), rig wrist [150,330), world destination [330,540). Apoio source [0,180), destination [300,540), f179/180 e f299/300 mesmas poses; f329/330 coincide, release antes retract. Não writer duplo em signal.position; derivar da attachment. 
Depois release, raio aumenta 8→30 em [330,360) com dimensões constantes; topologia rounded rect contínua (não física nem conservação de área), bottom y500 fixo. State active f360, depois pulse anel [360,390); f390..419 sensor settle subordinado; repouso total [420,540)=4s. Cor não única indicação: forma arredondada e anel também confirmam. 
## Variantes e conferência analítica
V0 base: pan center 960,540→1000,520 e zoom1→1.08 durante lift, retorna [330,390). V1 câmera identidade (remove 4 tracks, parallax muda junto); V2 caminho via (930,420), same pose endpoints, same camera; diferença de comprimento/ângulos/spacing não isolada. Todas mesma mensagem/duração, contatos e estados; não presumir superioridade. 
| Variante | Ações | max resíduo IK px | max erro contato px | q1 range° | q2 range° | min abs sin q2 | pico ações |
|---|---:|---:|---:|---|---|---:|---:|
| V0 | 17 | 1.61e-13 | 1.14e-13 | -67.22..19.52 | 80.99..115.70 | 0.901 | 5 |
| V1 | 13 | 1.61e-13 | 1.14e-13 | -67.22..19.52 | 80.99..115.70 | 0.901 | 3 |
| V2 | 17 | 1.61e-13 | 1.14e-13 | -68.59..19.52 | 85.00..119.06 | 0.874 | 5 |
Cálculos JS em 540 amostras/variante, resíduo FK vs target, limites, sin, contatos, predicados, from/to, pausa, margens de anchors com expansão 48z; não bbox integral, raster, interseção de cápsulas, conforto ou qualidade. Contato grip por construção (attachment); não teste de física. Support checado independentemente por bottom vs plataforma. Amplitude angular por frame é proxy, não limite artístico. Nenhuma engine/render. Frames críticos: 0, 29, 30, 59, 60, 89, 90, 149, 150, 179, 180, 239, 240, 299, 300, 329, 330, 359, 360, 374, 375, 389, 390, 419, 420, 539. Revalidar remoto.
