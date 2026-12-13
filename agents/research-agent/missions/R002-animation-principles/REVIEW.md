# R002 — Revisão do orquestrador, 2026-12-13
Decisão: accepted como pesquisa documental com ressalvas. PR #11, head cac48916455cd80b7c944f20a5eb03179dc8b9eb, merge 269712649ddc24523248bce7feeca1ebff81d40c.
## Auditoria
- [x] Oito entregáveis; 12 princípios clássicos e extensões contextualizados, incluindo exceções.
- [x] 38 evidências únicas (32 documented, 4 inferred, 2 unknown); 46 técnicas únicas (13 2D, 13 tipografia, 13 motion graphics, 7 híbridas). CSVs com 10 colunas, nenhuma referência de técnica órfã. Conferência amostral de W3C CSS Easing, Unicode UAX29 e abstract/figura Heer/Robertson (https://www.w3.org/TR/css-easing-1/ ; https://www.unicode.org/reports/tr29/ ; https://idl.uw.edu/papers/animated-transitions). Não equivale a auditoria integral das 38 fontes.
- [x] Gramática neutra, curvas, seed, intervalos, dependências, blends, limitações. Conferência conceitual, não validação numérica exaustiva. Exemplo de 16s, 480f, seis beats contíguos (75+75+75+105+90+60), oito camadas; foco coberto por lifetime, reação após chegada, câmera e pausa. Não prova atenção perceptual ou legibilidade.
- [x] Três famílias, híbridos, regras para texto e integridade de dados, contraprovas, anti-padrões e rubrica.
- [x] Protocolos LAB-001/003/006 e interface 007, sem execução.
- [x] Handoff e escopo restrito à missão; sem escolha de engine ou alteração de gates.
## Ressalvas
Livro clássico consultado só por metadados; alguns papers por abstract/trechos; normas rolling/drafts não garantem suporte. Fontes e fórmulas precisam de validação específica de implementação. Nenhum render, benchmark, prova de conforto ou avaliação de usuário. Não tratar parâmetros de exemplo como padrão universal. Rubricas propostas devem ser calibradas com previews/revisores. Foco de layer não prova foco do público; distinguir lifetime de visibilidade real. O contrato de ações/DAG e blend é candidato a v0.3, não substitui o v0.2 até aprovação de implementação. Proteger dados quantitativos e shaping de texto.
## Decisão operacional
Promover um índice curado e diretrizes conceituais à knowledge base, preservando origem e status. Visual Lab poderá usar protocolos quando suas missões dependentes forem autorizadas; V001 permanece em andamento/ready sem mudança de escopo. R003 liberada para cinematografia, montagem e ritmo; nenhum G1/G2 fechado, nenhuma engine escolhida.
