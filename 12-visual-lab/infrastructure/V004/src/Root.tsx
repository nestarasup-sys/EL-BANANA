import React from "react";
import { Composition } from "remotion";
import { V004Motion } from "./Video.tsx";

export const RemotionRoot: React.FC = () => <Composition
  id="V004Motion"
  component={V004Motion}
  durationInFrames={360}
  fps={30}
  width={640}
  height={360}
/>;
