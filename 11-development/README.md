# Desenvolvimento futuro
Reservado para a fase após gates G1–G3. Não há engine implementada. Estrutura candidata:
```text
src/engine/{Timeline,ShotRenderer,TransitionEngine,AudioEngine}.tsx
src/primitives/{typography,shapes,particles,masks,camera,textures,effects}/
src/animation/{easing,springs,stagger,morph,noise}.ts
src/schemas/
src/validators/
src/Root.tsx
projects/video-001/{brief,script,art-direction,storyboard,timeline}.json
projects/video-001/shots/Shot001.tsx
projects/video-001/previews/
projects/video-001/qa-report.json
output/video-001.mp4
```
Manter PoCs em 04-experiments; só promover código com decisão registrada, testes e licença verificada.

## Evolução v0.2
Adicionar timeline hierárquica, beat/layer scheduler, pacing, câmera, atenção, coreografia e continuidade apenas após pesquisa. Não criar engine de produção agora. A referência de Shot001 é ilustrativa; número de planos automático salvo pedido explícito.
