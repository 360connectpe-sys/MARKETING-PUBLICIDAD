import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Fonts } from "./components/Fonts";
import { Captions } from "./components/Captions";
import { SceneWindow } from "./components/SceneWindow";
import { SoundEffects } from "./components/Sfx";
import { FPS, S, TOTAL_SECONDS } from "./timing";
import { C } from "./theme";
import { S1Wake } from "./scenes/S1Wake";
import { S2Frame } from "./scenes/S2Frame";
import { S3NoNeed } from "./scenes/S3NoNeed";
import { S4Connect } from "./scenes/S4Connect";
import { S5Skills } from "./scenes/S5Skills";
import { S6Demo } from "./scenes/S6Demo";
import { S7Invite } from "./scenes/S7Invite";
import { S8Close } from "./scenes/S8Close";

export const ConnectiAd: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{ background: C.navy }}>
      <Fonts />
      <SceneWindow from={0} to={S.s2 - 0.12} exit="whip">
        <S1Wake />
      </SceneWindow>
      <SceneWindow from={S.s2 - 0.12} to={S.s3 - 0.15} enter="whip" exit="zoom">
        <S2Frame />
      </SceneWindow>
      <SceneWindow from={S.s3 - 0.15} to={S.s4 - 0.12} enter="radial" exit="zoom">
        <S3NoNeed />
      </SceneWindow>
      <SceneWindow from={S.s4 - 0.12} to={S.s5 - 0.12} enter="zoom" exit="whip">
        <S4Connect />
      </SceneWindow>
      <SceneWindow from={S.s5 - 0.12} to={S.s6 - 0.12} enter="whip" exit="zoom">
        <S5Skills />
      </SceneWindow>
      <SceneWindow from={S.s6 - 0.12} to={S.s7 - 0.1} enter="zoom" exit="slide-up">
        <S6Demo />
      </SceneWindow>
      <SceneWindow from={S.s7 - 0.1} to={S.s8 - 0.12} enter="slide-up" exit="whip">
        <S7Invite />
      </SceneWindow>
      <SceneWindow from={S.s8 - 0.12} to={TOTAL_SECONDS + 1} enter="whip">
        <S8Close />
      </SceneWindow>
      <CutFlash />
      <Captions />
      {/* Narración original intacta + música (CC BY 3.0) + efectos */}
      <Audio src={staticFile("audio/narracion.wav")} volume={1.26} />
      <Audio
        src={staticFile("audio/musica.wav")}
        volume={(fr) => interpolate(fr / FPS, [0, 0.5, 47.1, 47.6, TOTAL_SECONDS], [0, 0.1, 0.1, 0.2, 0.2], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
      />
      <SoundEffects />
    </AbsoluteFill>
  );
};

const CUTS = [S.s3 - 0.15, S.s4 - 0.12, S.s5b - 0.05, S.s5c - 0.05, S.s6 - 0.12, S.s8 - 0.12];
const CutFlash: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const c = CUTS.find((x) => t >= x - 0.08 && t < x + 0.4);
  if (c === undefined) return null;
  const k = (t - (c - 0.08)) / 0.48;
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(110deg, transparent ${k * 140 - 40}%, rgba(143,220,255,.6) ${k * 140 - 25}%, rgba(255,255,255,.85) ${k * 140 - 20}%, transparent ${k * 140 - 5}%)`,
        mixBlendMode: "screen",
      }}
    />
  );
};
