# LAB-001 — 20 variações e controles

Cada estado tem 120 frames/30 fps e acesso determinístico por frame. Entrada primária `AÇÃO`, tamanho nominal 54 px para run único ou 47 px para palavras. T05/T06 usam grupos seguros. Parâmetros são hipóteses do experimento, não recomendações universais; ver o [protocolo LAB-001 R005](../../../../research-agent/missions/R005-kinetic-typography/results/QA_AND_LAB_PROTOCOLS.md). T01 é o controle sempre visível; `T01-M` é um controle adicional pareado com texto visível apenas em [74,120), igualando a janela completa de T04/T07.

| ID | Técnica e hipótese | Parâmetro / controle | Estado verificável |
|---|---|---|---|
| T01 | Palavra estática; baseline de leitura. | AÇÃO desde f0; sem movimento. | Implementada. |
| T02 | Translate linear. | 180 px em [15,75), comparar com T03. | Implementada. |
| T03 | Translate smoothstep. | Mesmos 180 px e janela de T02; easing muda. | Implementada. |
| T04 | Reveal ease-out de run íntegro. | Clip fixo em [15,75); comparar T01/T01-M e T07. | Implementada; bounds reais pendentes. |
| T05 | Stagger por grafema seguro. | Grupos EGC, offsets 0/4/8/12f, tudo aberto até f74. | Implementada; sem alegação de glyph mapping. |
| T06 | Stagger semântico por palavra. | `AÇÃO E CIÊNCIA`, palavras/espaços preservados, inícios 15/23/31. | Implementada. |
| T07 | Opacity monotônica. | 0→1 em [15,75), depois hold. | Implementada; contraste composto desconhecido. |
| T08 | Sublinha antecipatória. | Sublinha [0,15), reveal [15,75). | Implementada. |
| T09 | Escala no pivô da baseline. | .8→1 em [15,75), run intacto. | Implementada; crop visual desconhecido. |
| T10 | Sublinha depois da ação tipográfica. | Reveal [15,75), traço [75,90). | Implementada. |
| T11 | Caminho linear. | Run rígido e upright, 180 px ao longo de 60f. | Implementada. |
| T12 | Caminho curvo. | Curva escalada para comprimento de arco 180 px; comparar T11. | Implementada; teste geométrico passa. |
| T13 | Squash sutil e reversível. | Pico .12, retorna a 1 antes do repouso. | Implementada em estado. |
| T14 | Squash contrastante. | Pico .30 para expor risco de legibilidade. | Implementada; não avaliada visualmente. |
| T15 | Variação `wght`. | Usa intervalo de eixo fornecido por manifesto inspecionado. | Guardada; sem SHA/fvar real não anima. |
| T16 | Variação `wdth`. | Sem simular eixo com `scaleX`. | Guardada/N/A até inspeção e adapter de eixo. |
| T17 | Máscara de run com diacríticos. | AÇÃO inteira; Ç/Ã não são nós separados. | Implementada estruturalmente; ink coverage pendente. |
| T18 | Validação negativa de divisão de sequência. | Fixture `fi` dividida; deve ser rejeitada e não renderizada. | Implementada como negative-validator. |
| T19 | Pose decorativa semeada. | Seed 709 e identity T19; offsets não mudam com a ordem de frames. | Implementada. |
| T20 | Snap intencional seguido de hold. | Visibilidade troca em f45 e fica estável. | Implementada; sem flash intermitente. |

`LAB001Gallery.tsx` organiza 20 estados simultâneos; `LAB001Study.tsx` permite renderizar uma variação por `studyId`. `LAB001MatchedControl.tsx` implementa T01-M. Os testes cobrem todos os estados/120f, seed, ordem arbitrária, negativos de marca combinante/ligadura de origem e comprimento T11/T12. O storyboard também inclui abertura, virada, plano vivo e cartela. Nenhuma variação foi renderizada ou submetida a crítica visual; status visual de todas é **unknown**.

O contrato R005 chama por uma segunda rodada com CIÊNCIA/VOCÊ. A extensão B02 cobre essas strings e seus acentos, com testes de integridade, porém não substitui uma segunda rodada LAB-001 individual em fonte real. A cobertura de cmap, shaping OpenType, notdef, ink bounds e contraste continua desconhecida até a fonte autorizada e o render.
