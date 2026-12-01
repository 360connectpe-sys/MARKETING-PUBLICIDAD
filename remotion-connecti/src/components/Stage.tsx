import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C } from "../theme";

/** Interior de un local con mostrador; se reutiliza con distintos ángulos y luces. */
export const Counter: React.FC<{ top?: number; drift?: number; warm?: number }> = ({ top = 1185, drift = 0, warm = 0.32 }) => {
  const t = useCurrentFrame() / 30;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg,#0b1d48 0%,#14348a 55%,#0b1d48 100%)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(115deg, transparent 0 28%, rgba(143,220,255,.10) 28% 38%, transparent 38% 52%, rgba(143,220,255,.07) 52% 57%, transparent 57%)", transform: `translateX(${-t * 6 - drift * 0.3}px)` }} />
      {/* estantería del fondo */}
      <div style={{ position: "absolute", left: 60 - drift * 0.4, top: top - 760, width: 960, height: 520 }}>
        {[0, 1, 2].map((r) => (
          <div key={r} style={{ position: "absolute", left: 0, right: 0, top: r * 160 + 130, height: 14, borderRadius: 7, background: "#0a1838" }}>
            {new Array(9).fill(0).map((_, k) => (
              <div key={k} style={{ position: "absolute", bottom: 14, left: 20 + k * 104, width: 60, height: 62 + ((k + r) % 3) * 20, borderRadius: 10, background: ["#1c56c9", "#22c3ff", "#2f6bff", "#8fdcff", "#1570ff"][(k + r) % 5], opacity: 0.4 }} />
            ))}
          </div>
        ))}
      </div>
      {/* lámparas */}
      {[180, 540, 900].map((lx, i) => (
        <div key={i} style={{ position: "absolute", left: lx - drift * 0.6, top: 0, transform: `rotate(${Math.sin(t * 1.5 + i) * 2.5}deg)`, transformOrigin: "0 0" }}>
          <div style={{ position: "absolute", left: -2, top: 0, width: 4, height: 230, background: "#061026" }} />
          <div style={{ position: "absolute", left: -56, top: 226, width: 112, height: 52, borderRadius: "56px 56px 10px 10px", background: "#0a1838" }} />
          <div style={{ position: "absolute", left: -180, top: 268, width: 360, height: 620, background: `radial-gradient(ellipse at 50% 0%, rgba(255,226,160,${warm}), transparent 70%)`, clipPath: "polygon(38% 0, 62% 0, 100% 100%, 0 100%)" }} />
          <div style={{ position: "absolute", left: -18, top: 268, width: 36, height: 18, borderRadius: 18, background: "#ffe6a6", boxShadow: "0 0 40px 18px rgba(255,220,140,.5)" }} />
        </div>
      ))}
      {/* mostrador */}
      <div style={{ position: "absolute", left: -80, right: -80, top, height: 30, borderRadius: 16, background: "linear-gradient(180deg,#eef5ff,#a9c1ea)" }} />
      <div style={{ position: "absolute", left: -80, right: -80, top: top + 26, height: 900, background: "linear-gradient(180deg,#14348a,#0a1a3d)" }} />
      <div style={{ position: "absolute", left: -80, right: -80, top: top + 30, height: 6, background: C.cyan, boxShadow: `0 0 30px ${C.cyan}`, opacity: 0.75 }} />
      {[0, 1, 2, 3].map((k) => (
        <div key={k} style={{ position: "absolute", left: 30 + k * 260 - drift * 1.2, top: top + 70, width: 230, height: 520, borderRadius: 22, background: "linear-gradient(180deg,rgba(47,107,255,.22),rgba(10,26,61,0))", border: "2px solid rgba(143,220,255,.14)" }} />
      ))}
    </AbsoluteFill>
  );
};

/** Sombra suave bajo objetos apoyados en el mostrador. */
export const ContactShadow: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <div style={{ position: "absolute", left: x - w / 2, top: y - 12, width: w, height: 24, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(0,8,30,.5), transparent 70%)" }} />
);
