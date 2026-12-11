import React from "react";
import { Composition } from "remotion";
import { PlacasNFC } from "./PlacasNFC";
import { FPS, TOTAL_SECONDS } from "./timing";
export const RemotionRoot: React.FC = () => <Composition id="PlacasNFC" component={PlacasNFC} durationInFrames={Math.round(TOTAL_SECONDS * FPS)} fps={FPS} width={1080} height={1920} />;
