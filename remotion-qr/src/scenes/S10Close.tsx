import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { kf } from "../components/kf";
import { TechBg } from "../ui/Bg";
import { Connecti } from "../characters/Connecti";
import { cPose, idle } from "../components/Extras";
import { BrandBadge, Glyph } from "../components/BrandIcon";
import { pop } from "../components/anim";
import { C } from "../theme";
import { FPS } from "../timing";

const INK = "#1b1b2f";
const SEVEN = 52.26;
const FINAL = 53.4; // composición final estable

/** Escena 10 — prueba gratuita de 7 días y cierre con contacto. */
export const S10Close: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const R = kf(t, [[48.9, 0], [49.4, 2300]]);
  const fin = kf(t, [[FINAL, 0], [FINAL + 0.5, 1]]);
  const seven = pop(frame, SEVEN, { damping: 8, stiffness: 160 });
  // salto de celebración con anticipación y aterrizaje
  const jump = t > 49.45 && t < 50.0 ? Math.sin(((t - 49.45) / 0.55) * Math.PI) * 170 : 0;
  const sq = t < 49.3 ? 1 : t < 49.45 ? 0.84 : t < 50.0 ? 1.08 : kf(t, [[50.0, 0.82], [50.15, 1.04], [50.3, 1]]);
  const cx = kf(t, [[FINAL, 540], [FINAL + 0.5, 930]]);
  const cy = kf(t, [[FINAL, 1100], [FINAL + 0.5, 1186]]);
  const cs = kf(t, [[FINAL, 0.7], [FINAL + 0.5, 0.4]]);
  const wave = t > 58.4;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#050d1f", clipPath: `circle(${R}px at 540px 960px)` }}>
      <TechBg hue="deep" cam={(t - 48.9) * 12} floor={1250} />
      {/* ondas digitales suaves */}
      {[0, 1, 2, 3].map((i) => { const u = ((t * 0.35) + i / 4) % 1; return <div key={i} style={{ position: "absolute", left: 540 - u * 900, top: 700 - u * 900, width: u * 1800, height: u * 1800, borderRadius: "50%", border: "3px solid rgba(0,212,255,.35)", opacity: 1 - u }} />; })}
      {/* fase 1: ¡pide tu prueba gratuita! + 7 DÍAS */}
      <div style={{ opacity: 1 - fin }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 200, textAlign: "center", fontFamily: "Poppins", fontWeight: 900, fontSize: 68, lineHeight: 1.05, color: "#fff", opacity: kf(t, [[50.81, 0], [51.0, 1]]), transform: `scale(${kf(t, [[50.81, 1.25], [51.05, 1]])})` }}>¡PIDE TU PRUEBA<br /><span style={{ color: C.cyan }}>GRATUITA!</span></div>
        {t > SEVEN - 0.05 && (
          <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", alignItems: "center", gap: 20 }}>
            <div style={{ position: "absolute", left: 540 - 260, top: -40, width: 520, height: 520, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,193,7,.45), transparent 65%)", transform: `scale(${seven})` }} />
            <div style={{ fontFamily: "Poppins", fontWeight: 900, fontSize: 330, lineHeight: 1, color: C.yellow, textShadow: "0 12px 0 #b45309, 0 0 80px rgba(255,193,7,.7)", transform: `scale(${seven})` }}>7</div>
            <div style={{ fontFamily: "Poppins", fontWeight: 900, fontSize: 96, lineHeight: 0.95, color: "#fff", opacity: Math.min(1, seven), transform: `translateX(${(1 - seven) * 80}px)` }}>DÍAS<br /><span style={{ color: C.cyan, fontSize: 70 }}>GRATIS</span></div>
          </div>
        )}
        {t > SEVEN && [...Array(14)].map((_, i) => { const a = (i / 14) * Math.PI * 2; const u = Math.min(1, (t - SEVEN) * 1.6); return <div key={i} style={{ position: "absolute", left: 540 + Math.cos(a) * 320 * u, top: 560 + Math.sin(a) * 260 * u, width: 12, height: 12, borderRadius: "50%", background: i % 2 ? "#fff" : "#00D4FF", opacity: 1 - u }} />; })}
      </div>
      {/* fase 2: composición final con el contacto */}
      {fin > 0 && (
        <div style={{ opacity: fin }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 170, display: "flex", justifyContent: "center", transform: `translateY(${(1 - fin) * -60}px)` }}>
            <div style={{ padding: "12px 30px", borderRadius: 28, background: "#fff", border: `5px solid ${INK}`, boxShadow: "0 0 50px rgba(0,212,255,.55)" }}><Img src={staticFile("img/logo.png")} style={{ width: 330, display: "block" }} /></div>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 320, textAlign: "center", fontFamily: "Poppins", fontWeight: 900, fontSize: 52, color: "#fff" }}>¡PIDE TU <span style={{ color: C.cyan }}>PRUEBA GRATUITA!</span></div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 395, display: "flex", justifyContent: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "6px 34px", borderRadius: 999, background: "linear-gradient(90deg,#FFC107,#ffdd57)", border: `5px solid ${INK}`, boxShadow: `0 0 ${30 + 15 * Math.sin(t * 4)}px rgba(255,193,7,.7)` }}>
              <span style={{ fontFamily: "Poppins", fontWeight: 900, fontSize: 120, lineHeight: 1, color: INK }}>7</span>
              <span style={{ fontFamily: "Poppins", fontWeight: 900, fontSize: 52, lineHeight: 1, color: INK }}>DÍAS<br />GRATIS</span>
            </div>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 538, display: "flex", justifyContent: "center" }}>
            <div style={{ padding: "6px 26px", borderRadius: 999, background: "#e11d48", color: "#fff", fontFamily: "Poppins", fontWeight: 900, fontSize: 34, border: "4px solid #fff", boxShadow: "0 0 30px rgba(225,29,72,.55)" }}>PROMO: QR dinámico <span style={{ color: C.yellow }}>S/ 9.90 por 1 año</span></div>
          </div>
          {/* contacto */}
          <div style={{ position: "absolute", left: 120, right: 120, top: 625, display: "grid", gap: 14 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14, padding: "16px 0", borderRadius: 999, background: "#25D366", color: "#fff", fontFamily: "Poppins", fontWeight: 900, fontSize: 52, border: `5px solid #fff`, boxShadow: `0 10px 30px rgba(0,0,0,.35), 0 0 ${20 + 20 * Math.max(0, Math.sin((t - FINAL) * 4))}px rgba(37,211,102,.8)`, transform: `scale(${1 + Math.max(0, Math.sin((t - FINAL) * 4)) * 0.025})` }}>
              <Glyph brand="whatsapp" size={58} /> 974 337 299
            </div>
            <div style={{ textAlign: "center", padding: "10px 0", borderRadius: 999, background: "#fff", color: C.navy, fontFamily: "Poppins", fontWeight: 900, fontSize: 42, border: `4px solid ${INK}` }}>360connectpe.lat</div>
            <div style={{ display: "flex", gap: 14 }}>
              <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, padding: "10px 0", borderRadius: 999, background: "rgba(255,255,255,.12)", border: "3px solid rgba(255,255,255,.4)", color: "#fff", fontFamily: "Poppins", fontWeight: 800, fontSize: 28 }}><BrandBadge brand="instagram" size={44} />@360_connect_pe</div>
              <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, padding: "10px 0", borderRadius: 999, background: "rgba(255,255,255,.12)", border: "3px solid rgba(255,255,255,.4)", color: "#fff", fontFamily: "Poppins", fontWeight: 800, fontSize: 28 }}><BrandBadge brand="tiktok" size={44} />@360connectpe</div>
            </div>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 925, textAlign: "center", fontFamily: "Poppins", fontWeight: 900, fontSize: 44, lineHeight: 1.1, color: "#fff", opacity: kf(t, [[57.6, 0], [57.9, 1]]), transform: `translateY(${kf(t, [[57.6, 20], [57.95, 0]])}px)` }}>UN CÓDIGO, <span style={{ color: C.cyan }}>INFINITAS POSIBILIDADES.</span></div>
        </div>
      )}
      {/* Connecty: salta, señala arriba, señala WhatsApp y se despide */}
      <Connecti idPrefix="s10c" pose={cPose(t, {
        x: cx, y: cy, scale: cs, ...idle(t), squash: sq, hop: jump, flip: t > FINAL,
        eyes: "happy", smile: 1, browL: 0.6, browR: 0.6,
        armR: t < 50.0 ? [150, 20] : t < FINAL ? [kf(t, [[50.7, 40], [50.95, 172]]), -2] : wave ? [160, -30 + Math.sin(t * 12) * 28] : [kf(t, [[FINAL, 100], [FINAL + 0.4, 115]]), -10],
        handR: t < 50.0 ? "open" : wave ? "open" : "point",
        armL: t < 50.0 ? [150, 20] : [25, 15], handL: t < 50.0 ? "open" : "mitten", waves: 1, glow: 0.6,
      })} />
      {/* cierre suave */}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,.55))", opacity: kf(t, [[59.6, 0], [60.03, 0.6]]) }} />
    </AbsoluteFill>
  );
};
