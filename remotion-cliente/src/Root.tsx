import React from "react";
import { Composition } from "remotion";
import { ClientePerdido } from "./ClientePerdido";
import { FPS, TOTAL_SECONDS } from "./timing";
export const RemotionRoot: React.FC = () => <Composition id="ClientePerdido" component={ClientePerdido} durationInFrames={Math.round(TOTAL_SECONDS * FPS)} fps={FPS} width={1080} height={1920} />;
