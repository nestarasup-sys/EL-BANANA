# Motion Language — gramática operacional candidata
Proposta R002, não schema aceito. EVD-R002-033–036. Exemplos e equações autorais, nenhuma execução/render. Notação local f=F-shot.start, fps > 0, F inteiro. Tempo t=f/fps em segundos. Um plano D frames tem amostras 0..D-1; intervalos [a,b) contêm b-a frames. Eventos na fronteira b pertencem ao próximo intervalo, exceto b=D (estado terminal teórico, não renderizar frame extra).

## 1. Contrato neutro
Pseudocontrato (não implementação):
- Shot: id, globalStart, D, fps, seed, canvas, familyDominant, visualDNA; beats contíguos [a,b), intent, focusLayer, handoff.
- Layer: layerId, objectId opcional, role primary/secondary/ambient/camera, lifetime [a,b), z, world/screen, family, parentId; existência não exige movimento.
- Action: actionId, layerId, intent, property, unit, [a,b), from/to ou keyframes, interpolation, pre/post policy, seedKey, dependencies(eventId, offsetFrames), blendMode, constraints, reasonForDiscontinuity.
- Event: id, localFrame inteiro, causeId, targetId; graph acíclico, offsets não negativos para reação; antecipação é evento separado previamente agendado, não dependência negativa oculta.
- Primitive: sample(frame, fps, seed, params) → valor/transform/geometry, sem efeitos colaterais. Cada propriedade tem um writer ou blend explícito (replace/add/multiply com ordem fixa). Sem concorrência de escrita implícita. Transformações compostas em ordem documentada; posição world ≠ tela.
- Validação: finite, fps, frame range, lifetime, foco visível, DAG, ids únicos, ranges (alpha [0,1], escala positiva salvo flip deliberado, raio não negativo), unidade coerente, paths, fontes/cores, sem ação fora da camada. Restringir dependência a ação anterior resolvida. Ausência de propriedade é erro ou default declarado, não estado anterior. 
Quantização: converter fronteiras cumulativas em frames com rounding único e total exato, distribuir restos com método determinístico quando necessário; não arredondar cada duração independentemente. Evitar intervalos de 0 frames; um evento instantâneo não é uma ação de duração zero. Caso n=b-a>=2 e ambos endpoints visíveis, u=clamp((f-a)/(n-1),0,1); f=b-1 já tem alvo. Para keyframes com endpoint no próximo segmento, u=(f-k0)/(k1-k0) em [k0,k1), próximo segmento começa exatamente em k1; nunca misturar convenções silenciosamente. n=1 define pose discreta explicitamente. Pre hold from; post hold to ou hide; só conforme lifetime. 
Pseudocódigo:
    compile(spec): validate; topologicalSort(events); resolve integer offsets; freeze seed table
    sample(F): f=F-shot.start; assert 0<=f<D
      for layer active at f in stable z/id order:
        evaluate each channel as pure function; resolve blend; apply parent and camera; validate
      return sceneState
    seeded01(seed,objectId,channel,sampleIndex) = uint32(stableHash(canonicalTuple))/2^32
Fixar serialização UTF-8, algoritmo e versão de hash/PRNG; não usar hash() de processo ou Math.random; usar sampleIndex = partícula/id fixo, frame apenas quando se deseja ruído variável. Para ruído suave: hash nos knots temporais, interpole com smoothstep; frame randômico independente não significa jitter desejável. Simulação stateful: precompute trajectory por fixed dt, seed e checkpoints com checksum, interpolar estados; não afirmar acesso O(1) de simulação sem implementar.

## 2. Curvas, spacing e emendas
Referências 004,009,014–016. Para x=x0+(x1-x0)*e(u):
| Curva | Fórmula | Intenção / contraexemplo |
|---|---|---|
| linear | e=u | fluxo constante/relógio; não é sempre mecânico |
| ease-in | u² | aceleração de saída; pode chegar com velocidade não zero |
| ease-out | 1-(1-u)² | chegada/assentamento; pode sair abrupto |
| smoothstep | 3u²-2u³ | repouso nos dois extremos; não usar em todo waypoint |
| smootherstep | 6u⁵-15u⁴+10u³ | C2 nos extremos; movimento pode ficar lento demais |
| steps | floor(N*u)/N, endpoint explícito | pose stepped; alias intencional e legibilidade |
| hold | e=0; pose fixa | leitura/repouso; não confundir com erro |
Bezier temporal: B(t)=(1-t)^3 P0+3(1-t)^2t P1+3(1-t)t² P2+t³P3, P0=(0,0),P3=(1,1); resolver Bx(t)=u por bisseção/Newton limitado, então e=By(t); não usar By(u) como CSS cubic-bezier. Validar x1,x2 em [0,1]; y pode ultrapassar [0,1] se intenção/prop permitir. Para alpha/valor quantitativo, rejeitar overshoot, não clampar para esconder erro. Clamp só com política. 
Hermite entre p0,p1 com v0,v1 em px/s e duração T=(k1-k0)/fps: p(u)=(2u³-3u²+1)p0+(u³-2u²+u)T v0+(-2u³+3u²)p1+(u³-u²)T v1. Aplicar por componente. C0 igualdade de posição; C1 velocidade igual; C2 aceleração igual quando necessário. Amostras discretas v[f]=(p[f]-p[f-1])*fps; a[f]=(v[f]-v[f-1])*fps. Comparar aos limites da ação, não a limiar genérico. Em giro, unwrap ângulo, menor caminho só se intenção; para voltas completas declarar winding. Trajetória geométrica P(s), tabela de comprimento cumulativo L(s) por amostragem fixa e resolução declarada; inverter L para progressão espacial constante ou easing de distância. Não confundir t paramétrico com arc length. Tangente normalizada para orientação, se comprimento/tangente zero usar orientação definida no keyframe. 
Exemplo curto: [12,31) 19 frames, slider move 180 px, u=(f-12)/18; f=12 origem, f=30 alvo. Exemplo longo: waypoint de passagem f=120 com velocidade não nula e tangentes pareadas; pausa em f=240, velocidade zero; plano termina f=479 sem frame 480. Escolher curva por objetivo, não preset.

## 3. Física estilizada
EVD-R002-003,007,017,034. Massa m>0, rigidez k>0, amortecimento c>=0; frequência natural w0=sqrt(k/m), razão zeta=c/(2*sqrt(k*m)), deslocamento q=x-target. Para alvo constante e velocidade inicial v0:
- subamortecido (0<=zeta<1): wd=w0*sqrt(1-zeta²), q(t)=exp(-zeta*w0*t)[q0*cos(wd*t)+(v0+zeta*w0*q0)/wd*sin(wd*t)].
- crítico (zeta=1): q(t)=exp(-w0*t)[q0+(v0+w0*q0)*t].
- super (zeta>1): r1,2=-w0*(zeta±sqrt(zeta²-1)); A=(v0-r2*q0)/(r1-r2), B=q0-A; q(t)=A exp(r1 t)+B exp(r2 t). Tratar proximidade do caso crítico numericamente.
Para step unitário inicialmente em repouso, overshoot teórico subamortecido M=exp(-pi*zeta/sqrt(1-zeta²)); zeta=0.7 dá ~4.6% por cálculo, não parâmetro ótimo. Envelope inicial conservador C=sqrt(q0²+((v0+zeta*w0*q0)/wd)²), t>=ln(C/eps)/(zeta*w0) (se zeta>0, C>eps) limita posição; verificar velocidade também. Aproximação 4/(zeta*w0) ~settling de 2% é heurística, não garantia. Caso c=0 não assenta. Determinar janela em frames ceil(t*fps) e confirmar erro/velocidade nas amostras e futuros extremos analíticos. Se snap para alvo, só abaixo de tolerância declarada; caso contrário estender ação ou escolher curva finita. Nunca teleportar a partir de último frame visivelmente distante. Mudança de alvo no t_j usa q0=x(t_j)-targetNovo e v0=v(t_j); resolver trechos, não reiniciar v arbitrariamente. 
Impulso estilizado v'=v+J/m em evento explícito; atrito viscoso v=v0 exp(-lambda*t), x=x0+v0(1-exp(-lambda*t))/lambda; lambda>0; lambda=0 linear. Atrito seco simplificado v=sign(v0)*max(0,abs(v0)-a*t), integrar até parada, depois hold; não permitir inversão espontânea. Em queda y=y0+v0*t+g*t²/2 (eixo para baixo), detectar contato analítico; restituição v'=-r*v com 0<=r<=1. Pré-calcular eventos para não depender de frames visitados; não usar física se o sentido for gráfico/abstrato.
Squash 2D em eixo local de impacto, sx=s>0, sy=1/s; em 3D volume por sx*sy*sz=1 se escala no mesmo espaço. Conservação de área não é regra para dados, texto ou transformação de material; pivô no contato, verificar penetrar chão. 
Follow-through: parte secundária avalia trajetória atrasada x_parent(max(0,t-lag)) ou resposta analítica a evento, usando offset relativo no rig, não duplicar translação global. Limitar deformação e colisão. Stagger: a_i=a+offset_i; b_i=a_i+n_i; max b_i<=beatEnd-holdRequired; se exceder, agrupar ou replanejar. Offset por significado, não índice obrigatório. Atraso e amplitude candidatos: comparar 0/3/6 frames e amplitude 0/5/12% da dimensão local no LAB-006; escolhas de contraste de teste, não faixas recomendadas universalmente.

## 4. Vocabulário acionável (curto e longo)
Os 12 princípios e extensões estão em TECHNIQUES.csv (uma técnica por família, mais extensões). Aqui, operadores combináveis com exemplos temporais de 30 fps meramente ilustrativos.
| Operador / IDs | Curto | Longo / uso e limite |
|---|---|---|
| timing/spacing (004,014–016) | ação 18f e hold 12f | ação em 480f pode ocupar 30f; não acelerar só para preencher beat |
| squash/stretch (003,034) | impacto 5f, retorno 10f | rig elástico durante esforço; texto volta íntegro antes de leitura; dados imutáveis |
| antecipação (005) | inclinação 6f antes de envio | olhar e câmera preparam alvo por beat; surpresa omite cue |
| staging (006,023) | máscara revela região focal | silhueta clara durante transições; texto legível e gráfico não oculto |
| pose-to-pose/straight-ahead (008,033) | poses f=0,8,20 | blocking dos beats + detalhe seeded; não deixar simulação controlar foco |
| follow-through (007,010,017) | atraso 3f, amortecer após parada | camada residual atravessa beats; silenciar se compete com próximo foco |
| slow in/out (009,014–015) | ease-out na chegada | Hermite para continuidade, linear em esteira; não parar em cada waypoint |
| arcos (009,018–019) | rotação em pivô | caminho longo com arc length, texto em curva com layout; reta é válida |
| secondary (010) | sublinha após texto | efeito ambiental discreto cruzando beats, desligar em pausa |
| exaggeration (012) | halo maior em evento | contraste de poses sem alterar valores; não exagerar tudo |
| solid drawing (012,020) | pé ancorado | identidade e relação espacial mantidas; baseline e glifos íntegros |
| appeal (011–012) | forma/motivo reconhecível | coesão e variação autoral; não medir gosto por simetria |
Morph: normalizar paths em coordenadas comuns, resample landmarks, winding e start; interpole controles; preservar buracos/identidade quando viável; detectar interseção, área, tangente e mudança de topologia. Alternativas: transformação por partes, máscara, composição em etapas, corte motivado. Tipografia: glyph run primeiro; unidades por graphemes, não assume ligaturas dividíveis; eixos variáveis dentro do fvar; reavaliar medidas, fixar layout durante hold (019–022). Gráfico: mapear dado→marca, conservar ID e escala; se decoração usa spring, separar camada; mostrar unidade/legenda e estado final verdadeiro (025–026).
Camera: para 2D, Pscreen=viewportCenter+zoom*R(theta)*(Pworld-cameraCenter), parallax aproximada Pworld-cameraCenter*depthFactor para planos paralelos com fatores escolhidos e consistentes. HUD em screen space. Não confundir com projeção perspectiva real. Camadas que representam um objeto devem compartilhar transform. Testar safe area e oclusão em f inicial, médio, final e extremos; reduzir movimento grande de tela, zoom/rotações e flashes (027–028).

## 5. Caso autoral Living Shot — 16s, 480 frames, 30fps
Conceito: "A energia percorre uma rede". Uma composição contínua: gerador à esquerda, condutor no meio, célula à direita, título editorial. A esfera/pacote é metáfora de transferência, não unidade física ou contagem medida. 1920×1080, seed 709, background #14212b, fócal #f4d35e, secundário #7898a4, texto #f7f4e9; fonte a licenciar. F global inicial hipotético 300; f=F-300, F=300..779, estado terminal em 780 não renderizado. Sem cortes internos; câmera lógica e HUD. Design alvo e posições world: gerador (340,540), pacote repousa (460,540), receptor (1450,540), trilho P0=(460,540), P1=(750,300), P2=(1150,780), P3=(1450,540). Emissão e chegada são eventos, não mudança arbitrária de ID.
| Beat [a,b) | segundos | foco layerId | intenção e ações | handoff |
|---|---|---|---|---|
| B1 [0,75) | 0–2.5 | gen | estabelecer gerador, ambiente quieto | inclinação aponta para pacote |
| B2 [75,150) | 2.5–5 | packet | lançar, curva e rastro subordinado | direção leva ao receptor |
| B3 [150,225) | 5–7.5 | recv | chegada e reação; pacote permanece visível | contorno conecta à área de explicação |
| B4 [225,330) | 7.5–11 | text | "ENERGIA EM MOVIMENTO", ênfase e hold | destaque no termo, rede quieta |
| B5 [330,420) | 11–14 | recv | revelar relação gerador→destino com linhas discretas | vista ampla, foco no receptor |
| B6 [420,480) | 14–16 | text | "TRANSFERÊNCIA", leitura e repouso | final estável, motivo para cena seguinte |
Soma 75+75+75+105+90+60=480; seis beats, zero cortes. Foco válido durante beat inteiro. B4 e B6 usam mesmo layerId text, conteúdo muda na fronteira f=420 quando foco retorna; text não focal B5 e texto antigo some discretamente f=330..345. B6 título novo aparece legível na fronteira, sem flash, a camada existe integralmente.
| layerId / objectId | lifetime | papel principal | ações planejadas (intervalos locais) |
|---|---|---|---|
| bg / null | [0,480) | ambient | grid estático; noise seeded de baixa amplitude [0,60), [80,140); fade envelope até zero fora |
| gen / generator-A | [0,480) | primary | entrada já visível; inclinar/preparar [48,75); liberação f=75, settle [75,100); hold |
| wire / link-A | [0,480) | secondary | condutor estável, stroke reveal [75,150), iluminação discreta [330,375), depois hold |
| packet / energy-A | [0,480) | primary | repouso inicial; avanço arc length [75,151) (alvo f=150); hold integrado no receptor depois |
| trail / null | [75,166) | secondary | rastro curto por sample anterior, decay [150,166); sem brilho forte; não criar outro pacote |
| recv / receiver-A | [0,480) | primary | já visível; contato f=150; halo simbólico [150,180), settle [180,205); contorno relação [330,375); hold |
| text / label-A | [0,480) | primary | reserva transparente até f=225; texto completo visível a partir de f=225, sublinha reveal [225,250), hold [250,330), fade [330,346); conteúdo novo completo visível em f=420, ênfase por sublinha [420,435), hold [435,480) |
| cam / null | [0,480) | camera | pan leve [75,150) com x0=960, x1=1080, zoom 1→1.05; mantém até 330; retorna [330,390); hold final |
Primary descreve função geral da camada, não foco em todos os instantes. O alvo text é integralmente legível desde f=225 e f=420 por entrada discreta intencional, sem flash de tela inteira; a máscara afeta somente a sublinha. A troca de conteúdo da camada editorial é uma mudança semântica deliberada, não teleporte de energy-A. Se a entrada compete com foco, ajustar cue no beat anterior ou a fronteira, mantendo cobertura. Não alegar foco perceptual só por ID. Durante B2 o pacote está em destaque e o receiver está discreto; B3 reação do receiver só após contato. Pan não move HUD. Pausa final não obriga ambiente animado. 
DAG: e_prepare(48) → e_release(75) → e_arrive(150) → e_react(150) → e_explain(225) → e_relation(330) → e_rest(420); atraso secundário rastro de 4 frames; relação de causalidade e ordem explícitas, sem loop. B3 evento 150 corresponde a P3 e mesmo objectId energy-A; receptor reage com halo decorativo, não muda valor de dado. Estado da câmera por curva suave; no f=150 alvo câmera já atingido em f=149; pacote chega f=150; nenhuma emenda de posição não explicada. Camera [330,390) reabre quadro. Em B6 leitura estável 45f é fixture a testar, não duração suficiente garantida. Alternativas: plano estático (controle), todas camadas no pico simultâneo (negativo), mão/foco escalonado (hipótese), sem câmera (ablação). 
Validações planejadas: cada beat tem lifetime focal; cam nunca foco; f=74/75,149/150,224/225,329/330,419/420,479; posição de pacote em f=150; janela de texto, oclusão, data invariants; comparação de variantes por foco/intenção/comfort. Nenhum preview produzido. Este caso não substitui LAB-007 de 600 frames; é entrada conceitual para LAB-006 e interface de expansão.
