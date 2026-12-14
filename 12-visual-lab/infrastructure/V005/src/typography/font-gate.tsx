import React, { useEffect, useState } from "react";
import { loadFont } from "@remotion/fonts";
import { staticFile, useDelayRender } from "remotion";

/** A hard gate: rendering fails if either pinned local face is absent; no silent system-font fallback. */
export const FontGate: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { delayRender, continueRender, cancelRender } = useDelayRender();
  const [handle] = useState(() => delayRender("Loading pinned V005 fonts"));
  const [ready, setReady] = useState(false);
  useEffect(() => {
    Promise.all([
      loadFont({ family: "Inter V005", url: staticFile("fonts/InterVariable.ttf"), weight: "100 900", style: "normal" }),
      loadFont({ family: "Source Sans V005", url: staticFile("fonts/SourceSans3VF-Upright.ttf.woff2"), weight: "200 900", style: "normal" }),
    ]).then(() => {
      return Promise.all([
        document.fonts.load('600 48px "Inter V005"', "AÇÃO CIÊNCIA VOCÊ"),
        document.fonts.load('400 48px "Source Sans V005"', "AÇÃO CIÊNCIA VOCÊ"),
      ]);
    }).then(([interFaces, sourceFaces]) => {
      const interLoaded = interFaces.some((face) => face.family === "Inter V005" && face.status === "loaded");
      const sourceLoaded = sourceFaces.some((face) => face.family === "Source Sans V005" && face.status === "loaded");
      if (!interLoaded || !sourceLoaded || !document.fonts.check('600 48px "Inter V005"', "AÇÃO CIÊNCIA VOCÊ") || !document.fonts.check('400 48px "Source Sans V005"', "AÇÃO CIÊNCIA VOCÊ")) {
        throw new Error("Pinned V005 faces did not load for the Portuguese sample; rendering fallback is prohibited");
      }
      setReady(true);
    }).catch((error: unknown) => cancelRender(error instanceof Error ? error : new Error(String(error))));
  }, [cancelRender, continueRender, delayRender, handle]);
  useEffect(() => { if (ready) continueRender(handle); }, [ready, continueRender, handle]);
  return ready ? <>{children}</> : null;
};
