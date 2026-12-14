# Caso autoral — A pausa no compasso da chuva

**Manifesto:** [AESTHETIC_CASE.json](AESTHETIC_CASE.json) · **Estado:** conceitual, não renderizado.

## Briefing e proposições

Peça fictícia de 30 segundos sobre chuva, escoamento urbano, um pátio permeável e o limite de uma intervenção local. A metáfora visual é a chuva como partitura: a inclinação do terreno conduz o compasso da água; a intervenção introduz uma pausa parcial, não um final milagroso. O caso não faz afirmações hidrológicas nem atribui capacidade numérica ao pátio.

- **P1:** chuva intensa cai sobre telhados e pavimento impermeável.
- **P2:** o escoamento desce em direção a uma travessia escolar, onde existe risco de acúmulo.
- **P3:** um pátio permeável intercepta parte do escoamento.
- **P4:** a água armazenada sai mais lentamente em direção ao córrego, enquanto o fluxo residual continua.
- **P5:** a intervenção pode amortecer parte do fluxo, mas não garante ausência de alagamento em todas as tempestades.

As três direções têm exatamente 900 frames a 30 FPS e representam P1–P5. IDs de entidades e modalidade das afirmações são invariantes. Nenhuma direção introduz estatística ou causalidade adicional.

## Direção principal — Partitura topográfica

Um Living Shot contínuo de 900 frames acompanha uma única linha de bacia, vista de cima e depois em oblíquo. Formas vetoriais, contornos e fundo escuro lembram uma carta topográfica impressa; gotas e pontos de infiltração são desenhados em 2D. Verbos cinéticos aparecem junto ao evento correspondente. Motion graphics traçam o canal e um halo discreto transfere o foco.

| Frames | Ação primária | Atividade secundária e handoff | Repouso/câmera |
|---|---|---|---|
| 0–90 | Pulsos de chuva sobre telhado | Pavimento rígido emerge | Plano amplo inicia avanço lento |
| 90–180 | Escoamento encontra a calha descendente | Marca da travessia aparece à frente | Câmera acompanha a linha |
| 180–300 | Água chega à travessia | Marcador de acúmulo indica risco, não certeza | Aproximação oblíqua |
| 300–420 | Pátio intercepta parte do fluxo | Ramo residual continua; janela de texto 336–390 | Pan contínuo, sem corte |
| 420–540 | Pontos de infiltração chegam à cisterna | Fluxo residual segue ao córrego | A linha da bacia conduz o olhar |
| 540–660 | Saída da cisterna pulsa mais espaçada | Fluxo residual mantém ritmo mais rápido | Aproximação da comparação de canais |
| 660–780 | Colchete delimita o ramo amortecido | Caminho de extravasamento fica fora | Recuo revela limite da intervenção |
| 780–900 | Legenda explicita o limite | As duas vazões continuam sem novo evento | Plano geral estável; repouso motivado |

O repouso final mantém a ressalva visível enquanto os dois caminhos de água seguem ativos. A continuidade de identidade é modelada por IDs e coordenadas de mundo canônicas; a câmera só transforma a coordenada uma vez.

## Variantes de estrutura

### B — Relevo de papel recortado

Três planos (0–180, 180–540 e 540–900) usam placas topográficas empilhadas, recortes e cutaways. Os cortes separam estabelecimento, relação entre travessia e pátio, e comparação entre liberação e limite. A materialidade de papel torna visível a seção da cisterna. IDs e ordem causal atravessam os cortes; as placas mudam, a identidade dos fluxos permanece.

### C — Livro-caixa do fluxo

Um Living Shot de 900 frames, câmera frontal fixa, transforma a tela em uma tabela editorial. Linhas são relações, não valores: ramificam quando o pátio recebe parte da água; ocupam linhas paralelas para mostrar a saída lenta e o fluxo residual. Altura de linha, colchetes e halos fazem o foco avançar sem movimento de câmera. As células não representam quantidades medidas.

As variantes alteram arquitetura de representação, câmera, materialidade e hierarquia; não são apenas trocas de paleta. Os três arranjos mantêm as mesmas proposições e duração. A comparação serve para testar contratos estruturais, não para inferir qual estilo alguém prefere.

## Fichas consultadas

O manifesto referencia **TST-001, 007, 009, 014, 015, 017, 021, 022, 023, 028 e 029** da Taste Library. Elas orientam papéis semânticos de cor, acento, motion verbs, pausa, hierarquia temporal do texto, câmera motivada, coordenadas de mundo/tela e expressão da incerteza. São heurísticas autorais condicionais, não resultados empíricos nem atributos presumidos do gosto do proprietário.

## Patches e reteste analítico

**PATCH-01 — janela de leitura, frames 336–390.** Antes, chuva, legenda, sweep decorativo e glifo de acento começam simultaneamente no frame 354 (4 onsets). Depois, chuva e legenda começam no frame 354 (2); sweep mantém seu ID, mas fica parado na pose anterior durante a janela; acento começa no frame 402. P1–P5, IDs, janela textual e 900 frames permanecem iguais. O reteste conta 4→2 no frame 354. Essa contagem descreve eventos do manifesto, não atenção ou legibilidade observadas.

**PATCH-02 — continuidade da câmera.** Modelo declarado: `screenX = worldX - cameraTranslationX`. Antes, o objeto aparece em 0,54 (`worldX=0,62`, `cameraX=0,08`) e, após um reparenting que aplica o deslocamento outra vez, aparece em 0,46 (`worldX=0,54`, `cameraX=0,08`): salto de 0,08. Depois, o mesmo objeto mantém `worldX=0,62` nos dois lados do limite e a câmera é aplicada uma vez: 0,54 → 0,54, salto 0,00. Identidade, estado, proposições e duração são preservados. É uma conta, não uma revisão de pixels.

## Crítica documental e limites

O manifesto contém o mapa de foco, ações simultâneas, câmera, famílias visuais, beats, shots e testemunhos de cada proposição. O modelo permite verificar presença dos elementos, cobertura, continuidade de IDs, limites da metáfora e contagem de eventos. Não permite concluir que a câmera guia o olhar, que a tipografia é legível, que o movimento está confortável ou que a metáfora é original para espectadores.

Riscos previstos: a metáfora musical pode sugerir regularidade excessiva na chuva; pulsos mais espaçados não devem ser confundidos com vazão medida; o colchete não deve sugerir contenção total; o desenho da travessia não pode transformar risco em alagamento certo. A validação dessas hipóteses exigiria preview e revisão contextual em etapa autorizada.
