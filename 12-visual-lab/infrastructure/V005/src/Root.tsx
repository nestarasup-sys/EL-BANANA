import React from "react";
import { Composition } from "remotion";
import { V004CorrectionPreview } from "./v004-corrections/CorrectionPreview.tsx";
import { TypographyFilm } from "./typography/Film.tsx";
import { FontGate } from "./typography/font-gate.tsx";
import { LAB001Gallery } from "./typography/LAB001Gallery.tsx";
import { LAB001Study, type LAB001StudyProps } from "./typography/LAB001Study.tsx";
import { LAB001MatchedControl } from "./typography/LAB001MatchedControl.tsx";

const GatedFilm: React.FC = () => <FontGate><TypographyFilm /></FontGate>;
const GatedGallery: React.FC = () => <FontGate><LAB001Gallery /></FontGate>;
const GatedCorrection: React.FC = () => <FontGate><V004CorrectionPreview /></FontGate>;
const GatedStudy: React.FC<LAB001StudyProps> = (props) => <FontGate><LAB001Study {...props} /></FontGate>;
const GatedMatchedControl: React.FC = () => <FontGate><LAB001MatchedControl /></FontGate>;

export const RemotionRoot: React.FC = () => <>
  <Composition id="V005KineticTypography" component={GatedFilm} durationInFrames={450} fps={30} width={640} height={360} />
  <Composition id="V005Lab001Study" component={GatedStudy} durationInFrames={120} fps={30} width={640} height={360} defaultProps={{ studyId: "T01" }} />
  <Composition id="V005Lab001Gallery" component={GatedGallery} durationInFrames={120} fps={30} width={640} height={360} />
  <Composition id="V005Lab001MatchedControl" component={GatedMatchedControl} durationInFrames={120} fps={30} width={640} height={360} />
  <Composition id="V005V004CorrectionPreview" component={GatedCorrection} durationInFrames={360} fps={30} width={640} height={360} />
</>;
