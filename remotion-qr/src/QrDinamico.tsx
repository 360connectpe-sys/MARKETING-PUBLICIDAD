import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { SoundEffects } from "./components/Sfx";
import DUCK from "./duck.json";
import { Fonts } from "./components/Fonts";
import { Captions } from "./components/Captions";
import { SceneWindow } from "./components/SceneWindow";
import { FPS, S, TOTAL_SECONDS } from "./timing";
import { S1Problem } from "./scenes/S1Problem";
import { S3Dynamic } from "./scenes/S3Dynamic";
import { S4Destinations } from "./scenes/S4Destinations";
import { S5Magic } from "./scenes/S5Magic";
import { S6Custom } from "./scenes/S6Custom";
import { S7Stats } from "./scenes/S7Stats";
import { S8Prices } from "./scenes/S8Prices";
import { S9Peru } from "./scenes/S9Peru";
import { S10Close } from "./scenes/S10Close";

export const QrDinamico: React.FC = () => (
  <AbsoluteFill style={{ background: "#0B1F3B" }}>
    <Fonts />
    <SceneWindow from={0} to={S.s3}>
      <S1Problem />
    </SceneWindow>
    <SceneWindow from={S.s3} to={S.s4}>
      <S3Dynamic />
    </SceneWindow>
    <SceneWindow from={S.s4} to={S.s5}>
      <S4Destinations />
    </SceneWindow>
    <SceneWindow from={S.s5} to={S.s6}>
      <S5Magic />
    </SceneWindow>
    <SceneWindow from={S.s6} to={S.s7}>
      <S6Custom />
    </SceneWindow>
    <SceneWindow from={S.s7} to={S.s8}>
      <S7Stats />
    </SceneWindow>
    <SceneWindow from={S.s8} to={S.s9} exit="zoom">
      <S8Prices />
    </SceneWindow>
    <SceneWindow from={S.s9} to={S.s10 + 0.5}>
      <S9Peru />
    </SceneWindow>
    <SceneWindow from={S.s10} to={TOTAL_SECONDS + 1}>
      <S10Close />
    </SceneWindow>
    <Captions />
    {/* Narración original intacta + música (CC BY 3.0) con ducking automático bajo la voz + efectos */}
    <Audio src={staticFile("audio/narracion.wav")} volume={1.26} />
    <Audio src={staticFile("audio/musica.wav")} volume={(fr) => {
      const t = fr / FPS;
      const v = (DUCK as number[])[fr] ?? 0;
      const base = 0.13 - 0.06 * v; // 0.13 sin voz → 0.07 con voz
      const fadeIn = Math.min(1, t / 0.4);
      const fadeOut = Math.min(1, Math.max(0, (TOTAL_SECONDS - t) / 0.6));
      return base * fadeIn * fadeOut;
    }} />
    <SoundEffects />
  </AbsoluteFill>
);
