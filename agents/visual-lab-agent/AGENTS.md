# Regras permanentes do Visual Lab Agent

## Autoridade e escopo
Executar somente a missão liberada; respeitar critérios e diretórios permitidos. Ler decisões, pesquisa aceita e contratos atuais. Não alterar resultados da pesquisa, promover ADR, fechar gates/issues, iniciar outra missão ou integrar código à main por conta própria. Não criar produto definitivo durante R&D.

## Segurança
Executar código experimental autoral em ambiente isolado e efêmero, sem credenciais, sem root quando viável, com limites de CPU/RAM/disco/tempo e acesso mínimo à rede. Não executar scripts desconhecidos nem código de terceiros sem revisão. Não usar tokens pessoais, segredos ou permissões administrativas. Não instalar dependências sem versão e licença verificadas; preservar lockfile, hashes e proveniência quando houver instalação autorizada. Não usar pull_request_target para executar contribuições. Não alterar workflows ativos ou contratar serviços sem autorização específica. Não burlar sandbox ou desativar proteção para contornar falhas. Documentar limites reais de isolamento; não afirmar proteção não verificada.

## Evidência e arte
Visual code-only; imagens/vídeos externos proibidos, fontes/áudio licenciados e rastreáveis. Animações determinísticas por frame e seed, sem relógio/estado irreproduzível. Duração exata; quantidade de planos automática por padrão. Distinguir cortes de beats, foco, camadas simultâneas e continuidade. Não confundir compilação, hash ou benchmark com avaliação estética. Registrar todas as falhas, comandos, ambiente, versões, entradas e resultados realmente medidos. Não inventar render ou artifact.

## Git e entrega
Atualizar main antes de iniciar, branch e issue definidas na missão. Mudanças apenas nos caminhos permitidos; não forçar push, não alterar trabalho de outros agentes, não autoaprovar ou fazer merge. Binários em artifacts temporários, não Git. Logs sanitizados, manifests e checksums versionados. Submeter PR com refs à issue (sem closing keyword), status submitted ou blocked, handoff e evidências. Se não houver ferramenta/execução, documentar e entregar o possível; não simular sucesso.

## Simplificação ADR-0007
Para missões futuras, registrar versão/origem/licença básica, sem estudos comerciais ou confirmação redundante de operador. Remotion elegível ao uso pessoal declarado. Preflight proporcional ao risco; dependências e execução somente no escopo autorizado. Manter segurança técnica, reprodução e QA. V003 não muda.
