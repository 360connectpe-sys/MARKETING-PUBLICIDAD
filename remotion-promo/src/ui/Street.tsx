import React from "react";
import { LogoMark } from "./Site";
import { C } from "../theme";

/** Calle comercial nocturna en vector. Mundo de 2400 × 1920; la escena mueve la cámara. */
const STORE_W = 540;
export const STORES = [
  { x: 120, kind: "restaurante" as const },
  { x: 680, kind: "barberia" as const },
  { x: 1240, kind: "cafeteria" as const },
  { x: 1800, kind: "tienda" as const },
];
export const STREET_W = 2420;

const Facade: React.FC<{ x: number; kind: "restaurante" | "barberia" | "cafeteria" | "tienda"; t: number; lit: number }> = ({ x, kind, t, lit }) => {
  const top = 520;
  const base = 1300;
  const wall = { restaurante: "linear-gradient(180deg,#7a4a2c,#4e2c18)", barberia: "linear-gradient(180deg,#1f2433,#111520)", cafeteria: "linear-gradient(180deg,#6b4a32,#3d2a1d)", tienda: "linear-gradient(180deg,#1f4fa8,#163a7d)" }[kind];
  const logo = { restaurante: "chef", barberia: "scissors", cafeteria: "cup", tienda: "hanger" }[kind] as "chef";
  const glow = 0.7 + 0.3 * Math.sin(t * 3 + x);
  return (
    <div style={{ position: "absolute", left: x, top, width: STORE_W, height: base - top }}>
      {/* techo */}
      <div style={{ position: "absolute", left: -20, right: -20, top: -40, height: 56, borderRadius: 8, background: "#2a3142", boxShadow: "0 10px 24px rgba(0,0,0,.4)" }} />
      {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 90 + i * 170, top: 10, width: 14, height: 8, borderRadius: 4, background: "#ffe7a8", boxShadow: "0 0 30px 12px rgba(255,220,150,.55)" }} />)}
      <div style={{ position: "absolute", inset: 0, top: 16, background: wall }} />
      {kind === "restaurante" && <div style={{ position: "absolute", left: 0, right: 0, top: 16, height: 240, background: "repeating-linear-gradient(90deg, rgba(0,0,0,.18) 0 4px, transparent 4px 34px)" }} />}
      {/* letrero */}
      <div style={{ position: "absolute", left: STORE_W / 2 - 80, top: 70, width: 160, height: 160, borderRadius: 80, display: "grid", placeItems: "center", border: `5px solid rgba(255,240,220,${glow * lit})`, boxShadow: `0 0 ${30 * glow * lit}px rgba(255,225,170,${0.8 * lit}), inset 0 0 20px rgba(255,225,170,${0.4 * lit})` }}>
        <LogoMark kind={logo} size={96} color={`rgba(255,244,228,${0.4 + 0.6 * glow * lit})`} />
      </div>
      {/* toldo */}
      {(kind === "restaurante" || kind === "cafeteria") && (
        <div style={{ position: "absolute", left: -10, right: -10, top: 270, height: 90, background: kind === "restaurante" ? "repeating-linear-gradient(90deg,#c1121f 0 60px,#f4f4f4 60px 120px)" : "#5a3a24", clipPath: "polygon(0 0,100% 0,96% 100%,4% 100%)", boxShadow: "0 12px 20px rgba(0,0,0,.35)" }} />
      )}
      {kind === "tienda" && <div style={{ position: "absolute", left: 0, right: 0, top: 270, height: 16, background: C.cyan, boxShadow: `0 0 20px ${C.cyan}` }} />}
      {kind === "barberia" && <div style={{ position: "absolute", left: 30, right: 30, top: 266, height: 10, background: "#fff", boxShadow: "0 0 24px #fff" }} />}
      {/* vidriera con interior iluminado */}
      <div style={{ position: "absolute", left: 30, right: 30, top: 370, bottom: 0, borderRadius: "10px 10px 0 0", background: "linear-gradient(180deg,#ffe0a8,#f6b86a)", border: "10px solid #1a1f2b", overflow: "hidden", opacity: 0.6 + 0.4 * lit }}>
        {kind === "restaurante" && [0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 30 + i * 150, top: 160, width: 110, height: 16, borderRadius: 8, background: "#7a4a2c" }} />)}
        {kind === "restaurante" && [0, 1].map((i) => <div key={i} style={{ position: "absolute", left: 60 + i * 230, top: 30, width: 20, height: 40, borderRadius: "10px 10px 4px 4px", background: "#2b2f3a" }} />)}
        {kind === "barberia" && (
          <>
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,#cfe6ff,#8db5e0)" }} />
            <div style={{ position: "absolute", left: 160, top: 120, width: 140, height: 160, borderRadius: "30px 30px 10px 10px", background: "#1b1b2f" }} />
            {[0, 1, 2, 3].map((i) => <div key={i} style={{ position: "absolute", left: 40 + i * 30, top: 40, width: 18, height: 50, borderRadius: 4, background: ["#e63946", "#2f6bff", "#ffc107", "#3fae6e"][i] }} />)}
          </>
        )}
        {kind === "cafeteria" && [0, 1, 2, 3].map((i) => <div key={i} style={{ position: "absolute", left: 40 + i * 110, top: 200, width: 70, height: 60, borderRadius: "0 0 20px 20px", background: "#fff" }} />)}
        {kind === "tienda" && (
          <>
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,#f2f6ff,#d8e4fb)" }} />
            {[0, 1].map((i) => (
              <div key={i} style={{ position: "absolute", left: 90 + i * 200, top: 40 }}>
                <div style={{ width: 40, height: 40, borderRadius: 20, background: "#e8e8ee", margin: "0 auto" }} />
                <div style={{ width: 100, height: 160, borderRadius: "30px 30px 10px 10px", background: i ? "#f472b6" : "#1f2f5c", marginTop: 6 }} />
              </div>
            ))}
          </>
        )}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(115deg, rgba(255,255,255,.35) 0%, transparent 30%, transparent 60%, rgba(255,255,255,.18) 70%, transparent 80%)" }} />
      </div>
      {kind === "barberia" && (
        <div style={{ position: "absolute", left: -6, top: 380, width: 40, height: 170, borderRadius: 20, overflow: "hidden", border: "5px solid #dfe6ee", background: "#fff" }}>
          <div style={{ position: "absolute", inset: -60, background: "repeating-linear-gradient(45deg,#e63946 0 16px,#fff 16px 32px,#1d4ed8 32px 48px,#fff 48px 64px)", transform: `translateY(${(t * 60) % 90}px)` }} />
        </div>
      )}
    </div>
  );
};

export const Street: React.FC<{ t: number; lit?: number }> = ({ t, lit = 1 }) => (
  <>
    {/* cielo nocturno con arcos de luz */}
    <div style={{ position: "absolute", left: -400, top: -400, width: STREET_W + 800, height: 2800, background: "linear-gradient(180deg,#0b1f3b 0%,#0e3a7a 45%,#0b1f3b 80%)" }} />
    <svg style={{ position: "absolute", left: -200, top: -100, width: STREET_W + 400, height: 1200 }}>
      <ellipse cx={(STREET_W + 400) / 2} cy={1100} rx={1500} ry={900} fill="none" stroke={C.cyan} strokeWidth={6} opacity={0.6} />
      <ellipse cx={(STREET_W + 400) / 2} cy={1100} rx={1500} ry={900} fill="none" stroke={C.cyan} strokeWidth={22} opacity={0.12} />
    </svg>
    {/* edificios del fondo */}
    {[...Array(10)].map((_, i) => <div key={i} style={{ position: "absolute", left: i * 260 - 100, top: 260 + (i * 97) % 160, width: 220, height: 400, background: "#0a1a36", opacity: 0.85 }} />)}
    {STORES.map((s) => <Facade key={s.kind} x={s.x} kind={s.kind} t={t} lit={lit} />)}
    {/* árboles */}
    {[60, 1180, 2330].map((x, i) => (
      <div key={i} style={{ position: "absolute", left: x, top: 440 }}>
        <div style={{ position: "absolute", left: 30, top: 200, width: 18, height: 660, background: "#3b2a1f" }} />
        {[0, 1, 2, 3].map((k) => <div key={k} style={{ position: "absolute", left: -60 + k * 40 + Math.sin(t + k) * 4, top: 40 + (k % 2) * 60, width: 170, height: 150, borderRadius: "50%", background: k % 2 ? "#3a8f3f" : "#4fae4f", opacity: 0.95 }} />)}
      </div>
    ))}
    {/* vereda y pista */}
    <div style={{ position: "absolute", left: -400, top: 1300, width: STREET_W + 800, height: 140, background: "linear-gradient(180deg,#9aa6b8,#6f7a8c)" }} />
    {[...Array(40)].map((_, i) => <div key={i} style={{ position: "absolute", left: -400 + i * 90, top: 1300, width: 3, height: 140, background: "rgba(0,0,0,.15)" }} />)}
    <div style={{ position: "absolute", left: -400, top: 1440, width: STREET_W + 800, height: 26, background: "#d5dbe6" }} />
    <div style={{ position: "absolute", left: -400, top: 1466, width: STREET_W + 800, height: 900, background: "linear-gradient(180deg,#1d2a44,#0b1326)" }} />
    <div style={{ position: "absolute", left: -400, top: 1480, width: STREET_W + 800, height: 300, background: "linear-gradient(180deg, rgba(255,210,150,.18), transparent)" }} />
    {/* macetas */}
    {[90, 640, 1200, 1760, 2320].map((x, i) => (
      <div key={i} style={{ position: "absolute", left: x, top: 1210 }}>
        <div style={{ width: 90, height: 90, background: "#b9c0cb", borderRadius: 6 }} />
        {[0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", left: -10 + k * 30, top: -60 + (k % 2) * 16, width: 70, height: 70, borderRadius: "50%", background: "#3fae6e" }} />)}
      </div>
    ))}
  </>
);
