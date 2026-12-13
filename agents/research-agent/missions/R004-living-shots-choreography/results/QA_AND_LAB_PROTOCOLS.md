# R004 — QA e refinamentos LAB-002/006/007
Proposed, not executed. EVD-R004-001–037. Preservar R002/R003 e baseline respectivos, este é adendo em pasta da missão. V001 independente. Execução só por agente autorizado após gates/engine/licença/ambiente.

## 1. Gating técnico e crítica separados
| Gate | Critério futuro | Limite |
|---|---|---|
| Timeline | parse/version, D/fps, intervals, IDs, coverage, focus lifetime | não qualidade |
| Causalidade | DAG/offset, predicate, ordem e estado do evento | não interpretação |
| Writers/space | typed channels, no conflict, tree, read DAG, known matrices/inverse, HUD | adapter desconhecido |
| Continuidade | C0/C1 quando exigido, state/ID/parent, mudança declarada | motivo ≠ identidade |
| Visibility | bbox+stroke/mask/crop, actual ROI, glyph/font/data, safe area | não gaze |
| Determinismo | frozen inputs, raw hashes seq/rev/random, restart, cache on/off | mesmo ambiente, não encoder hash |
| Conforto | flash analysis apropriada, review câmera e display | WCAG escopo web, não certificação |
| Entrega | ffprobe frame count, PTS/duration, assets/licença/versões | só após autorização |
Pass/fail/unknown; fonte ausente bloqueia render. Rubrica artística 0 contraria intenção, 1 parcial com falha, 2 adequada, 3 clara/expressiva; N/A justificado, unknown sem preview. Dimensões: propósito/evolução interna; causa/reação; continuidade/identidade; foco/handoffs; staging/oclusão; hierarquia/concorrência; câmera/lead room; legibilidade/verdade de dados; contraste/repouso; conforto/coerência/originalidade. Cada nota futura com beat/frame, observação, correção/reteste; sem score agregado que esconda bloqueio. Critério piloto candidato: todos gates aplicáveis passam, nenhuma crítica 0, mediana crítica>=2, divergência>1 discutir, decisão orquestrador. Não calibrado. 
Review velocidade normal, narrar eventos e foco percebido, transcrever síntese/estados, depois frames críticos e replay. Piloto 3–5 independentes se autorizado, ordem cega/counterbalanced, dispositivo/público/experiência, consentimento e agregados, sem dados pessoais em Git; não inferir gaze de ROI ou multimodal. Sem exposição a negativos perigosos; interromper se desconforto. 

## 2. Diagnósticos
| Sinal | Severidade proposta | Correção |
|---|---|---|
| ciclo/writer/alias/interval/predicate | bloqueante | reject compile; corrigir IDs/DAG/track |
| teleporte não motivado/ID errado | bloqueante | world state, from/to, parent inverse |
| dupla camera/singular/HUD projetado | bloqueante | adapter, one projection, split |
| foco lifetime mas oculto | maior/bloqueante se conteúdo perdido | clip/staging/layout/hold |
| onset decorativo concorrente | maior | reduzir/atrasar/remover |
| câmera gratuita/lead room | maior | fixed/compose/cut rival |
| plano vivo com reset escondido | maior | manter mundo ou declarar corte R003 |
| pausa preenchida de ruído | maior | hold intencional |
| parallax quebra contato | bloqueante se causa falsa | mesmo depthFactor |
| glifo quebrado/dado distorcido | bloqueante | shaping/unit/scale/decoração |
| flash/risco vestibular | bloqueante se risco | remover, análise apropriada |
| curva/preset repetidos | maior | variar por intenção, não randomizar |
Negativos SPEC são mutações inválidas de dados; validar sem render quando possível, não declarar suíte executada. 

## 3. Controles comuns
30fps, 1080p, DPR1, sRGB, seed709, input autoral, fonte/licença/hash e renderer/OS/browser/GPU/CPU/lockfile a fixar. Mesmo conteúdo/duração/paleta/áudio por par; declarar confounds. Repetição raw seq/reverse/random, reinício, cache on/off; custo futuro conforme G2 R001 (3 frios/3 quentes se autorizado), não extrapolar smoke. 
Métricas: world/screen anchor error, det/condition, safe bbox, ROI coverage, v/a/angle/logZoom, stable reading window, onsets/active counts por papel e layer vs channel, latency, hashes, custo/RSS/failures; compreensão/conforto separados. Tolerância candidata para matemática double abs<=1e-6 world px, não limite perceptual/raster; backend raster tolerância predefinida. Enum/IDs exatos. 

## 4. LAB-002 — câmera virtual
Manter 20 C01–C20 do protocolo R003, fixture180f. Antes de preview, microcasos analíticos propostos: identity; pan c+100→-100 screen; zoom center invariance; theta90 sign (apenas matemática, não estímulo); parent rotation/pivot; inverse roundtrip; parallax .35/1/1.3; HUD invariance; tracking world formula; singular/reparent reject. 
Comparar C01 fixa/C03–04 pan, C07–08 zoom, C10–11 tracking/lead room, C15–16 parallax, C18 cut/C19 staging fixo, C20 pequeno movimento gratuito seguro; C14 rotação pequena apenas se conforto permitido. Frames 0,29/30,60,90,119/120,150,179 e crop extrema; ROI overlay só QA; vídeo inteiro futuro. Métricas e safe rect briefing, bbox union dois alvos, glyph/crop, projection, world consistency, camera sample order. Gate técnico + foco/orientação/conforto rubric. Contraprova: fixa ou corte pode comunicar melhor, registrar. 

## 5. LAB-006 — coreografia
Preservar R002 fixture 480f e C0–C12. Adicionar microcasos: cycle, derive inconsistency, event f=D, replace/alias collision, add neutral outside, add/multiply order, hold next segment, focus inactive/alpha0, parent cycle/mask space, reparent C0, release predicate, cache key. Esperado reject inválidos antes de renderer, report IDs/intervalos; positivos calculados, nenhum executado aqui. 
No baseline 480f conferir packet identity, contato f150, layer/ROI, DAG, offsets, v/a, halo decorativo, repouso; frames R002 ±1. Complemento 600f R004 sem substituir baseline. Compare sem câmera/efeitos, hipótese escalonar pode ajudar, simultaneidade causal pode ser melhor, controle estático pode comunicar igual. Variações de lag/amplitude R002 são estímulos, não padrão. Métricas intervalos ativos por canal e layer, picos, event latency, leitura, foco relatado, entendimento e custo. Gate foco/continuidade/causa com rubrica.

## 6. LAB-007 — 20s
LS-R004-01 JSON 600f, 7 beats, 13 layers, 10 eventos, 18 ações. V0 base, V1 fixed camera remove 4 tracks, V2 menos concorrência remove 6 tracks/2 layers, mesmos beats/estados/fonte/tempo. V3 futuro grid only ablation, V4 trail only, V5 halo only, V6 alternate HUD layout sem mudar tempo; V7 rival corte para detalhe R003 explicitamente fora do gate Living Shot; V8 dados inválidos teleport/cycle/writer só validator; V9 substituir repouso por efeito discreto não informativo seguro, texto igual. V1 altera parallax, V2 várias variáveis, não afirmar causalidade isolada. 
Perguntas prévias não sugestivas: o que aconteceu à peça? quais condições foram verificadas? quando/por que liberada? onde atenção ficou? frase final? necessidade replay/desconforto? Compare V0/V1/V2 e ablações randomizadas. Frames 0,74/75,87,119/120,149/150,179/180,194/195/196,239/240,269/270/271,314/315/316,359/360,464/465,479/480,504/505,524/525,539/540,599. Contact sheet e vídeo 20s, não nesta missão. Gate: um plano 600f sem hidden reset, coverage, same o-piece, release only after checks, focal visible, HUD/data/glyph intactos, pausa [540,600) motivada, conforto; state sampled + review no tempo. Se V1/V2 igual/melhor, registrar sem vencedor a priori. R008 aprofunda percepção; nenhuma nota ou preview atual.

## 7. Governança
Somente agente autorizado executará conforme 12-visual-lab/PROTOCOL: study README/src/manifest/metrics/review, comandos, env, version, input hash, artifacts MP4/frame checksums/expiração/licenças, sem Git binário/secrets. Aprovar orçamento/runner e fontes antes, interromper se falha, não imputar zero. R001 engine/licença pendente, LAB-007 depende R008, R005 texto; V001 independente. Nenhum render, benchmark, estudo humano, CI manual ou engine nesta missão.
