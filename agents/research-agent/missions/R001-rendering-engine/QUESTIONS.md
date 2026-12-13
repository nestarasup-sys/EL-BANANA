# Perguntas obrigatórias de R001

Responder por candidato, usando IDs de evidência; marcar não aplicável ou desconhecido com motivo.

## Engine e arquitetura
- Qual é a natureza da ferramenta (engine de vídeo, biblioteca, runtime, encoder)?
- Como compõe planos, reutiliza componentes, organiza timeline, frame local/global, transições e sobreposições?
- Como controla fps, resolução, aspect ratio, duração exata e saída MP4?
- Pode renderizar frames independentemente, em ordem arbitrária ou em paralelo? Como lida com animação baseada em estado, seeds, física, determinismo e assets?
- Suporta render headless Linux, Windows/macOS, CLI, containers e GitHub Actions? Dependências de browser, GPU, codecs e fontes? 
- Como lida com erros, logs, retries, cache, concorrência, isolamento e render remoto?

## Capacidade visual
- SVG: paths, masks, clipping, gradientes, filtros, stroke reveal, morph, parallax, personagens articulados.
- Tipografia: fontes locais/licenciadas, variável, texto em trajetória, máscara, fragmentação, acentos PT-BR, layout, medidas e sincronização.
- Motion: partículas, geometria, instancing, D3, ruído, gráficos, shaders, densidade, antialias e cores.
- Integração entre as três famílias; composição original por plano sem depender de templates.
- Quais recursos exigem biblioteca complementar? Quais limitações impedem o objetivo?

## Áudio, QA e performance
- Narração, música, efeitos, volume, mix, alinhamento temporal, cortes e sincronia; formatos suportados.
- Still frames, sequência de imagens, preview, contact sheet, logs e verificação ffprobe.
- Estratégias de render CPU/GPU, consumo de memória, concorrência, custo por frame, render de 25 planos. Não extrapolar de benchmark incompatível.
- Determinismo: diferenças visuais entre render repetido, máquina, versão de browser, fonte e hardware.
- Manutenção, comunidade, documentação, bugs conhecidos, releases e compatibilidade.

## Agentes e engenharia
- Qualidade da API e exemplos oficiais; tipagem, modularização e composição; integração com Zod/JSON e agentes.
- Skills oficiais, facilidade de gerar código, inspecionar frames e corrigir erros; não presumir desempenho de agente sem teste.
- Segurança de código gerado, dependências, execução isolada, risco de supply chain.
- Complexidade de manter 50–100 primitivas, 25/50/100 planos e evolução para SaaS.

## Licenciamento e economia
- Licença exata da versão e condições para uso pessoal, comercial, SaaS e redistribuição.
- Dependências, fontes, codecs, render cloud e ferramentas: custos, restrições e necessidade de autorização.
- Separar gratuidade, licença de código e plano comercial; registrar fontes oficiais atuais. Sem aconselhamento jurídico definitivo.

## Síntese
Qual alternativa parece mais promissora e por quê? Quais compromissos técnicos? O que pode vetar cada opção? Quais incertezas só um benchmark resolve? Qual conjunto mínimo de ferramentas atende as três famílias sem sobrecarregar a arquitetura?
