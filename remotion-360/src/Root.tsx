import React from "react";
import { Composition } from "remotion";
import { ConnectAd } from "./ConnectAd";
import { FPS, TOTAL_SECONDS } from "./timing";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="ConnectAd"
    component={ConnectAd}
    durationInFrames={Math.round(TOTAL_SECONDS * FPS)}
    fps={FPS}
    width={1080}
    height={1920}
  />
);
