# LAB-004 — estudos C01–C20

A galeria `V007Lab004Gallery` percorre cinco páginas de quatro cartões A/B. Contrastes em C10/C11/C19 usam apenas a tabela técnica sintética identificada na galeria. A galeria é um instrumento de comparação de marcas e movimento; não mede leitura, atenção ou preferência.

| ID | Estudo A × B | Intenção / negativa de integridade |
| --- | --- | --- |
| C01 | Um foco central × foco lateral | Prioridade composicional por luminância; brilho não é uma medida de compreensão. |
| C02 | Massa deslocada × balanço axial | Abrir espaço para a trajetória; balanço não representa dado. |
| C03 | Grade regular × uma célula desviada | Fazer uma exceção visível sem mudar as demais células. |
| C04 | Revelação síncrona × atraso por linha | A versão B recebe atraso escalonado em frames; não inverter a ordem. |
| C05 | Bézier × linha reta | Mesmo ponto inicial e final; comparar arco com segmento. |
| C06 | Grid jittered × amostras iid | A mantém endereço por célula; a variação permanece limitada e determinística. |
| C07 | Regiões Voronoi × geradores sem fronteira | Mostrar partição geométrica; fronteiras não são território factual. |
| C08 | Anéis × raios radiais | Duas leituras de expansão com mesma origem; raio não é escala medida. |
| C09 | Tesselação triangular × espelhamento | Unidade repetida contra reflexão; não presumir simetria onde ela não existe. |
| C10 | Barras × dot plot | Mesmos IDs, rótulos e valores sintéticos; baseline zero é conservado. |
| C11 | Um ponto por unidade × barra agregada | 18/32/24/40 pontos contra extensão; não arredondar nem omitir unidades. |
| C12 | Coordenadas fixas × layout de força pré-calculado | A topologia permanece; só o layout muda, sem física por frame. |
| C13 | BFS ordenado × rota alternativa estática | Os dois caminhos usam arestas existentes; a rota alternativa não é rotulada como ótima. |
| C14 | Segmento linear × fluxo RK2 | Mesmo início e fim; curva vem do campo curl limitado. |
| C15 | Onda viajante × estacionária | Fase espacial muda na viajante; nós permanecem nas mesmas posições na estacionária. |
| C16 | Uma oitava × quatro oitavas fBm | Mesmo seed/endereço, escala coerente e saída limitada; não se chama ruído medido. |
| C17 | Trilha analítica × sem trilha | Pontos anteriores são reavaliados por frame; sem framebuffer ou resto após corte. |
| C18 | Profundidades com parallax × planos fixos | Deslocamento de camada é pequeno; câmera principal continua fixa. |
| C19 | Morph progressivo × troca em corte | Valor e identidade persistem; morph rejeita topologia incompatível. |
| C20 | Repouso persistente × fade | Quietude conserva a composição; o corte não mantém oscilação ou trilha. |

Contrastes animados no preview: C04, C05, C13, C14, C15, C17, C18, C19 e C20. Os demais demonstram diferenças de composição/padrão/representação em estado estático dentro da página. A descrição e a negativa de cada estudo também são exportadas por `LAB004` em `src/studies.ts`.
