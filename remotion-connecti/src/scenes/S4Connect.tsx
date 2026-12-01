import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { outExpo, pop, prog } from "../components/anim";
import { Background } from "../components/Background";
import { Actor, usePose } from "../components/Actor";
import { handWorld } from "../character/acting";
import { NfcWaves } from "../components/NfcWaves";
import { BrandBadge, Brand } from "../components/BrandIcon";
import { Avatar, Stopwatch } from "../components/Props";
import { Kinetic } from "../components/Kinetic";

const CLIENTS = [
  { y: 560, skin: "#f1c19c", hair: "#2b1b12", shirt: "#ff7a45", at: 17.35 },
  { y: 760, skin: "#8d5a3b", hair: "#111", shirt: "#22c3ff", at: 17.55 },
  { y: 960, skin: "#e9b48f", hair: "#6b3a1e", shirt: "#a78bfa", at: 17.75 },
];
const NETS: { b: Brand; y: number; at: number }[] = [
  { b: "instagram", y: 500, at: 18.6 },
  { b: "facebook", y: 650, at: 18.75 },
  { b: "tiktok", y: 800, at: 18.9 },
  { b: "whatsapp", y: 950, at: 19.05 },
  { b: "google", y: 1100, at: 19.2 },
];

/** Escena 4 — con un gesto activa las ondas NFC y conecta clientes con redes sociales. */
export const S4Connect: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const pose = usePose(540, 1180, 1.08);
  const hub = { x: 540, y: 1180 - 300 * 1.08 };
  const hl = handWorld(pose, "L");
  const hr = handWorld(pose, "R");
  const sw = prog(frame, 19.75, 20.68);
  const net = 1 - prog(frame, 19.55, 19.85);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Background seed="s4" drift={t * 15} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1180, height: 760, background: "linear-gradient(180deg,rgba(4,12,32,.4),rgba(4,12,32,.9))" }} />
      {/* conexiones */}
      <svg style={{ position: "absolute", inset: 0, width: 1080, height: 1920, opacity: net }}>
        {CLIENTS.map((c, i) => {
          const d = prog(frame, c.at, c.at + 0.35);
          const ph = ((t - c.at) * 1.3) % 1;
          return (
            <g key={i}>
              <line x1={150} y1={c.y} x2={150 + (hub.x - 150) * d} y2={c.y + (hub.y - c.y) * d} stroke={C.cyan} strokeWidth={4} strokeDasharray="10 10" strokeDashoffset={-t * 50} />
              {t > c.at + 0.35 && <circle cx={150 + (hub.x - 150) * ph} cy={c.y + (hub.y - c.y) * ph} r={9} fill="#fff" />}
            </g>
          );
        })}
        {NETS.map((n, i) => {
          const d = prog(frame, n.at, n.at + 0.3);
          const ph = ((t - n.at) * 1.3 + 0.5) % 1;
          return (
            <g key={i}>
              <line x1={hub.x} y1={hub.y} x2={hub.x + (890 - hub.x) * d} y2={hub.y + (n.y - hub.y) * d} stroke={C.cyan} strokeWidth={4} strokeDasharray="10 10" strokeDashoffset={-t * 50} />
              {t > n.at + 0.3 && <circle cx={hub.x + (890 - hub.x) * ph} cy={hub.y + (n.y - hub.y) * ph} r={9} fill="#fff" />}
            </g>
          );
        })}
      </svg>
      <NfcWaves x={hl.x} y={hl.y} at={16.75} until={19.4} size={300} />
      <NfcWaves x={hr.x} y={hr.y} at={16.85} until={19.4} size={300} />
      <Actor pose={pose} id="s4" />
      {CLIENTS.map((c, i) => {
        const k = pop(frame, c.at, { damping: 12 });
        return (
          <div key={i} style={{ position: "absolute", left: 150 - 60, top: c.y - 60, transform: `scale(${k * net})` }}>
            <Avatar size={120} skin={c.skin} hair={c.hair} shirt={c.shirt} />
          </div>
        );
      })}
      {NETS.map((n) => {
        const k = pop(frame, n.at, { damping: 10, stiffness: 220 });
        return (
          <div key={n.b} style={{ position: "absolute", left: 890 - 55, top: n.y - 55, transform: `scale(${k * net})` }}>
            <BrandBadge brand={n.b} size={110} />
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 60, top: 1050, width: 200, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.sky, opacity: prog(frame, 17.6, 17.9) * net }}>Tus clientes</div>
      <Kinetic top={230} size={80} exitAt={19.55} words={[{ text: "CONECTO A", at: 16.71 }, { text: "", at: 0, br: true }, { text: "TUS CLIENTES", at: 17.57, color: C.cyan }]} />
      {/* cronómetro: en cuestión de segundos */}
      {t > 19.7 && (
        <div style={{ position: "absolute", left: 540 - 110, top: 300, transform: `scale(${pop(frame, 19.7, { damping: 11 })})` }}>
          <Stopwatch size={220} angle={sw * Math.PI * 6} progress={sw} />
        </div>
      )}
      <Kinetic top={590} size={86} words={[{ text: "EN", at: 20.5 }, { text: "SEGUNDOS", at: 20.68, color: C.cyan }]} />
    </AbsoluteFill>
  );
};
