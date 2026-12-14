# Biblioteca de motion graphics generativo

## Contrato

Cada estado da composição é função pura de frame e variante. `keyedRandom(seed,id,index,channel)` fornece valores endereçáveis; IDs, ordem de pintura, seed e escala semântica permanecem estáveis. Não há estado temporal oculto, relógio, `Math.random`, CSS animation ou dependência de ordem de avaliação. As funções rejeitam parâmetros não finitos, IDs vazios, limites inválidos, topologias incompatíveis e contagens acima dos caps.

## Módulos

| Módulo | Função experimental |
| --- | --- |
| `rng.ts`, `geometry.ts` | PRNG 32-bit keyed, clamp, lerp, smoothstep, segmentos Bézier cúbicos, bounds. |
| `patterns.ts`, `noise.ts` | Grid, jitter limitado a 45% da célula, Poisson com distância mínima/cap, Voronoi recortado, tesselação triangular, roseta aberta, onda viajante e ruído coerente/fBm de até oito oitavas. |
| `particles.ts`, `fields.ts` | Emissor limitado, vida semiaberta `[birth,birth+lifetime)`, trilha derivada de amostras analíticas e campos radial/vortex/curl em px/frame; RK2 limita passos, `dt` e velocidade. |
| `network.ts` | Grafo de IDs/arestas fixos, BFS com vizinhos ordenados, Dijkstra com peso positivo ou distância geométrica, layout circular e layout de força pré-calculado limitado. |
| `data.ts`, `morph.ts` | Barras a partir do zero que preservam ID/rótulo/valor/ordem; morph só entre shapes com identidade e quantidade de pontos compatíveis. |
| `b03-fields.ts`, `b03-data.ts` | Funções aditivas isoladas sobre a fixture histórica: movimento original por módulo, campo complementar, onda e barras com dados preservados. |
| `scene.ts`, `Film.tsx`, `LAB004Gallery.tsx` | Um plano vivo com eventos simultâneos, mudança de alvo de foco explicitada e três variantes; galeria autoral C01–C20. |

## Unidades, dados e limites

Vetores de campo são pixels por frame; o integrador usa passo expresso em frames. `createParticles` aceita no máximo 256 pontos (o filme declara cap 48), `poissonDisk` limita a saída a 4.096 e a grade de buckets a 1.000.000 células, grades e tesselações limitam-se a 50.000 células, grafo a 512 nós/2.048 arestas e layout de força a 128 nós/200 iterações. Esses são controles de segurança/cardinalidade, não benchmarks.

Os pontos decorativos não pertencem à topologia do grafo. A única tabela da galeria usa os valores sintéticos A=18, B=32, C=24, D=40; rótulo, ID, ordem e valor persistem entre representações. A composição não usa visualização de dados factuais.

## Extensão B03

A fixture em `12-visual-lab/infrastructure/V001/fixtures/` permanece inalterada. Os testes verificam comprimentos 100/1.000/5.000 e o prefixo comum de 100 posições, movimento modular, senoide e valores da tabela. `b03FieldOffset` é um offset experimental à parte: não modifica nem substitui `b03BasePosition`. A extensão não se confunde com a cena principal.

## Repertório de controles G01–G18

**Implementados/testados:** G01 keyed PRNG; G02 negativas de seed/ID, IDs duplicados e ordem; G03 cap/vida semiaberta; G05 limites e RK2; G06 padrões e jitter; G07 Poisson; G08 unidade/fase da onda; G09 fBm limitado; G10 caminho de menor custo ponderado; G11 topologia fixa/BFS; G12 barras/semântica; G13 trilha analítica; G14 replay direto, inverso, embaralhado e cross-process; G15 ordem e IDs de camada fixos; G16 compatibilidade de morph; G17 bounds/repouso/variantes; G18 saída fail-closed.

**G04 deliberadamente limitado:** os caps e a cardinalidade são validados; os cenários 100/1.000/5.000 da fixture não foram usados como benchmark. **G08 limite:** há fórmula temporal determinística, período positivo e teste de entradas inválidas; não há detector automático de aliasing/Nyquist. O hash de pixels do H.264 é evidência de decode e diagnóstico de compressão, não um score perceptual.
