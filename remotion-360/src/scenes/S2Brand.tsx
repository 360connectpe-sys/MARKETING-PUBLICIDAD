import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { T } from "../timing";
import { inOut, lerp, outExpo, pop, prog } from "../components/anim";
import { Background } from "../components/Background";
import { Logo } from "../components/Logo";
import { Plate, PlateName } from "../components/Plate";
import { Kinetic } from "../components/Kinetic";
import { NfcGlyph } from "../components/NfcWaves";

const FAN: { name: PlateName; x: number; y: number; w: number; r: number; from: [number, number]; d: number; z: number }[] = [
  { name: "whatsapp", x: 250, y: 470, w: 340, r: -9, from: [-700, -200], d: 0, z: 1 },
  { name: "tiktok", x: 830, y: 470, w: 340, r: 9, from: [700, -200], d: 0.08, z: 1 },
  { name: "instagram-b", x: 270, y: 690, w: 380, r: -5, from: [-760, 300], d: 0.16, z: 2 },
  { name: "google-negra-cuadrada", x: 810, y: 690, w: 380, r: 6, from: [760, 300], d: 0.24, z: 2 },
  { name: "google-blanca", x: 540, y: 500, w: 340, r: 0, from: [0, 900], d: 0.32, z: 3 },
];

/** Escena 2 — logotipo con animación tecnológica y presentación de las placas. */
export const S2Brand: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const up = prog(frame, 7.45, 8.0, inOut);
  const logoY = lerp(820, 290, up);
  const logoScale = lerp(1.25, 0.72, up);
  // anillos del reveal del logotipo
  const ring = (i: number) => prog(frame, T.marca + i * 0.08, T.marca + 0.9 + i * 0.08, outExpo);
  const ringsOut = prog(frame, 7.3, 7.7);
  return (
    <AbsoluteFill>
      <Background seed="s2" drift={t * 30} />
      {/* reveal: anillos que se dibujan y ráfaga de partículas */}
      <svg style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: 1 - ringsOut }}>
        {[0, 1, 2].map((i) => {
          const r = 190 + i * 70;
          const c = 2 * Math.PI * r;
          return (
            <circle
              key={i}
              cx={540}
              cy={820}
              r={r}
              fill="none"
              stroke={i === 1 ? C.white : C.cyan}
              strokeWidth={i === 1 ? 3 : 6}
              strokeDasharray={`${c * ring(i)} ${c}`}
              transform={`rotate(${-90 + t * (i % 2 ? -40 : 40)} 540 820)`}
              opacity={0.85 - i * 0.2}
            />
          );
        })}
        {new Array(36).fill(0).map((_, i) => {
          const a = (i / 36) * Math.PI * 2 + random(`p${i}`) * 0.3;
          const k = prog(frame, T.marca + 0.1, T.marca + 1.3, outExpo);
          const d = 120 + k * (300 + random(`d${i}`) * 260);
          return <circle key={i} cx={540 + Math.cos(a) * d} cy={820 + Math.sin(a) * d} r={3 + random(`r${i}`) * 4} fill={C.cyan} opacity={(1 - k) * 0.9} />;
        })}
      </svg>
      {/* placas con movimientos independientes */}
      {FAN.slice()
        .sort((a, b) => a.z - b.z)
        .map((p, i) => {
          const k = pop(frame, T.placas + p.d, { damping: 16, stiffness: 120 });
          const lift = prog(frame, T.tecnologia - 0.2, T.tecnologia + 0.4, inOut) * -30;
          return (
            <Plate
              key={p.name}
              name={p.name}
              width={p.w}
              x={p.x + p.from[0] * (1 - k)}
              y={p.y + p.from[1] * (1 - k) + lift}
              rotate={p.r + (1 - k) * (i % 2 ? 25 : -25)}
              float={9}
              phase={i * 1.3}
              opacity={Math.min(1, k * 2)}
            />
          );
        })}
      <Logo x={540} y={logoY} width={560} at={T.marca} scale={logoScale} />
      {/* TECNOLOGÍA NFC + QR */}
      <Kinetic top={985} size={84} words={[{ text: "TECNOLOGÍA", at: T.tecnologia }]} />
      <div style={{ position: "absolute", top: 1085, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 24, alignItems: "center" }}>
        {[
          { at: T.nfc, node: <><NfcGlyph size={58} color={C.navy} progress={interpolate(t, [T.nfc, T.nfc + 0.4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /><span>NFC</span></> },
          { at: T.nfc + 0.25, node: <span style={{ color: C.white, background: "transparent" }}>+</span>, plain: true },
          { at: T.qr, node: <><QrGlyph /><span>QR</span></> },
        ].map((c, i) => {
          const k = pop(frame, c.at, { damping: 11, stiffness: 220 });
          return (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: c.plain ? 0 : "6px 30px 6px 20px",
                borderRadius: 999,
                background: c.plain ? "transparent" : C.cyan,
                color: C.navy,
                fontFamily: FONT,
                fontWeight: 900,
                fontSize: 60,
                transform: `scale(${k})`,
                opacity: Math.min(1, k * 2),
                boxShadow: c.plain ? undefined : `0 0 40px rgba(34,195,255,.55)`,
              }}
            >
              {c.node}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/** Ícono genérico de "escanear QR" (marco de cámara, no un código real). */
const QrGlyph: React.FC = () => (
  <svg width={54} height={54} viewBox="0 0 54 54">
    {[
      "M4 18 V4 H18",
      "M36 4 H50 V18",
      "M50 36 V50 H36",
      "M18 50 H4 V36",
    ].map((d) => (
      <path key={d} d={d} stroke={C.navy} strokeWidth={6} fill="none" strokeLinecap="round" />
    ))}
    <rect x={16} y={16} width={22} height={22} rx={3} fill={C.navy} />
  </svg>
);
