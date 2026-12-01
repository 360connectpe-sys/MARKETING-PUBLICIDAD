import React from "react";
import { Composition } from "remotion";
import { ExperienciasAd } from "./ExperienciasAd";
import { FPS, TOTAL_SECONDS } from "./timing";

export const RemotionRoot: React.FC = () => (
  <Composition id="ExperienciasAd" component={ExperienciasAd} durationInFrames={Math.round(TOTAL_SECONDS * FPS)} fps={FPS} width={1080} height={1920} />
);
