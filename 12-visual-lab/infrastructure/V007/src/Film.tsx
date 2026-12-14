import React from 'react';
import { useCurrentFrame } from 'remotion';
import { sceneState, VARIANTS, type SceneVariant } from './scene.ts';
import { contourGeometry } from './scene.ts';

const INK = '#091522';
const TIDE = '#70D1CE';
const EMBER = '#FFB36A';
const PEARL = '#E3F0E9';
const VIOLET = '#B7A2F2';

export const SignalFilm = ({ variant = VARIANTS.V0 }: { readonly variant?: SceneVariant }) => {
  const frame = useCurrentFrame();
  const state = sceneState(frame, variant);
  return (
    <svg width="640" height="360" viewBox="0 0 640 360" role="img" aria-label="O sinal que deixa a forma">
      <defs>
        <radialGradient id="ground" cx="52%" cy="50%" r="74%">
          <stop offset="0%" stopColor="#132B3B" /><stop offset="70%" stopColor={INK} /><stop offset="100%" stopColor="#050D15" />
        </radialGradient>
        <linearGradient id="signalGlow" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={EMBER} stopOpacity="0.16" /><stop offset="0.5" stopColor={EMBER} stopOpacity="0.7" /><stop offset="1" stopColor={PEARL} stopOpacity="0.12" />
        </linearGradient>
        <filter id="softGlow" x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="5" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        <pattern id="quietDots" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="0.7" fill="#9FC5C3" opacity="0.13" /></pattern>
      </defs>
      <rect width="640" height="360" fill="url(#ground)" />
      <rect width="640" height="360" fill="url(#quietDots)" opacity="0.45" />
      <path d="M48 180 H592" stroke="#355062" strokeWidth="0.5" opacity="0.16" />

      {state.edges.map((edge) => {
        const length = Math.hypot(edge.to.x - edge.from.x, edge.to.y - edge.from.y);
        return <g key={edge.id}>
          <path d={`M${edge.from.x},${edge.from.y} L${edge.to.x},${edge.to.y}`} fill="none" stroke="#355166" strokeWidth="1" opacity="0.36" />
          <path d={`M${edge.from.x},${edge.from.y} L${edge.to.x},${edge.to.y}`} fill="none" stroke={TIDE} strokeWidth="1.55" strokeLinecap="round" opacity={edge.opacity * 0.86} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - edge.progress} />
          {edge.progress > 0.04 && edge.progress < 0.98 && <circle cx={edge.from.x + (edge.to.x - edge.from.x) * edge.progress} cy={edge.from.y + (edge.to.y - edge.from.y) * edge.progress} r="1.8" fill={PEARL} opacity={edge.opacity * (length > 0 ? 0.7 : 0)} />}
        </g>;
      })}

      {variant.representation === 'contours' ? contourGeometry().map((d, i) => (
        <path key={`contour-${i}`} d={d} fill="none" stroke={i % 2 ? VIOLET : TIDE} strokeWidth="0.8" opacity={state.contoursOpacity * 0.34} />
      )) : null}

      {state.trails.map((trail) => <g key={`trail-${trail.id}`}>
        {trail.points.map((point, i) => <circle key={`trail-${i}`} cx={point.x} cy={point.y} r={1.1} fill={TIDE} opacity={0.06 + i * 0.018} />)}
      </g>)}
      {state.particles.map((particle) => <circle key={particle.id} cx={particle.x} cy={particle.y} r="1.5" fill={iColor(particle.id)} opacity={particle.opacity * 0.62} />)}

      {state.vectors.map((v, i) => <path key={`vector-${i}`} d={`M${v.x},${v.y} l${v.dx.toFixed(1)},${v.dy.toFixed(1)}`} fill="none" stroke={VIOLET} strokeWidth="0.8" opacity="0.31" strokeLinecap="round" />)}

      {state.rings.map((ring) => <circle key={ring.id} cx="332" cy="180" r={ring.radius} fill="none" stroke={TIDE} strokeWidth="1" opacity={ring.opacity} strokeDasharray="2 5" />)}

      {state.nodes.map((node) => <g key={node.id}>
        <circle cx={node.x} cy={node.y} r={node.id === 'n3' ? 6.2 : 4.3} fill={INK} stroke={node.id === 'n3' ? '#8DDDD7' : '#6F909F'} strokeWidth={node.id === 'n3' ? 1.25 : 0.9} opacity="0.94" />
        <circle cx={node.x} cy={node.y} r={node.id === 'n3' ? 3.4 : 2.4} fill={node.id === 'n3' ? PEARL : TIDE} opacity={0.18 + node.activation * 0.74} />
        {node.activation > 0.02 && <circle cx={node.x} cy={node.y} r={8 + node.activation * 4} fill="none" stroke={TIDE} strokeWidth="0.7" opacity={node.activation * 0.45} />}
      </g>)}

      <path d={state.rosePath} fill="none" stroke={VIOLET} strokeWidth="1.35" strokeLinecap="round" opacity={0.92} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - state.roseProgress} />
      <circle cx="492" cy="180" r="2.1" fill={PEARL} opacity="0.8" />

      <path d="M126 180 L224 110 L332 180" fill="none" stroke="url(#signalGlow)" strokeWidth="1" opacity={state.signal.opacity * 0.48} />
      <circle cx={state.signal.x} cy={state.signal.y} r={4.1} fill={EMBER} opacity={state.signal.opacity} filter="url(#softGlow)" />
      <circle cx={state.signal.x} cy={state.signal.y} r={1.5} fill="#FFF1D9" opacity={state.signal.opacity} />

      <text x="32" y="31" fill="#A9C2CA" opacity="0.72" fontFamily="Arial, sans-serif" fontSize="10" letterSpacing="1.9">O SINAL QUE DEIXA A FORMA</text>
      <text x="608" y="332" textAnchor="end" fill="#73919F" opacity="0.46" fontFamily="Arial, sans-serif" fontSize="8" letterSpacing="1.2">{variant.id} · {state.focus.toUpperCase()}</text>
    </svg>
  );
};

const iColor = (id: string): string => Number(id.slice(-3)) % 5 === 0 ? PEARL : TIDE;
