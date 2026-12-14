# LAB-003 — vinte microestudos

Catálogo e função pura `lab003State(id, frame)` em `12-visual-lab/infrastructure/V006/src/studies.ts`. Cada estudo dura 150 frames a 30 fps; o renderer `LAB003Gallery.tsx` mostra os vinte cartões em grade 5×4. `control` indica a comparação emparelhada ou a invariável técnica, não uma alegação de eficácia perceptual.

| ID | Técnica/contraste | Controle ou gate | Estado implementado |
|---|---|---|---|
| M01 | morph linear entre disco e quadrado arredondado | M02/M03: mesmos marcos e duração | Implementado |
| M02 | morph com smoothstep | M01: progresso linear | Implementado |
| M03 | mesmos marcos com envelope temporal quintic | M02: endpoint e duração iguais; aceleração terminal mais suave | Implementado |
| M04 | deslocamento cíclico dos marcos | Rejeitar ordem/IDs incompatíveis | Negativo validado |
| M05 | winding oposto | Rejeitar orientação incompatível | Negativo validado |
| M06 | quadrado arredondado até orientação de losango | mesmo centro/ID, rotação progressiva | Implementado |
| M07 | rotação rígida | mesmo objeto, rotação geométrica | Implementado |
| M08 | squash com escala inversa | determinante unitário, pivô fixo | Implementado |
| M09 | expansão de área intencional | M08: contração com área ideal preservada | Implementado |
| M10 | pose 2R | comprimento e limites articulados | Implementado |
| M11 | mover vértice sem rig | rejeitar quebra de comprimento/contato | Negativo validado |
| M12 | transição categórica em fases | IDs persistentes; sem interpolar o significado | Implementado |
| M13 | interpolar enum como número | rejeitar estado categórico intermediário | Negativo validado |
| M14 | máscara anel→disco em fases | transição explícita de máscara | Implementado |
| M15 | morph com contagem/topologia diferente | gate de topologia | Negativo validado |
| M16 | dois objetos em grupo | IDs distintos sob movimento compartilhado | Implementado |
| M17 | identidade atribuída por índice de array | rejeitar troca de ID visual | Negativo validado |
| M18 | ícone para glifo literal “a” | mantém ID e separa semântica do contorno | Implementado |
| M19 | crossfade de substituição | M01: mesmos endpoints/duração | Implementado |
| M20 | corte motivado | M01: endpoints iguais sem morph | Implementado |

M04, M05 e M15 também passam por objetos negativos efetivos do `validateMorphPair`; M11/M13/M17 são cartões de contraexemplo com diagnóstico explícito no estado, não bugs escondidos no renderer. M13 foi acrescentado ao conjunto negativo porque não interpolar categoria é um gate relevante. A grade de estado amostrada em ordem embaralhada valida determinismo em 20 × 150 estados; a revisão visual em movimento da grade ainda deve ser feita pelo Orquestrador na execução remota.
