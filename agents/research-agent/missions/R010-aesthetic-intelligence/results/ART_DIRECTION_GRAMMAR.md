# R010 — Gramática de direção de arte

## Regra de uso

Esta gramática organiza decisões, não receita uma estética. Cada decisão deve poder responder: qual proposição ou intenção ela serve, em que contexto funciona, que alternativa foi considerada e como será julgada. Os exemplos são princípios de direção de arte, não presets de plano.

## 1. Fixar o briefing

Registrar público, contexto cultural relevante, gênero/registro, destino e condições de exibição, mensagem, duração, frame rate, formato, acessibilidade requerida e preferências explicitamente declaradas. Se público ou preferência não foi declarado, registrar unknown. Não inferir gosto a partir de cor, profissão ou histórico de prompts.

## 2. Separar intenção e restrição

Para cada proposição, anotar:

- **Invariante semântico:** texto, relação, unidade, identidade, causalidade ou modalidade que não pode se perder.
- **Objetivo expressivo:** o que a composição deve enfatizar, atrasar, aproximar, contrastar ou deixar em suspensão.
- **Convenção contextual:** expectativa que depende de gênero, comunidade, cultura ou meio; citar motivo e permitir exceção.
- **Preferência subjetiva:** somente feedback atribuído a alguém e contexto; não é bug.
- **Defeito técnico:** erro reproduzível em contrato, fonte, duração, enquadramento ou saída; testar separadamente da crítica de gosto.

## 3. Escolher uma estrutura de representação

Comparar alternativas por organização, não por acabamento:

- **Editorial/minimal:** poucos elementos, tipografia e espaço como hierarquia; adequada quando a ideia pede comparação, pausa ou uma proposição por vez. Pode empobrecer relações espaciais ou parecer genérica.
- **Orgânica/material:** contornos, crescimento, fluidez e superfície; adequada quando transformação, variação ou ambiente são parte do conteúdo. Pode sugerir vida, causalidade ou comportamento físico não sustentados pelo briefing.
- **Diagramática:** posições, eixos e conectores; adequada a relações e dados explícitos. Pode parecer um esquema sem progressão narrativa.
- **Abstrata/gestual:** relações de forma, escala e timing; adequada quando o briefing admite síntese. Pode depender de convenção cultural ou reduzir reconhecimento de atores concretos.

Essas categorias descrevem problemas visuais, não recomendam imitar escolas ou autores. Uma peça pode combinar famílias se cada uma cumprir uma função.

## 4. Compor forma e hierarquia

Estabelecer plano de figura/fundo, ancoragem, direção de leitura, hierarquia principal/secundária/ambiental, escala, alinhamento, massa e espaço negativo. Repetição cria identidade; desvio marca mudança somente quando o contexto o sustenta. Contraste deve ser lido localmente, entre o objeto informativo e o campo que ocupa. Em gráficos quantitativos, usar evidência de percepção gráfica apenas dentro do domínio testado, sem extrapolar uma hierarquia de canais para toda arte (EVD-R010-001–003, 012–013).

## 5. Definir cor, tipo e material por papel

Paleta com papéis nomeados — fundo, objeto, contraste estrutural, foco, estado e texto — e pares locais a avaliar. Registrar comportamento de gamut, luminância, transparência e plano de saída. Não atribuir emoção universal à matiz. Tipografia especifica função, hierarquia, idioma, string canônica, shaping e tempo de exposição; movimento deve preservar clusters e conteúdo. Material/texture define superfície e profundidade com parcimônia: ruído que não altera percepção/intenção é candidato a remoção. Fontes externas permanecem restritas por ADR-0007 a origem, versão e termos básicos.

## 6. Escrever o Visual DNA

DNA = núcleo semântico + gramática de composição/forma + papéis de aparência + dinâmica + variáveis livres + exceções. Cada valor deve declarar:

- papel e valor nominal ou descrição;
- relações com outros atributos;
- intervalo ou opções permitidas, se já justificados;
- proposições/objetos que precisam permanecer legíveis;
- o que pode evoluir entre sequências;
- contraprova que mostraria que a escolha prejudica o objetivo;
- referência e proveniência, se existir.

Um rótulo (“orgânico”, “cinematográfico”, “premium”) sem relações observáveis não é especificação verificável.

## 7. Dirigir tempo, câmera e densidade

Planejar beats como mudanças de intenção e foco, não cortes automáticos. Especificar ação principal, suportes e ambiente; listar onsets/holds/settles e handoff. Câmera deve alterar o acesso espacial ou focal; ficar fixa pode ser uma decisão expressiva. Camadas que atravessam beats preservam identidade e coordenadas. Densidade e frequência de corte são variáveis separadas. Pausa é um estado planejado, não lacuna a preencher (EVD-R010-023–027).

## 8. Evoluir sem virar repetição nem ruído

Entre sequências, preservar os elementos que identificam a proposta e variar a dimensão que o novo conteúdo pede. Comparar composição, gramática de formas, encenação, câmera, distribuição de foco, ritmo e motivo. Para dizer “direção diferente”, apresentar qual relação estrutural mudou e por quê; alteração de paleta isolada não basta. Para dizer “coerente”, apontar as invariantes que sobreviveram. Não declarar originalidade percebida sem observadores.

## 9. Registrar a decisão

Formato mínimo:
- intenção e proposições;
- direção escolhida e função de cada família;
- Visual DNA e desvios autorizados;
- alternativas descartadas e seus trade-offs;
- beats, duração, câmera e continuidade;
- gates técnicos e semânticos;
- observações reais versus previsões;
- evidência e unknowns;
- condição para reabrir ou parar.

### Base e limitações

A gramática combina teoria/percepção e design profissional com as regras do projeto. Wertheimer e pesquisas posteriores explicam aspectos de agrupamento e figura/fundo; Arnheim analisa forma, peso e equilíbrio; Albers demonstra relatividade de cor; Gombrich ressalta convenções de representação; Hekkert propõe perguntas de unidade/variedade em design de produto. Nada disso estabelece uma preferência estética universal para vídeo gerado por código. Ver [EVIDENCE.csv](EVIDENCE.csv), especialmente EVD-R010-001–011 e 023–031.