import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { kf } from "../components/kf";
import { Set } from "../ui/Sets";
import { CAST, Toon } from "../characters/Toon";
import { BASE_POSE, Connecti } from "../characters/Connecti";
import { Plate, PlateName } from "../components/Plate";
import { Glyph } from "../components/BrandIcon";
import { pop } from "../components/anim";
import { blinkAt, talkAt } from "../components/talk";
import { C } from "../theme";
import { FPS } from "../timing";

const GRID: { name: PlateName; x: number; y: number; w: number }[] = [
  { name: "google-blanca", x: 395, y: 430, w: 270 },
  { name: "instagram-b", x: 695, y: 450, w: 300 },
  { name: "tiktok", x: 395, y: 700, w: 280 },
  { name: "whatsapp", x: 695, y: 700, w: 280 },
];

/** Escena 7 — cierre: Jimmy y Connecti con las cuatro placas, marca y contacto. */
export const S7Close: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Set kind="estudio" />
      {/* marca */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 190, display: "flex", justifyContent: "center", transform: `scale(${pop(frame, 22.25, { damping: 12 })})` }}>
        <div style={{ padding: "16px 32px", borderRadius: 28, background: "#fff", border: "5px solid #1b1b2f", boxShadow: "0 0 40px rgba(0,212,255,.45)" }}>
          <Img src={staticFile("img/logo.png")} style={{ width: 330, display: "block" }} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 340, textAlign: "center", fontFamily: "Poppins", fontWeight: 900, fontSize: 52, color: "#fff", letterSpacing: 1 }}>
        {["Acerca.", "Conecta.", "Crece."].map((w, i) => (
          <span key={w} style={{ display: "inline-block", margin: "0 10px", color: i === 2 ? C.yellow : i === 1 ? C.cyan : "#fff", transform: `translateY(${(1 - pop(frame, 22.5 + i * 0.25)) * 40}px)`, opacity: pop(frame, 22.5 + i * 0.25) }}>{w}</span>
        ))}
      </div>
      {/* las cuatro placas reales */}
      {GRID.map((g, i) => {
        const k = pop(frame, 22.6 + i * 0.12, { damping: 14 });
        return <Plate key={g.name} name={g.name} width={g.w} x={g.x} y={g.y + (1 - k) * 600} float={6} phase={i * 1.3} opacity={Math.min(1, k * 2)} />;
      })}
      {/* contacto */}
      <div style={{ position: "absolute", left: 230, right: 230, top: 990, display: "grid", gap: 10, transform: `scale(${pop(frame, 23.2, { damping: 13 })})` }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, padding: "12px 0", borderRadius: 999, background: "#25D366", color: "#fff", fontFamily: "Poppins", fontWeight: 900, fontSize: 40, border: "4px solid #1b1b2f" }}>
          <Glyph brand="whatsapp" size={44} /> 974 337 299
        </div>
        <div style={{ textAlign: "center", padding: "8px 0", borderRadius: 999, background: "#fff", color: C.navy, fontFamily: "Poppins", fontWeight: 800, fontSize: 34, border: "4px solid #1b1b2f" }}>360connectpe.lat</div>
      </div>
      {/* Jimmy señala, Connecti saluda */}
      <Toon look={CAST.jimmy} id="s7-jimmy" p={{ x: 150, y: 1200, scale: 0.62, armR: [kf(t, [[22.4, 20], [22.8, 130]]), -30], handR: "point", face: "grin", talk: talkAt(t), lookX: 0.6, lookY: -0.4, blink: blinkAt(t, 4) }} />
      <Connecti idPrefix="s7c" pose={{ ...BASE_POSE, x: 925, y: 1195, scale: 0.5, armR: [160, -25 + Math.sin(t * 12) * 25], handR: "open", eyes: "happy", smile: 1, waves: 1, glow: 0.4 }} />
    </AbsoluteFill>
  );
};
