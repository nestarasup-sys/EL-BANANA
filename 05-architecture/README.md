# Arquitetura proposta (hipótese)

Prompt → diretor → roteirista → direção de arte → shot planner → diversidade e continuidade → especialistas 2D/tipografia/motion → montagem e som → QA → render final.

## Stack candidata
Remotion: engine e timeline; React: componentes; TypeScript: contratos; SVG: vetores/máscaras; Canvas: partículas e efeitos; CSS: layout (movimento por frame); D3: gráficos e geometria; Zod: schemas; FFmpeg/ffprobe: pós-processamento e mídia; Node.js: orquestração; Codex/Claude Code: execução de instruções. Motion Canvas é alternativa; Blender, After Effects, Manim e GSAP não obrigatórios. Validar tecnologia, licenciamento e desempenho antes de consolidar.

## Contratos
brief.json → script.json + art-direction.json → storyboard.json → timeline.json → ShotNNN.tsx → previews → qa-report.json → MP4. Cada artefato deve referenciar IDs estáveis e versão de schema. Não gerar código antes de validar storyboard.

## Módulos futuros
Timeline.tsx (frames), ShotRenderer.tsx (registro de componentes), TransitionEngine.tsx (overlap), AudioEngine.tsx (sincronia), primitives/ (tipografia, shapes, particles, masks, camera, textures, effects), animation/ (easing, springs, stagger, morph, noise), schemas/, validators/, Root.tsx.

## Isolamento
Código gerado executado em ambiente restrito, sem credenciais, com limites de recursos; permitir somente dependências aprovadas. Seed por plano e frame local; cache indexado por versão, código e entradas. Renderizar previews antes do final. Não existe implementação funcional ainda.
