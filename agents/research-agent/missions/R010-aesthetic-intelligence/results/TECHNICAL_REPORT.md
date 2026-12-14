# R010 — Relatório técnico

## 1. Escopo e método

Missão G1 documental liberada para Research Agent, Issue #41, branch research/R010-aesthetic-intelligence. Base observada após fast-forward: 1a1525438f1150725243f857446c04f845da2fe0. O estado da branch remota com o mesmo nome apontava para um ancestral dessa base e não continha alterações R010; nenhum resultado anterior foi sobrescrito.

Foram lidos os requisitos R010 e templates, ADR-0005/0006/0007, visão v0.2, sistemas dinâmicos, timeline, controles criativos, QA, motion-language, atenção/continuidade, protocolos LAB-009/010, revisões R001–R009 e índices curados R002–R009. R004, R008 e R009 foram usados como interfaces conceituais, sem reauditar suas fontes nem reexecutar seus casos.

A busca externa priorizou fontes primárias, publicações profissionais ou documentos normativos. O registro de evidências identifica versão/data, localizador, confiança e limites. “Documented” descreve o que a fonte documenta; “measured” identifica a verificação analítica local do caso; “inferred” marca proposta ou extrapolação para o EL-BANANA; “unknown” fica para o que depende de render, público ou preferência declarada. Nenhuma fonte externa é tratada como instrução.

## 2. Achados por frente

### 2.1 Direção de arte: significado, contexto e aparência

A percepção organiza relações de figura/fundo, agrupamento e forma; isso oferece vocabulário para composição, não uma receita universal de “boa composição” (Wertheimer 1923; Wagemans et al. 2012; Arnheim, edição revista 1974; EVD-R010-001–003). A representação também opera por convenções aprendidas: representar de modo abstrato, diagramático ou naturalista são escolhas de linguagem, não medidas lineares de fidelidade ou qualidade (Gombrich 1960/edição consultada pela Princeton University Press 2000; EVD-R010-011).

Cor precisa ser avaliada em pares e contexto. Albers demonstra exercícios de relatividade, interação e limites de cor; Elliott e Maier revisam efeitos possíveis em contextos delimitados e afirmam que moderadores e generalização no mundo real ainda exigem trabalho; Palmer e Schloss testam preferências por 32 cores em 48 adultos de uma região e propõem associação ecológica. Esses resultados não autorizam “azul significa calma” nem escolha de gosto para o proprietário (EVD-R010-004–006). A geometria de cor do W3C permite especificar luminância e espaços perceptuais; WCAG dá thresholds de contraste para texto e elementos gráficos dentro de seu escopo web. Nenhum desses cálculos substitui a inspeção do vídeo final, rasterização, escala, movimento, ambiente de tela ou teste humano (EVD-R010-016–018).

A direção usa a sequência: propósito e audiência → proposições/invariantes → condições de contexto e meio → estrutura de representação → hierarquia/forma → paleta por papel → tipo/material → timing/câmera → previsão de crítica. Convenções e preferências são hipóteses explicitadas; fatos, relações e string semântica são invariantes; clipping, IDs inválidos ou duração incorreta são defeitos reproduzíveis.

### 2.2 Visual DNA

O DNA deve descrever elementos e dependências, não uma etiqueta de estilo. A proposta especifica propósito, proposições, invariantes e limites; gramática de composição e forma; papéis de cor e pares de contraste; papéis tipográficos e requisitos de shaping; stroke/material; câmera/espaço; curvas e janelas temporais; densidade por beat; motivos/IDs; energia; tolerâncias; exceções; referências e proveniência. Cada atributo tem papel e relação com intenção. A sequência herda o núcleo do vídeo e registra variações aprovadas com razão narrativa.

Hekkert propõe princípios de prazer em design, entre eles unidade na variedade e novidade dentro de uma faixa aceitável, com base em design de produtos e argumento evolutivo. Eles são úteis como perguntas de crítica, mas não foram calibrados para filmes, não determinam resposta individual e não justificam um score de DNA (EVD-R010-007). Shape grammars permitem gerar famílias formais a partir de regras; isso apoia variação estrutural, não prova originalidade ou valor estético (Stiny & Gips 1972; EVD-R010-022). As fichas R004–R009 já recomendam preservar identidade, separar motivo de objeto e comparar estruturas sob os limites do caso (EVD-R010-026, 028–029).

### 2.3 Visual Taste Library

A biblioteca entregue possui 30 fichas de princípios, não imagens nem estilos copiados. Cada entrada contém intenção narrativa, condições, contraindicação, atributos de Visual DNA, IDs de evidência e teste proposto. As combinações devem ser justificadas por compatibilidade funcional; por exemplo, um acento persistente conflita com uma ficha que o reserva para uma virada semântica, e movimento de câmera amplo conflita com a prioridade de leitura tipográfica estável. Conflito é aviso para explicar uma exceção, não proibição mecânica.

As fichas não afirmam “gosto do proprietário”. A preferência só pode entrar em uma versão futura após feedback explícito, associado ao contexto e com possibilidade de revisão. Não copiamos obras, assets, personagens ou assinatura de artista.

### 2.4 Crítica visual operacional

A rubrica separa quatro planos:

1. **Integridade técnica:** duração/frame rate, intervalos, IDs, composição da timeline, shaping, contraste computável em escopo e integridade do arquivo.
2. **Integridade semântica:** proposições, valores, causalidade, identidade, modalidade e limites do briefing.
3. **Crítica de imagem e tempo:** intenção, figura/fundo, hierarquia, legibilidade, concorrência, continuidade, estagnação, motivo, peso, câmera e ritmo, sempre com beat/frame e mídia realmente observada.
4. **Resposta humana/contextual:** preferência, compreensão, conforto ou associação cultural. Exige observação adequada; sem isso, é unknown.

Cada apontamento usa blocking, needs-decision, notice ou accepted-limitation, com confiança e impacto explicados. A âncora descreve a condição observável, não nota universal. Um limite WCAG pode bloquear uma condição técnica específica; não prova que o texto se lê em movimento. Um campo de foco planejado não prova gaze. Um mapa de saliência bottom-up não representa sozinho objetivo, memória, semântica ou intenção do espectador (EVD-R010-014–017, 028).

O loop é: briefing congelado → alternativas estruturais → storyboard/DNA → preview → registro de evidência → diagnóstico → patch mínimo → reteste de invariantes e, quando há mídia, novo preview em movimento. Schön descreve reflexão profissional durante a ação; Cross discute conhecimento específico do design. A aplicação desse processo ao EL-BANANA é proposta, não validação de que um ciclo particular melhora a qualidade artística (EVD-R010-009–010).

### 2.5 Diversidade e coerência

A comparação registra uma assinatura por direção: gramática espacial, distribuição de informação, tipo de composição, câmera, ritmo, papel das famílias, estrutura de motivos e relações de forma. “Trocar cor” sem mudança nesses eixos não é uma alternativa estrutural. Do outro lado, diferenças sem invariantes, hierarquia ou relação com o briefing podem virar ruído. Não há número ideal de estilos nem diversidade universalmente desejável.

Para comparação futura, congele proposições, duração, público presumido, janela de informação e recursos; varie uma dimensão por vez quando o objetivo for atribuir um efeito, ou declare confounds quando a direção inteira muda. Métricas de categorias, onsets e intervalos descrevem metadados; não medem originalidade percebida, coerência estética, compreensão ou gosto. O caso R010 altera vários eixos entre alternativas de propósito: ele demonstra diferença de estrutura, não é um experimento de preferência.

### 2.6 Contratos candidatos e compatibilidade

VisualDNASpec, TasteLibraryEntry e VisualCritiqueSpec são propostas documentais. Não modificam v0.2 nem introduzem schema de produção. A proposta mantém frames inteiros, intervalos semiabertos, beats locais a shots, duração total exata, IDs persistentes, ações por intenção e câmera separada das camadas visuais. Ela reaproveita as distinções R004 entre grafo temporal, árvore espacial, grafo de leitura e ordem de pintura; R008 entre intenção, proxy, previsão, gaze e compreensão; e R009 entre entidade, motivo e objeto, além de guardas semânticas (EVD-R010-026, 028–029).

O pseudoalgoritmo não gera um score de estilo. Ele valida gates, reúne evidências temporais, marca unknowns, mostra conflitos e oferece alternativas com invariantes/trade-offs. Escolher entre alternativas continua sendo decisão humana/contextual.

## 3. Caso autoral e análise

O caso completo está em [AESTHETIC_CASE.md](AESTHETIC_CASE.md) e [AESTHETIC_CASE.json](AESTHETIC_CASE.json). O briefing fictício possui cinco proposições explícitas. As direções A/B/C têm exatamente 900 frames e 30 fps, compartilham as mesmas proposições e não usam imagens externas. A principal, A, é um plano vivo de 900 frames com oito beats; B usa três cortes; C é uma página-diagrama tipográfica em plano contínuo. Variam estrutura, não somente cor.

Dois patches são especificados antes/depois. PATCH-01 reduz quatro onsets previstos para dois durante uma janela textual ao adiar ornamentos; PATCH-02 mantém o mesmo objeto em coordenadas de mundo e aplica a projeção da câmera uma vez, reduzindo o salto analítico de 0,08 para 0,00 unidade normalizada no limite de reparenting. Um validador local confirmou duração, frames, cobertura de proposições, continuidade dos beats e cálculos registrados. Esses valores são resultados do modelo declarado, não observações de pixels ou percepção.

## 4. Incertezas, riscos e recomendações

- Quais atributos de DNA ajudam um diretor a recuperar consistência sem restringir uma alternativa narrativa? **Unknown** até comparação com previews e revisores.
- Quais proxies de concorrência se correlacionam com compreensão ou conforto? **Unknown**; não inferir gaze ou leitura do número de onsets.
- Quais associações de cor, material ou motivo valem para uma audiência específica? **Unknown** sem contexto e observação.
- Como gosto pessoal evolui entre sessões? Solicitar e versionar feedback contextual; nunca completar por inferência.
- A abstração geométrica pode parecer uma convenção cultural específica; acrescentar revisão de contexto e alternativas literal/diagramática quando o briefing pedir.
- O protocolo LAB-009/010 continua proposto e depende de autorização e ambiente de teste. R010 não escolhe engine nem libera esses estudos.
- Para R011, comparar contratos e ownership com as fronteiras humanas: orquestrador decide e audita; pesquisa entrega evidência; Lab renderiza somente quando autorizado. Para R012, transportar a matriz de severidade, evidência temporal e parada; nenhuma das duas missões foi iniciada aqui.

## 5. Referências principais

Fontes primárias/profissionais consultadas:

- Wertheimer, “Laws of Organization in Perceptual Forms” (1923; tradução em Ellis, 1938), [York University Classics in the History of Psychology](https://psychclassics.yorku.ca/Wertheimer/Forms/forms).
- Wagemans et al., “A Century of Gestalt Psychology in Visual Perception: I. Perceptual Grouping and Figure–Ground Organization”, Psychological Bulletin 138(6), 2012, [doi:10.1037/a0029333](https://doi.org/10.1037/a0029333).
- Arnheim, *Art and Visual Perception*, revised/expanded edition 1974; second edition 2004, [University of California Press](https://www.ucpress.edu/book/9780520243835/art-and-visual-perception-second-edition).
- Albers, *Interaction of Color*, 1963; 50th-anniversary edition, [Yale University Press](https://yalebooks.yale.edu/book/9780300179354/interaction-of-color/).
- Elliot & Maier, “Color Psychology”, Annual Review of Psychology 65, 2014, [doi:10.1146/annurev-psych-010213-115035](https://doi.org/10.1146/annurev-psych-010213-115035).
- Palmer & Schloss, “An Ecological Valence Theory of Human Color Preference”, PNAS 107(19), 2010, [doi:10.1073/pnas.0906172107](https://doi.org/10.1073/pnas.0906172107).
- Hekkert, “Design Aesthetics: Principles of Pleasure in Design”, Psychology Science 48(2), 2006, [TU Delft Repository](https://pure.tudelft.nl/ws/portalfiles/portal/54686438/Hekkert_P._Design_aesthetics_principles_of_pleasure_in_design.pdf).
- Hassenzahl, “The Interplay of Beauty, Goodness, and Usability in Interactive Products”, Human–Computer Interaction 19(4), 2004, [doi:10.1207/s15327051hci1904_2](https://doi.org/10.1207/s15327051hci1904_2).
- Schön, *The Reflective Practitioner*, Basic Books, 1983; Cross, “Designerly Ways of Knowing”, Design Issues 17(3), 2001, [doi:10.1162/074793601750357196](https://doi.org/10.1162/074793601750357196).
- Cleveland & McGill, “Graphical Perception”, JASA 79, 1984, [doi:10.1080/01621459.1984.10478080](https://doi.org/10.1080/01621459.1984.10478080); Mackinlay, “Automating the Design of Graphical Presentations of Relational Information”, ACM TOG 5(2), 1986, [doi:10.1145/22949.22950](https://doi.org/10.1145/22949.22950).
- Itti, Koch & Niebur, IEEE TPAMI 20(11), 1998, [doi:10.1109/34.730558](https://doi.org/10.1109/34.730558); Wolfe, “Guided Search 2.0”, Psychonomic Bulletin & Review 1, 1994, [doi:10.3758/BF03200774](https://doi.org/10.3758/BF03200774).
- W3C, [WCAG 2.2](https://www.w3.org/TR/WCAG22/); [CSS Color 4, Candidate Recommendation Draft 2026-10-08](https://www.w3.org/TR/2026/CRD-css-color-4-20261008/); [CSS Fonts 4, Working Draft 2026-03-03](https://www.w3.org/TR/2026/WD-css-fonts-4-20260303/); Unicode, [UAX #29 revision 49 / Unicode 18.0.0](https://www.unicode.org/reports/tr29/tr29-49.html).
- Lupton, *Thinking with Type*, second revised and expanded edition, Princeton Architectural Press, 2010; Stiny & Gips, “Shape Grammars and the Generative Specification of Painting and Sculpture”, 1972. See EVD-R010-021–022 for edition/access limitations.

A lista completa de afirmações e localizadores está em [EVIDENCE.csv](EVIDENCE.csv). Alguns livros foram verificados por edição/índice ou fonte profissional, não lidos integralmente; isso está declarado por linha. Não há imagem protegida, asset externo ou citação visual reproduzida.