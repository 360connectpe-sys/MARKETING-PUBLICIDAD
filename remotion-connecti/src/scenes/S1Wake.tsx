import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { C } from "../theme";
import { inOut, prog } from "../components/anim";
import { Counter } from "../components/Stage";
import { Actor, usePose } from "../components/Actor";
import { Kinetic } from "../components/Kinetic";
import { NfcWaves } from "../components/NfcWaves";

/** Escena 1 — Connecti despierta sobre el mostrador y saluda al espectador. */
export const S1Wake: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  // cámara: acercamiento al decir "a ti", luego se abre para "dueño de ese negocio"
  const push = prog(frame, 0.7, 2.35, inOut) - prog(frame, 2.7, 3.6, inOut) * 0.7;
  const cam = 1 + push * 0.12;
  const pose = usePose(540, 1188, 1.32);
  const flicker = t < 0.18 ? (Math.floor(t * 60) % 2 ? 0.25 : 0) : 0;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${cam})`, transformOrigin: "540px 1100px" }}>
        <Counter />
        {/* polvo en suspensión iluminado por las lámparas */}
        {new Array(26).fill(0).map((_, i) => (
          <div key={i} style={{ position: "absolute", left: random(`d${i}`) * 1080, top: ((random(`y${i}`) * 1100 + t * (10 + random(`v${i}`) * 14)) % 1100) + 250, width: 4, height: 4, borderRadius: 2, background: "#ffe6a6", opacity: 0.25 + 0.3 * Math.sin(t * 2 + i) }} />
        ))}
        <NfcWaves x={540 + (292 - 200) * 1.32} y={1188 - (540 - 100) * 1.32} at={0.2} until={1.0} size={260} />
        <Actor pose={pose} id="s1" />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "#bfe9ff", opacity: flicker, mixBlendMode: "screen" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(4,12,32,.7) 0%, transparent 24%)" }} />
      <Kinetic top={235} size={130} exitAt={2.15} words={[{ text: "¡HOLA!", at: 0.05, color: "#fff" }]} />
      <Kinetic top={250} size={96} exitAt={4.05} words={[{ text: "SÍ,", at: 2.25 }, { text: "A TI", at: 2.31, color: C.cyan }]} />
    </AbsoluteFill>
  );
};
