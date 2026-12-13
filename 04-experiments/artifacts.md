# GitHub Actions e artifacts

O CI de R&D usa apenas leitura do repositório, Python padrão do runner e relatório JSON. Executar por push, PR ou manual quando o workflow estiver disponível. A saída `artifacts/rd-validation.json` contém resultados das validações; retenção proposta de 14 dias. Artifacts de render futuros: MP4 de teste, contact sheet, logs, métricas, versões e seeds; armazenar via Actions em vez de acumular mídia no Git.

Não incluir segredos, dados pessoais, conteúdo de terceiros sem autorização, logs com credenciais ou tokens. Não usar pull_request_target para rodar código de contribuições. Limitar duração, custo, tamanho e permissões. Antes de baixar/executar dependências externas, revisar e fixar versões. A execução automática depende das configurações e permissões do GitHub; não presumir sucesso até consultar o run.
