# Living Shot e storyboard — “O avesso também é paisagem”

**Intenção:** uma ave de papel abre uma íris numa parede dobrada. Uma representação invertida surge enquanto o espaço anterior permanece visível. A metáfora trata de fonte/representação e ponto de vista, sem afirmar fidelidade física, medição ou identidade material entre as duas paisagens.

**Visual DNA:** papel recortado em tons creme, argila e carvão; noite azul-esverdeada no interior da parede; pequenos acentos âmbar para a causa e o motivo partilhado. Diorama em três profundidades, contornos finos, sombra estática, câmera suave e sem shake. Tipografia Inter 4.1 em duas linhas completas; cortina e poeira são ambiente secundário. Não há imagem/vídeo externo, textura raster ou corte oculto.

## Plano contínuo — 600 frames

| Intervalo `[in,out)` | Foco e ação primária | Ações simultâneas / câmera |
|---|---|---|
| 0–90 | Estabelece ave, sala dobrada e íris fechada | Cortina oscila uma vez; poeira no corredor apagado; aproximação quase imperceptível |
| 90–180 | Ave inclina o corpo e estende a asa | Cortina amortece; tracking curto com espaço de chegada |
| 180–240 | Asa toca a lingueta; a íris começa a girar | Pupila acompanha a rotação; o frame 239 fecha o gesto, evento em 240 |
| 240–330 | Paisagem invertida se revela dentro da parede | Luz restrita ao retângulo projetado; poeira atravessa; a projeção só inicia após abertura |
| 330–420 | Fonte e projeção ficam simultâneas | Linha conecta âncoras correspondentes; pullback mantém a união de ROIs |
| 420–480 | “O AVESSO TAMBÉM / É PAISAGEM.” completa duas máscaras | Ave começa a recolher a asa; íris continua aberta; quadro abre margem tipográfica |
| 480–540 | Ave retorna ao repouso e a relação permanece | Cortina encerra a oscilação, poeira desacelera e câmera recua ao conjunto |
| 540–600 | Pausa motivada: gesto, abertura, relação e frase coexistem | Todos os canais de imagem ficam estáticos; evento de fim em 600 fora do intervalo renderizado |

Ação primária (gesto→abertura→revelação), secundárias (mecanismo e retorno da ave) e ambiente (cortina/poeira) são simultâneos em trechos, mas mudam de estado e ênfase; não são apenas camadas com rótulos. A causa é expressa pela ordem entre contato, abertura e visibilidade. Fonte e projeção usam IDs distintos e motivo visual comum.

## Foco e concorrência

Oito intervalos são declarados; seis handoffs alteram o alvo planejado. No beat relacional a união da ROI inclui fonte e projeção; os dois retângulos projetados permanecem dentro do safe rect nos samples de batida. Isto valida a cobertura geométrica da câmera, não prova que uma audiência percebeu o vínculo.

Variantes renderizadas têm os mesmos eventos/duração:

- **V0 — principal:** câmera motivada, cortina e poeira.
- **V1 — rival de câmera:** câmera fixa, ambiente intacto. A composição muda de escala/recorte; portanto, não isola somente o movimento de câmera.
- **V2 — concorrência reduzida:** câmera motivada, sem poeira/cortina. Também muda textura/massa visual; é controle estrutural, não comparação perceptual isolada.

Rivais narrativos considerados: diagrama fixo fonte→abertura→projeção (ALT-A) e poema de alinhamento/dobra tipográfica (ALT-B). Ambos estão documentados, nenhum foi implementado ou testado. As fontes de arte e storyboard pré-registradas: `12-visual-lab/infrastructure/V008/design/art-direction.json` e `storyboard.json`.
