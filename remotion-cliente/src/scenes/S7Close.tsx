import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { kf } from "../components/kf";
import { BurgerBack } from "../ui/Burger";
import { Connecti } from "../characters/Connecti";
import { cPose } from "../components/Extras";
import { PlateGrid } from "../ui/Catalog";
import { Glyph } from "../components/BrandIcon";
import { pop } from "../components/anim";
import { C } from "../theme";
import { FPS } from "../timing";

/** Escena 7 — cierre: los 9 modelos, la marca, la invitación y el contacto. */
export const S7Close: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#0B1F3B" }}>
      <AbsoluteFill style={{ filter: "blur(10px)", transform: "scale(1.08)" }}><BurgerBack /></AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, rgba(13,60,130,.75), rgba(6,14,32,.95) 75%)" }} />
      <div style={{ position: "absolute", left: -200, right: -200, top: 300, height: 900, background: `conic-gradient(from ${t * 20}deg at 50% 50%, rgba(0,212,255,.08) 0 20deg, transparent 20deg 40deg)`, borderRadius: "50%" }} />
      {/* marca */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 180, display: "flex", justifyContent: "center", transform: `scale(${pop(frame, 29.7, { damping: 12 })})` }}>
        <div style={{ padding: "12px 28px", borderRadius: 26, background: "#fff", border: "5px solid #1b1b2f", boxShadow: "0 0 40px rgba(0,212,255,.5)" }}>
          <Img src={staticFile("img/logo.png")} style={{ width: 300, display: "block" }} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 318, textAlign: "center", fontFamily: "Poppins", fontWeight: 900, fontSize: 54, color: "#fff", transform: `translateY(${(1 - pop(frame, 29.9)) * 40}px)`, opacity: pop(frame, 29.9) }}>
        ¡Pide tu placa <span style={{ color: C.yellow }}>NFC + QR</span>!
      </div>
      {/* los 9 modelos */}
      <PlateGrid top={395} rowH={212} cellW={300} ks={(i) => pop(frame, 29.75 + i * 0.07, { damping: 14 })} />
      {/* contacto */}
      <div style={{ position: "absolute", left: 150, width: 600, top: 1040, display: "grid", gap: 10, transform: `scale(${pop(frame, 30.3, { damping: 13 })})` }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, padding: "10px 0", borderRadius: 999, background: "#25D366", color: "#fff", fontFamily: "Poppins", fontWeight: 900, fontSize: 40, border: "4px solid #1b1b2f", transform: `scale(${1 + Math.max(0, Math.sin((t - 30.3) * 5)) * 0.03})` }}>
          <Glyph brand="whatsapp" size={42} /> 974 337 299
        </div>
        <div style={{ textAlign: "center", padding: "6px 0", borderRadius: 999, background: "#fff", color: C.navy, fontFamily: "Poppins", fontWeight: 800, fontSize: 32, border: "4px solid #1b1b2f" }}>360connectpe.lat</div>
      </div>
      <Connecti idPrefix="s7c" pose={cPose(t, { x: 900, y: 1230, scale: 0.36, flip: true, eyes: "happy", smile: 1, armR: [kf(t, [[29.8, 20], [30.1, 150]]), -40], handR: "point", armL: [160, -20 + Math.sin(t * 12) * 22], handL: "open", waves: 1, glow: 0.5, hop: Math.max(0, Math.sin(t * 6)) * 12 })} />
    </AbsoluteFill>
  );
};
