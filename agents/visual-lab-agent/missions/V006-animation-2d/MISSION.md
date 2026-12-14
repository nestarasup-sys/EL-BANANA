# V006 — Animação 2D procedural, rigging e PoC articulado
G2 experimental | ready | Issue #34 | lab/V006-animation-2d
## Objetivo
Construir biblioteca experimental de animação 2D expressiva, rigging e interação de objetos baseada em R006, R002–R005 e primitivas V004/V005. R006 documental, não engine. Orquestrador assume CI V004/V005, não repetir diagnóstico de ambiente. 
## Leitura
AGENTS global/local, ADR-0007, R006 gramática/rigging/contrato/caso/QA, R004/R005/R007 índices, V004/V005 REVIEW e código, B01, LAB-003/006/007. R008 independente.
## Autorização
Remotion 4.0.549/React18.3.1/TS, dependências oficiais exatas e lockfile real, executor descartável adequado, sem custos, segredos ou instalação global. Agente não muda CI ativo; prepare proposta inativa para orquestrador. Se local bloqueado, desenvolver código/testes, não inventar render. Visual code-only, fonte oficial se necessária, sem aquisição redundante.
## Tarefas
1. Biblioteca pura por frame: FK/IK planar 2R, ramo e limites, alvos alcançáveis/inalcançáveis com diagnóstico (não fingir contato), pivôs, hierarquia, poses, trajetórias, contatos/attachments world-space, morph compatível, squash/stretch com pivô, constraints e seed. Testes numéricos por frame, residual, singularidade, continuidade, contato de borda vs centro, bounds, troca de parent, eventos e hold real; distinguir proxy de colisão completa.
2. Implementar 20 microestudos LAB-003 de R006 (morph e alternativas, controles, topologia/winding/landmarks e negativos), extensão B01-JOINTS separada, não alterar fixtures. Registrar estados vs mídia. Usar técnica quando motivada; não impor anatomia realista.
3. Corrigir pendências V005 patch V004 em adição separada se reutilizar: destino pré-reação neutro, primeiro beat com ação motivada, hold de todos os canais visíveis e settle dentro da duração. Não editar V004/V005 históricos.
4. Criar PoC original de 18s/540f/30fps/640×360, 2D dominante, um Living Shot >=8s com personagem/mecanismo articulado, poses expressivas, interação, transferência de objeto, reação, morph/deformação motivada, câmera ou composição justificada, foco/repouso. Variantes com conteúdo/duração iguais (controle sem IK/coreografia, alternativa de poses/câmera); documentar dados e confounds. Não fazer só demonstração de engrenagens: direção de arte e mensagem próprias.
5. Testes reais seq/reverse/random/fresh process, geometria e invariantes, typecheck completo incluindo testes, render quando permitido, ffprobe 540f/18s, hashes estado/pixels/mídia separados, QA em playback quando observado. Proposta CI main revisada, pins, checkout SHA, npm ci, ffmpeg, browser, 1 worker, 20min job/9min render, 25MB vídeo/50MB artifacts/7 dias, upload fail-closed. Sem benchmark/áudio/engine definitiva.
## Entrega
Branch lab/V006-animation-2d, escrita apenas results/ e STATUS.json desta missão e 12-visual-lab/infrastructure/V006/. PR Refs #34. Oito entregáveis e código. Não iniciar V007.
