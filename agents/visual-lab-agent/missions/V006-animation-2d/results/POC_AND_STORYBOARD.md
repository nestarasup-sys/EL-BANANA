# PoC autoral e storyboard

**Título de trabalho:** *A semente encontra seu lugar.* **Mensagem:** “Cuidado também é saber soltar.” **Visual DNA:** mão-máquina assimétrica verde-petróleo, uma semente dourada de identidade persistente, origem baixa à esquerda, nicho alto à direita, órbita editorial discreta e vazio escuro amplo. SVG procedural, code-only, sem imagens externas e sem áudio. Direção visual: `infrastructure/V006/design/art-direction.json`; estrutura completa por frame: `design/storyboard.json`.

## Plano único S01 — 540 frames / 18 segundos

Plano vivo contínuo de 18 s, dominante em animação 2D, maior que o mínimo de 8 s. O foco muda internamente sem corte: cue do sensor, alcance, contato, transporte, apoio, soltura e repouso.

| Frames (semiaberto) | Duração | Propósito e gesto |
|---|---:|---|
| 0–89 | 90 f / 3 s | Sensor varre primeiro em f0–29, espera 30 frames, a mão antecipa em f60–74 e segura a pose até f89. A semente permanece apoiada e sem reação. |
| 90–179 | 90 f / 3 s | Aproximação e alinhamento; contato numérico válido no f149; pinça fecha e a posse passa de `source-world` para `wrist` em f150. |
| 180–299 | 120 f / 4 s | Arco alto e transporte, com comprimentos e ramo 2R preservados. |
| 300–389 | 90 f / 3 s | Apoio em f330, soltura, morph f330–359, halo de confirmação f360–389; a pinça recua. |
| 390–539 | 150 f / 5 s | Sensor se recolhe em f390–419; repouso plenamente constante f420–539 (120 f / 4 s). |

As durações totalizam 540 frames; não há overlap entre planos. O evento de release preserva o centro mundo: pulso fecha a transferência em f329 e a semente já está apoiada no destino em f330. O destino fica neutro antes do suporte. A câmera faz um pan/zoom discreto só em V0/V2, retornando antes do repouso; fundo permanece estático e cria o cue de parallax.

## Variantes equivalentes

Todas são 640×360, 30 fps e 540 frames. V0 é o caminho principal. V1 interpola FK entre poses-chave compartilhadas, sem solver IK a cada frame; os endpoints usam o mesmo rig analítico, portanto não é controle totalmente independente e isso é confound documentado. V2 baixa o waypoint superior em 22 px; V3 fixa a câmera e mantém os alvos IK de V0. Comparações não têm ranking causal sem revisão controlada.
