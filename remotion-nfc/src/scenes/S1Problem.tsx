import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { kf } from "../components/kf";
import { Set } from "../ui/Sets";
import { CAST, Toon } from "../characters/Toon";
import { BASE_POSE, Connecti } from "../characters/Connecti";
import { BigPhone, SearchFail } from "../ui/Apps";
import { Plate, PlateName } from "../components/Plate";
import { Bulb } from "../components/Bulb";
import { Kinetic } from "../components/Kinetic";
import { pop } from "../components/anim";
import { blinkAt, talkAt } from "../components/talk";
import { C } from "../theme";
import { FPS } from "../timing";

const PLATES: PlateName[] = ["google-blanca", "instagram-b", "tiktok", "whatsapp"];

/** Escena 1 — el cliente no encuentra el negocio; Connecti llega con la idea. */
export const S1Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const fail = t > 1.85;
  const cK = pop(frame, 2.75, { damping: 11, stiffness: 160 });
  const idea = kf(t, [[3.0, 0], [3.25, 1]]);
  const phoneOut = interpolate(t, [2.7, 3.0], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${1 + t * 0.012})`, transformOrigin: "540px 1000px" }}>
        <Set kind="negocio" drift={t * 25} />
        {/* Jimmy preocupado, habla a cámara */}
        <Toon look={CAST.jimmy} id="s1-jimmy" p={{ x: 250, y: 1330, scale: 1.0, armL: t > 0.6 && t < 2.6 ? [70, -40] : [20, 10], handL: "open", armR: [kf(t, [[1.7, 20], [2.0, 95]]), -10], handR: t > 1.9 ? "point" : "ball", face: "flat", talk: talkAt(t), brow: kf(t, [[0, 0.2], [1.9, 0.9], [3.0, 0.9], [3.3, 0.3]]), lookX: t > 1.6 ? 0.7 : 0.2, headTilt: kf(t, [[1.8, 0], [2.2, 6]]), blink: blinkAt(t, 1) }} />
        {/* cliente buscando en su celular */}
        <Toon look={CAST.cliente3} id="s1-cli" p={{ x: 820, y: 1330, scale: 0.95, flip: true, armR: [60, -110], handR: "phone", armL: fail ? [160, -120] : [20, 10], handL: "ball", face: fail ? "o" : "smile", brow: fail ? 1 : 0.2, lookY: fail ? 0 : 0.6, headTilt: fail ? Math.sin(t * 6) * 4 : 0, blink: blinkAt(t, 2) }} />
        {fail && (
          <div style={{ position: "absolute", left: 830, top: 650, fontFamily: "Poppins", fontWeight: 900, fontSize: 90, color: "#1b1b2f", transform: `scale(${pop(frame, 1.9)}) rotate(10deg)` }}>?</div>
        )}
      </AbsoluteFill>
      {/* lo que ve en su celular */}
      <div style={{ position: "absolute", left: 0, top: 0, opacity: phoneOut, transform: `translateY(${(1 - pop(frame, 0.35, { damping: 15 })) * 1500}px)` }}>
        <BigPhone x={400} y={420} w={280} rot={4}>
          <SearchFail t={t - 0.5} />
        </BigPhone>
      </div>
      {/* Connecti llega con una idea y presenta las placas */}
      {t > 2.7 && (
        <>
          {PLATES.map((p, i) => {
            const k = pop(frame, 3.35 + i * 0.12, { damping: 13 });
            const a = -2.4 + i * 0.53;
            return <Plate key={p} name={p} width={190} x={540 + Math.cos(a) * 330 * k} y={830 + Math.sin(a) * 260 * k} rotate={(a + 1.57) * 20} float={6} phase={i} opacity={Math.min(1, k * 2)} />;
          })}
          <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${(1 - cK) * 1200}px)` }}>
            <Connecti idPrefix="s1c" pose={{ ...BASE_POSE, x: 540, y: 1290, scale: 0.85, eyes: idea > 0.5 ? "happy" : "wide", browL: 1, browR: 1, armR: [kf(t, [[3.0, 20], [3.3, 160]]), -20], handR: "point", armL: [kf(t, [[3.3, 20], [3.6, 120]]), 20], handL: "open", squash: 1 + Math.sin(t * 9) * 0.02, waves: 1, glow: idea * 0.7, mouthOpen: idea > 0.5 ? 0.4 : 0, smile: 1 }} />
          </div>
          <div style={{ position: "absolute", left: 540 + 70, top: 1290 - 0.85 * 520 - 150, transform: `scale(${pop(frame, 3.0, { damping: 8 })})` }}>
            <Bulb size={90} on={idea} />
          </div>
        </>
      )}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(6,18,42,.65) 0%, transparent 22%)" }} />
      <Kinetic top={200} size={66} words={[{ text: "¿TODAVÍA LES PIDES", at: 0 }, { text: "", at: 0, br: true }, { text: "QUE TE BUSQUEN?", at: 1.83, color: C.yellow }]} />
    </AbsoluteFill>
  );
};
