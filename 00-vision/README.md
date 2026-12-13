# Visão, problema e requisitos

Criar vídeos com composições originais programadas e direção autônoma. Não é gerador de templates, editor manual ou gerador de imagens. Público inicial: criador que fornece tema, duração e quantidade de planos. Saída pretendida: MP4 + projeto reproduzível + relatório de QA.

## Requisitos
- R01: receber tema, duração, número de planos, formato e restrições.
- R02: IA cria roteiro, direção de arte e decupagem com família por plano.
- R03: três famílias: animação 2D, kinetic typography e motion graphics; elementos híbridos permitidos.
- R04: cada plano distinto ou complemento explícito; identidade global.
- R05: visual 100% código, sem vídeo ou imagem externa; áudio/fontes sob política explícita.
- R06: total de frames exato; código determinístico e render reproduzível.
- R07: inspeção de frames e vídeo, correção antes de exportar.
- R08: preservar fontes, licenças, versões, decisões e artefatos.

## Hipóteses provisórias
30 fps, 1920x1080, render local ou CI, áudio opcional, TypeScript, Remotion. Validar por experimentos. MVP de 30s/10 planos antes de 60s/25. Não impor quotas de família.
## Fora do escopo inicial
SaaS, interface gráfica, marketplace, geração externa de imagens, distribuição automática, cobrança. Definir depois da viabilidade.
