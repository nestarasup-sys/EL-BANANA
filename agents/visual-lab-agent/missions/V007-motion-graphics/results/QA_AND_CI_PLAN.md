# QA e proposta de CI

## Gates locais executados

1. `validate_design.py` valida dimensões, duração, beats contíguos, Living Shot, repouso e configuração de variantes.
2. Testes Node cobrem PRNG endereçável, negativos, campos limitados, RK2, ondas, fBm, padrões, Voronoi, Poisson, emissor/cap/vida, rede, BFS/Dijkstra/layout, visualização de dados, morph, prefixos B03, bounds, variantes e repouso.
3. Para cada variante, os 600 estados passam em replay direto, reverso e permutado; duas execuções Node independentes produzem o mesmo hash SHA-256 dos 600 estados.
4. Typecheck e dois testes de allowlist passam. PNGs críticos são renderizados duas vezes; os 13 hashes coincidem, e f450/f451/f599 têm a mesma rasterização direta.
5. `validate_output.py` exige três nomes de MP4 enumerados, um stream de vídeo, zero áudio, 640×360, 30/1 fps, 600 frames contados, 20 s, decode completo, contato 1920×270 e limites de 25 MB/50 MB. O relatório só retorna `valid=true` após todos os checks.

## Proposta inativa

Arquivo: `12-visual-lab/infrastructure/V007/ci/workflow-proposal.yml.example`. Não está sob `.github/workflows` e não foi executado remotamente; publicação e workflow remoto pertencem ao Orquestrador.

- Checkout no SHA do evento com `persist-credentials: false`; Node 24.22.3; permissões mínimas `contents: read`; sem segredos, upload de terceiros ou execução de código de fork.
- FFmpeg só instala após confirmar o pacote pinado `6.1.1-3ubuntu5` no apt do runner; se indisponível, falha antes de render.
- `npm ci --ignore-scripts`; browser Remotion; protocolo, testes, typecheck e dois state hashes comparados; três renders serializados com teto global de 9 min e worker 1.
- Re-render dos PNGs críticos, comparação por hash, contato e decode de todos os vídeos precedem o gate.
- Upload usa caminhos fixos dos três MP4s, contato e relatórios e só ocorre com `success()` e `steps.validate.outputs.valid == 'true'`. Qualquer gate falho impede artefato. Retenção 7 dias; máximo 25 MB por vídeo e 50 MB no conjunto.

O `FFMPEG_DEB_VERSION` precisa continuar sendo revisado pelo responsável quando a proposta for promovida. O agente não ativou nem modificou workflows ativos.
