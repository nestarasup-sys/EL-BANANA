# Patch corretivo V004

O patch mantém os originais V004 intactos e propõe uma cópia corrigida em `12-visual-lab/infrastructure/V005/src/v004-corrections/`. Ele responde aos pontos registrados na [auditoria V004](../../V004-motion-primitives/REVIEW.md). O diff em `patches/v004-motion-and-renderer.patch` aplica-se aos dois arquivos V004 correspondentes; `git apply --check` passou. Nenhum patch foi aplicado à branch base nem à V004 original.

## Correções verificáveis

| Defeito da auditoria | Correção no estado/apresentação | Teste |
|---|---|---|
| Squash alterava o ponto de contato e o chão no frame de impacto. | O lower edge transformado alcança y=286 no f19 e o squash usa esse pivô; o contato permanece no f20. | `weight contact lands...`: bounds superior/inferior, contato e vizinhos. |
| Token disparava reação antes de alcançar o centro do tile. | O centro do token coincide com o centro do tile no primeiro frame de reação, f13; o tile não encolhe no f12. | `token center reaches tile center...`. |
| Packet seguia reta diferente da rota visível e chegava depois do evento declarado. | Um único caminho cúbico conduz a rota desenhada e o packet por comprimento de arco; endpoint em f119 e evento de chegada em f120. | `one curved route drives...`; compara caminho, endpoint e chegada. |
| Destino colapsava antes da chegada; repouso declarado ainda mudava pixels. | Destino só reage após f120; escala de chegada é .84 e o transform fica idêntico de f160 a f179. | Testes de chegada e `destination transform is visually frozen...`. |
| A apresentação ignorava partes de echoes e do estado de resolução. | Renderer consome fill/acento, escala e opacity dos echoes; a composição de resolução fica estática a partir de f45. | `echo accent...` e `resolution scale and opacity...`. |
| O morph só verificava quantidade de segmentos. | O contrato e a documentação mantêm correspondência/topologia explícita como pré-condição; não presumem que paths arbitrários sejam compatíveis. | Coberto por compatibilidade do catálogo; sem afirmar morph de produção. |

`src/v004-corrections/correction-state.test.ts` contém sete verificações geométricas, de evento, repouso e determinismo. `v004-compatibility.test.ts` preserva os seis IDs e exports legados, testa leitura reversa e processo novo. O patch foi inspecionado como diff e testado em cópia V005; não foi executado sobre a fonte original.
