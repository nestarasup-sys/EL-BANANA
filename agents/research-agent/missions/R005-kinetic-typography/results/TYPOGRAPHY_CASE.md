# KT-R005-01 — Da observação à ação
Proposed/not_rendered; manifesto irmão TYPOGRAPHY_CASE.json, não schema aprovado. Um plano híbrido 15s/450f/30fps, 1920×1080, seed709, câmera fixa, sem áudio. Texto editorial dominante à esquerda, diagrama de três nós à direita (world). Mensagem autoral: a informação orienta a decisão e a ação ganha direção. Não é modelo empírico de tomada de decisão. Três famílias: tipografia, animação 2D do sinal persistente, motion graphics da rota e sublinha. 
Inter 4.1 candidata OFL-1.1; binário, hash, glyph IDs, extents e licença do pacote real pendentes. Não renderizar até gate. Fundo #14212b, texto #f7f4e9 e acento #f4d35e. Grid em duas zonas, texto ancorado baseline, quebras explícitas; envelopes planejados não medidas de fonte. Texto não recebe câmera. Diagrama abstrato sem valor quantitativo, objeto token o-token preservado. 
## Beats
| Beat | Frames locais | s | Foco | Intenção |
|---|---|---|---|---|
| b01 | [0,90) | 0–3 | Observação como ponto de partida | title |
| b02 | [90,180) | 3–6 | A observação percorre uma relação | token |
| b03 | [180,270) | 6–9 | Explicitar a relação informação→decisão | explanation |
| b04 | [270,330) | 9–11 | Decisão se converte em direção | token |
| b05 | [330,450) | 11–15 | Concluir com ação orientada | summary |
90+90+90+60+120=450. F=shot.start+f; terminal 450 não frame. B1 title reveal com sublinha começando f15 (concorrência subordinada; se competir atrasar). B2 token move, título permanece. B3 token parado no nó, explicação aparece; B4 token vai ao destino; B5 síntese e repouso [360,450) = 3s. Sem reset/corte. 
## Texto, layout e camadas
| Layer | Texto literal | Baseline inicial | Tamanho candidato | Lifetime | Envelope de tinta planejado |
|---|---|---|---:|---|---|
| title | OBSERVAÇÃO | 160,260 | 104px | [0,450) | 128,112,1010,174 |
| explanation | A informação orienta a decisão. | 160,440 | 60px | [180,450) | 128,348,1010,190 |
| summary | AÇÃO COM DIREÇÃO. | 160,850 | 76px | [330,450) | 128,710,1050,174 |
Explicação em duas linhas fixas “A informação orienta” / “a decisão.”, linha 2 baseline y515 (75px de entrelinha). Texto inteiro é string canônica NFC; quebras layout não modificam semântica. Bbox real incluindo acentos, overhang e ascender/descender deve caber nos envelopes; se não, replanejar tamanho/colunas antes de animar, não squeeze. Graphics safe candidata [96,54]..[1824,1026]. Envelopes x≤1178; token x≥1260-25=1235; rota/nós min x1212; nenhuma sobreposição planejada entre zonas. Sublinha y300..308 fica abaixo do envelope title (até286), folga planejada 14px; verificar tinta real. Fundo e HUD screen, world identity camera. 9 layers (8 visuais + cam), 6 objetos persistentes; underline não semântico. 
## Eventos e ações
| Evento | f | Dependência | 
|---|---:|---|
| e-open | 0 | — |
| e-cue | 15 | e-open+15 |
| e-title-complete | 30 | e-open+30 |
| e-travel | 90 | e-title-complete+60 |
| e-observed | 180 | e-travel+90 |
| e-explanation-complete | 210 | e-observed+30 |
| e-decision | 270 | e-explanation-complete+60 |
| e-arrive | 330 | e-decision+60 |
| e-summary-complete | 360 | e-arrive+30 |
| Ação | Canal | Intervalo | From→To | Trigger |
|---|---|---|---|---|
| a-title | title.reveal | [0,30) | 0→1 | e-open |
| a-line | underline.progress | [15,60) | 0→1 | e-cue |
| a-token-in | token.position | [90,180) | [1260,540]→[1460,540] | e-travel |
| a-explain | explanation.reveal | [180,210) | 0→1 | e-observed |
| a-token-out | token.position | [270,330) | [1460,540]→[1660,540] | e-decision |
| a-summary | summary.reveal | [330,360) | 0→1 | e-arrive |
Smoothstep E=3u²−2u³, u=(f-a)/(b-a-1), endpoint visível f=b−1, evento de conclusão f=b; hold explícito. Mask reveal width=w*E, clip bounds local screen, texto inteiro shaped antes; parcial não conta leitura. No f14 u=14/29, E≈.474, width≈479px (w1010); f29 width1010, e-title-complete f30. Eventos de conclusão são fronteiras nominais do V0/V2, V1 já apresenta texto completo desde cue. Token f134 u=44/89, x≈1358.31, f179/180 x1460; f299 u=29/59, x≈1557.46; f329/330 x1660. Câmera identidade, nenhuma segunda projeção. 
## Janelas candidatas
| Variante | título | explicação | síntese | Soma conservadora em foco |
|---|---|---|---|---:|
| V0 | [30,90) 2s | [210,270) 2s | [360,450) 3s | 7s |
| V1 | [0,90) 3s | [180,270) 3s | [330,450) 4s | 10s |
| V2 | [30,90) 2s | [210,270) 2s | [360,450) 3s | 7s |
V0 clip integral após endpoint; V1 controle tipográfico estático (texto integral desde cue, mesma animação não-textual, mesma ordem de eventos nominais; não vídeo totalmente estático); V2 fade de run inteiro, clip totalmente aberto, alpha chega a 1 nos mesmos endpoints. V1 tem exposição integral maior (confound deliberado); comparação com V0/V2 restringindo janela a mesmos intervalos é controle adicional. V2 altera contraste durante entrada, não implica legibilidade equivalente. Todas 450f, mesmas strings, layout, objetos e eventos, mesmas três famílias e pausa. Texto permanece visível após seu beat, mas não contar automaticamente leitura em foco. Critério planned = full reveal, alpha1, layout estável, foco, unoccluded, contraste adequado; somente primeiros dois e intervalo/foco verificados numericamente. Não alegar que o espectador leu.
## Microcasos complementares
AÇÃO NFC U+0041 U+00C7 U+00C3 U+004F; NFD U+0041 U+0043 U+0327 U+0041 U+0303 U+004F. CIÊNCIA/VOCÊ e palavras com marcas equivalentes após NFC. “oficina” contém sequência fi; ligadura possível conforme fonte/feature, não declarar glyph ID. Shape palavra toda e agrupar spans ligados; nunca separar marca. “R$ 1.234,56” e “25 %” preservam valor e unidade; locale pt-BR e nonbreaking spaces conforme estilo. Teste path: B02 curva cúbica, parametrizar por comprimento de arco, preservar grupos e orientar tangente; se comprimento insuficiente fallback texto reto. Fonte variável Inter wght 400→700 em estudo separado, confirmar fvar e advances, não forçar wdth se ausente. Negativos: cortar Ç/til, dividir fi, clip menor que ink, janela antes reveal final, fallback oculto. Nenhum negativo renderizado.
## Verificações de dados
JavaScript: IDs, cobertura beats, lifetime focal, DAG/offset, writer/intervalos/trigger, continuidade from/to, predicados e reveal/alpha em todos frames das janelas nas três variantes, pausa e envelopes planejados dentro da graphics safe. NFC/NFD round trips de 9 strings, não teste de shaping. JSON recuperado do commit 4ada891b2ea3e8d262c52a34e28d1b36d71972ec e revalidado, junto ao status, CSVs e referências. V0/V1/V2 respectivamente 6/3/6 ações e 210/300/210 frames de janelas focais planejadas. Todas as verificações documentais executadas passaram. Não houve teste de glyph shaping ou schema oficial. Frames críticos 0, 14, 15, 29, 30, 59, 60, 89, 90, 134, 179, 180, 209, 210, 269, 270, 299, 329, 330, 359, 360, 449. Nenhum renderer, fonte, medição visual ou usuário.
