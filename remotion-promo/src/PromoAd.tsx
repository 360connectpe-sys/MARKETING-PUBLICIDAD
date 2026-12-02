import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Fonts } from "./components/Fonts";
import { Captions } from "./components/Captions";
import { SceneWindow } from "./components/SceneWindow";
import { SoundEffects } from "./components/Sfx";
import { FPS, S, TOTAL_SECONDS } from "./timing";
import { C } from "./theme";
import { S1Street } from "./scenes/S1Street";
import { S2Web } from "./scenes/S2Web";
import { S3Hosting } from "./scenes/S3Hosting";
import { S4Editor } from "./scenes/S4Editor";
import { S5Catalog } from "./scenes/S5Catalog";
import { S6Share } from "./scenes/S6Share";
import { S7Business } from "./scenes/S7Business";
import { S8Calendar } from "./scenes/S8Calendar";
import { S9Close } from "./scenes/S9Close";

export const PromoAd: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{ background: C.navy }}>
      <Fonts />
      <SceneWindow from={0} to={S.s2}>
        <S1Street />
      </SceneWindow>
      <SceneWindow from={S.s2} to={S.s3 - 0.12} exit="whip">
        <S2Web />
      </SceneWindow>
      <SceneWindow from={S.s3 - 0.12} to={S.s4 - 0.12} enter="whip" exit="zoom">
        <S3Hosting />
      </SceneWindow>
      <SceneWindow from={S.s4 - 0.12} to={S.s5 - 0.12} enter="zoom" exit="whip">
        <S4Editor />
      </SceneWindow>
      <SceneWindow from={S.s5 - 0.12} to={S.s6 - 0.12} enter="whip" exit="zoom">
        <S5Catalog />
      </SceneWindow>
      <SceneWindow from={S.s6 - 0.12} to={S.s7 - 0.12} enter="zoom" exit="slide-up">
        <S6Share />
      </SceneWindow>
      <SceneWindow from={S.s7 - 0.12} to={S.s8 - 0.12} enter="slide-up" exit="zoom">
        <S7Business />
      </SceneWindow>
      <SceneWindow from={S.s8 - 0.12} to={S.s9 - 0.15} enter="zoom" exit="zoom">
        <S8Calendar />
      </SceneWindow>
      <SceneWindow from={S.s9 - 0.15} to={TOTAL_SECONDS + 1} enter="radial">
        <S9Close />
      </SceneWindow>
      <CutFlash />
      {t < 53.4 && <Captions />}
      {/* Narración original intacta + música (CC BY 3.0) + efectos */}
      <Audio src={staticFile("audio/narracion.wav")} volume={1.26} />
      <Audio src={staticFile("audio/musica.wav")} volume={(fr) => interpolate(fr / FPS, [0, 0.5, 56.3, 56.9, TOTAL_SECONDS], [0, 0.1, 0.1, 0.2, 0.2], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
      <SoundEffects />
    </AbsoluteFill>
  );
};

const CUTS = [S.s3 - 0.12, S.s4 - 0.12, S.s5 - 0.12, S.s6 - 0.12, S.s7 - 0.12, S.s8 - 0.12, S.s9 - 0.15];
const CutFlash: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const c = CUTS.find((x) => t >= x - 0.08 && t < x + 0.4);
  if (c === undefined) return null;
  const k = (t - (c - 0.08)) / 0.48;
  return <AbsoluteFill style={{ background: `linear-gradient(110deg, transparent ${k * 140 - 40}%, rgba(0,212,255,.55) ${k * 140 - 25}%, rgba(255,255,255,.85) ${k * 140 - 20}%, transparent ${k * 140 - 5}%)`, mixBlendMode: "screen" }} />;
};
