import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FPS } from "../timing";

/** Fondo tecnológico en capas (degradado, retícula en perspectiva, halos y partículas con parallax). */
export const TechBg: React.FC<{ cam?: number; hue?: "blue" | "deep"; floor?: number }> = ({ cam = 0, hue = "blue", floor = 1330 }) => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ background: hue === "deep" ? "radial-gradient(ellipse at 50% 38%, #12408a 0%, #0B1F3B 55%, #050d1f 100%)" : "radial-gradient(ellipse at 50% 30%, #1d6fe0 0%, #0d3f8f 45%, #0B1F3B 100%)" }} />
      {/* halos lejanos */}
      <div style={{ position: "absolute", left: 140 - cam * 0.15, top: 260, width: 520, height: 520, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,212,255,.22), transparent 70%)" }} />
      <div style={{ position: "absolute", left: 560 - cam * 0.2, top: 640, width: 620, height: 620, borderRadius: "50%", background: "radial-gradient(circle, rgba(13,140,255,.25), transparent 70%)" }} />
      {/* retícula del piso en perspectiva */}
      <svg style={{ position: "absolute", left: 0, top: floor, width: 1080, height: 1920 - floor }} viewBox={`0 0 1080 ${1920 - floor}`}>
        <defs>
          <linearGradient id="floorFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B1F3B" stopOpacity={0.2} /><stop offset="1" stopColor="#050d1f" stopOpacity={1} /></linearGradient>
        </defs>
        {[...Array(15)].map((_, i) => {
          const x = 540 + (i - 7) * 120 - (cam % 120) * 0.6;
          return <line key={i} x1={540 + (x - 540) * 0.25} y1={0} x2={540 + (x - 540) * 2.4} y2={1920 - floor} stroke="rgba(0,212,255,.25)" strokeWidth={2} />;
        })}
        {[...Array(8)].map((_, i) => {
          const y = Math.pow((i + ((t * 0.4) % 1)) / 8, 1.8) * (1920 - floor);
          return <line key={i} x1={0} y1={y} x2={1080} y2={y} stroke="rgba(0,212,255,.18)" strokeWidth={2} />;
        })}
        <rect width={1080} height={1920 - floor} fill="url(#floorFade)" />
        <rect width={1080} height={4} fill="rgba(0,212,255,.6)" />
      </svg>
      {/* partículas con parallax */}
      {[...Array(28)].map((_, i) => {
        const depth = 0.3 + (i % 4) * 0.25;
        const x = ((i * 173 - cam * depth) % 1180 + 1180) % 1180 - 50;
        const y = 1300 - ((t * 30 * depth + i * 89) % 1150);
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: 4 + depth * 6, height: 4 + depth * 6, borderRadius: "50%", background: i % 3 ? "#00D4FF" : "#ffffff", opacity: 0.18 + depth * 0.25 }} />;
      })}
    </AbsoluteFill>
  );
};

/** Pedestal luminoso. */
export const Pedestal: React.FC<{ x: number; y: number; w: number; glow?: number }> = ({ x, y, w, glow = 1 }) => (
  <div style={{ position: "absolute", left: x - w / 2, top: y, width: w }}>
    <div style={{ height: w * 0.16, borderRadius: "50%", background: "linear-gradient(180deg,#e9f4ff,#9cc7f5)", border: "4px solid #0B1F3B", boxShadow: `0 0 ${50 * glow}px rgba(0,212,255,.8)` }} />
    <div style={{ margin: "-6% auto 0", width: "86%", height: w * 0.12, borderRadius: "0 0 50% 50%", background: "linear-gradient(180deg,#5aa3ee,#1d5fc4)", border: "4px solid #0B1F3B", borderTop: "none" }} />
  </div>
);
