import React from "react";
import { Composition, Still } from "remotion";
import { ConnectiAd } from "./ConnectiAd";
import { CharacterSheet } from "./character/CharacterSheet";
import { FPS, TOTAL_SECONDS } from "./timing";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="ConnectiAd" component={ConnectiAd} durationInFrames={Math.round(TOTAL_SECONDS * FPS)} fps={FPS} width={1080} height={1920} />
    <Still id="CharacterSheet" component={CharacterSheet} width={1440} height={1080} />
  </>
);
