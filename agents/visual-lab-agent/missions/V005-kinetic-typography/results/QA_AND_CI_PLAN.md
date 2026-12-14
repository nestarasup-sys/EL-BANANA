# QA, render gates e proposta CI

## O que foi validado

- Estados com acesso sequencial, reverso/aleatório e novo processo; timeline 450f/30 fps/640×360; hold de leitura de 140f no Living Shot.
- Bounds de máscara declarados, baseline/pivô, partição Unicode, preservação de raw e NFC, casos negativos de grafema combinado e sequência `fi`.
- V004 contato geométrico, evento de chegada, consumo de estado pelo renderer e transform estático no hold.
- B02 mantém fixture original, texto, espaço, duração e caminho; adapter explica baseline absoluta do path e texto rígido/upright.
- Gate de upload do exemplo e comportamento do validator sem vídeo e com caminho fora do diretório.

## QA ainda desconhecido

Não foi compilado TS/TSX e não houve render. Permanecem desconhecidos: hash/face/index real, cmap para o conjunto PT-BR e fallback, fvar/avar/features, shaping de ligaduras e marks em Chromium, dimensões reais do ink, clip de acentos/descenders, bounds e contraste final, reflow, equivalência de máscara Canvas/SVG, playback, qualidade artística e pixels. T15/T16 não podem provar eixos sem fonte inspecionada. Os contratos de art direction/storyboard estão em `design/` e aguardam avaliação estética do Orquestrador.

## Proposta inativa

`12-visual-lab/infrastructure/V005/ci/workflow-proposal.yml.example` fica fora de `.github/workflows/`. Não ativa GitHub Actions e não modifica um workflow em uso. Requer revisão e fixação de `FFMPEG_DEB_VERSION` e dos hashes de ambos os arquivos/archives oficiais antes de qualquer promoção.

O exemplo prevê checkout imutável sem persistir credencial, permissões `contents: read`, Ubuntu efêmero, Node pinado, fontes exclusivamente dos releases oficiais, `npm ci --ignore-scripts`, browser Remotion e apenas um worker. Executa testes, typecheck, hash de estado e render com limite temporal; o validator exige 640×360, 30 fps, 450 frames decodificados, 15s, ausência de áudio, decode integral, oito frames selecionados, contact sheet, hashes e limites 25 MB/50 MB.

Upload só acontece com `success()` **e** `steps.validate.outputs.pass == 'true'`; o passo de validação emite `pass=false` em erro e o próprio passo falha. Isso impede upload em falha de instalação, testes, typecheck, render, extração de frames, decodificação ou limites. A lista de artifacts é explícita, sem glob do diretório inteiro; retenção proposta de sete dias.

O validator agora também restringe o vídeo ao diretório de saída e a suíte testa o gate de falha. A proposta ainda exige revisão de pin do pacote FFmpeg no Ubuntu e validação remota controlada antes de ativação. Nenhuma execução de workflow foi iniciada nesta missão.
