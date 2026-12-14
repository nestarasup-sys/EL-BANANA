# Handoff atual — 2026-12-14
Main observada antes desta atualização: 1a1525438f1150725243f857446c04f845da2fe0. Reconciliar GitHub vivo antes de agir.
## Estratégia
Uso pessoal ADR-0007, visual code-only, três famílias sem quotas, ritmo variável/Living Shots, 60s alvo MVP. Remotion 4.0.549 viável em PoCs, engine definitiva pendente. G1/G2 abertos.
## Research
R001–R009 aceitas documentalmente; 347 registros, 300 técnicas. PR39 integrada; R009 31 evidências/40 técnicas, 28 exemplos, três casos 900f, 2700 amostras independentes para foco/alpha/janelas; nenhum render ou estudo humano. R010 liberada Issue41, research/R010-aesthetic-intelligence, [missão](../research-agent/missions/R010-aesthetic-intelligence/MISSION.md). R011/R012 futuras.
## Visual Lab
V001 com ressalvas, V002–V007 accepted_partial. V006 cinco renders locais reportados, V007 PR40 integrada, quatro renders locais reportados, 20 LAB004, 10 Node+2 Python e tsc, 13 stills repetidos; mídia não inspecionada. REVIEW V007 registra lifetime/freeze, emitter zero, morph, propagation e limites codec. V008 liberada Issue42, lab/V008-living-shots, [missão](../visual-lab-agent/missions/V008-living-shots/MISSION.md): câmera/coreografia, LAB002/006/007, PoC integrado 20s/600f e variantes; corrigir dependências usadas. V009/V010 futuras.
## Render remoto
B01 49150815473 success/artifact16692015191. V004 49265204844 success/artifact16739614874, 360f. V005 49265204738 success/artifact16739782129, 450f, hashes fontes fixados. Logs/metadata verificados, conteúdo não inspecionado. V006 49281062971 failure antes de render no grep do pin Ubuntu. Retry V006 e workflow V007 publicados: resolver apt candidato oficial e registrar versão instalada; não comparar pixels bit a bit entre ambientes distintos. Confirmar runs/artifacts. 
## Próximos passos
Enviar prompts R010/V008; confirmar CI V006/V007 e revisar entregas quando submetidas. Atualizar handoff. Nenhum agente automático. Pendente crítica artística direta, integração, áudio, 1080p, comparação engines, benchmarks, contratos candidatos.

## Execuções verificadas após publicação
- [V006 retry](https://github.com/nestarasup-sys/EL-BANANA/actions/runs/49296205179) in_progress.
- [V007 remoto](https://github.com/nestarasup-sys/EL-BANANA/actions/runs/49296205372) in_progress.
- [R&D validation](https://github.com/nestarasup-sys/EL-BANANA/actions/runs/49296205452) success. Issues37/38 fechadas, filas R010/V008 ready verificadas.

## Decisão de ambiente — 2026-12-14
Proprietário esclareceu que Research R001–R009 ocorreu no ChatGPT Web e R010 iniciou no Web. Inicialmente planejou migrar a partir de R011; antecipou para R010 após travamento da conversa. Research Codex assume R010 na branch existente, sem ampliar escopo; R011 continua planned. Orquestrador permanece Web, Lab Codex. Guia: ../research-agent/CODEX_TRANSITION.md. Proprietário relata ter preparado projeto e enviado R010 ao Codex; não inspecionei ambiente local. Nenhum agente iniciado automaticamente.

## Observação de transição (GitHub)
R010 branch research/R010-aesthetic-intelligence no SHA inicial 12bee5da3e86e02be0ac249fc9652950ea9bafcf, resultados não publicados, Issue41 aberta, sem PR. V008 PR43 aberta (head e4d10f0be17bbfec3ae1827162f4ed1d1221d26a), ainda não auditada. Últimos runs V006 retry 49296205179 completed/failure; V007 49296205372 completed/success; nesta consulta não revisei logs/artifacts. Não inferir aceite artístico. Próxima auditoria conforme entrega do proprietário.
