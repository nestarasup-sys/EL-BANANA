import React, {createContext, useContext, useEffect, useState} from 'react';
import {loadFont} from '@remotion/fonts';
import {staticFile, useDelayRender} from 'remotion';

export type FontMetrics=Readonly<{first:number;second:number;family:string;sampleReady:boolean}>;
const MetricsContext=createContext<FontMetrics|null>(null);
export function useFontMetrics(){const value=useContext(MetricsContext);if(!value)throw new Error('FontGate must mount before typography');return value;}

/** Children are mounted only after the exact Inter asset loaded and its PT-BR sample was measured. */
export const FontGate:React.FC<{children:React.ReactNode}>=({children})=>{
  const {delayRender,continueRender,cancelRender}=useDelayRender();
  const [handle]=useState(()=>delayRender('Verifying pinned V008 Inter 4.1 face'));
  const [metrics,setMetrics]=useState<FontMetrics|null>(null);
  useEffect(()=>{
    let live=true;
    const fail=(error:unknown)=>cancelRender(error instanceof Error?error:new Error(String(error)));
    loadFont({family:'EL-BANANA Inter 4.1',url:staticFile('fonts/InterVariable.ttf'),weight:'100 900',style:'normal'})
      .then(()=>document.fonts.load('600 25px "EL-BANANA Inter 4.1"','AÇÃO CIÊNCIA VOCÊ É PAISAGEM'))
      .then(faces=>{
        if(!faces.some(face=>face.family==='EL-BANANA Inter 4.1'&&face.status==='loaded')||!document.fonts.check('600 25px "EL-BANANA Inter 4.1"','AÇÃO CIÊNCIA VOCÊ É PAISAGEM'))throw new Error('Pinned Inter 4.1 did not cover the PT-BR sample; fallback is prohibited');
        const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');if(!ctx)throw new Error('Canvas text metrics unavailable');
        ctx.font='600 25px "EL-BANANA Inter 4.1"';
        const first=ctx.measureText('O AVESSO TAMBÉM').width,second=ctx.measureText('É PAISAGEM.').width;
        if(!Number.isFinite(first)||!Number.isFinite(second)||first<=0||second<=0||first>440||second>440)throw new Error('Measured caption exceeds the declared 440px safe layout');
        if(!live)return;setMetrics({first,second,family:'EL-BANANA Inter 4.1',sampleReady:true});continueRender(handle);
      }).catch(fail);
    return()=>{live=false;};
  },[cancelRender,continueRender,handle]);
  return metrics?<MetricsContext.Provider value={metrics}>{children}</MetricsContext.Provider>:null;
};
