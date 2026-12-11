import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { C } from "../theme";

/** Escenarios 2D por capas. `drift` desplaza la cámara (parallax: fondo lento, primer plano rápido). */
export type SetKind = "negocio" | "ropa" | "cafe" | "restaurante" | "estudio";

const INK = "#1b1b2f";
const outline = { border: `5px solid ${INK}` } as const;

const Lamp: React.FC<{ x: number; t: number; color?: string; i: number }> = ({ x, t, color = "#ffd27a", i }) => (
  <div style={{ position: "absolute", left: x, top: 0, transform: `rotate(${Math.sin(t * 1.4 + i) * 2}deg)`, transformOrigin: "0 0" }}>
    <div style={{ position: "absolute", left: -2, top: 0, width: 4, height: 250, background: INK }} />
    <div style={{ position: "absolute", left: -60, top: 246, width: 120, height: 56, borderRadius: "60px 60px 10px 10px", background: color, ...outline }} />
    <div style={{ position: "absolute", left: -200, top: 300, width: 400, height: 700, background: "radial-gradient(ellipse at 50% 0%, rgba(255,226,160,.35), transparent 70%)", clipPath: "polygon(38% 0, 62% 0, 100% 100%, 0 100%)" }} />
  </div>
);

const Plant: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `scale(${s})`, transformOrigin: "50% 100%" }}>
    <div style={{ position: "absolute", left: -45, top: 0, width: 90, height: 90, borderRadius: "10px 10px 26px 26px", background: "#e9dccb", ...outline }} />
    {[0, 1, 2, 3, 4].map((k) => (
      <div key={k} style={{ position: "absolute", left: -14, top: -130, width: 28, height: 140, borderRadius: "50%", background: k % 2 ? "#2f8f5b" : "#3fae6e", border: `4px solid ${INK}`, transform: `rotate(${-50 + k * 25 + Math.sin(t * 1.3 + k) * 3}deg)`, transformOrigin: "50% 100%" }} />
    ))}
  </div>
);

/** Mostrador en primer plano. */
export const Counter: React.FC<{ top: number; color: string; drift: number }> = ({ top, color, drift }) => (
  <>
    <div style={{ position: "absolute", left: -80 - drift * 0.2, right: -80 + drift * 0.2, top, height: 34, borderRadius: 14, background: "#f4f1ea", ...outline }} />
    <div style={{ position: "absolute", left: -80 - drift * 0.2, right: -80 + drift * 0.2, top: top + 30, height: 900, background: `linear-gradient(180deg, ${color}, #0d1426)`, ...outline }} />
    {[0, 1, 2, 3, 4].map((k) => (
      <div key={k} style={{ position: "absolute", left: 20 + k * 240 - drift * 0.2, top: top + 70, width: 200, height: 400, borderRadius: 20, border: "4px solid rgba(255,255,255,.12)" }} />
    ))}
  </>
);

export const Set: React.FC<{ kind: SetKind; drift?: number; counterTop?: number }> = ({ kind, drift = 0, counterTop = 1080 }) => {
  const t = useCurrentFrame() / 30;
  const back = -drift * 0.35;
  const mid = -drift * 0.7;
  if (kind === "estudio")
    return (
      <AbsoluteFill style={{ overflow: "hidden", background: `radial-gradient(ellipse 120% 70% at 50% 35%, #1d5fc4 0%, ${C.navy} 60%, #06122a 100%)` }}>
        <svg style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}>
          {[0, 1, 2].map((i) => (
            <ellipse key={i} cx={540} cy={1300} rx={500 + i * 180 + Math.sin(t + i) * 10} ry={160 + i * 60} fill="none" stroke={C.cyan} strokeWidth={4 - i} opacity={0.5 - i * 0.12} />
          ))}
        </svg>
        {[...Array(24)].map((_, i) => (
          <div key={i} style={{ position: "absolute", left: random(`e${i}`) * 1080, top: ((random(`f${i}`) * 1900 - t * (12 + random(`g${i}`) * 18)) % 1900 + 1900) % 1900, width: 5, height: 5, borderRadius: 3, background: i % 3 ? C.cyan : C.yellow, opacity: 0.5 }} />
        ))}
        <div style={{ position: "absolute", left: 0, right: 0, top: 1180, height: 800, background: "linear-gradient(180deg, rgba(0,212,255,.18), rgba(6,18,42,.95) 30%)" }} />
      </AbsoluteFill>
    );
  const wall = { negocio: ["#f3e7d7", "#e3d2bb"], ropa: ["#f4e9f6", "#ddc8e6"], cafe: ["#f1dfc8", "#d8b994"], restaurante: ["#2f3d63", "#22304f"] }[kind];
  const counterColor = { negocio: "#2f6bff", ropa: "#7c3aed", cafe: "#7a4a2c", restaurante: "#8a3b2b" }[kind];
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* pared */}
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${wall[0]}, ${wall[1]})` }} />
      <div style={{ position: "absolute", left: -100, right: -100, top: 760, height: 330, background: kind === "restaurante" ? "repeating-linear-gradient(90deg,#7a4a2c 0 48px,#6a3f25 48px 52px)" : "rgba(0,0,0,.05)" }} />
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${back}px)` }}>
        {kind === "negocio" && (
          <>
            {[0, 1, 2].map((r) => (
              <div key={r} style={{ position: "absolute", left: 80, width: 920, top: 400 + r * 150, height: 16, background: "#8a5a3c", ...outline }}>
                {[...Array(8)].map((_, k) => (
                  <div key={k} style={{ position: "absolute", bottom: 16, left: 20 + k * 112, width: 70, height: 70 + ((k + r) % 3) * 20, borderRadius: 12, background: ["#ff7a59", C.blue, C.yellow, "#3fae6e", "#a78bfa"][(k + r) % 5], border: `4px solid ${INK}` }} />
                ))}
              </div>
            ))}
            
          </>
        )}
        {kind === "ropa" && (
          <>
            {[0, 1].map((r) => (
              <div key={r} style={{ position: "absolute", left: 60 + r * 520, top: 380, width: 460, height: 10, background: "#3b3b4f", ...outline }}>
                {[...Array(6)].map((_, k) => (
                  <div key={k} style={{ position: "absolute", left: 20 + k * 72, top: 8, width: 60, height: 200 + (k % 2) * 40, borderRadius: "16px 16px 8px 8px", background: ["#f472b6", "#60a5fa", "#fbbf24", "#a78bfa", "#34d399", "#f87171"][(k + r) % 6], border: `4px solid ${INK}`, transform: `rotate(${Math.sin(t * 1.5 + k) * 2}deg)`, transformOrigin: "50% 0" }} />
                ))}
              </div>
            ))}
            
          </>
        )}
        {kind === "cafe" && (
          <>
            <div style={{ position: "absolute", left: 90, top: 330, width: 420, height: 300, borderRadius: 18, background: "#2b1d14", ...outline, padding: 26, boxSizing: "border-box" }}>
              {["ESPRESSO", "LATTE", "CAPUCHINO", "MOKACCINO"].map((m) => <div key={m} style={{ fontFamily: "Poppins", fontWeight: 700, fontSize: 30, color: "#f5d9b8", marginBottom: 14 }}>{m} ·····</div>)}
            </div>
            <div style={{ position: "absolute", left: 600, top: 470, width: 300, height: 260, borderRadius: 20, background: "#c9ced8", ...outline }}>
              <div style={{ position: "absolute", left: 40, top: 40, width: 220, height: 60, borderRadius: 10, background: "#1b1b2f" }} />
              {[0, 1].map((k) => <div key={k} style={{ position: "absolute", left: 70 + k * 110, top: 120, width: 40, height: 60, background: "#555", borderRadius: "0 0 10px 10px", border: `3px solid ${INK}` }} />)}
            </div>
            {[0, 1, 2].map((k) => {
              const ph = (t * 0.7 + k / 3) % 1;
              return <div key={k} style={{ position: "absolute", left: 690 + k * 50, top: 640 - ph * 200, width: 34, height: 60, borderRadius: "50%", background: "rgba(255,255,255,.6)", opacity: 1 - ph }} />;
            })}
          </>
        )}
        {kind === "restaurante" && (
          <>
            <div style={{ position: "absolute", left: 120, top: 330, width: 840, height: 330, borderRadius: 20, background: "#1b130d", ...outline, overflow: "hidden" }}>
              {[0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", left: 60 + k * 90, top: 30, width: 56, height: 56, borderRadius: "50%", border: "6px solid #9aa4b5", borderTopColor: "transparent" }} />)}
              {[0, 1, 2, 3].map((k) => {
                const ph = (t * 0.6 + k / 4) % 1;
                return <div key={k} style={{ position: "absolute", left: 520 + Math.sin(t * 2 + k) * 20, top: 220 - ph * 180, width: 46, height: 70, borderRadius: "50%", background: "rgba(255,255,255,.35)", opacity: 1 - ph }} />;
              })}
              <div style={{ position: "absolute", left: 460, top: 230, width: 160, height: 30, borderRadius: "0 0 50px 50px", background: "#333", border: `4px solid ${INK}` }} />
            </div>
            
          </>
        )}
      </div>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${mid}px)` }}>
        {[180, 900].map((x, i) => <Lamp key={i} x={x} t={t} i={i} color={kind === "restaurante" ? "#d9a441" : kind === "ropa" ? "#f9a8d4" : "#ffd27a"} />)}
        <Plant x={60} y={counterTop - 90} t={t} s={0.9} />
        <Plant x={1030} y={counterTop - 90} t={t} s={0.9} />
      </div>
      <Counter top={counterTop} color={counterColor} drift={drift} />
    </AbsoluteFill>
  );
};
