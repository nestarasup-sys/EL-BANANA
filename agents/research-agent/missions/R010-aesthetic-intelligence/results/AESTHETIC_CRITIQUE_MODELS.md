# R010 — Modelos de crítica estética e visual

## Princípio

Crítica é diagnóstico situado, baseado em evidência e propósito. Não é nota única que ordena estilos. A pergunta “funciona para este briefing, audiência, beat e condição de exibição?” é diferente de “gosto disso?”. A pesquisa sobre estética, usabilidade, atenção e gráficos se refere a construtos distintos e a contextos limitados (EVD-R010-005–008, 012–015).

## Camadas de revisão

### A. Gate técnico

Registra o que pode ser repetido por parser ou inspeção de saída:

- intervalo, frame count e fps;
- IDs, referências e estados;
- fonte/fallback/shaping disponíveis;
- clipping, bounds declarados e projeção;
- contraste computável, com critério e escopo informados;
- artefato e codec, se realmente foram gerados.

O resultado pode ser pass/fail/unknown. Um gate técnico verde não significa beleza nem legibilidade observada.

### B. Gate semântico

Confronta a peça com o briefing:

- proposições preservadas, omitidas ou contraditas;
- ator, objeto, estado, causalidade e modalidade;
- valores, unidade e sinais;
- texto canônico e linguagem;
- associação/metáfora permitida e propriedades que não podem ser transferidas.

Uma falha semântica bloqueia enquanto a mensagem for requisito. Dúvida interpretativa vira risco/alternativa, não certeza inventada.

### C. Crítica de quadro e tempo

Cada observação aponta para trecho e camada: início/meio/fim, frame ou beat, foco pretendido, acontecimento concorrente, handoff, câmera, movimento, continuidade, hierarquia, peso, contraste, pausa e relação com o DNA.

A crítica pode usar estes eixos como perguntas, sem somá-los:

| Eixo | Âncora de diagnóstico |
|---|---|
| Intenção | A mudança visual coincide com uma intenção ou proposição documentada? |
| Foco/hierarquia | A composição oferece um foco identificável e distingue suporte de competição no trecho observado? Se não foi observado, marcar unknown. |
| Integridade de leitura | Texto/dado mantém forma, string, janela e contraste dentro das condições realmente medidas? Não inferir leitura humana. |
| Coreografia | A ação apoia, reage, contrasta ou obscurece outra ação? Há relação temporal/espacial verificável? |
| Continuidade | O objeto mantém ID, estado e handoff explicados? Uma quebra é deliberada ou acidental? |
| Ritmo | Hold, aceleração e transição mudam a experiência pretendida? Movimento contínuo não é requisito. |
| Coerência/diversidade | Motivos e gramática têm invariantes? O desvio tem motivo? Comparar alternativas pela estrutura, não pela cor apenas. |
| Técnica/limites | Há artefato, bounds, performance, fonte ou formato efetivamente observado? Declarar o que não foi. |

### D. Resposta humana e contexto

Preferência, compreensão, conforto, interpretação cultural e “originalidade” exigem observação humana e método declarado. Descrever participantes/contexto, pergunta, estímulo, amostra e limites antes de generalizar. Sem estudo, os campos permanecem unknown. A R010 não fez pesquisa com espectadores.

## Registro de problema

Cada item deve conter:

- ID, categoria e status: blocking, needs-decision, notice ou accepted-limitation;
- evidência: artefato inspecionado ou “manifesto conceitual”; frames/beat, camada e proposição;
- observação literal, sem atribuir causa não verificada;
- hipótese diagnóstica e confiança;
- impacto no objetivo e trade-off;
- patch mínimo proposto;
- invariantes que não podem mudar;
- condição de reteste e resultado real, ou “não executado”.

“Texto parece ilegível” é observação válida somente após visualizar o vídeo; antes disso é hipótese. “Baixo contraste nominal em par X/Y” pode ser calculado, mas precisa indicar espaço, alpha, display/profile e critério. “Atenção ficou no layer A” não pode ser inferida do plano de foco ou de um mapa de saliência.

## Severidade sem média universal

- **blocking:** quebra de duração/arquivo, erro técnico reproduzível ou contradição com requisito semântico obrigatório.
- **needs-decision:** trade-off de interpretação, preferência, acessibilidade fora de escopo automático ou direção não decidida que muda o objetivo.
- **notice:** observação que pode melhorar intenção/clareza, mas não bloqueia o caso sob os critérios atuais.
- **accepted-limitation:** risco conhecido com responsável, escopo e razão para seguir.

Além de severidade, declarar confiança high / medium / low / unknown; confiança descreve a força da evidência do diagnóstico, não qualidade artística.

## Ciclo de revisão

Brief → alternativas de estrutura → storyboard e DNA → preview → crítica registrada → patch → reteste técnico/semântico → novo preview em movimento → decisão humana. Congelar versão e invariantes a cada ciclo. Reabrir uma decisão se a mudança alterar proposição, duração, identidade ou público. Parar quando gates passam, a última revisão em movimento não encontra blocker, os riscos restantes estão documentados e o custo de outra iteração não tem hipótese concreta. Sem mídia, não fechar a fase visual.

## Pseudocódigo conceitual

~~~text
diagnose(brief, plan, evidence):
    issues = []
    validate_frame_contract(plan)                    # pass/fail/unknown
    compare_propositions(brief, plan)                # preservar invariantes
    for beat in plan.beats:
        if evidence.has_render_for(beat):
            observe_focus_competition_continuity(beat, evidence)
        else:
            mark_visual_claims_unknown(beat)
    separate_technical_semantic_artistic_human(issues)
    return issues_with_location_confidence_and_limits

propose_patch(issue, plan):
    lock(brief.propositions, plan.duration, required_ids)
    enumerate_small_changes_that_address(issue)
    attach_tradeoffs_and_counterexample()
    run_only_analytic_checks_authorized_by_mission()
    return alternatives, never_a_universal_style_score
~~~

### Bases e contraprovas

O modelo de Itti et al. implementa saliência bottom-up para selecionar localizações; Wolfe descreve orientação por busca que inclui conhecimento top-down. Nenhum prediz sozinho o que um público percebe numa peça narrativa. Hassenzahl separa beleza, goodness e usabilidade em estudos específicos; resultado estético subjetivo não deve virar gate funcional. Cleveland/McGill e Mackinlay estudam decodificação de gráficos e eficácia/expressividade de encoding; seus critérios não generalizam para composição artística (EVD-R010-008, 012–015). Gaze, compreensão e preferência exigem método futuro.