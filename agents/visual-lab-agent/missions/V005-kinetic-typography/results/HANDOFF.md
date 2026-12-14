# Handoff V005

**Branch:** `lab/V005-kinetic-typography`

**Issue:** [#30 — Tipografia cinética](https://github.com/nestarasup-sys/EL-BANANA/issues/30)

**PR:** [#32 — V005: biblioteca de tipografia cinética e PoC Remotion](https://github.com/nestarasup-sys/EL-BANANA/pull/32), draft para revisão; referencia #30 sem fechar a Issue.

## Revisão solicitada

1. Avaliar o patch isolado V004 e a proposta de precedência do path absoluto B02.
2. Avaliar art direction e storyboard, ambos em rascunho com revisão estética pendente.
3. Revisar hashes de fonte e pin da versão FFmpeg no executor efêmero. O `fonts.lock.json` não contém valores presumidos.
4. Se os gates forem satisfeitos, executar a proposta inativa em workflow autorizado; inspeção deve incluir início/meio/fim, hold, oito frames marcados, storyboard e playback do vídeo.
5. Revisar saída Remotion, typecheck, frame/metadata/decode e bounds reais de letras acentuadas antes de considerar qualquer aprovação estética.

## Decisões registradas

- Projeto pessoal conforme ADR-0007; versões/origens/licenças básicas registradas sem fluxo comercial.
- Nenhuma dependência foi instalada no host; nenhum custo, segredo, workflow ativo ou arquivo da Research Agent foi alterado.
- A implementação é uma prova experimental, não a engine definitiva. T15/T16 seguem guardadas; T18 é apenas teste negativo.
- B02 original permanece intacta. Nenhuma mídia foi renderizada; ausência de artifact não é sucesso visual.

A V005 fica aguardando review. Não iniciar V006.
