import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { kf } from "../components/kf";
import { TechBg } from "../ui/Bg";
import { Qr } from "../ui/Qr";
import { Connecti } from "../characters/Connecti";
import { cPose, idle } from "../components/Extras";
import { BigPhone } from "../ui/Apps";
import { DESTS } from "../ui/Screens";
import { DestIcon } from "../ui/DestIcon";
import { Kinetic } from "../components/Kinetic";
import { pop } from "../components/anim";
import { C } from "../theme";
import { FPS } from "../timing";

const HUB = 21.0; // todos los destinos conectados al mismo QR

/** Escena 4 — un QR, todos los destinos: cada pantalla aparece al nombrarse. */
export const S4Destinations: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const white = kf(t, [[13.74, 1], [14.1, 0]]);
  const idx = DESTS.reduce((a, d, i) => (t >= d.at - 0.05 ? i : a), -1);
  const hub = kf(t, [[HUB - 0.05, 0], [HUB + 0.35, 1]]);
  const phoneIn = pop(frame, 14.0, { damping: 15 });
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#0B1F3B" }}>
      <TechBg cam={(t - 13.74) * 30 + idx * 60} floor={1180} />
      {/* fondo que toma el color de cada destino */}
      {idx >= 0 && <AbsoluteFill style={{ background: `radial-gradient(circle at 560px 760px, ${DESTS[idx].color}55, transparent 60%)` }} />}
      {/* QR de origen con Connecty como guía */}
      <div style={{ opacity: 1 - hub }}>
        <div style={{ position: "absolute", left: 40, top: 560, transform: `scale(${pop(frame, 13.9)})` }}><Qr size={220} glow={0.5} /></div>
        <svg style={{ position: "absolute", inset: 0 }} width={1080} height={1920}>
          <path d="M 262 670 C 300 640, 320 700, 380 690" stroke="#00D4FF" strokeWidth={7} fill="none" strokeDasharray="16 12" strokeDashoffset={-t * 120} />
        </svg>
        <Connecti idPrefix="s4c" pose={cPose(t, { x: 150, y: 1184, scale: 0.5, ...idle(t), eyes: "happy", smile: 1, armR: [kf(t, [[14.2, 20], [14.6, 140]]), -20], handR: "point", armL: [25, 15], handL: "mitten", lookX: 0.8, lookY: -0.5, waves: 1, glow: 0.3, hop: idx >= 0 ? Math.max(0, Math.sin((t - DESTS[idx].at) * 9)) * 14 * Math.exp(-(t - DESTS[idx].at) * 3) : 0 })} />
      </div>
      {/* celular central: la pantalla cambia con una máscara lateral */}
      <div style={{ position: "absolute", left: 0, top: 0, opacity: 1 - hub, transform: `translateY(${(1 - phoneIn) * 900}px) scale(${1 - hub * 0.4})`, transformOrigin: "570px 800px" }}>
        <BigPhone x={390} y={430} w={360} glow={0.7}>
          <div style={{ position: "absolute", inset: 0, background: "#0B1F3B" }} />
          {DESTS.map((d, i) => {
            if (i > idx + 0 || i < idx - 1) return null;
            const k = interpolate(t, [d.at - 0.05, d.at + 0.22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const S = d.Screen;
            return (
              <div key={d.key} style={{ position: "absolute", inset: 0, clipPath: `inset(0 0 0 ${(1 - k) * 100}%)` }}>
                <S t={t - d.at} />
              </div>
            );
          })}
        </BigPhone>
      </div>
      {/* ícono y nombre del destino, al ser mencionado */}
      {idx >= 0 && hub < 1 && DESTS.map((d, i) => {
        if (i !== idx) return null;
        const k = pop(frame, d.at, { damping: 11 });
        return (
          <div key={d.key} style={{ position: "absolute", left: 770, top: 560, width: 290, textAlign: "center", opacity: 1 - hub }}>
            <div style={{ display: "flex", justifyContent: "center", transform: `scale(${k}) rotate(${(1 - k) * -20}deg)` }}><DestIcon k={d.key} size={150} /></div>
            <div style={{ marginTop: 18, fontFamily: "Poppins", fontWeight: 900, fontSize: 36, lineHeight: 1.1, color: "#fff", opacity: k, textShadow: "0 4px 16px rgba(0,0,0,.5)" }}>{d.label}</div>
          </div>
        );
      })}
      {/* registro de destinos ya mostrados */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 352, display: "flex", justifyContent: "center", gap: 12, opacity: 1 - hub }}>
        {DESTS.map((d, i) => (i <= idx ? <div key={d.key} style={{ transform: `scale(${pop(frame, d.at + 0.1)})` }}><DestIcon k={d.key} size={64} /></div> : <div key={d.key} style={{ width: 64, height: 64, borderRadius: 17, border: "3px dashed rgba(255,255,255,.3)" }} />))}
      </div>
      {/* composición final: todos los destinos conectados a un mismo QR */}
      {hub > 0 && (
        <AbsoluteFill style={{ opacity: hub }}>
          <svg style={{ position: "absolute", inset: 0 }} width={1080} height={1920}>
            {DESTS.map((d, i) => {
              const a = -Math.PI / 2 + (i / DESTS.length) * Math.PI * 2;
              const x = 540 + Math.cos(a) * 360, y = 760 + Math.sin(a) * 330;
              return <line key={d.key} x1={540} y1={760} x2={540 + (x - 540) * hub} y2={760 + (y - 760) * hub} stroke="#00D4FF" strokeWidth={5} strokeDasharray="14 10" strokeDashoffset={-t * 100} />;
            })}
          </svg>
          <div style={{ position: "absolute", left: 540 - 150, top: 760 - 150, transform: `scale(${0.6 + 0.4 * hub})` }}><Qr size={300} glow={0.9} /></div>
          {DESTS.map((d, i) => {
            const a = -Math.PI / 2 + (i / DESTS.length) * Math.PI * 2 + (t - HUB) * 0.25;
            const x = 540 + Math.cos(a) * 360 * hub, y = 760 + Math.sin(a) * 330 * hub;
            return <div key={d.key} style={{ position: "absolute", left: x - 50, top: y - 50 }}><DestIcon k={d.key} size={100} /></div>;
          })}
        </AbsoluteFill>
      )}
      <AbsoluteFill style={{ background: "#fff", opacity: white }} />
      <Kinetic top={190} size={70} words={[{ text: "UN MISMO QR,", at: 13.8 }, { text: "", at: 0, br: true }, { text: "MIL DESTINOS", at: 14.73, color: C.cyan }]} />
    </AbsoluteFill>
  );
};
