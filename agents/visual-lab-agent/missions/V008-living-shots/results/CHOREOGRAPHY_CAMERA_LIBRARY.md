# Biblioteca experimental de câmera e coreografia

Código em `12-visual-lab/infrastructure/V008/src/core.ts`, `scene.ts` e `studies.ts`. A API é pura por frame; os controles não mantêm estado oculto nem usam relógio ou aleatoriedade não semeada.

## Primitivas

| Área | Implementação e limite declarado |
|---|---|
| Tempo e ações | Intervalos semiabertos `[a,b)`, progresso fecha em `b−1`; eventos em `b` são distintos. DAG rejeita ciclo, causa ausente e dependência futura. |
| Escrita de propriedades | Canais e modos `replace/add/multiply`; escritores `replace` sobrepostos no mesmo canal são rejeitados. Handoff em limites adjacentes é válido. |
| Espaço e câmera | Matriz 2D world→screen, inversa singularidade-verificada, pan/zoom/rotação, projeção de ponto/ROI e round-trip. Parallax é limitado a profundidade `[0,1.3]`. |
| Quadro | HUD mantém identidade em screen-space; safe rect explícito `x=24,y=18,w=592,h=324`. ROIs em beat de relação são a união dos dois alvos, verificada no quadro projetado. |
| Foco | Plano por intervalos com alvos simples ou relacionais. São alvos narrativos planejados com ROIs geométricas; não são gaze tracking nem medição de atenção humana. |
| Hierarquia | Transformação rígida de attachment e reparent que preserva posição/rotação mundial. IK 2R explicita ramo, alcance e limites; geometria de contato usa ponto/segmento e polígonos. |
| Estado e repouso | Seed determinística, partícula com nascimento e lifetime semiabertos, emitter com retorno precoce para taxa zero e teto de saída. O hold verifica estado visual completo por frame, não um booleano `rest`. |
| Contrato | Validação conjunta de duração, IDs, DAG, escritores, faixa de foco, eventos, alvos e invariantes de estado. Entradas não finitas, ranges e matrizes inválidos são recusados. |

## Entidades e ordenação

IDs persistentes são mantidos para a ave, íris, fonte e projeção. Fonte e projeção têm `objectId` distintos e compartilham `motifId`; a associação narrativa não os colapsa em uma identidade física. A asa alcança o ponto geométrico da lingueta: a pose IK, a transformação consumida pelo SVG e o latch são comparados em todos os frames de contato visível `[180,241)` com erro inferior a `1e−8`. A íris só começa a abrir no frame 240 e a projeção não aparece antes desse evento.

O transform da asa é aplicado em torno do pivô antes da comparação do latch. O teste reproduz explicitamente a ordem de transform que o renderer usa, prevenindo contato num espaço e desenho noutro. A matriz da câmera transforma posições world uma vez; HUD e composição tipográfica não são reprojetados.

## Limites

Isto é uma biblioteca de PoC 2D, não um editor de timeline ou engine. `writer` descreve posse de canal, mas modos aditivos/multiplicativos não compõem uma stack geral de curvas. O IK é um solver planar de dois ossos, sem colisão global ou dinâmica física. `focusRoi` mede encaixe geométrico, não saliência ou leitura de espectadores. Campos de concorrência descrevem estado visual selecionado, não um benchmark de performance.
