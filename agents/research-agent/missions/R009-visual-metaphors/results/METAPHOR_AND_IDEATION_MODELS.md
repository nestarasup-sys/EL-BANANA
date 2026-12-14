# Modelos de metáfora, ideação e narrativa
Propostas de R009, não motor de geração, métrica de gosto ou modelo cognitivo calibrado. EVD-R009-001–031; especialmente 001–009, 013–015, 018–022, 029–031.
## 1. Representar o briefing
B=(purpose,genre,audience,locale,tone,sourceFacts,assumptions,propositions,constraints,D,fps). Proposição p=(id,predicate,args,polarity,modality,scope,origin,required). modality∈{documented_fact,brief_requirement,fictional_rule,interpretation,question,poetic}. Scope obrigatório: mundo real/documento/cenário ilustrativo; nunca elevar fictional_rule a documented_fact. Origin: URL/localizador e unidade/versão para dado factual, brief ou decisão autoral para hipótese. Unknown não é false. D=round(d_seconds*fps) somente se política de quantização declarada; D inteiro é autoridade. Se duração conflitante, replanejar ou reportar incompatibilidade.
Ex: P3=only_after(result,all_connected(A,B,C),scenario S); não significa causa científica nem garantia universal de colaboração. Necessidade R→C (resultado implica condição), suficiência C→R somente se declarada no modelo; temporalidade t_R>=t_C não demonstra causalidade. Em cenário S pode haver transição explicitamente definida: resultReady(f)=allConnected(f) AND f>=eventResult, e resultVisible=that predicate; não generalizar. 
## 2. Grafos fonte/alvo
G_T=(V_T,E_T), V: entidades/conceitos/estados; arestas dirigidas e hiperarcos tipados (relationId,predicate,orderedArgs,conditions,polarity,modality,provenance). G_S representações autorais com objetos, ações, relações visualizáveis; mapping parcial m:V_S→V_T e m_R:E_S→E_T, whitelist de predicados autorizados. Verificar tipo, aridade, ordem e condição. Não exigir isomorfismo total; fonte pode ter atributos sem correspondência (massa, cor, escala, força, material, trajetórias). Cada propriedade não mapeada é "unmapped", não permission to infer. Identidade fonte não igual identidade alvo, motivo e dado separados.
Ex fonte: tiles sA,sB,sC, junção sJ, sinal sR. alvo: contribuições tA,tB,tC, relação tJ e resultado tR. 
- distinct(sA,sB,sC) → distinct(tA,tB,tC) (P1)
- joined(sA,sB,sC) → compatible_connected(tA,tB,tC) (P2)
- only_after(sR,sJ) → only_after(tR,tJ) (P3)
- retains_marks(sJ,sA,sB,sC) → retains_identity(tJ,tA,tB,tC) (P4).
No exemplo linear, sJ = edges AB AND BC and endpoint slots aligned; alvo é conexão funcional ilustrativa, não topologia universal. Domínios não reversíveis. Atributos fonte "mesmo comprimento", "mover verticalmente", "luz viaja serialmente" não autorizam pesos iguais, hierarquia, cronologia ou velocidade de trabalho. Outras topologias (fan-in ou bracket tipográfico) podem expressar mesma relação de pré-condição. 
Check formal: para cada source edge r_s aprovado, args mapped all exist; mapped tuple == args target (for symmetric predicate, canonical sorted), relation types compatible by explicit predicateMapping; scope/conditions retained, no unsupported edge implied. Mapping many-to-one somente explicitamente declarado (agregação) e preserva provenance, não apagar entidade/valor. Unmapped props intentional or unreviewed, latter needs review. 
Coverage C(P)=|coveredRequired|/|required|, where covered means planned witness (beatId,layerIds,action/event,criterion and interval) passes structural/semantic constraints. 1 is coverage of plan, not comprehension. If required empty return N/A. Relation coverage similar; distinguish explicit text, visual encoding, symbolic action, combined cue. Intro partial setup not full witness. 
## 3. Inference audit
F_allowed set of explicit propositions/relations under scope. F_forbidden set of plausible incompatible readings (e.g. equal size=equal value; only three people can cooperate; signal literally flows between minds; sequential path implies actual social hierarchy; result inevitable). F_unknown = plausible other inferences needing human review, not automatically accepted. 
    audit(candidate,brief):
      for claim in assertedClaims:
        reject unless scoped claim is allowed/provenanced and modality retained
      for mapping in mappings:
        validate ordered arguments, type, condition; list unmapped attributes
      for each forbidden inference:
        require counterexample and mitigation/cue, no assertion
      for each required p:
        require >=1 valid witness and correct state at intended event
      ask adversarial readings: swap source/target? reverse cause?
        treat size/color/number as fact? extrapolate scope?
        omit operand? confuse motif with same object?
      return diagnostics + unresolvedInterpretationRisks
Exact identifier set intersection catches explicit forbidden IDs only, not latent visual implications. Free-text/visual inference still requires critique and future human method. No automated natural-language truth solver promised. If ambiguity is intentional, specify permitted interpretations and boundary (e.g. belonging vs separation in poetic mode), don't invent clinical/factual assertion.
## 4. Ideation without templates
Generate candidates from relation and action families, not fixed layout:
    derive brief propositions and genre; freeze hard constraints
    verbs = causal/relational transitions + state invariants
    candidates = []
    for independent strategy in [literal diagram, embodied analogy, abstract typographic, other justified]:
      choose source domain with relation witnesses, not surface resemblance
      sketch structure and point of view; propose rival mapping/limits
      assign objects/motifs, events and temporal discourse
      allocate duration and planned attention/reading
      evaluate hard constraints and inference audit
      store rejected reasons, not discard silently
    compare candidates with different structural signatures
    choose conditional candidate for refinement; preserve alternatives
    refine composition/animation by R002–R008; revalidate semantics
No real agent topology required. "Three" is R009 requirement, not universal threshold. Structural signature sigma=(representation,relationTopology,discourseOrder,shotSegmentation,actionMechanism,dominantFamily). Strip palette/seed/IDs. Hamming distance over categorical fields is a simple diversity diagnostic; normalized d=sum unequal fields/k when all known. No claim creative novelty or pixel diversity; equal sigma can still hide meaningful differences, unequal sigma can be shallow. Case use pairwise signatures of 6 categorical fields; not maximize distance at cost of message. 
Possible search formulation: set of candidates with technical feasibility hard, semantic coverage1, no forbidden assertion; compare qualitative vector (clarity rationale, expressive fit, novelty rationale, risk mitigations, continuity, planned exposure, cost unknown). Pareto dominance only over comparable defined indicators; unknown doesn't equal0. No arbitrary score of taste. For research priority choose A because tests hybrid Living Shot and cause/reaction, B/C remain valid rivals. 
Anti-fixation pass: first association (e.g. puzzle pieces) temporarily forbidden; abstract verbs (align/connect/release/retain), brainstorm unrelated source domains (modular tracks, typeset column, dependency gates, weave), reject stock clichés if surface-only, make at least one literal baseline. Divergent sampling keyed deterministic seed can generate candidate geometry after decisions frozen, not imply creativity from random seed. Keep provenance for authored concepts and reference licenses.
## 5. Time, semantics and focus
Separate world events W with state predicates and discourse slots D_i (presentation order may differ). Event DAG G=(events,dependency edges) with temporal offset min>=0, derive anchor XOR. For flashback display earlier world state with cue and separate discourseFrame, not rewrite history. Each event has required preconditions, postconditions, modality. Topological order stable by ID, reject cycle, no future event dependency unless explicit world/discourse separation. Temporal relation alone not causal; label "enables in model" when defined.
Shot intervals contiguous global [Fstart,Fend), beats/layers/actions local f=F-Fstart. Without overlap sum shot lengths = D. For exact count enforce only when requested; no overlap in case. R003 cut vs keep/transform/pause; R004 state and action channel. Smoothstep E=3u²−2u³, u=(f-a)/(b-a-1), n>=2; at b−1 exact endpoint, event b. Step n=1 assigns to. Pure evaluation by frame and frozen inputs; no mutable time or RNG. Camera K=identity in case for clear relations; use R004 transform if pan justified, HUD not projected. 
At least one witness per required proposition; state predicates at frame and throughout required interval, not mere label. Setup coverage and payoff coverage separately. For comparison or joining use relational targets A/B/C; legacy focusLayerId anchor, loss of additional targets documented. R008 ROI list/union, bounds, contrast, layer-change vs writers; W_geom full visible nominal state and layout stable, W_joint intersection, W_focus planned targets; no gaze/reading. Reading demand diagnostic word count/exposure not rate universal. 
Meaningful concurrency: overlapping independent or causally linked actions contribute to distinct required relationships (A/B/C parts move to slots in parallel); do not inflate with decorative writers. Count tracks by frame; actual changes separately and lifetime births. For pose interpolation, position p(f)=p0+(p1-p0)E. At f=b semantic seated event after endpoint; hold. Data and labels stable. 
## 6. Worked Boolean model and contraprovas
For three parts, seated_i = (f>=e_i AND norm(p_i-slot_i)<=eps); geometry edges (AB,BC) exist if centers align y=540 and endpoint gaps<=eps, with declared join event. ready=AND seated AND AB AND BC. In A, source/end stubs and path define signal route. signalProgress=0 before send, E during [240,420),1 thereafter; if send && !ready reject, not advance through gap. result visible iff ready && arrived (event420). In B, ready=all 3 edge opacity full AND edge events complete; result after event270; no path speed. In C, ready=three textual groups aligned && bracket cue present at450; result after540. These are symbolic conditions within models, not real collaboration science. 
Counterexample if C omitted, allConnected false, no result. If edge visible before both seated, false relationship in A. If result appears at f239, before send/arrival, reject. If visual A/B/C labels merged into new single ID, P4 fails even if silhouette pretty. If no labels and only color, redundancy requirement fails. If literal material properties are asserted (same lengths = equal work), forbidden inference; reject explicit claim, review visual implication. If alternative only color changes, structural signature distance0. 
## 7. Unknowns and future evaluation
Only documentary/analytic checks executed. Actual viewers may infer unlisted claims, find metaphor obscure, or prefer literal. Review with neutral prompts, correct/incorrect inference rubric, independent artistic ratings; no human test without authorization. R010 taste, R011 architecture, R012 QA remain future.
