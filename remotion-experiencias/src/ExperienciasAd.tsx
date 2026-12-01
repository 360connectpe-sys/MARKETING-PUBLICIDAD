import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Fonts } from "./components/Fonts";
import { Captions } from "./components/Captions";
import { SceneWindow } from "./components/SceneWindow";
import { SoundEffects } from "./components/Sfx";
import { FPS, S, TOTAL_SECONDS } from "./timing";
import { C } from "./theme";
import { S1Arrival } from "./scenes/S1Arrival";
import { S2Web } from "./scenes/S2Web";
import { S3Brands } from "./scenes/S3Brands";
import { S4Twist } from "./scenes/S4Twist";
import { S5Games } from "./scenes/S5Games";
import { S6Wait } from "./scenes/S6Wait";
import { S7Ecosystem } from "./scenes/S7Ecosystem";
import { S8Return } from "./scenes/S8Return";
import { S9Close } from "./scenes/S9Close";

const DIVE = 6.3; // el plano entra en la pantalla del celular

export const ExperienciasAd: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{ background: C.navy }}>
      <Fonts />
      <SceneWindow from={0} to={DIVE - 0.2} exit="zoom" origin="540px 960px">
        <S1Arrival />
      </SceneWindow>
      <SceneWindow from={DIVE - 0.2} to={S.s3 - 0.12} enter="zoom" exit="slide-up">
        <S2Web />
      </SceneWindow>
      <SceneWindow from={S.s3 - 0.12} to={S.s4} enter="slide-up">
        <S3Brands />
      </SceneWindow>
      <SceneWindow from={S.s4} to={S.s5 - 0.05}>
        <S4Twist />
      </SceneWindow>
      <SceneWindow from={S.s5 - 0.05} to={S.s6 - 0.12} enter="zoom" exit="whip">
        <S5Games />
      </SceneWindow>
      <SceneWindow from={S.s6 - 0.12} to={S.s7 - 0.12} enter="whip" exit="zoom">
        <S6Wait />
      </SceneWindow>
      <SceneWindow from={S.s7 - 0.12} to={S.s8 - 0.12} enter="zoom" exit="radial">
        <S7Ecosystem />
      </SceneWindow>
      <SceneWindow from={S.s8 - 0.12} to={S.s9 - 0.12} enter="radial" exit="zoom">
        <S8Return />
      </SceneWindow>
      <SceneWindow from={S.s9 - 0.12} to={TOTAL_SECONDS + 1} enter="zoom">
        <S9Close />
      </SceneWindow>
      <CutFlash />
      {t < S.s9 - 0.1 && <Captions />}
      {/* Narración original intacta + música (CC BY 3.0) + efectos */}
      <Audio src={staticFile("audio/narracion.wav")} volume={1.26} />
      <Audio
        src={staticFile("audio/musica.wav")}
        volume={(fr) => interpolate(fr / FPS, [0, 0.6, 27.6, 28.1, 29.6, 30.0, 64.9, 65.5, TOTAL_SECONDS], [0, 0.1, 0.1, 0.03, 0.03, 0.11, 0.11, 0.2, 0.2], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
      />
      <SoundEffects />
    </AbsoluteFill>
  );
};

const CUTS = [S.s3 - 0.12, S.s5 - 0.05, 33.28, S.s6 - 0.12, S.s7 - 0.12, S.s9 - 0.12];
const CutFlash: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const c = CUTS.find((x) => t >= x - 0.08 && t < x + 0.4);
  if (c === undefined) return null;
  const k = (t - (c - 0.08)) / 0.48;
  return <AbsoluteFill style={{ background: `linear-gradient(110deg, transparent ${k * 140 - 40}%, rgba(143,220,255,.6) ${k * 140 - 25}%, rgba(255,255,255,.85) ${k * 140 - 20}%, transparent ${k * 140 - 5}%)`, mixBlendMode: "screen" }} />;
};
