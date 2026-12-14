# R010 — QA, LAB-009/010 e protocolo de revisão

## Escopo executado nesta missão

R010 permite pesquisa documental e validações analíticas do caso. Foi executada uma verificação pontual com a biblioteca padrão do Python (`json`, `csv` e assertions): parse do manifesto, três direções × 900 frames a 30 FPS, proposições P1–P5 iguais, beats contíguos cobrindo 0–900, shots válidos, Living Shot principal, CSVs com cabeçalhos/colunas esperados e IDs únicos, e contas dos dois patches. Resultado: manifesto válido; 37 linhas de evidência em 10 colunas; 30 fichas em 8 colunas; PATCH-01 4→2; PATCH-02 0,08→0,00. A validação foi executada de novo até terminar com código de saída zero após corrigir apenas a codificação da mensagem de terminal. **Não** houve instalação, teste de engine, render, estudo humano, benchmark, CI manual ou execução dos estudos LAB-009/010. Nada aqui representa preview ou crítica de mídia.

## QA documental do caso

| Controle | Método executado | Resultado | Limite |
|---|---|---|---|
| Sintaxe do manifesto | Parser JSON padrão | passou | não valida schema oficial |
| Duração | três direções × 900 frames / 30 fps | passou | conceitual, não render |
| Beats | partição contígua 0–900, intervalos semiabertos | passou | não verifica foco perceptual |
| Proposições | conjunto P1–P5 idêntico e cobertura declarada | passou | não prova compreensão |
| Living Shot principal | shot A, 900 frames, 8 beats | passou | não observa evolução visual |
| PATCH-01 | onsets declarados 4 antes / 2 depois; invariantes e duração iguais | passou | proxy de eventos, não atenção |
| PATCH-02 | câmera aplicada uma vez; salto normalizado 0,08 antes / 0,00 depois | passou | modelo algébrico, não pixels |
| Mídia, estilo e gosto | sem renderer/observadores | unknown | expressamente fora da missão |

O código foi executado inline em sessão local e não foi salvo como script de teste; os invariantes e números reproduzíveis constam em AESTHETIC_CASE.json. Essa checagem documental não valida schema oficial, composição renderizada ou percepção.

## Rubrica de QA proposta para previews futuros

1. **Contrato:** fps/frame count, todos os IDs, janelas de beats, família/papel, seeds e frames sem transição omitida.
2. **Semântica:** preservar proposições, texto, identidade e dados; confirmar que analogias não transferem atributos acidentais.
3. **Still QA:** início/meio/fim e frames de handoff; margem, bounds, crop, layers, contraste local e legibilidade como hipótese técnica.
4. **Motion QA:** assistir cada plano em movimento; foco/handoff, mudança de escala, estabilidade, densidade, pausa, repetição, câmera, continuidade e velocidade de leitura.
5. **Revisão contextual:** comparar com briefing e DNA; citar público/medium/contexto; separar objeção do autor/revisor de defeito.
6. **Patch/retest:** localizar frames/beat/IDs, declarar trade-off, manter invariantes, rodar contratos, refazer stills e assistir o trecho completo.
7. **Registro:** ambiente, versão, comando, entrada, saída, logs, número de frames, mídia vista e hash quando houver; nenhum artifact até ser realmente gerado/publicado.

## Protocolo candidato LAB-009 — metáforas procedurais

**Objetivo futuro:** verificar se representações autorais preservam relações do briefing e produzem alternativas estruturais. R009 já propôs 28 microestudos e controles; esta R010 acrescenta diagnóstico e DNA, sem reexecutar nem substituir essas propostas.

- Congelar uma mensagem, modalidade, causalidade e duração; listar whitelist/blacklist de mapeamentos.
- Gerar três estruturas autorais: literal, relacional e abstrata; variar a arquitetura de representação, não somente cor.
- Anotar para cada alternativa assinatura estrutural, witness de cada proposição, interpretação concorrente possível e atributo que não pode ser transferido.
- Antes de inferir compreensão, escolher método humano, audiência, pergunta e critério; sem isso reportar somente cobertura estrutural.
- Contraprova: um controle com representação plausível que preserve palavras mas inverta ordem/causalidade; deve ser detectado pelo gate semântico.
- Métricas analíticas candidatas: cobertura de proposições, integridade de IDs/dados, mapping documentado e diferenças estruturais. Nenhuma é score de originalidade.
- Render e estudos humanos dependem de autorização/ambiente de gate posterior; não executados nesta missão.

## Protocolo candidato LAB-010 — integração das três famílias

**Objetivo futuro:** comparar direção de arte antes de integrar animação 2D, tipografia cinética e motion graphics, distinguindo função de família de decoração.

- Fixar storyboard, frames, propositions, DNA, fonte/hash autorizado e versões de renderer.
- Registrar em cada beat qual família é dominante e por quê; permitir coexistência, sem quotas e sem rotação fixa.
- Produzir variante baseline sem família secundária e variante com integração justificada; nomear o que muda e o que fica invariável.
- Gate técnico: string e dados preservados, duração, IDs e determinismo por frame/seed.
- Crítica em movimento: função narrativa, handoffs, hierarquia, tempo de leitura, continuidade, densidade, pausas, composição e condições de conforto.
- Contraprova: remover cada família secundária; se nada semântico/expressivo muda, tratá-la como candidata a remoção. Não declarar eficácia sem observadores.
- Entregas futuras: código, versão, manifest, comandos, previews, métricas, rubric e relatório; artifact apenas quando publicado de fato.

LAB-009 depende de R009 e autorização para render/testes; LAB-010 depende de R005/R006/R007/R010 e escolha/autorização de engine conforme seu README. Esta proposta não libera as dependências.

## Ponte para R011 e R012

R011 pode testar se briefing, roteiro, direção de arte, storyboard, implementação, preview e crítica têm contratos de entrega e ownership distintos; não ativar agentes automaticamente. R012 pode formalizar gates técnicos, integridade semântica e crítica humana/contextual, stop rules e reentrada. Ambos permanecem fora do escopo desta submissão.
