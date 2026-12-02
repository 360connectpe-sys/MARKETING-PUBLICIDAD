import React from "react";

/** Laptop vectorial con reflejo; la pantalla recibe cualquier contenido (1280 × 800 interno). */
export const Laptop: React.FC<{ x: number; y: number; w: number; children?: React.ReactNode; glow?: number }> = ({ x, y, w, children, glow = 0.6 }) => {
  const sw = w * 0.86;
  const sh = sw * 0.625;
  const sc = sw / 1280;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y, width: w }}>
      <div style={{ position: "relative", margin: "0 auto", width: sw + 24, height: sh + 30, borderRadius: 22, background: "linear-gradient(160deg,#3a4152,#11151f)", padding: "14px 12px 16px", boxShadow: `0 30px 80px rgba(0,0,0,.55), 0 0 ${80 * glow}px rgba(0,212,255,${0.35 * glow})` }}>
        <div style={{ position: "relative", width: sw, height: sh, borderRadius: 8, overflow: "hidden", background: "#000" }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 800, transform: `scale(${sc})`, transformOrigin: "0 0" }}>{children}</div>
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(115deg, rgba(255,255,255,.14) 0%, transparent 28%)" }} />
        </div>
      </div>
      {/* base */}
      <div style={{ position: "relative", height: w * 0.045, margin: "-2px -0px 0", borderRadius: "4px 4px 18px 18px", background: "linear-gradient(180deg,#cfd6e2,#8b94a6)", boxShadow: "0 18px 30px rgba(0,0,0,.45)" }}>
        <div style={{ position: "absolute", left: "42%", right: "42%", top: 0, height: "40%", borderRadius: "0 0 10px 10px", background: "#9aa3b4" }} />
      </div>
    </div>
  );
};

/** Cursor de mouse. */
export const Cursor: React.FC<{ x: number; y: number; press?: number }> = ({ x, y, press = 0 }) => (
  <svg width={54} height={62} viewBox="0 0 24 28" style={{ position: "absolute", left: x - 4, top: y - 2, transform: `scale(${1 - press * 0.15})`, filter: "drop-shadow(0 6px 8px rgba(0,0,0,.45))" }}>
    <path d="M2 2 L2 22 L7.5 17 L11 25 L14.5 23.5 L11 16 L18 16 Z" fill="#fff" stroke="#111" strokeWidth={1.6} strokeLinejoin="round" />
  </svg>
);
