import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { normalizeProgress } from "../v004-corrections/motion.ts";
import { KineticRun } from "./KineticRun.tsx";
import { filmTimelineState } from "./film-timeline.ts";

const bg = "#10161b";
const ink = "#f5f2e9";
const muted = "#84919a";
const mint = "#a9d7c8";

const FilmFrame: React.FC<{ children: React.ReactNode; chapter: string; ground?: string; eclipse?: boolean }> = ({ children, chapter, ground = bg, eclipse = false }) => <AbsoluteFill style={{ backgroundColor: ground, overflow: "hidden", fontFamily: "Inter V005" }}>
  <svg width={640} height={360} viewBox="0 0 640 360" style={{ position: "absolute", inset: 0 }} aria-hidden="true">
    <path d="M40 64 H600" stroke="#26313a" strokeWidth="1" />
    <circle cx="584" cy="47" r="3" fill={mint} />
    {eclipse && <g fill="none" stroke={mint} opacity="0.22"><circle cx="320" cy="191" r="62" /><ellipse cx="320" cy="191" rx="98" ry="28" transform="rotate(-12 320 191)" /></g>}
  </svg>
  <div style={{ position: "absolute", left: 40, top: 36, color: muted, font: '500 10px "Inter V005"', letterSpacing: 2.4 }}>{chapter}</div>
  {children}
</AbsoluteFill>;

const Opening: React.FC<{ frame: number }> = ({ frame }) => {
  const progress = normalizeProgress(frame, 8, 54);
  return <FilmFrame chapter="CADERNO DE PAUSAS  /  01">
    <div style={{ position: "absolute", inset: 0, color: muted }}>
      <KineticRun id="opening-city" text="Quando a cidade" fontFamily="Inter V005" fontSize={46} weight={500} baselineY={194} maskProgress={progress} frameOverride={frame} />
    </div>
    <svg width={640} height={360} viewBox="0 0 640 360" style={{ position: "absolute", inset: 0 }} aria-hidden="true">
      <path d="M214 232 H426" stroke={mint} strokeWidth="2" strokeDasharray="212" strokeDashoffset={212 * (1 - normalizeProgress(frame, 55, 78))} />
      <text x="320" y="302" textAnchor="middle" fill={muted} fontSize="11" letterSpacing="2">UM POEMA SOBRE ESCUTAR</text>
    </svg>
  </FilmFrame>;
};

const Turn: React.FC<{ frame: number }> = ({ frame }) => {
  const progress = normalizeProgress(frame, 5, 37);
  return <FilmFrame chapter="CADERNO DE PAUSAS  /  02" ground="#142020" eclipse>
    <svg width={640} height={360} viewBox="0 0 640 360" style={{ position: "absolute", inset: 0 }} aria-hidden="true">
      <text x="64" y="116" fill={muted} fontFamily='"Source Sans V005"' fontSize="23" fontWeight="400">Quando a cidade</text>
    </svg>
    <KineticRun id="turn-eyes" text="fecha os olhos," fontFamily="Inter V005" fontSize={48} weight={500} baselineY={194} maskProgress={progress} color={ink} frameOverride={frame} />
    <svg width={640} height={360} viewBox="0 0 640 360" style={{ position: "absolute", inset: 0 }} aria-hidden="true">
      <path d="M260 232 Q320 252 380 232" fill="none" stroke={mint} strokeWidth="2" strokeDasharray="130" strokeDashoffset={130 * (1 - normalizeProgress(frame, 38, 58))} />
      <text x="320" y="302" textAnchor="middle" fill={muted} fontSize="11" letterSpacing="2">AGORA, ESCUTE</text>
    </svg>
  </FilmFrame>;
};

const LivingShot: React.FC<{ frame: number }> = ({ frame }) => {
  const state = filmTimelineState(frame + 180);
  if (state.shot !== "living-shot") throw new Error("living shot received a frame outside its 180-frame interval");
  const point = state.point;
  const focus = state.focus === "light" ? "FOCO / LUZ" : "FOCO / PAUSA";
  return <FilmFrame chapter="CADERNO DE PAUSAS  /  03  ·  PLANO VIVO 06s">
    <div style={{ position: "absolute", right: 40, top: 36, color: mint, font: '500 10px "Inter V005"', letterSpacing: 2 }}>{focus}</div>
    <svg width={640} height={360} viewBox="0 0 640 360" style={{ position: "absolute", inset: 0 }} aria-hidden="true">
      <text x="64" y="111" fill={muted} fontFamily='"Source Sans V005"' fontSize="23" fontWeight="400">Quando a cidade</text>
      <text x="64" y="145" fill={muted} fontFamily='"Source Sans V005"' fontSize="23" fontWeight="400">fecha os olhos,</text>
      <path d="M48 318 C205 294 430 342 592 308" fill="none" stroke="#334b4c" strokeWidth="1" />
      <circle cx={point.x} cy={point.y} r="5" fill={mint} opacity="0.9" />
      <circle cx={point.x} cy={point.y} r="14" fill={mint} opacity="0.08" />
      <text x="64" y="337" fill={muted} fontSize="10" letterSpacing="2">A LUZ SEGUE, SEM APRESSAR A FRASE</text>
    </svg>
    <KineticRun id="living-light" text="a luz aprende" fontFamily="Inter V005" fontSize={49} weight={600} baselineY={220} groupMode="word" groupStart={1} groupDuration={24} groupStep={4} maxWidth={556} frameOverride={frame} />
    <KineticRun id="living-slow" text="a falar devagar." fontFamily="Inter V005" fontSize={49} weight={600} baselineY={276} groupMode="word" groupStart={9} groupDuration={24} groupStep={4} maxWidth={556} color={mint} frameOverride={frame} />
  </FilmFrame>;
};

const EndCard: React.FC = () => <FilmFrame chapter="CADERNO DE PAUSAS  /  FIM">
  <svg width={640} height={360} viewBox="0 0 640 360" style={{ position: "absolute", inset: 0 }}>
    <text x="64" y="124" fill={muted} fontFamily='"Source Sans V005"' fontSize="30" fontWeight="400">Quando a cidade</text>
    <text x="64" y="168" fill={muted} fontFamily='"Source Sans V005"' fontSize="30" fontWeight="400">fecha os olhos,</text>
    <text x="64" y="228" fill={ink} fontFamily='"Inter V005"' fontSize="42" fontWeight="600">a luz aprende</text>
    <text x="64" y="278" fill={mint} fontFamily='"Inter V005"' fontSize="42" fontWeight="600">a falar devagar.</text>
    <path d="M64 302 H576" stroke="#334b4c" />
    <text x="64" y="329" fill={muted} fontSize="9" letterSpacing="2">VAGAR TAMBÉM É UM MODO DE VER.</text>
  </svg>
</FilmFrame>;

export const TypographyFilm: React.FC = () => {
  const frame = useCurrentFrame();
  const state = filmTimelineState(frame);
  if (state.shot === "opening") return <Opening frame={state.localFrame} />;
  if (state.shot === "turn") return <Turn frame={state.localFrame} />;
  if (state.shot === "living-shot") return <LivingShot frame={state.localFrame} />;
  return <EndCard />;
};

export const FilmDetails = {
  title: "Quando a cidade fecha os olhos",
  text: "Quando a cidade fecha os olhos, a luz aprende a falar devagar.",
  livingShot: { from: 180, duration: 180, fps: 30, fullVisibilityBy: 220, holdFrames: 140 },
  readingWindows: [
    { from: 54, to: 90, purpose: "hold do primeiro verso" },
    { from: 126, to: 180, purpose: "hold do segundo verso" },
    { from: 220, to: 360, purpose: "poema completo no plano vivo" },
    { from: 360, to: 450, purpose: "cartela final estática" },
  ],
} as const;
