# V005 — Tipografia cinética: biblioteca experimental e PoC Remotion
G2 experimental | ready | Issue #30 | lab/V005-kinetic-typography
## Objetivo
Aplicar R005 e primitivas V004 para animação tipográfica autoral PT-BR. V004 aceita parcialmente; orquestrador conduz render remoto diagnóstico. Não repetir preparação nem burocracia comercial.
## Leitura
AGENTS global/local, ADR-0007, R002–R005 índices/revisões, R005 gramática/contrato/QA, LAB-001, B02, V004 REVIEW/código, coordenação. R007 independente.
## Autorização
Remotion 4.0.549/React 18.3.1/TS e dependências oficiais exatas, lockfile real, instalação em executor descartável adequado. Fontes Inter 4.1 e Source Sans 3.052R oficiais, hash/versão/licença básica; não commitar binários. Sem custos, credenciais, instalações globais ou alteração de CI ativo pelo agente. Se ambiente bloqueado, entregar código/testes e workflow inativo revisável.
## Trabalho
1. Corrigir defeitos V004 REVIEW em patch separado no workspace V005, testes de contato/chegada/hold reais e consistência estado/renderer; preservar histórico V004.
2. Biblioteca tipográfica: NFC/raw, unidades seguras, layout fixo, baseline, spans, palavra/linha/grupo, máscara de run íntegro, reveal/fade/stagger/tracking, trajetória, variável quando comprovada. Preservar shaping, diacríticos/ligaduras, não dividir code units, evitar fallback silencioso e reflow. Fontes oficiais pinadas, glifos/métricas reais quando possível; não inventar glyph IDs.
3. Implementar 20 variações LAB-001 R005 com controles T01–T20, testes, previews se executor disponível. B02: preparar extensão separada, resolver path e acentos, preservar fixture original.
4. PoC autoral 15s/450f/30fps/640x360, tipografia dominante, um plano vivo >=6s, foco e janelas de leitura/repouso. Integrar 2D/motion por intenção, não quota. Comparar estático/reveal/fade com conteúdo/duração equivalentes. Sem áudio.
5. Testar Unicode/NFC, clip/bounds, fontes/fallback, intervalos, causalidade, conflitos, seq/reverse/random/fresh process. Render quando autorizado; ffprobe, hashes de mídia/estado/pixels separados, crítica visual somente se visto. Proposta CI inativa npm ci, fonte oficial/hash, ffmpeg, 1 worker, até 20min job/9min render, 25MB vídeo/50MB artifacts/7 dias, fail-closed. Orquestrador promove após revisão. Sem benchmark completo/engine definitiva.
## Entrega
Branch lab/V005-kinetic-typography, escrever apenas results/ e STATUS.json desta missão e 12-visual-lab/infrastructure/V005/. PR Refs #30, sem fechar. Oito entregáveis. Não iniciar V006.
