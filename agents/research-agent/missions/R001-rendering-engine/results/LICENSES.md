# R001 — Licenças e economia (2026-12-13)
Não é parecer jurídico. Licença do EL-BANANA ainda não definida. Nenhuma compra, contrato, segredo ou execução de serviço.

| Candidato | Versão estável identificada | Licença base e fonte | Comercial/SaaS/redistribuição |
|---|---|---|---|
| Remotion | 4.0.549 | própria, tag EVD-011 | Free para elegíveis; Company se não elegível; não revender derivado. |
| Motion Canvas | 3.17.2 | MIT EVD-022 | comercial e redistribuição permitidos com avisos; deps separadas |
| Manim CE | 0.22.1 | MIT comunidade/original EVD-029 | idem, preservar ambos os avisos |
| Custom | Playwright 1.66.0; FFmpeg build a fixar | Apache-2.0 EVD-039; LGPL/GPL EVD-040 | preservar avisos/NOTICE aplicáveis; obrigações FFmpeg e Chromium separadas |
| WebGL | Pixi 8.23.0; Three r187 | MIT EVD-050–051 | comercial e redistribuição com avisos; encoder/host à parte |

## Remotion: separar versão, contrato e preço
A licença no tag v4.0.549 (EVD-011) permite indivíduo, organização lucrativa de até 3 empregados, não lucrativa ou avaliação não comercial. Não autoriza revenda de derivado do Remotion. A página de preços consultada (EVD-012) anuncia US$0,01 por render com mínimo mensal US$100 para Automators quando Company License aplicável; Creators US$25 por assento/mês para autoria manual. Não somar planos automaticamente. Exemplos aritméticos condicionais para automação paga: 1.000 renders => mínimo US$100; 25.000 => US$250, antes de infra/impostos. Não são orçamento nem fatura. 
Termos web estão rotulados v5.0, enquanto release estável e licença do tag são 4.x (EVD-001,011,013). A v5 descrita permite serviço de geração de código por IA/abstração, mas exige autorização escrita para aceitar projetos/código próprios de terceiros; acesso direto ao codebase/export tem obrigações adicionais. Confirmar com fornecedor vigência, elegibilidade, contagem de empregados, renders de preview, uso de agente, export do projeto e SaaS antes de G2 comercial. A tabela pública não prova que determinada condição v5 já vale para este projeto. Não coletar chave nem contratar. A licença não paga AWS/GCP, armazenamento ou transferência.
 
## Dependências e codecs
React/TS/Node/Zod, Vite, Pango/Cairo/ManimPango/PyAV, Chromium/Playwright, Pixi/Three e plugins devem ter versão/hash e SBOM próprios antes da PoC; revisão transitiva não concluída. FFmpeg LGPL por padrão, habilitar GPL/libx264 altera licença; nonfree pode impedir redistribuição. Registrar ffmpeg -version, -buildconf e -L; distribuir binário/contêiner ou ligar libs é diferente de apenas gerar MP4. Patentes de H.264/AAC e obrigações territoriais/comerciais independem da licença de software; obter revisão antes de distribuição. FFmpeg upstream recente está na linha 9.1 segundo https://ffmpeg.org/download.html; patch exato e build compatível ainda não fixados. Não impor encoder proprietário; se libx264 não autorizado, usar build/codec autorizado para o teste e documentar diferença. 
Fontes: usar uma fonte autoral ou licenciada OFL com versão, checksum, texto de licença e origem validados antes do G2; nenhuma fonte escolhida ou redistribuída aqui. Testar glifos PT-BR e eixo variável. Áudio sintético autoral em PCM; trilhas reais exigem licença de sincronização e direitos de distribuição. Proibir assets externos no benchmark. 
GSAP licença padrão própria: anúncio de gratuidade comercial (EVD-052), restrições para produtos concorrentes/no-code precisam revisão específica; não assumir MIT. D3 licença no repo EVD-053 (revisar tag e módulos), Lottie-web MIT EVD-055, Rive runtime MIT EVD-056, não transferir licença de runtime para assets/editor. Versões desses complementos não fixadas, porque não são dependências obrigatórias.
 
## Custos e gates
Nenhum custo real medido. Modelo = custo CPU/GPU por hora × horas + armazenamento (GB-mês) + egress + licenças + retrabalho + manutenção. Relatar custo por render bem sucedido incluindo falhas e previews, preço/data/região se cloud aprovado. CI público não implica ilimitado: verificar quotas e retenção do runner antes de G2. Remotion Lambda tem custos AWS independentes (EVD-009); local primeiro. MIT/Apache não significam custo zero de infra. Gate legal pendente para todos, especialmente codecs/redistribuição e Remotion. Não escolher engine com base apenas em preço.
