# V003 — Sumário executivo

**Estado:** submetida com execução de render bloqueada pelo preflight do workflow autorizado. Base `main`: `a0eb712e33786fa9343f7b89e683a1c51c30af9d`; branch `lab/V003-reproducible-render`. Issue #21 permanece aberta e será referenciada pela PR.

## Resultado

- A execução existente do workflow `B01 reviewed CLI preview`, run #1, falhou no passo de render antes de consultar versão/flags do FFmpeg: `dpkg-query -W ... ffmpeg` retornou exit 1. O teste V002 passou; upload foi skipped; API de artifacts do run retornou lista vazia. Não fiz dispatch adicional nem instalação.
- A auditoria confirmou que a divergência de SHA-256 B01 decorre somente de CRLF no checkout Windows: Git blob raw/LF = `4130f8…` (1.282 bytes); checkout CRLF = `516fbe…` (1.320 bytes); normalizar CRLF recupera exatamente o blob.
- Os cinco hashes de estado calculados pelo adapter V002 correspondem ao manifesto V002. Isso valida estados, não pixels. Não houve comparação própria de pixels ou renders entre processos, pois o runner não chegou à renderização.
- O manifesto do Orquestrador descreve um MP4 independente de 150 frames/5 s, mas a mídia está ausente do repositório/artifacts acessíveis nesta missão. Registro seus dados como evidência documental externa, sem declarar inspeção direta.
- Preparei uma proposta mínima de patch diagnóstico em `12-visual-lab/infrastructure/V003/proposals/`; nenhum workflow ativo nem arquivo aprovado do Orquestrador foi alterado.

Sem vídeo/artifact do workflow, ffprobe, inspeção visual própria, aprovação estética ou benchmark. A V004 não foi iniciada.
