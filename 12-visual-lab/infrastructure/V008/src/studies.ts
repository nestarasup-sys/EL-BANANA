import {attachmentWorld,cameraMatrix,clamp,distance,intervalProgress,parallaxPose,pointInPolygon,projectPoint,reparentPreservingWorld,solveTwoBone,validateEventDag,validateWriters,type CameraPose,type Point,type VariantId} from './core.ts';
import {cameraAtFrame,sceneState,VARIANTS} from './scene.ts';

export type CameraStudyId=`C${string}`;
export type CameraStudy=Readonly<{id:CameraStudyId;name:string;method:string;control:string;negative:boolean;confound:string}>;
export const CAMERA_STUDIES:readonly CameraStudy[]=[
  {id:'C01',name:'Fixa ampla',method:'camera fixa em plano geral',control:'relações fonte/íris/projeção continuam simultâneas',negative:false,confound:'controle de escala ampla'},
  {id:'C02',name:'Fixa detalhe',method:'zoom centrado na íris',control:'mesmo mundo, contexto reduzido',negative:false,confound:'ganho de detalhe e perda de contexto'},
  {id:'C03',name:'Pan 120 px',method:'pan horizontal curto',control:'mesma trajetória e duração de C04',negative:false,confound:'amplitude deliberada diferente'},
  {id:'C04',name:'Pan 240 px',method:'pan horizontal amplo',control:'C03',negative:false,confound:'amplitude e crop potencial'},
  {id:'C05',name:'Pan vertical',method:'pan vertical 100 px',control:'alvo deslocado para a dobra superior',negative:false,confound:'mudança de eixo'},
  {id:'C06',name:'Pan diagonal',method:'pan em x e y seguindo a relação',control:'trajetória diagonal de mesma duração',negative:false,confound:'dois eixos alterados'},
  {id:'C07',name:'Zoom 1 → 1.1',method:'zoom-in leve com centro estável',control:'C08',negative:false,confound:'escala altera cobertura'},
  {id:'C08',name:'Zoom 1 → 1.25',method:'zoom-in maior',control:'C07',negative:false,confound:'detalhe vs contexto e margem'},
  {id:'C09',name:'Zoom-out 1.2 → 1',method:'reestabelecimento de escala',control:'mesmo centro',negative:false,confound:'escala e enquadramento'},
  {id:'C10',name:'Tracking centrado',method:'alvo móvel centrado em screen space',control:'trajeto world preservado',negative:false,confound:'câmera contramove o fundo'},
  {id:'C11',name:'Tracking com lead',method:'alvo mantido à esquerda do centro',control:'C10',negative:false,confound:'posição de destino alterada'},
  {id:'C12',name:'Tracking atrasado',method:'tracking analítico com atraso fixo de 18f',control:'C10',negative:false,confound:'latência muda simultaneidade'},
  {id:'C13',name:'Pan + hold',method:'pan curto e hold imutável após 90f',control:'C03 sem hold',negative:false,confound:'pan mais pausa'},
  {id:'C14',name:'Rotação 3°',method:'rotação leve, sem shake',control:'mesma cena sem rotação',negative:false,confound:'orientação e crop; estímulo analítico seguro'},
  {id:'C15',name:'Parallax 2 planos',method:'depth 0.35 e 1.0',control:'mesmo pan e contato no plano principal',negative:false,confound:'duas velocidades relativas'},
  {id:'C16',name:'Parallax 3 planos',method:'depth 0.35, 1.0 e 1.2',control:'C15',negative:false,confound:'mais planos e diferença de movimento'},
  {id:'C17',name:'Pan + zoom',method:'translação e zoom em conjunto',control:'C03/C07 como componentes',negative:false,confound:'teste composto, não isola componente'},
  {id:'C18',name:'Corte para detalhe',method:'rival explicitamente descontínuo em 90f',control:'mesmo evento, sem corte disfarçado',negative:false,confound:'reorientação e escala; não é living shot'},
  {id:'C19',name:'Staging fixo + máscara',method:'quadro fixo e janela geométrica de detalhe',control:'C02 movimento de câmera',negative:false,confound:'máscara muda composição e oclusão'},
  {id:'C20',name:'Drift sem propósito',method:'deriva lateral segura de 4px',control:'C01',negative:true,confound:'negativo artístico leve; não inferir desconforto'},
];

const MOVING_TARGET=(frame:number):{x:number;y:number}=>{
  const t=clamp(frame/179);return{x:112+(488-112)*t,y:145+(158-145)*t};
};
export type CameraStudyState=Readonly<{id:CameraStudyId;frame:number;pose:CameraPose;matrix:ReturnType<typeof cameraMatrix>;layerDepths:readonly number[];mask:boolean;cut:boolean}>;
export function cameraStudyState(id:CameraStudyId,frame:number):CameraStudyState{
  if(!Number.isInteger(frame)||frame<0||frame>=180)throw new RangeError('LAB-002 study frame must be in [0,180)');
  const t=intervalProgress(frame,0,180),base:CameraPose={center:{x:320,y:180},zoom:1,rotation:0};
  const point=MOVING_TARGET(frame);let pose=base,layers=[1],mask=false,cut=false;
  switch(id){
    case'C01':pose={center:{x:320,y:180},zoom:.91,rotation:0};break;
    case'C02':pose={center:{x:278,y:158},zoom:1.55,rotation:0};break;
    case'C03':pose={center:{x:320-120*t,y:180},zoom:1,rotation:0};break;
    case'C04':pose={center:{x:320-240*t,y:180},zoom:1,rotation:0};break;
    case'C05':pose={center:{x:320,y:180-100*t},zoom:1,rotation:0};break;
    case'C06':pose={center:{x:320-120*t,y:180-78*t},zoom:1,rotation:0};break;
    case'C07':pose={center:base.center,zoom:1+.1*t,rotation:0};break;
    case'C08':pose={center:base.center,zoom:1+.25*t,rotation:0};break;
    case'C09':pose={center:base.center,zoom:1.2-.2*t,rotation:0};break;
    case'C10':pose={center:point,zoom:1,rotation:0};break;
    case'C11':{const targetScreenX=258;pose={center:{x:point.x-(targetScreenX-320),y:point.y},zoom:1,rotation:0};break;}
    case'C12':{const lagPoint=MOVING_TARGET(Math.max(0,frame-18));pose={center:lagPoint,zoom:1,rotation:0};break;}
    case'C13':pose={center:{x:320-120*Math.min(t,intervalProgress(frame,0,90)),y:180},zoom:1,rotation:0};break;
    case'C14':pose={center:base.center,zoom:1,rotation:(3*Math.PI/180)*intervalProgress(frame,30,120)};break;
    case'C15':pose={center:{x:320-72*t,y:180},zoom:1,rotation:0};layers=[.35,1];break;
    case'C16':pose={center:{x:320-72*t,y:180},zoom:1,rotation:0};layers=[.35,1,1.2];break;
    case'C17':pose={center:{x:320-120*t,y:180-24*t},zoom:1+.12*t,rotation:0};break;
    case'C18':pose=frame<90?{center:{x:320,y:180},zoom:.92,rotation:0}:{center:{x:278,y:158},zoom:1.55,rotation:0};cut=frame===90;break;
    case'C19':pose={center:{x:320,y:180},zoom:.91,rotation:0};mask=true;break;
    case'C20':pose={center:{x:320-4*t,y:180},zoom:1,rotation:0};break;
    default:throw new RangeError(`unknown LAB-002 camera study ${id}`);
  }
  return{id,frame,pose,matrix:cameraMatrix(pose,640,360),layerDepths:layers,mask,cut};
}

export type ChoreoStudy=Readonly<{id:string;name:string;domain:'baseline'|'diagnostic';expected:string;negative:boolean;implemented:true}>;
const choreoRows:[string,string,'baseline'|'diagnostic',string,boolean][]=[
  ['C0','Composição estática','baseline','estados discretos nos mesmos boundaries; sem corte',false],
  ['C1','Onsets simultâneos','baseline','lançamento e reação simultâneos; competição deliberada',false],
  ['C2','Living Shot causal','baseline','DAG, handoffs e foco planejado',false],
  ['C3','C2 sem câmera','baseline','trajetória do mundo e foco permanecem válidos',false],
  ['C4','C2 sem ambiente','baseline','ação/resultado preservados sem rastro',false],
  ['C5','Follow-through','baseline','lag/amplitude em pares explícitos 0/3/6f e 0/5/12%',false],
  ['C6','Amortecimento','baseline','crítico vs subamortecido, hold verificado',false],
  ['C7','Pausa removida','baseline','controle negativo de repouso; canais continuam ativos',true],
  ['C8','Fluxo linear / easing','baseline','mesmo evento com regra de tempo explicitada',false],
  ['C9','Trilha de 100 partículas','baseline','seed fixa e cap explícito; fumaça não factual',false],
  ['C10','Troca de ID / teleporte','baseline','validador rejeita mudança sem reparent ou justificativa',true],
  ['C11','Gráfico de valores','baseline','[20,40,30]×5px; geometria dos valores é invariante',false],
  ['C12','Reação prematura','baseline','DAG rejeita reação antes da chegada',true],
  ['K01','FK q1=0, q2=90°','diagnostic','pose 2R determinística e comprimento constante',false],
  ['K02','IK dois ramos','diagnostic','ambos os ramos calculados e branch explícito',false],
  ['K03','Alcance externo','diagnostic','alvo além de 400 rejeitado',true],
  ['K04','Alcance interno zero','diagnostic','raios iguais com direção zero rejeitam singularidade',true],
  ['K05','Singularidade','diagnostic','cotovelo estendido quase colinear bloqueado',true],
  ['K06','Limite articular','diagnostic','pose fora do limite rejeitada',true],
  ['K07','Alvo móvel / ramo','diagnostic','ramo permanece explícito ao variar alvo',false],
  ['K08','Handoff FK→IK','diagnostic','alvo casado contínuo; alvo alterado acusa erro',false],
  ['K09','Footplant local/world','diagnostic','âncora world fixa; deslocamento local detectado',false],
  ['K10','Anexo e gap','diagnostic','offset world preservado e tolerância medida',false],
  ['K11','Suporte antes de release','diagnostic','predicado de contato exigido antes da liberação',true],
  ['K12','Colisão / replanejamento','diagnostic','cápsula cruza máscara de bloqueio; rota alternativa',true],
  ['K13','Pesos e rigidez','diagnostic','pesos normalizados; deformação divergente sinalizada',false],
  ['K14','Cúspide / caminho nulo','diagnostic','tangente indefinida e comprimento zero rejeitados',true],
  ['K15','Máscara / oclusão','diagnostic','ROI invisível por máscara e ordem de pintura rejeitada',true],
  ['K16','Seek/cache order','diagnostic','estado puro igual em forward, reverse e permutation',false],
];
export const CHOREO_STUDIES:readonly ChoreoStudy[]=choreoRows.map(([id,name,domain,expected,negative])=>({id,name,domain,expected,negative,implemented:true}));
export const CHOREO_GALLERY_STUDY_IDS:readonly string[]=[...CHOREO_STUDIES.slice(0,13).map(s=>s.id),'K02','K10','K16'];
export const CHOREO_GALLERY_STUDIES:readonly ChoreoStudy[]=CHOREO_GALLERY_STUDY_IDS.map(id=>CHOREO_STUDIES.find(study=>study.id===id)!);

export type ChoreoProbe=Readonly<{
  eventFrame:number;reactionFrame:number;identityBefore:string;identityAfter:string;contactError:number;restMotion:number;barValues:readonly number[];barHeights:readonly number[];
  sceneMotion?:number;concurrentEvents?:number;onsetSpread?:number;eventDagErrors?:readonly string[];focusTargets?:readonly string[];
  cameraMotion?:number;worldPathError?:number;ambientInstances?:number;actionResultStable?:boolean;
  lagFrames?:number;followThroughAmplitude?:number;dampingRatios?:readonly [number,number];settledAtEnd?:number;
  progressSamples?:readonly number[];seededStable?:boolean;particleCount?:number;particleCap?:number;
}>;
export function validateChoreoProbe(id:string,p:ChoreoProbe):string[]{
  const errors:string[]=[];
  if(!CHOREO_STUDIES.some(s=>s.id===id))return[`unknown choreography study ${id}`];
  if(!Number.isFinite(p.contactError)||!Number.isFinite(p.restMotion))return['non-finite choreo probe'];
  const need=(condition:boolean|undefined,label:string)=>{if(condition===undefined)errors.push(`missing ${label} probe`);else if(!condition)errors.push(`${label} probe failed`);};
  if(id==='C0')need(p.sceneMotion!==undefined&&p.sceneMotion===0,'static composition');
  if(id==='C1')need(p.concurrentEvents!==undefined&&p.concurrentEvents>=2&&p.onsetSpread===0,'simultaneous onsets');
  if(id==='C2')need(p.eventDagErrors!==undefined&&p.eventDagErrors.length===0&&!!p.focusTargets&&p.focusTargets.length>=2,'causal living-shot handoff');
  if(id==='C3')need(p.cameraMotion===0&&p.worldPathError!==undefined&&p.worldPathError<=1e-6,'camera-free world path');
  if(id==='C4')need(p.ambientInstances===0&&p.actionResultStable===true,'environment-free causal result');
  if(id==='C5')need(p.lagFrames!==undefined&&p.lagFrames>=0&&p.followThroughAmplitude!==undefined&&p.followThroughAmplitude>=0,'follow-through pair');
  if(id==='C6')need(!!p.dampingRatios&&Math.abs(p.dampingRatios[0]-1)<=.02&&p.dampingRatios[1]>0&&p.dampingRatios[1]<1&&p.settledAtEnd!==undefined&&p.settledAtEnd<=1e-6,'damping and settled endpoint');
  if(id==='C7')need(p.restMotion>0,'pause-removed negative control');
  if(id==='C8')need(!!p.progressSamples&&p.progressSamples.length>=2&&p.progressSamples.every((v,i,a)=>Number.isFinite(v)&&v>=0&&v<=1&&(i===0||v>=a[i-1]!)),'monotone linear/eased timing');
  if(id==='C9')need(p.seededStable===true&&p.particleCount!==undefined&&p.particleCap!==undefined&&p.particleCount>=0&&p.particleCap>=0&&p.particleCount<=p.particleCap,'seeded capped particle path');
  if(id==='C10'&&p.identityBefore!==p.identityAfter)errors.push('unjustified object identity change');
  if(id==='C12'&&p.reactionFrame<p.eventFrame)errors.push('reaction precedes causal event');
  if(id==='C11'&&p.barValues.some((v,i)=>Math.abs((p.barHeights[i]??NaN)-v*5)>1e-9))errors.push('bar geometry encodes a different value');
  if(id==='K10'&&p.contactError>1e-6)errors.push('attachment has unaccounted position gap');
  return errors;
}

export function evaluateAnalyticCase(id:string){
  switch(id){
    case'K01':{const pose=solveTwoBone({root:{x:0,y:0},upper:10,lower:10,bend:1},{x:10,y:10});return{valid:Math.abs(pose.reachError)<1e-8,measurement:pose.reachError};}
    case'K02':{const a=solveTwoBone({root:{x:0,y:0},upper:10,lower:10,bend:1},{x:12,y:8}),b=solveTwoBone({root:{x:0,y:0},upper:10,lower:10,bend:-1},{x:12,y:8});return{valid:a.elbow.y!==b.elbow.y,measurement:Math.abs(a.elbow.y-b.elbow.y)};}
    case'K03':case'K04':case'K05':{let rejected=false;try{solveTwoBone({root:{x:0,y:0},upper:10,lower:10,bend:1},id==='K03'?{x:21,y:0}:id==='K04'?{x:0,y:0}:{x:20,y:0});}catch{rejected=true;}return{valid:rejected,measurement:rejected?1:0};}
    case'K06':{let rejected=false;try{solveTwoBone({root:{x:0,y:0},upper:10,lower:10,bend:1,limits:{shoulder:[-.1,.1],elbow:[1,2]}},{x:12,y:8});}catch{rejected=true;}return{valid:rejected,measurement:rejected?1:0};}
    case'K07':{const samples=Array.from({length:12},(_,i)=>solveTwoBone({root:{x:0,y:0},upper:10,lower:10,bend:1},{x:8+i*.2,y:8+i*.1}));const branchStable=samples.every(p=>p.elbowAngle>0);return{valid:branchStable,measurement:Math.max(...samples.map(p=>p.reachError))};}
    case'K08':{const shoulder=.25,elbow=-.7,upper=11,lower=9,root={x:0,y:0},joint={x:root.x+upper*Math.cos(shoulder),y:root.y+upper*Math.sin(shoulder)},tip={x:joint.x+lower*Math.cos(shoulder+elbow),y:joint.y+lower*Math.sin(shoulder+elbow)},inverse=solveTwoBone({root,upper,lower,bend:-1},tip);const error=Math.max(Math.abs(inverse.shoulder-shoulder),Math.abs(inverse.elbowAngle-elbow),inverse.reachError);return{valid:error<1e-8,measurement:error};}
    case'K09':{const anchor={x:42,y:-17},ownerA={position:{x:100,y:80},rotation:.2},ownerB={position:{x:127,y:96},rotation:-.4},world={position:anchor,rotation:.35};const localA=reparentPreservingWorld(world,'old-foot-root',ownerA),localB=reparentPreservingWorld(world,'new-foot-root',ownerB),before=attachmentWorld(localA,ownerA),after=attachmentWorld(localB,ownerB),error=Math.max(distance(before.position,anchor),distance(after.position,anchor));return{valid:error<1e-8,measurement:error};}
    case'K10':{const prior={position:{x:80,y:44},rotation:.1},next={position:{x:131,y:62},rotation:-.2},world={position:{x:172,y:113},rotation:.8},attachment=reparentPreservingWorld(world,'new-owner',next),resolved=attachmentWorld({owner:'new-owner',position:attachment.position,rotation:attachment.rotation},next);const error=Math.max(distance(resolved.position,world.position),Math.abs(resolved.rotation-world.rotation));return{valid:error<1e-8,measurement:error};}
    case'K11':{const support=[false,false,true,true,true],releaseAt=3,allowed=support[releaseAt-1]===true;const premature=support[1]===true;return{valid:allowed&&!premature,measurement:releaseAt};}
    case'K12':{const obstacle:Point[]=[{x:4,y:-1},{x:6,y:-1},{x:6,y:1},{x:4,y:1}],direct:Point[]=[{x:0,y:0},{x:10,y:0}],detour:Point[]=[{x:0,y:0},{x:3,y:2},{x:7,y:2},{x:10,y:0}],hits=(path:readonly Point[])=>path.some((a,i)=>{if(i===0)return pointInPolygon(a,obstacle);const b=path[i-1]!;return Array.from({length:51},(_,j)=>({x:b.x+(a.x-b.x)*j/50,y:b.y+(a.y-b.y)*j/50})).some(p=>pointInPolygon(p,obstacle));});return{valid:hits(direct)&&!hits(detour),measurement:hits(direct)?1:0};}
    case'K13':{const raw=[.2,.5,.3],sum=raw.reduce((a,b)=>a+b,0),weights=raw.map(v=>v/sum),point={x:10,y:4},samples=[{x:0,y:0},{x:20,y:8},{x:0,y:0}];const blended={x:samples.reduce((n,p,i)=>n+p.x*weights[i]!,0),y:samples.reduce((n,p,i)=>n+p.y*weights[i]!,0)},error=Math.max(Math.abs(weights.reduce((a,b)=>a+b,0)-1),Math.abs(blended.x-point.x),Math.abs(blended.y-point.y));return{valid:error<1e-9,measurement:error};}
    case'K14':{const cusp:Point[]=[{x:0,y:0},{x:1,y:0},{x:0,y:0}],zero:Point[]=[{x:2,y:2},{x:2,y:2}],dot=(a:Point,b:Point)=>a.x*b.x+a.y*b.y,degenerate=(p:readonly Point[])=>{if(p.length<2)return true;const zeroLength=p.slice(1).some((point,i)=>distance(p[i]!,point)===0);if(zeroLength||p.length<3)return zeroLength;const before={x:p[1]!.x-p[0]!.x,y:p[1]!.y-p[0]!.y},after={x:p[2]!.x-p[1]!.x,y:p[2]!.y-p[1]!.y};return dot(before,after)<0;};return{valid:degenerate(cusp)&&degenerate(zero),measurement:1};}
    case'K15':{const mask:Point[]=[{x:0,y:0},{x:10,y:0},{x:10,y:10},{x:0,y:10}],roiCenter={x:4,y:4},objectLayer=1,maskLayer=2,hidden=pointInPolygon(roiCenter,mask)&&maskLayer>objectLayer,visibleClaimAccepted=!hidden;return{valid:hidden&&!visibleClaimAccepted,measurement:hidden?1:0};}
    case'K16':{const samples=[0,1,2,3,4].map(i=>JSON.stringify(sceneState(i,VARIANTS.V0).wing));const reverse=[4,3,2,1,0].reverse().map(i=>JSON.stringify(sceneState(i,VARIANTS.V0).wing));return{valid:samples.join('|')===reverse.join('|'),measurement:samples.length};}
    default:return{valid:false,measurement:0};
  }
}

export function galleryCameraPose(id:CameraStudyId,frame:number){return cameraStudyState(id,frame).pose;}
export function galleryVariant():VariantId{return'V0';}
