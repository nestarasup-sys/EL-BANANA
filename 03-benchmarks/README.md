# Benchmarks

## Candidatos
Remotion (hipótese), Motion Canvas (alternativa TypeScript), Manim (animação matemática), SVG/Canvas/WebGL headless (backend customizado). Não há vencedor comprovado.

## Matriz a preencher
Critérios e pesos propostos: qualidade/expressividade 25%; determinismo 20%; integração com agentes e código 15%; performance 15%; composição e áudio 10%; manutenção/ecossistema 10%; licença/custos 5%. Licença incompatível é veto, independentemente da nota.

Protocolo: mesma resolução, fps, duração, fontes licenciadas, movimentos, seeds e hardware; 3 execuções frias e 3 quentes por caso; registrar mediana, p95 de tempo/frame, pico RSS, falhas, qualidade visual, complexidade de código, versão e custo. Verificar equivalência visual e logs. Não comparar máquinas diferentes sem normalização.

## Casos
B01 ilustração 2D com parallax e morph; B02 tipografia com máscara e stagger; B03 partículas e gráfico; B04 montagem com transições e áudio; B05 vídeo de 25 planos. Rodar B01–B03 antes de B05. Resultados ficam em 04-experiments.

## Complemento v0.2 (após R001)
B05 de 25 planos permanece intocado como stress de contagem explícita. Propor B06 plano contínuo de 20s, beats e camadas concorrentes; B07 60s ritmo variável com rajadas e planos vivos. Medir complexidade e foco sem confundir número de cortes com densidade. Não mudar matriz ou critérios da R001 em andamento.
