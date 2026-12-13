# Arquitetura proposta (hipótese)
Prompt → diretor → roteiro/metáforas → art direction → pacing e decupagem → beats/foco/coreografia/câmera → diversidade e continuidade → especialistas 2D/tipografia/motion → montagem e som → crítica visual/QA → render.
Ver [oito sistemas de direção dinâmica](dynamic-systems.md).

## Stack candidata
Remotion: engine e timeline; React: componentes; TypeScript: contratos; SVG: vetores/máscaras; Canvas: partículas e efeitos; CSS: layout com movimento por frame; D3: gráficos e geometria; Zod: schemas; FFmpeg/ffprobe: pós-processamento; Node.js: orquestração; Codex/Claude Code: execução. Motion Canvas, Manim e backends próprios são alternativas. R001 continua inalterada; validar licença, desempenho e tecnologia antes de consolidar.

## Contratos
brief.json → script.json + art-direction.json → storyboard.json (sequências, cenas, planos, beats, camadas e foco) → timeline.json → componentes → previews → qa-report.json → MP4. Contagem de planos opcional no briefing. IDs estáveis, versão de schema, frames globais/locais, ações simultâneas; validar antes de programar.
## Módulos futuros
Timeline, ShotRenderer, TransitionEngine, AudioEngine, primitives, animation, schemas, validators e sistemas propostos em dynamic-systems.md. Não impor implementação em uma engine antes de R001/G2.
## Isolamento
Código gerado em ambiente restrito sem credenciais, limites de recursos e dependências aprovadas. Seed por plano; cache por versão, código e entradas. Previews antes do final. Não existe implementação funcional ainda.
