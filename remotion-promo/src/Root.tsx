import React from "react";
import { Composition } from "remotion";
import { PromoAd } from "./PromoAd";
import { FPS, TOTAL_SECONDS } from "./timing";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="PromoAd" component={PromoAd} durationInFrames={Math.round(TOTAL_SECONDS * FPS)} fps={FPS} width={1080} height={1920} />
  </>
);
