import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Fonts } from "./components/Fonts";
import { Captions } from "./components/Captions";
import { SceneWindow } from "./components/SceneWindow";
import { SoundEffects } from "./components/Sfx";
import { FPS, S, TOTAL_SECONDS } from "./timing";
import { C } from "./theme";
import { S1Hook } from "./scenes/S1Hook";
import { S2Owner } from "./scenes/S2Owner";
import { S3Promo } from "./scenes/S3Promo";
import { S4Showcase } from "./scenes/S4Showcase";
import { S5Split } from "./scenes/S5Split";
import { S6Return } from "./scenes/S6Return";
import { S7Close } from "./scenes/S7Close";

export const ClientePerdido: React.FC = () => (
  <AbsoluteFill style={{ background: C.navy }}>
    <Fonts />
    <SceneWindow from={0} to={S.s2 - 0.1} exit="zoom">
      <S1Hook />
    </SceneWindow>
    <SceneWindow from={S.s2 - 0.1} to={S.s3} enter="zoom">
      <S2Owner />
    </SceneWindow>
    <SceneWindow from={S.s3} to={S.s4 - 0.1} exit="zoom">
      <S3Promo />
    </SceneWindow>
    <SceneWindow from={S.s4 - 0.1} to={S.s5} enter="zoom">
      <S4Showcase />
    </SceneWindow>
    <SceneWindow from={S.s5} to={S.s6 - 0.1} exit="whip">
      <S5Split />
    </SceneWindow>
    <SceneWindow from={S.s6 - 0.1} to={S.s7 - 0.12} enter="whip" exit="zoom">
      <S6Return />
    </SceneWindow>
    <SceneWindow from={S.s7 - 0.12} to={TOTAL_SECONDS + 1} enter="radial">
      <S7Close />
    </SceneWindow>
    <Captions />
    {/* Narración original intacta + música (CC BY 3.0) + efectos */}
    <Audio src={staticFile("audio/narracion.wav")} volume={1.26} />
    <Audio src={staticFile("audio/musica.wav")} volume={(fr) => interpolate(fr / FPS, [0, 0.4, 32.8, 33.2, TOTAL_SECONDS], [0, 0.09, 0.09, 0.2, 0.2], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
    <SoundEffects />
  </AbsoluteFill>
);
