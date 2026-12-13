# Visão, problema e requisitos — v0.2
Criar vídeos de composições originais programadas, com direção autônoma. Não é gerador de templates. O criador fornece tema, duração e restrições; número de planos é opcional. Saída pretendida: MP4 + projeto reproduzível + relatório QA.

## Requisitos
- R01: receber tema, duração, formato, restrições e, opcionalmente, número de planos.
- R02: IA cria roteiro, direção de arte, sequência, cena, plano e visual beats.
- R03: três famílias 2D, tipografia cinética e motion graphics; híbridos permitidos.
- R04: distinção ou complementaridade intencional e identidade global.
- R05: visual code-only, sem imagens/vídeos externos; fontes e áudio sob política explícita.
- R06: total exato de frames; determinismo e reprodução.
- R07: inspeção de frames, acontecimentos internos e vídeo; corrigir antes da exportação.
- R08: preservar fontes, licenças, versões, decisões e artefatos.
- R09: montagem de ritmo variável: rajadas de cortes e planos contínuos quando a narrativa pedir; sem quota automática.
- R10: planos vivos com camadas simultâneas, mudanças internas, hierarquia de atenção e continuidade de objetos.
- R11: densidade de acontecimentos, frequência de cortes, energia e complexidade controláveis independentemente; repouso visual intencional é permitido.
- R12: preservar continuidade temporal/espacial quando apropriada, controlar câmera e evitar movimento gratuito.

## Hipóteses
30 fps, 1920×1080, local/CI, áudio opcional, TS, Remotion; validar. PoC de 30s com contagem decidida pela direção; MVP de 60s com montagem variável. Caso fixo de 25 planos permanece para teste de regressão, não padrão. Sem quotas de família.
## Fora do escopo inicial
SaaS, UI, marketplace, imagens generativas externas, distribuição e cobrança.
Leia [direção dinâmica](dynamic-direction.md).

## Finalidade aprovada
Ferramenta individual de uso pessoal, sem SaaS, comercialização ou distribuição de produto. Prioridade: qualidade, criatividade e execução. Ver [ADR-0007](../09-decisions/ADR-0007.md).
