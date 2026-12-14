# QA, segurança e CI proposto

## QA executado

- Testes puros cobrem hierarquia/ciclos, FK, IK por ramo e tolerância, alvo fora do annulus, singularidade, limites sem clamp, arco cúbico, troca de parent, morph negativo, squash, contato pelo centro e pela borda.
- Timeline: 540 estados por variante; continuidade discreta de endpoints, velocidade nas fronteiras, contatos válidos em todos os frames, owner único, release/handoff, limites e resíduo. V1 é identificado como FK-control, não marcado como IK resolvido.
- Modo de repouso compara todos os canais dinâmicos em f420 e f539. Isto comprova igualdade de estado, não um limiar perceptual medido.
- Determinismo: acesso embaralhado, subprocesso Node independente, hashes lógicos e PNGs f0/f270/f539 em duas renders independentes. Manifesto separa hashes de estado, PNG e pixels decodificados de MP4.
- V0 revisado em playback com 18 amostras espaçadas a 1 fps, além de frames 0/270/539 e folha 4×3. Resultados e correção de encenação estão no relatório técnico.
- `ffprobe`/FFmpeg validaram os 540 frames, 18.000 s, 640×360, 30/1 fps, ausência de áudio e decode integral. Gate local passou dentro dos limites de 25 MB por vídeo / 50 MB por conjunto.

## Workflow inativo

`infrastructure/V006/ci/workflow-proposal.yml.example` está fora de `.github/workflows` e não foi ativado. O job usa `contents: read`, checkout por SHA com `persist-credentials: false`, Node 24.22.3, lockfile, `npm ci --ignore-scripts`, um worker Remotion, timeout de 9 min para o filme e 20 min para o job, artifacts por 7 dias. As ações checkout/setup-node/upload-artifact estão pinadas por SHA.

O pin do pacote Debian FFmpeg está intencionalmente vazio (`FFMPEG_DEB_VERSION`). O primeiro gate exige valor e falha fechado até revisão do Orquestrador; não troca pin flutuante por um pacote sem evidência. A validação somente retorna `valid=true` após metadata, decode integral, 540 hashes de pixels, três frames, contact sheet, PNGs comparativos idênticos, hashes de estado e orçamento. Upload exige simultaneamente sucesso do job e `steps.validate.outputs.valid == 'true'`. Se teste, render ou validador falhar, o artifact não é enviado.

Não foi escrito em `.github/workflows`; nenhuma credencial ou segredo é necessário. O browser Remotion é provisionado no runner efêmero. Revisar o pin exato de FFmpeg e o padrão de nome dos três frames antes de mover/ativar a proposta.
