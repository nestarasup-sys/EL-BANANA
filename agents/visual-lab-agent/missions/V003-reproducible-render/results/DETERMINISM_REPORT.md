# V003 — Determinismo

## Estado B01

Entrada e transformação: fixture B01, seed 709, frames inteiros 0–149; `u=f/149`; `e=3u²−2u³`; geometria/state do adapter V002. Hashes SHA-256 canônicos dos frames 0, 37, 74, 112 e 149 foram recomputados e comparados com V002: 5/5 conferem (tabela em `FIXTURE_HASH_AUDIT.md` e manifesto). A diferença LF/CRLF na serialização do arquivo JSON não muda os estados parseados.

## Render e pixels

Status: `not_run_by_V003`. Run remoto falhou antes de FFmpeg preflight/render. Não há processos de render distintos, raw RGB do workflow, framehash, arquivo de vídeo nem ffprobe para comparar. Portanto pixel determinism entre processos não demonstrado. Sem download de artifact, porque API retornou zero; nenhum hash de pixel do Orquestrador foi incluído como evidência própria.

O manifesto independente do Orquestrador declara 5 hashes RGB repetidos em ordem inversa **no mesmo processo**, não entre processos distintos; isso não satisfaz a repetição cross-process solicitada pela V003.

## Limite

Passou: consistência dos cinco estados determinísticos de V002. Não testado: saída librsvg/FFmpeg, igualdade em dois processos, replay, ordem arbitrária de captura de pixels, frames perdidos/duplicados, encode, PTS/CFR ou reprodutibilidade cross-run. Sem alegação de render determinístico.
