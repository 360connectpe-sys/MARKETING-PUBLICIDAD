import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { T } from "../timing";
import { outExpo, pop, prog } from "../components/anim";
import { Background } from "../components/Background";

const Slash: React.FC<{ k: number }> = ({ k }) => (
  <line x1={18} y1={18} x2={18 + 64 * k} y2={18 + 64 * k} stroke="#ff4d6d" strokeWidth={9} strokeLinecap="round" />
);

const ICONS = {
  apps: (k: number, t: number) => (
    <svg width={150} height={150} viewBox="0 0 100 100">
      <rect x={30} y={10} width={40} height={78} rx={8} fill="none" stroke="#fff" strokeWidth={6} />
      <path d={`M50 ${28 + Math.sin(t * 8) * 3} v26 m-11 -11 l11 11 l11 -11`} stroke={C.cyan} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Slash k={k} />
    </svg>
  ),
  cables: (k: number, t: number) => (
    <svg width={150} height={150} viewBox="0 0 100 100">
      <rect x={34} y={18} width={32} height={30} rx={6} fill="none" stroke="#fff" strokeWidth={6} />
      <path d="M42 18 v-10 M58 18 v-10" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
      <path d={`M50 48 C 50 70 ${30 + Math.sin(t * 5) * 4} 70 30 92`} stroke={C.cyan} strokeWidth={6} fill="none" strokeLinecap="round" />
      <Slash k={k} />
    </svg>
  ),
  bateria: (k: number, t: number) => (
    <svg width={150} height={150} viewBox="0 0 100 100">
      <rect x={14} y={30} width={64} height={40} rx={8} fill="none" stroke="#fff" strokeWidth={6} />
      <rect x={80} y={42} width={8} height={16} rx={3} fill="#fff" />
      <rect x={21} y={37} width={50 * (0.25 + 0.75 * Math.abs(Math.sin(t * 2)))} height={26} rx={4} fill={C.cyan} />
      <Slash k={k} />
    </svg>
  ),
};

const ROWS = [
  { key: "apps" as const, at: T.sinApps, a: "SIN DESCARGAR", b: "APLICACIONES" },
  { key: "cables" as const, at: T.sinCables, a: "SIN", b: "CABLES" },
  { key: "bateria" as const, at: T.sinBaterias, a: "SIN", b: "BATERÍAS" },
];

/** Escena 4 — tres beneficios con íconos animados y entradas rápidas. */
export const S4Benefits: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  return (
    <AbsoluteFill>
      <Background seed="s4" hue="blue" drift={t * 50} />
      {/* rayos diagonales de velocidad */}
      <AbsoluteFill style={{ opacity: 0.35 }}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: ((i * 330 - t * 1400) % 1800) + 1500,
              top: 200 + i * 200,
              width: 420,
              height: 6,
              borderRadius: 3,
              background: `linear-gradient(90deg, transparent, ${C.cyan})`,
              transform: "rotate(-12deg)",
            }}
          />
        ))}
      </AbsoluteFill>
      {ROWS.map((r, i) => {
        const k = pop(frame, r.at, { damping: 15, stiffness: 210 });
        const slash = prog(frame, r.at + 0.18, r.at + 0.42, outExpo);
        const latest = ROWS.filter((x) => t >= x.at).length - 1 === i;
        const y = 330 + i * 285;
        return (
          <div
            key={r.key}
            style={{
              position: "absolute",
              left: 80,
              width: 840,
              top: y,
              height: 240,
              borderRadius: 40,
              background: latest ? "linear-gradient(120deg, rgba(34,195,255,.28), rgba(21,112,255,.18))" : "rgba(255,255,255,.07)",
              border: `3px solid ${latest ? C.cyan : "rgba(143,220,255,.25)"}`,
              boxShadow: latest ? "0 0 60px rgba(34,195,255,.35)" : undefined,
              display: "flex",
              alignItems: "center",
              gap: 34,
              padding: "0 40px",
              transform: `translateX(${(1 - k) * 1100}px) scale(${latest ? 1 : 0.95})`,
              opacity: t < r.at ? 0 : 1,
            }}
          >
            <div style={{ width: 170, height: 170, borderRadius: 36, background: "rgba(4,12,32,.55)", display: "grid", placeItems: "center", flexShrink: 0 }}>
              {ICONS[r.key](slash, t)}
            </div>
            <div style={{ fontFamily: FONT, color: "#fff", lineHeight: 1.02 }}>
              <div style={{ fontWeight: 700, fontSize: 46, color: C.sky }}>{r.a}</div>
              <div style={{ fontWeight: 900, fontSize: 70, letterSpacing: -1 }}>{r.b}</div>
            </div>
            <div style={{ marginLeft: "auto", transform: `scale(${pop(frame, r.at + 0.35, { damping: 9 })})` }}>
              <svg width={78} height={78} viewBox="0 0 100 100">
                <circle cx={50} cy={50} r={46} fill={C.cyan} />
                <path d="M28 52 L44 67 L73 36" stroke={C.navy} strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        );
      })}
      <div
        style={{
          position: "absolute",
          top: 210,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: 44,
          letterSpacing: 6,
          color: C.cyan,
          opacity: interpolate(t, [T.s4 - 0.1, T.s4 + 0.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        SIMPLE DE USAR
      </div>
    </AbsoluteFill>
  );
};
