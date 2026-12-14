# Biblioteca de rig e geometria

Código em `12-visual-lab/infrastructure/V006/src/geometry.ts` e `scene.ts`; apresentação SVG em `Film.tsx`. A separação é deliberada: funções puras recebem frame/seed e devolvem estado; React desenha esse estado, sem relógio, `Math.random` ou animação temporal CSS.

## Espaço e hierarquia

- Coordenadas 2D com eixo Y para baixo; ângulos em radianos, sentido horário aparente positivo. O rig raiz aceita rotação e escala uniforme positiva.
- `evaluateRigHierarchy` compõe transformações pai/filho sem depender da ordem de declaração e rejeita ID vazio/duplicado, pai ausente e ciclo.
- `forwardKinematics` articula dois segmentos pelo eixo local +X. `solveIK2R` calcula os dois ângulos pelo cosseno, preserva o ramo de dobra escolhido, mede o resíduo e testa limites e singularidade.
- Resultado é `solved`, `unreachable` ou `invalid-constraints`; limites nunca são silenciosamente clampados. Um alvo inalcançável não vira contato.
- V1 interpola poses articulares FK entre poses-chave compartilhadas e declaradas; o solver inverso não roda a cada frame nessa variante. Os limites continuam testados por frame.

## Movimento, objetos e deformação

- `smoothstepFrame` usa intervalo semiaberto de frames. Curvas cúbicas têm comprimento aproximado e amostragem por comprimento de arco; o filme usa waypoints com easing e holds explícitos.
- `attachmentToWorld` / `reparentPreservingWorld` transferem uma âncora entre pais preservando posição e orientação. O filme tem um dono por frame: `source-world` até f149, `wrist` de f150 a f329, `destination-world` a partir de f330.
- `circleSupportContact` reporta separadamente centro dentro da plataforma, sobreposição da borda, gap vertical e contato válido. `contactReport` usa a base da semente e o erro da âncora de pinça. Isso é um proxy 2D, sem colisão de polígonos ou corpos rígidos.
- O gate de morph exige ID, contorno fechado, winding, quantidade e ordem de marcos iguais; rejeita winding invertido, deslocamento cíclico de marcos e topologia diferente. O morph da história usa oito IDs estáveis.
- `squashAroundPivot` preserva produto ideal de escala e deixa o pivô imóvel; a semente da história muda para contorno mais redondo após o release, sem deformar ossos rígidos.
- `stableUnit(seed,id)` produz valores repetíveis para partículas. A composição não amostra relógio nem entropia do processo.

## Parâmetros do plano autoral

`SCENE_RIG`: ombro `(240,166)`, comprimentos 74/61, ramo +1, limites declarados em `scene.ts`, tolerância residual `1e-6`, `minAbsSin=0.05`. A paleta, câmera e invariantes visuais estão em `design/art-direction.json`; a lista de poses/eventos e variantes está em `design/storyboard.json`.

R006 é referência documental analítica, não validação de render. O B01-JOINTS mede comprimentos a partir dos joints originais do fixture, escolhe ramo −1 e vive em `b01-joints.ts`; não modifica `V001/fixtures/B01.json`.
