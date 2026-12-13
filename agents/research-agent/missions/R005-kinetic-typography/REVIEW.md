# R005 — Revisão do orquestrador, 2026-12-13
Decisão: accepted como pesquisa documental com ressalvas. PR #22, head dc38dcd545279151adfe67ec04e4020a21ae12bc, merge b06c516e66c85afa0320346f1542709b6b3fb554.

## Auditoria
- Onze entregáveis e diff restrito à missão. CSVs de 10/8 colunas: 39 evidências únicas (34 documented, 3 inferred, 2 unknown) e 38 técnicas únicas, zero referências órfãs no catálogo.
- Gramática editorial, shaping, Unicode, fontes, máscaras, trajetórias, layout, leitura, semântica e alternativas de render; integração R002–R004. Sem alteração de schema, ADR, engine ou Visual Lab.
- Verificação independente dos textos de licença nos tags Inter v4.1 e Source Sans 3 3.052R: ambos OFL 1.1; Source tem nome reservado. Fontes: https://github.com/rsms/inter/blob/v4.1/LICENSE.txt e https://github.com/adobe-fonts/source-sans/blob/3.052R/LICENSE.md . Inter candidata inicial, Source Sans 3 controle. Aprovar aquisição experimental futura quando missão Lab autorizar, sem reabrir investigação comercial (ADR-0007). Arquivos reais, hashes, cmap, fvar e shaping ainda não verificados.
- Conferência independente JS do manifesto: cinco beats contíguos 450f, nove eventos sem ciclos/offset inconsistente, lifetime focal, seis ações base, writers/continuidade from/to/trigger nas três variantes, dois predicados semânticos; janelas de exposição íntegra planejada 210/300/210 frames, reveal=1 e alpha=1 em todos os respectivos frames focais. Ações por variante 6/3/6; nenhuma ação depois de f360; strings raw→NFC e linhas reunidas conferem. Zero erros nas verificações realizadas.
- LAB-001 vinte variações, controles, integração B02/R004 e negativos propostos. Não houve fonte adquirida, render, teste de leitura, benchmark ou estudo humano.

## Ressalvas
Auditoria de conteúdo e rastreabilidade, não revalidação independente das 39 fontes. Algumas fontes acessíveis apenas por abstracts/metadados; versões rolling/draft não garantem suporte. Não inferir tamanho, glifo, kerning, visibilidade real, conforto ou leitura a partir de envelopes. O controle V1 oferece mais exposição íntegra; V2 altera contraste durante entrada, não isolam todas as variáveis. Critérios de leitura/contraste devem ser validados visualmente, não adotados como universais. Contrato TypographicLayerSpec candidato, v0.2 continua autoridade. LAB/B02 e R004 exigem arquivo de fonte exato e teste de shaping/bbox antes de render. Sem engine escolhida.
## Decisão
Promover índice curado; Inter 4.1 e Source Sans 3 3.052R são candidatas autorizadas para testes futuros no escopo de missão V aprovada. ADR-0007 simplifica licenças para uso pessoal, sem dispensar procedência básica e respeito a termos. R006 liberada. V003 preservada, G1/G2 abertos.
