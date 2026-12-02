import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { C, DISPLAY } from "../theme";
import { pop } from "./anim";

/** Logotipo oficial + "PE", con barrido de luz. */
export const BrandLockup: React.FC<{ x: number; y: number; w: number; at: number }> = ({ x, y, w, at }) => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const k = pop(frame, at, { damping: 13, stiffness: 140 });
  const sweep = Math.min(140, Math.max(-40, ((t - at - 0.3) / 0.8) * 180 - 40));
  const h = w * (151 / 530);
  return (
    <div style={{ position: "absolute", left: x - w / 2 - 30, top: y - h / 2 - 20, padding: "20px 30px", borderRadius: 30, background: "#fff", display: "flex", alignItems: "center", gap: 14, transform: `scale(${k})`, opacity: Math.min(1, k * 2), boxShadow: `0 20px 50px rgba(0,0,0,.4), 0 0 50px rgba(0,212,255,.35)`, overflow: "hidden" }}>
      <Img src={staticFile("img/logo.png")} style={{ width: w, display: "block" }} />
      <div style={{ padding: "6px 14px", borderRadius: 12, background: C.yellow, color: C.navy, fontFamily: DISPLAY, fontWeight: 900, fontSize: w * 0.12 }}>PE</div>
      <div style={{ position: "absolute", top: 0, bottom: 0, left: `${sweep}%`, width: "18%", background: "linear-gradient(100deg, transparent, rgba(0,212,255,.35), transparent)", transform: "skewX(-18deg)" }} />
    </div>
  );
};

/** Etiqueta "✓ INCLUIDO" y similares. */
export const Chip: React.FC<{ text: string; at: number; color?: string; ink?: string; size?: number; icon?: React.ReactNode; style?: React.CSSProperties }> = ({ text, at, color = C.yellow, ink = C.navy, size = 38, icon, style }) => {
  const frame = useCurrentFrame();
  const k = pop(frame, at, { damping: 11, stiffness: 230 });
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 12, padding: `${size * 0.3}px ${size * 0.7}px`, borderRadius: 999, background: color, color: ink, fontFamily: DISPLAY, fontWeight: 900, fontSize: size, transform: `scale(${k})`, opacity: Math.min(1, k * 2), boxShadow: `0 12px 30px rgba(0,0,0,.35)`, whiteSpace: "nowrap", ...style }}>
      {icon}
      {text}
    </div>
  );
};

/** Check circular. */
export const Check: React.FC<{ size: number; color?: string }> = ({ size, color = "#22c55e" }) => (
  <svg width={size} height={size} viewBox="0 0 40 40"><circle cx={20} cy={20} r={19} fill={color} /><path d="M11 21 L17.5 27 L29 14" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
