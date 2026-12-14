# Índice de decisões do orquestrador
Não é um novo ADR nem substitui os registros oficiais. Adicionar entradas datadas com evidência e link; não apagar histórico.

| Decisão | Estado | Referência |
|---|---|---|
| Direção dinâmica, contagem automática, Living Shots | aceita | ../../09-decisions/ADR-0005.md |
| Visual Lab e sistemas de direção candidatos | aceita como plano | ../../09-decisions/ADR-0006.md |
| Uso pessoal, licenças básicas, sem SaaS | aceita | ../../09-decisions/ADR-0007.md |
| Remotion prioritário ao PoC, engine ainda não escolhida | hipótese | ../research-agent/missions/R001-rendering-engine/REVIEW.md |
| R001–R005 aceitas documentalmente | aceitas com ressalvas | ../research-agent/MISSION_QUEUE.md |
| R006 submetida, não aprovada | pendente | https://github.com/nestarasup-sys/EL-BANANA/pull/26 |
| V002/V003 aceites parciais | parcial | ../visual-lab-agent/missions/V003-reproducible-render/REVIEW.md |
| V004 liberada sem esperar benchmark | autorizada dentro do escopo | ../visual-lab-agent/missions/V004-motion-primitives/MISSION.md |
| Criação de pasta de continuidade | ordem do proprietário em 2026-12-13 | PR de fundação; não muda gates/missões |

## 2026-12-13 — atualização
R006 aceita PR26, R007 liberada Issue28. B01 remoto run49150815473 success/artifact16692015191, mídia não inspecionada. V004 PR29 parcial, workflow diagnóstico remoto autorizado, correções V005 Issue30. PR27 revisada, conflito reconciliado com dois pais; snapshot atualizado. G1/G2 abertos.

## 2026-12-14
R007 PR31 aceita documentalmente, R008 Issue33 liberada. V005 PR32 parcial, V006 Issue34 liberada. V004 CI TS2352 identificado por logs, corrigido teste e retry publicado. V005 workflow diagnóstico autorizado com bootstrap de fontes oficiais (digest upstream ausente, tamanho e hash observado, sem binários), gate e guard reforçados. G1/G2 abertos.

## 2026-12-14 — R008/V006
R008 PR35 documental, R009 Issue37 ready. V006 PR36 parcial com 5 renders locais reportados, V007 Issue38 ready. V004/V005 remotos success/logs/artifacts confirmados, fontes V005 hashes fixados. V006 remoto workflow revisado publicado; arte não inspecionada. G1/G2 abertos.

## 2026-12-14 — R009/V007
R009 PR39 aceita documentalmente, R010 Issue41 ready. V007 PR40 parcial com quatro vídeos locais reportados, V008 Issue42 ready. V006 run49281062971 falhou em pin apt; corrigido candidato oficial registrado no retry V006/V007. Workflow V007 ativado com allowlist e relatório de 13 stills. Sem crítica direta da mídia. G1/G2 abertos.

## 2026-12-14 — ambientes dos agentes
Correção de premissa do orquestrador: Research R001–R010 sempre ChatGPT Web; Lab Codex. Proprietário decidiu migrar Research para Codex a partir da R011, com clone/projeto/chat separado no mesmo GitHub. Orquestrador permanece Web. R010 e V008 inalteradas, R011 planned até auditoria/liberação. Papel, gates e autoridade não mudam. [Guia de transição](../research-agent/CODEX_TRANSITION.md).

## 2026-12-14 — migração antecipada
Proprietário informa que o ChatGPT Web Research travou e já enviou R010 ao novo Research Codex. Main e branch verificadas: branch R010 SHA inicial 12bee5da3e86e02be0ac249fc9652950ea9bafcf, sem PR nem entrega publicada, Issue41 aberta. Codex assume R010 no mesmo escopo e branch; não executar no Web em paralelo. R011 permanece planned. Observada PR43 V008 ainda sem auditoria; V006 retry failure e V007 success, sem revisão de logs/artefatos nesta rodada.

## 2026-12-14 — R010/V008
R010 PR44 aceita documentalmente, transição Research Codex concluída; 37 evidências/30 fichas Taste Library, caso principal sem rajada de cortes, ressalva. R011 Issue45 ready, mock Python stdlib autorizado, sem engine/API. V008 PR43 parcial com 5 renders locais reportados, divergências de foco/timing/contato; V009 Issue46 ready, experimento manual 60s com burst e living shots. V007 remoto success artifact16754577612, logs verificados; V006 retry falhou em assert obsoleto, corrigido gate test e novo retry. V008 workflow ativado. G1/G2 abertos, objetivo original preservado.
