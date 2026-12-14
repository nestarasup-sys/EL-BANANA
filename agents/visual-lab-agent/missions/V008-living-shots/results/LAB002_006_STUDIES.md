# Estudos LAB-002 e LAB-006

Status separado por nível: **implementado** significa que há estado/caso executável; **testado** indica teste automatizado; **renderizado** indica que aparece no MP4 de galeria. Um quadro de estudo não equivale a avaliar espectadores.

## LAB-002 — câmera virtual

`CAMERA_STUDIES` e `cameraStudyState()` implementam C01–C20 com amostragem de pose/matriz por frame, controle e confound descritos. Todos os 20 casos passam amostras em início/meio/fim e matriz finita; os 20 aparecem em `v008-camera-gallery.mp4` (20 células, 600 frames a 30 fps). C18 é um **rival descontínuo** rotulado como corte em F90, não parte do Living Shot. C20 é um drift negativo leve; não há inferência de desconforto.

| Casos | Conteúdo |
|---|---|
| C01–C06 | ampla/detalhe fixa, pan horizontal em duas amplitudes, vertical e diagonal |
| C07–C09 | zoom-in leve/maior e retorno de escala |
| C10–C12 | tracking centrado, lead à esquerda e atraso analítico fixo |
| C13–C17 | hold, rotação pequena, parallax de 2/3 planos e pan+zoom |
| C18–C20 | rival com corte declarado, máscara fixa rival de câmera e drift negativo |

As células compartilham o diorama sintético para comparação controlada. Tracking/safe-area aqui são provas geométricas; não têm fundo artístico próprio por caso.

## LAB-006 — coreografia

Os 13 casos C0–C12 são controles/probes de estado e integram `v008-choreo-gallery.mp4`. Os 16 K têm avaliadores analíticos executáveis e teste automatizado. A galeria seleciona C0–C12, K02 (ramos IK), K10 (attachment/gap) e K16 (ordem de seek/cache), sem alegar render separado dos outros diagnósticos.

| Grupo | Verificação |
|---|---|
| C0–C4 | composição estática; onsets concorrentes; DAG/foco relacional; câmera removida sem deslocar o caminho world; ambiente removido preservando o resultado |
| C5–C9 | pares de follow-through; amortecimento e hold; controle negativo com pausa removida; progressão monotônica; partículas seedadas e limitadas |
| C10–C12 | continuidade de identity; alturas `[20,40,30]×5`; reação não anterior à causa |
| K01–K06 | pose FK, ramos IK, alcance externo/interno e limites |
| K07–K10 | ramo em alvo móvel, handoff FK→IK, âncora world do pé e reparent sem gap |
| K11–K16 | predicado de suporte antes do release, desvio de obstáculo, pesos normalizados, cúspide/caminho nulo, oclusão por máscara e ordem de seek/cache |

K03–K06 e K11/K12/K14/K15 são negativos: a condição inválida é identificada/rejeitada, não apresentada como movimento aceitável. Os casos numéricos são fixtures analíticas pequenas, não personagens ou simulações dinâmicas completas. C7 é um contrafactual sem pausa (`restMotion>0`); o repouso real do filme é validado separadamente, frame a frame.
