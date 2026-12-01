import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Fonts } from "./components/Fonts";
import { Captions } from "./components/Captions";
import { SceneWindow } from "./components/SceneWindow";
import { SoundEffects } from "./components/Sfx";
import { FPS, T, TOTAL_SECONDS } from "./timing";
import { C } from "./theme";
import { S1Hook } from "./scenes/S1Hook";
import { S2Brand } from "./scenes/S2Brand";
import { S3Demo } from "./scenes/S3Demo";
import { S4Benefits } from "./scenes/S4Benefits";
import { S5Business } from "./scenes/S5Business";
import { S6Digital } from "./scenes/S6Digital";
import { S7Cta } from "./scenes/S7Cta";
import { S8Close } from "./scenes/S8Close";

export const ConnectAd: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  return (
    <AbsoluteFill style={{ background: C.navy }}>
      <Fonts />
      <SceneWindow from={0} to={T.s2 - 0.15} exit="zoom" origin="440px 890px">
        <S1Hook />
      </SceneWindow>
      <SceneWindow from={T.s2 - 0.15} to={T.s3 - 0.18} enter="radial" origin="440px 890px" exit="whip">
        <S2Brand />
      </SceneWindow>
      <SceneWindow from={T.s3 - 0.18} to={T.s4 - 0.2} enter="whip" exit="zoom">
        <S3Demo />
      </SceneWindow>
      <SceneWindow from={T.s4 - 0.2} to={T.s5 - 0.12} enter="zoom" exit="slide-up">
        <S4Benefits />
      </SceneWindow>
      <SceneWindow from={T.s5 - 0.12} to={T.s6 - 0.15} enter="slide-up" exit="whip">
        <S5Business />
      </SceneWindow>
      <SceneWindow from={T.s6 - 0.15} to={T.s7 - 0.15} enter="whip" exit="zoom">
        <S6Digital />
      </SceneWindow>
      <SceneWindow from={T.s7 - 0.15} to={T.s8 - 0.12} enter="radial" exit="zoom">
        <S7Cta />
      </SceneWindow>
      <SceneWindow from={T.s8 - 0.12} to={TOTAL_SECONDS + 1} enter="zoom">
        <S8Close />
      </SceneWindow>
      {/* destello de luz que acompaña cada corte */}
      <CutFlash />
      {t < T.s8 - 0.1 && <Captions />}
      {/* Audio: narración original intacta + música (CC BY 3.0) + efectos */}
      <Audio src={staticFile("audio/narracion.wav")} volume={1.26} />
      <Audio
        src={staticFile("audio/musica.wav")}
        volume={(fr) =>
          interpolate(fr / FPS, [0, 0.6, 44.9, 45.6, TOTAL_SECONDS], [0.0, 0.1, 0.1, 0.22, 0.22], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        }
      />
      <SoundEffects />
    </AbsoluteFill>
  );
};

const CUTS = [T.s3 - 0.18, T.s4 - 0.2, T.s5 - 0.12, T.s6 - 0.15, T.s7 - 0.15, T.s8 - 0.12];
const CutFlash: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const c = CUTS.find((x) => t >= x - 0.05 && t < x + 0.45);
  if (c === undefined) return null;
  const k = (t - (c - 0.05)) / 0.5;
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(110deg, transparent ${k * 140 - 40}%, rgba(143,220,255,.55) ${k * 140 - 25}%, rgba(255,255,255,.75) ${k * 140 - 20}%, transparent ${k * 140 - 5}%)`,
        mixBlendMode: "screen",
        pointerEvents: "none",
      }}
    />
  );
};
