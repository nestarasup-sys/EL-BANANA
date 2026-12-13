# V001 — Relatório de testes e smoke

Data dos testes: 2026-12-13 (UTC). As saídas foram observadas nesta execução; não há CI run nem artifact remoto.

## Verificações executadas

| Comando | Exit | Resultado |
|---|---:|---|
| `python -B 12-visual-lab/infrastructure/V001/generate_b03.py` | 0 | Gerou 5.000 posições determinísticas, com subcasos prefixados de 100 e 1.000. |
| `python -B 12-visual-lab/infrastructure/V001/generate_b03.py --check` | 0 | Bytes JSON materializados conferem com o gerador xorshift32 seed 709. |
| `python -B 12-visual-lab/infrastructure/V001/validate_fixtures.py` | 0 | Pass; hashes e estrutura B01–B04; 0 erros. |
| `python -B -m unittest discover -s 12-visual-lab/infrastructure/V001/tests -v` | 0 | 11 testes passaram: conjunto canônico, gerador B03, allowlist/orçamento e 6 controles negativos (frame ausente, geometria fora do canvas, diacrítico, seed, contagem, overlap). |
| `python -B -m unittest discover -s tests -v` | 0 | 14 testes existentes passaram, inclusive casos negativos dos validadores do storyboard. |
| `python -B 12-visual-lab/infrastructure/V001/inventory.py --output agents/visual-lab-agent/missions/V001-lab-setup/results/ENVIRONMENT.json` | 0 | Snapshot local medido e sanitizado, sem caminhos ou credenciais. |

## Smoke técnico — pass

Comando: `python -B 12-visual-lab/infrastructure/V001/smoke_ffmpeg.py` — exit 0. Preflight leu `ffmpeg -version`, `-buildconf`, `-L` e lista de encoders. O build era `ffmpeg 8.1.2-full_build-www.gyan.dev`, GPL, `--enable-gpl`, libx264 habilitado e nonfree desabilitado. O caso selecionou **FFV1 + PCM**, não libx264/AAC.

Entrada sintética local: fundo `#101820`, dois retângulos de cor e seno 440 Hz. Comando interno foi limitado a 640×360, 30 fps CFR, 60 frames, 2 s, um thread, `-fs 90000000`, timeout de 120 s por subprocesso e teto de scratch de 100 MB. Saída temporária Matroska/FFV1/PCM:

- ffprobe: 640×360, 30/1 CFR, `nb_read_frames=60`, duração 2,000 s;
- decode: 60 linhas de hashes de frame, exit 0;
- áudio: PCM S16LE, mono, 48 kHz;
- arquivo: 256.812 bytes, SHA-256 `5031b6ec0336a6370661bf6486b79424dfe67ac564d691487b3a02460aae37da`;
- hashes de frames decodificados (saída framemd5): SHA-256 `60e250f7217c7b2f4bdb47c6a8d5b4a4f9d654dcfeb4806af589d7848d12a5ed`;
- scratch observado: 256.812 bytes; diretório temporário removido após os hashes.

O smoke valida apenas a disponibilidade básica de FFmpeg/ffprobe e encode/decode sintético. Não mede engine, performance, qualidade artística, determinismo entre máquinas, MP4/H.264/AAC, transições de B04 ou fontes. A procedência exata e checksum do binário local não foram confirmados; não distribuir binário ou saída. FFV1/Matroska não substitui um teste posterior de MP4.

## Fora do escopo executado

Não houve instalação, execução de engine, benchmark E01/E02/E06, render artístico, teste de workflow ativo, upload de artifact, comparação de frames entre engines ou uso de recurso pago. Falhas/bloqueios reais: sandbox e egress geral não verificados; dependências transitivas, fonte de B02 e licenças futuras sem fechamento.
