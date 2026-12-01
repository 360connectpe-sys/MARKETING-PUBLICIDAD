import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { T } from "../timing";
import { outExpo, pop, prog } from "../components/anim";
import { Background } from "../components/Background";
import { Plate } from "../components/Plate";
import { BrandBadge, Brand } from "../components/BrandIcon";
import { Kinetic } from "../components/Kinetic";

const HUB = { x: 540, y: 700 };
const NOTES: { brand: Brand; title: string; body: string; at: number; x: number; y: number; stars?: boolean }[] = [
  { brand: "instagram", title: "Instagram", body: "Nuevo seguidor", at: 32.2, x: 50, y: 410 },
  { brand: "whatsapp", title: "WhatsApp", body: "Nuevo mensaje", at: 32.75, x: 540, y: 455 },
  { brand: "google", title: "Google", body: "Nueva reseña", at: 33.3, x: 50, y: 830, stars: true },
  { brand: "tiktok", title: "TikTok", body: "Nuevo seguidor", at: 33.8, x: 540, y: 875 },
  { brand: "facebook", title: "Facebook", body: "Le gusta tu página", at: 34.25, x: 290, y: 1020 },
];

/** Escena 6 — los clientes siguen, escriben y reseñan: notificaciones y conexiones vivas. */
export const S6Digital: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const globe = prog(frame, 34.3, 35.1, outExpo);
  const notesOut = prog(frame, 35.25, 35.6);
  return (
    <AbsoluteFill>
      <Background seed="s6" drift={t * 25} />
      {/* globo digital (mundo digital) */}
      <svg style={{ position: "absolute", left: HUB.x - 430, top: HUB.y - 430, width: 860, height: 860, opacity: 0.25 + globe * 0.6, transform: `scale(${0.75 + globe * 0.35})` }} viewBox="-430 -430 860 860">
        <circle r={400} fill="none" stroke={C.cyan} strokeWidth={3} opacity={0.7} />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const ph = ((t * 0.25 + i / 6) % 1) * Math.PI;
          return <ellipse key={i} rx={Math.abs(Math.cos(ph)) * 400} ry={400} fill="none" stroke={C.cyan} strokeWidth={2} opacity={0.55} />;
        })}
        {[-0.6, -0.3, 0, 0.3, 0.6].map((k) => (
          <ellipse key={k} cy={k * 400} rx={Math.sqrt(1 - k * k) * 400} ry={Math.sqrt(1 - k * k) * 70} fill="none" stroke={C.cyan} strokeWidth={2} opacity={0.45} />
        ))}
      </svg>
      {/* líneas de conexión con pulsos que viajan */}
      <svg style={{ position: "absolute", inset: 0, width: 1080, height: 1920, opacity: 1 - notesOut }}>
        {NOTES.map((n, i) => {
          const cx = n.x + 200;
          const cy = n.y + 60;
          const draw = prog(frame, n.at - 0.25, n.at + 0.05);
          const len = Math.hypot(cx - HUB.x, cy - HUB.y);
          const pulse = ((t - n.at) * 1.4 + i * 0.2) % 1;
          return (
            <g key={i}>
              <line x1={HUB.x} y1={HUB.y} x2={HUB.x + (cx - HUB.x) * draw} y2={HUB.y + (cy - HUB.y) * draw} stroke={C.cyan} strokeWidth={4} strokeDasharray="12 12" strokeDashoffset={-t * 60} opacity={0.75} />
              {t > n.at && <circle cx={HUB.x + (cx - HUB.x) * pulse} cy={HUB.y + (cy - HUB.y) * pulse} r={10} fill="#fff" opacity={1 - pulse * 0.4} style={{ filter: `drop-shadow(0 0 10px ${C.cyan})` }} />}
              <text x={0} y={0} opacity={0}>{len}</text>
            </g>
          );
        })}
      </svg>
      {/* la placa como centro de la conexión */}
      <div style={{ position: "absolute", left: HUB.x - 160, top: HUB.y - 160, width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle, rgba(34,195,255,.45), transparent 70%)", transform: `scale(${1 + Math.sin(t * 4) * 0.08})` }} />
      <Plate name="google-feedback" width={340} x={HUB.x} y={HUB.y - 120} float={8} scale={0.85 + 0.15 * pop(frame, T.s6)} style={{ opacity: 1 - globe * 0.0 }} />
      {/* notificaciones */}
      {NOTES.map((n, i) => {
        const k = pop(frame, n.at, { damping: 13, stiffness: 200 });
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: n.x,
              top: n.y,
              width: 400,
              padding: "18px 20px",
              borderRadius: 26,
              background: "rgba(255,255,255,.96)",
              boxShadow: "0 20px 50px rgba(0,0,0,.4)",
              display: "flex",
              gap: 16,
              alignItems: "center",
              transform: `scale(${k}) translateY(${(1 - k) * 40}px)`,
              opacity: Math.min(1, k * 2) * (1 - notesOut),
              fontFamily: FONT,
            }}
          >
            <BrandBadge brand={n.brand} size={78} />
            <div>
              <div style={{ fontWeight: 600, fontSize: 24, color: "#5f6368" }}>{n.title}</div>
              <div style={{ fontWeight: 800, fontSize: 29, color: "#111", whiteSpace: "nowrap" }}>{n.body}</div>
              {n.stars && <div style={{ color: "#fbbc04", fontSize: 30, letterSpacing: 3, lineHeight: 1 }}>{"★★★★★".slice(0, Math.max(0, Math.min(5, Math.floor((t - n.at - 0.2) / 0.1))))}</div>}
            </div>
          </div>
        );
      })}
      <Kinetic top={230} size={80} exitAt={34.3} words={[{ text: "FACILITA LA", at: T.s6 }, { text: "", at: 0, br: true }, { text: "CONEXIÓN", at: T.conexion, color: C.cyan }]} />
      <Kinetic top={230} size={76} words={[{ text: "LLEVA TU NEGOCIO", at: 34.42 }, { text: "", at: 0, br: true }, { text: "AL MUNDO", at: 35.36 }, { text: "DIGITAL", at: 35.82, color: C.cyan }]} />
    </AbsoluteFill>
  );
};
