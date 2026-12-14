export type StudyId = `C${string}`;
export type Study = Readonly<{ id: StudyId; title: string; contrast: string; intention: string; negative: string; layer: 'composition' | 'pattern' | 'network' | 'data' | 'field' | 'time' }>;

/** C01–C20 are paired visual studies; comparisons name the change and its cost. */
export const LAB004: readonly Study[] = [
  { id: 'C01', title: 'Centro isolado', contrast: 'um foco central × foco dividido', intention: 'um único contraste de luminância deixa um nó prioritário.', negative: 'não tratar o ponto mais claro como medida de compreensão.', layer: 'composition' },
  { id: 'C02', title: 'Assimetria de massa', contrast: 'massa à esquerda × equilíbrio axial', intention: 'peso deslocado abre espaço para a trajetória.', negative: 'não usar balanço visual como valor numérico.', layer: 'composition' },
  { id: 'C03', title: 'Exceção na grade', contrast: 'grade regular × uma célula desviada', intention: 'um ponto fora da cadência interrompe a repetição.', negative: 'não introduzir ruído independente nos demais pontos.', layer: 'pattern' },
  { id: 'C04', title: 'Ritmo escalonado', contrast: 'revelação em uníssono × atraso por linha', intention: 'atrasos preservam a direção e criam um pulso secundário.', negative: 'não permitir atraso que inverta a ordem.', layer: 'time' },
  { id: 'C05', title: 'Arco contra reta', contrast: 'trajetória Bézier × segmento direto', intention: 'o arco contorna o núcleo mantendo início e chegada.', negative: 'não mudar endpoints entre os controles.', layer: 'time' },
  { id: 'C06', title: 'Jitter com memória', contrast: 'desvio dentro da célula × amostras iid', intention: 'o grid jittered preserva o endereço de cada célula.', negative: 'não exceder 45% do espaçamento e cruzar células.', layer: 'pattern' },
  { id: 'C07', title: 'Territórios Voronoi', contrast: 'regiões de geradores × campo sem fronteiras', intention: 'fronteiras pertencem à partição geométrica.', negative: 'não sugerir propriedade factual ou político-geográfica.', layer: 'pattern' },
  { id: 'C08', title: 'Anéis e raios', contrast: 'anéis concêntricos × raios radiais', intention: 'duas leituras de expansão com origem compartilhada.', negative: 'não converter raio em escala quantitativa.', layer: 'pattern' },
  { id: 'C09', title: 'Tesselação e espelho', contrast: 'triângulos repetidos × reflexão bilateral', intention: 'a unidade local organiza o quadro sem textura externa.', negative: 'não afirmar simetria quando a unidade não coincide.', layer: 'pattern' },
  { id: 'C10', title: 'Barras ou pontos', contrast: 'mesmos valores sintéticos em barra × dot plot', intention: 'comparar comprimento comum e posição de centros.', negative: 'não alterar IDs, ordem ou valores na troca de marca.', layer: 'data' },
  { id: 'C11', title: 'Unidades contáveis', contrast: 'dots unitários × barras agregadas', intention: 'mesmo total sintético aparece como unidades ou extensão.', negative: 'não arredondar nem ocultar o zero.', layer: 'data' },
  { id: 'C12', title: 'Rede fixa', contrast: 'layout declarado × layout de força pré-calculado', intention: 'topologia e coordenadas estáveis deixam o caminho comparável.', negative: 'não mover nós a cada frame nem renderizar força ao vivo.', layer: 'network' },
  { id: 'C13', title: 'BFS ou rota marcada', contrast: 'rota por busca × caminho estático', intention: 'a busca usa arestas existentes e desempate por ID.', negative: 'não chamar rota decorativa de caminho ótimo ponderado.', layer: 'network' },
  { id: 'C14', title: 'Linha ou campo', contrast: 'partícula linear × integração RK2 no campo', intention: 'a curva responde à direção local do campo limitado.', negative: 'não misturar pixels por frame com pixels por segundo.', layer: 'field' },
  { id: 'C15', title: 'Onda que viaja', contrast: 'fase móvel × onda estacionária', intention: 'fase e nós imóveis tornam-se controles separados.', negative: 'não alegar frequência medida.', layer: 'field' },
  { id: 'C16', title: 'Octaves coerentes', contrast: 'uma frequência × soma limitada de oitavas', intention: 'camadas coerentes variam a escala sem jitter por frame.', negative: 'não chamar a soma determinística de ruído medido.', layer: 'field' },
  { id: 'C17', title: 'Trilha derivada', contrast: 'histórico analítico × sem trilha', intention: 'a trilha é função de frames anteriores, sem estado oculto.', negative: 'não deixar rastro após o repouso.', layer: 'time' },
  { id: 'C18', title: 'Parallax discreto', contrast: 'deslocamento por profundidade × plano fixo', intention: 'camadas decorativas deslocam pouco e em velocidades diferentes.', negative: 'não animar câmera quando o foco deve permanecer ancorado.', layer: 'composition' },
  { id: 'C19', title: 'Pontos para barras', contrast: 'morfologia por estágio × corte instantâneo', intention: 'IDs e valores persistem durante a transformação.', negative: 'não interpolar geometrias de topologia incompatível.', layer: 'data' },
  { id: 'C20', title: 'Repouso', contrast: 'camada quieta persistente × fade de saída', intention: 'um quadro final imóvel conserva a composição sem evento novo.', negative: 'não deixar oscilação, CSS temporal ou trilha residual.', layer: 'time' },
];

export const LAB004_CONTROLS = [
  'G01 seeded, address-keyed PRNG; G02 order/alias negative tests; G03 bounded emitter and half-open lifetime; G04 cap/cardinality only (no performance benchmark);',
  'G05 radial/vortex/curl fields with px/frame units and speed bounds; G06 deterministic geometry and jitter bounds; G07 Poisson spacing; G08 wave phase/alias controls;',
  'G09 bounded coherent octave sum; G10 deterministic weighted shortest path; G11 fixed topology and BFS route; G12 exact zero-baseline bar mapping;',
  'G13 analytical frame trails; G14 forward/backward/shuffled/fresh-process replay; G15 stable layer order; G16 validated morph topology;',
  'G17 scene bounds/rest interval and variant invariants; G18 fail-closed output validation and data-ID/value preservation.',
].join(' ');
