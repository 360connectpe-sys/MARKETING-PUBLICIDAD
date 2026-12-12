import React from "react";
import { Composition, Still } from "remotion";
import { QrDinamico } from "./QrDinamico";
import { Cover } from "./Cover";
import { QrTest } from "./QrTest";
import { FPS, TOTAL_SECONDS } from "./timing";
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="QrDinamico" component={QrDinamico} durationInFrames={Math.round(TOTAL_SECONDS * FPS)} fps={FPS} width={1080} height={1920} />
    <Still id="QrTest" component={QrTest} width={1080} height={1080} />
    <Still id="Portada" component={Cover} width={1080} height={1920} />
  </>
);
