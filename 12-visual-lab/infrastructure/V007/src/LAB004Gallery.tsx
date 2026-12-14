import React from 'react';
import { useCurrentFrame } from 'remotion';
import { LAB004 } from './studies.ts';
import { syntheticControlData } from './data.ts';
import { keyedRandom } from './rng.ts';
import { voronoiCells, wavePoint } from './patterns.ts';
import { fbm2d } from './noise.ts';
import { boundedField, integrateRK2 } from './fields.ts';
import { breadthFirstRoute, fixedGraph, forceLayout } from './network.ts';
import { clamp, cubicPoint, lerp, smoothstep } from './geometry.ts';

const ink = '#091522'; const tide = '#70D1CE'; const ember = '#FFB36A'; const pearl = '#E3F0E9'; const violet = '#B7A2F2';
const fixedGraphData = fixedGraph();
const forceGraphData = forceLayout(fixedGraphData, 709, 136, 67);
const voronoiData = voronoiCells(136, 67, [{ x: 23, y: 18 }, { x: 73, y: 16 }, { x: 49, y: 52 }, { x: 116, y: 42 }]);
const fieldData = boundedField('curl', { x: 75, y: 34 }, 2.2, 1.2);
const fieldRaw = Array.from({ length: 30 }, (_, step) => integrateRK2(fieldData, { x: 24, y: 43 }, step, 1));
const fieldPath = fieldRaw.map((p, i) => {
  const t = i / (fieldRaw.length - 1); const rawEnd = fieldRaw[fieldRaw.length - 1];
  const x = 24 + (126 - 24) * t + (p.x - (24 + (rawEnd.x - 24) * t));
  const y = 43 + (17 - 43) * t + (p.y - (43 + (rawEnd.y - 43) * t));
  return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
}).join(' ');
const graphMark = (force: boolean, route?: readonly string[], routeProgress = 1) => {
  const graph = force ? forceGraphData : fixedGraphData;
  const xs = graph.nodes.map((node) => node.point.x); const ys = graph.nodes.map((node) => node.point.y);
  const point = new Map(graph.nodes.map((node) => [node.id, { x: 20 + ((node.point.x - Math.min(...xs)) / Math.max(1, Math.max(...xs) - Math.min(...xs))) * 96, y: 14 + ((node.point.y - Math.min(...ys)) / Math.max(1, Math.max(...ys) - Math.min(...ys))) * 42 }]));
  const routePairs = (route ?? []).slice(1).map((id, i) => `${route![i]}:${id}`);
  return <g>
    {graph.edges.map((edge) => {
      const a = point.get(edge.from)!; const b = point.get(edge.to)!;
      const routeIndex = routePairs.findIndex((pair) => pair === `${edge.from}:${edge.to}` || pair === `${edge.to}:${edge.from}`);
      const active = routeIndex < 0 ? 0 : clamp(routeProgress * routePairs.length - routeIndex, 0, 1);
      return <line key={edge.id} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={routeIndex >= 0 ? ember : '#49606B'} strokeWidth={routeIndex >= 0 ? 1.1 + active * .7 : .65} opacity={routeIndex >= 0 ? .95 * active : .48} pathLength={1} strokeDasharray={routeIndex >= 0 ? 1 : undefined} strokeDashoffset={routeIndex >= 0 ? 1 - active : undefined} />;
    })}
    {graph.nodes.map((node) => <circle key={node.id} cx={point.get(node.id)!.x} cy={point.get(node.id)!.y} r={node.id === 'n3' ? 2.8 : 1.8} fill={node.id === 'n3' ? ember : tide} />)}
  </g>;
};
const renderMark = (index: number, right: boolean, frame = 0) => {
  const color = right ? violet : tide; const centerX = 75; const centerY = 34;
  switch (index + 1) {
    case 1: return <><circle cx={right ? 57 : 75} cy={centerY} r="10" fill={color} opacity=".25" /><circle cx={right ? 57 : 75} cy={centerY} r="3" fill={pearl} /><circle cx="98" cy="34" r="2" fill={ember} opacity=".55" /></>;
    case 2: return <><circle cx={right ? 51 : 92} cy="34" r="15" fill={color} opacity=".22" /><circle cx={right ? 51 : 92} cy="34" r="3" fill={pearl} /><circle cx="75" cy="34" r="4" fill={ember} opacity=".55" /></>;
    case 3: case 6: return <>{Array.from({ length: 15 }, (_, i) => { const x = 22 + (i % 5) * 24; const y = 15 + Math.floor(i / 5) * 19; const exception = index + 1 === 3 && right && i === 7 ? 7 : 0; return <circle key={i} cx={x + (index + 1 === 6 && right ? keyedRandom(31, `C${index + 1}`, i, 'x') * 6 - 3 : 0)} cy={y + exception + (index + 1 === 6 && right ? keyedRandom(99, `C${index + 1}`, i, 'y') * 6 - 3 : 0)} r="2.1" fill={color} />; })}</>;
    case 4: return <>{Array.from({ length: 6 }, (_, i) => { const progress = smoothstep((frame - 8 - (right ? i * 10 : 0)) / 30); const h = 8 + (i % 3) * 4; return <rect key={i} x={26 + i * 17} y={44 - h} width={7 * progress} height={h} rx="2" fill={color} opacity={0.35 + i * 0.1} />; })}</>;
    case 5: {
      const t = clamp((frame % 120) / 100, 0, 1);
      const marker = right ? { x: lerp(20, 130, t), y: lerp(48, 20, t) } : cubicPoint({ x: 20, y: 44 }, { x: 54, y: 5 }, { x: 98, y: 65 }, { x: 130, y: 22 }, t);
      return <><path d={right ? 'M20 44 L130 22' : 'M20 44 C54 5 98 65 130 22'} fill="none" stroke={color} strokeWidth="2.1" /><circle cx="20" cy="44" r="2.5" fill={ember} /><circle cx="130" cy="22" r="2.5" fill={pearl} /><circle cx={marker.x} cy={marker.y} r="3" fill={ember} /></>;
    }
    case 7: return right ? <>{Array.from({ length: 4 }, (_, i) => <circle key={i} cx={[23, 73, 49, 116][i]} cy={[18, 16, 52, 42][i]} r="2.2" fill={color} />)}</> : <>{voronoiData.map((cell, i) => <polygon key={cell.id} points={cell.points.map((p) => `${p.x},${p.y}`).join(' ')} fill={color} opacity={0.1 + i * 0.04} stroke={pearl} strokeWidth=".6" />)}</>;
    case 8: return right ? <>{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M75 35 L${75 + Math.cos(i * Math.PI / 4) * 45} ${35 + Math.sin(i * Math.PI / 4) * 25}`} stroke={color} strokeWidth="1" />)}</> : <>{[7, 14, 22].map((r) => <circle key={r} cx="75" cy="35" r={r} fill="none" stroke={color} strokeWidth="1" />)}</>;
    case 9: return <g transform={right ? 'translate(150 0) scale(-1 1)' : undefined}>{Array.from({ length: 7 }, (_, i) => <polygon key={i} points={`${18 + i * 18},18 ${30 + i * 18},50 ${6 + i * 18},50`} fill={color} opacity={right ? 0.18 : 0.33} stroke={pearl} strokeWidth=".5" />)}</g>;
    case 10: case 11: return <><path d="M22 10 V60" stroke="#77909A" strokeWidth=".7" />{syntheticControlData.slice(0, 4).map((d, i) => right ? (index + 1 === 10 ? <circle key={d.id} cx={24 + d.value * 2.5} cy={15 + i * 12} r="2.5" fill={color} /> : Array.from({ length: d.value }, (_, j) => <circle key={`${d.id}-${j}`} cx={23 + (j % 40) * 2.2} cy={16 + i * 12 + Math.floor(j / 40) * 2.2} r=".95" fill={color} />)) : <rect key={d.id} x="22" y={12 + i * 12} width={d.value * 2.5} height="6" rx="2" fill={color} />)}</>;
    case 12: return graphMark(right);
    case 13: return graphMark(false, right ? ['n0', 'n2', 'n3', 'n5', 'n7', 'n8'] : breadthFirstRoute(fixedGraphData, 'n0', 'n8'), clamp((frame % 120) / 100, 0, 1));
    case 14: {
      const t = clamp((frame % 120) / 100, 0, 1); const index = Math.min(fieldRaw.length - 1, Math.floor(t * (fieldRaw.length - 1)));
      const pathMarker = right ? fieldRaw[index] : { x: lerp(24, 126, t), y: lerp(43, 17, t) };
      const end = fieldRaw[fieldRaw.length - 1];
      const mapped = right ? { x: lerp(24, 126, t) + (pathMarker.x - lerp(24, end.x, t)), y: lerp(43, 17, t) + (pathMarker.y - lerp(43, end.y, t)) } : pathMarker;
      return <><path d={right ? fieldPath : 'M24 43 L126 17'} fill="none" stroke={color} strokeWidth="2" /><circle cx="24" cy="43" r="2" fill={ember} /><circle cx="126" cy="17" r="2" fill={pearl} /><circle cx={mapped.x} cy={mapped.y} r="2.8" fill={ember} /></>;
    }
    case 15: {
      const points = Array.from({ length: 24 }, (_, i) => {
        const x = 20 + i * 110 / 23;
        const y = right ? 34 + 10 * Math.sin(2 * Math.PI * (x - 20) / 55) * Math.sin(2 * Math.PI * frame / 90) : wavePoint(x - 20, frame, 10, 55, 90, 34);
        return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
      }).join(' ');
      return <><path d={points} fill="none" stroke={color} strokeWidth="1.7" /><path d="M20 34 H130" stroke="#425865" strokeWidth=".6" /></>;
    }
    case 16: return <><path d={Array.from({ length: 31 }, (_, i) => `${i ? 'L' : 'M'}${20 + i * 3.6} ${35 - (right ? fbm2d(23, i / 5, .7, 4) : fbm2d(23, i / 5, .7, 1)) * 18}`).join(' ')} fill="none" stroke={color} strokeWidth="1.5" /></>;
    case 17: {
      const t = clamp((frame % 120) / 100, 0, 1); const x = 30 + 94 * t; const y = 48 - 30 * t + Math.sin(t * Math.PI * 3) * 8;
      return <><path d="M30 48 C45 40 46 26 61 28 S72 48 88 36 S105 21 124 18" fill="none" stroke={right ? '#556A75' : tide} strokeWidth="2" opacity=".8" />{!right && [1, 2, 3, 4].map((lag) => <circle key={lag} cx={30 + 94 * Math.max(0, t - lag * .045)} cy={48 - 30 * Math.max(0, t - lag * .045) + Math.sin(Math.max(0, t - lag * .045) * Math.PI * 3) * 8} r={3.5 - lag * .45} fill={tide} opacity={.45 - lag * .07} />)}<circle cx={x} cy={y} r="3" fill={ember} /></>;
    }
    case 18: return <>{[0, 1, 2].map((i) => { const shift = right ? 0 : ((frame % 120) / 120) * i * 8; return <path key={i} d={`M${22 + i * 7 + shift} ${18 + i * 13} H${128 - i * 10 + shift}`} stroke={color} strokeWidth={1 + i * .4} opacity={.45 + i * .12} />; })}</>;
    case 19: return <>{syntheticControlData.slice(0, 4).map((d, i) => { const local = frame % 120; const t = right ? (local < 58 ? 0 : 1) : smoothstep(local / 100); return <g key={d.id} transform={`translate(${22 + i * 27},${18 + i * 3})`}><circle cx={lerp(8, 22, t)} cy="14" r={lerp(4, 1.5, t)} fill={right ? color : ember} opacity={.8 * (1 - .45 * t)} /><rect x="8" y="12" width={d.value * .55 * t} height={4 + t * 2} fill={right ? tide : color} opacity={.65 * t} /></g>; })}</>;
    case 20: { const fade = 1 - smoothstep((frame % 120) / 100); return <><path d="M25 46 H126" stroke={color} strokeWidth="1" /><circle cx="75" cy="34" r="8" fill="none" stroke={pearl} strokeWidth="1" opacity={right ? fade : .8} /><circle cx="75" cy="34" r="2" fill={right ? color : ember} opacity={right ? fade : 1} /></>; }
    default: return <circle cx={centerX} cy={centerY} r="8" fill={color} />;
  }
};

export const LAB004Gallery = () => {
  const frame = useCurrentFrame(); const page = Math.min(4, Math.floor(frame / 120)); const current = LAB004.slice(page * 4, page * 4 + 4);
  return <svg width="640" height="360" viewBox="0 0 640 360">
    <rect width="640" height="360" fill={ink} />
    <text x="22" y="25" fill={pearl} fontSize="11" fontFamily="Arial, sans-serif" letterSpacing="1.7">LAB-004 · SISTEMAS EM CONTRASTE</text>
    <text x="618" y="25" textAnchor="end" fill="#8FAAB4" fontSize="8" fontFamily="Arial, sans-serif">PÁGINA {page + 1}/5 · DADOS A/B/C/D SINTÉTICOS</text>
    {current.map((study, i) => {
      const x = 18 + (i % 2) * 306; const y = 39 + Math.floor(i / 2) * 153;
      return <g key={study.id} transform={`translate(${x} ${y})`}>
        <rect width="296" height="143" rx="8" fill="#102433" stroke="#294453" strokeWidth=".8" />
        <text x="12" y="17" fill={ember} fontSize="8" fontFamily="Arial, sans-serif" letterSpacing=".7">{study.id} · {study.title.toUpperCase()}</text>
        <g transform="translate(8 24)"><rect width="136" height="67" rx="5" fill="#0A1925" /><text x="7" y="11" fill="#9AB7C0" fontSize="7" fontFamily="Arial, sans-serif">A</text>{renderMark(page * 4 + i, false, frame)}</g>
        <g transform="translate(152 24)"><rect width="136" height="67" rx="5" fill="#0A1925" /><text x="7" y="11" fill="#9AB7C0" fontSize="7" fontFamily="Arial, sans-serif">B</text>{renderMark(page * 4 + i, true, frame)}</g>
        <text x="12" y="107" fill={pearl} fontSize="7.2" fontFamily="Arial, sans-serif">{study.contrast.slice(0, 49)}</text>
        <text x="12" y="121" fill="#9AB7C0" fontSize="6.7" fontFamily="Arial, sans-serif">{study.intention.slice(0, 62)}</text>
        <text x="12" y="134" fill="#78919D" fontSize="6.2" fontFamily="Arial, sans-serif">NEGATIVA: {study.negative.slice(0, 55)}</text>
      </g>;
    })}
  </svg>;
};
