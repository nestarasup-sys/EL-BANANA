# QA e critérios de aceite
1. Validação de briefing, schema, IDs, famílias, contagem, duração, início, fim, transições e seeds.
2. Compilação TypeScript e dependências aprovadas.
3. Renderizar início, meio e fim de cada plano, frames de transição e preview em movimento.
4. Revisar legibilidade, clipping, contraste, composição, movimento, repetição, relação narrativa e som. Julgamento humano ou multimodal com justificativa, não apenas métricas.
5. Registrar problema, severidade, plano/frame, correção e reteste.
6. Conferir codec, duração, resolução, áudio e frames via ffprobe.
Aceite: exatamente N planos, duração solicitada, nenhum erro de render, code-only, propósito e DNA por plano, montagem coerente, relatório sem bloqueantes. O exemplo de 60s a 30 fps exige 1800 frames; não aprovar vídeo não renderizado.
