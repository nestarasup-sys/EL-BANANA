import { Composition } from "remotion";
import { Film, type FilmProps } from "./Film.tsx";
import { LAB003Gallery } from "./LAB003Gallery.tsx";

export const RemotionRoot = () => <>
  <Composition<any, FilmProps> id="V006SeedFindsPlace" component={Film} durationInFrames={540} fps={30} width={640} height={360} defaultProps={{variant:"V0"}} />
  <Composition<any, FilmProps> id="V006SeedFindsPlaceV1" component={Film} durationInFrames={540} fps={30} width={640} height={360} defaultProps={{variant:"V1"}} />
  <Composition<any, FilmProps> id="V006SeedFindsPlaceV2" component={Film} durationInFrames={540} fps={30} width={640} height={360} defaultProps={{variant:"V2"}} />
  <Composition<any, FilmProps> id="V006SeedFindsPlaceV3" component={Film} durationInFrames={540} fps={30} width={640} height={360} defaultProps={{variant:"V3"}} />
  <Composition id="V006Lab003Gallery" component={LAB003Gallery} durationInFrames={150} fps={30} width={640} height={360} />
</>;
