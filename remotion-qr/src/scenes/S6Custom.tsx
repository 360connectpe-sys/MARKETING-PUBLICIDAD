import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { kf } from "../components/kf";
import { TechBg } from "../ui/Bg";
import { Qr, QrStyle } from "../ui/Qr";
import { BizLogo } from "../ui/Logos";
import { Connecti } from "../characters/Connecti";
import { cPose, idle } from "../components/Extras";
import { pop } from "../components/anim";
import { C } from "../theme";
import { FPS } from "../timing";

const INK = "#1b1b2f";
const COLOR = 30.73; // "colores"
const ROUND = 31.0;
const LOGO = 31.23; // "logo"
const GRID = 32.35;

const DESIGNS: { name: string; style: QrStyle; logo?: "resto" | "barber" | "tienda" | "cafe" | "360" }[] = [
  { name: "Clásico", style: { fg: "#000000" } },
  { name: "Azul corporativo", style: { fg: "#0D8CFF", fg2: "#0B1F3B" } },
  { name: "Redondeado", style: { fg: "#0B1F3B", fg2: "#0D8CFF", rounded: true } },
  { name: "Alto contraste", style: { fg: "#4c1d95", fg2: "#111111", bg: "#ffffff" } },
  { name: "Sabor Norteño", style: { fg: "#991b1b" }, logo: "resto" },
  { name: "Barber Club", style: { fg: "#111111", rounded: true }, logo: "barber" },
  { name: "Moda Urbana", style: { fg: "#6d28d9", fg2: "#111111" }, logo: "tienda" },
  { name: "Café Aroma", style: { fg: "#4e342e", rounded: true }, logo: "cafe" },
  { name: "360 Connect", style: { fg: "#0B1F3B", fg2: "#0D8CFF", rounded: true }, logo: "360" },
];
const SWATCHES = ["#000000", "#0D8CFF", "#16a34a", "#e65100", "#7c3aed"];

/** Escena 6 — personalización: color, forma, logo y una galería de diseños. */
export const S6Custom: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const style: QrStyle = { fg: t < COLOR ? "#000000" : "#0D8CFF", fg2: t < ROUND ? undefined : "#0B1F3B", rounded: t >= ROUND };
  const logoFly = kf(t, [[LOGO, 0], [LOGO + 0.4, 1]]);
  const zoom = kf(t, [[31.65, 1], [31.95, 1.75], [32.15, 1.75], [32.35, 1]]);
  const big = kf(t, [[GRID - 0.1, 1], [GRID + 0.2, 0]]);
  const enter = pop(frame, 29.53, { damping: 15 });
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#0B1F3B" }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "600px 640px" }}>
        <TechBg hue="deep" cam={(t - 29.5) * 25} floor={1180} />
        {/* lienzo de diseño con retícula */}
        <div style={{ position: "absolute", left: 320, top: 400, width: 560, height: 560, borderRadius: 30, background: "rgba(255,255,255,.06)", border: "3px dashed rgba(0,212,255,.5)", backgroundImage: "linear-gradient(rgba(255,255,255,.06) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,.06) 2px, transparent 2px)", backgroundSize: "40px 40px", opacity: big }} />
        {/* QR que se personaliza */}
        {big > 0 && (
          <div style={{ position: "absolute", left: 600 - 210, top: 430 + (1 - enter) * 200, opacity: big * enter, transform: `scale(${0.9 + 0.1 * big})` }}>
            <Qr size={420} style={{ ...style, logo: logoFly > 0.98 ? <BizLogo k="cafe" s={74} /> : undefined }} glow={t > LOGO + 0.4 ? 0.7 : 0.3} />
          </div>
        )}
        {/* logo volando hacia el centro */}
        {logoFly > 0 && logoFly < 0.99 && (
          <div style={{ position: "absolute", left: interpolate(logoFly, [0, 1], [150, 555]), top: interpolate(logoFly, [0, 1], [880, 595]) - Math.sin(logoFly * Math.PI) * 160, width: 92, height: 92, borderRadius: 18, background: "#fff", border: `4px solid ${INK}`, display: "grid", placeItems: "center", transform: `rotate(${(1 - logoFly) * -30}deg)` }}><BizLogo k="cafe" s={72} /></div>
        )}
        {/* paleta y herramientas */}
        <div style={{ position: "absolute", left: 30, top: 410, width: 250, padding: 18, borderRadius: 26, background: "#fff", border: `5px solid ${INK}`, boxShadow: "0 20px 40px rgba(0,0,0,.35)", opacity: big, transform: `translateX(${(1 - pop(frame, 29.8)) * -320}px)` }}>
          <div style={{ fontFamily: "Poppins", fontWeight: 900, fontSize: 24, color: C.navy }}>Color</div>
          <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
            {SWATCHES.map((c, i) => <div key={c} style={{ width: 36, height: 36, borderRadius: "50%", background: c, border: `3px solid ${INK}`, boxShadow: (i === 0 && t < COLOR) || (i === 1 && t >= COLOR) ? "0 0 0 5px #00D4FF" : undefined, transform: `scale(${i === 1 && t > COLOR - 0.1 && t < COLOR + 0.15 ? 1.3 : 1})` }} />)}
          </div>
          <div style={{ fontFamily: "Poppins", fontWeight: 900, fontSize: 24, color: C.navy, marginTop: 16 }}>Forma</div>
          <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
            <div style={{ width: 54, height: 54, borderRadius: 8, border: `3px solid ${t < ROUND ? "#00D4FF" : "#cbd5e1"}`, display: "grid", placeItems: "center" }}><div style={{ width: 26, height: 26, background: C.navy }} /></div>
            <div style={{ width: 54, height: 54, borderRadius: 8, border: `3px solid ${t >= ROUND ? "#00D4FF" : "#cbd5e1"}`, display: "grid", placeItems: "center" }}><div style={{ width: 28, height: 28, borderRadius: "50%", background: C.navy }} /></div>
          </div>
          <div style={{ fontFamily: "Poppins", fontWeight: 900, fontSize: 24, color: C.navy, marginTop: 16 }}>Logo</div>
          <div style={{ marginTop: 8, width: 76, height: 76, borderRadius: 14, border: "3px dashed #94a3b8", display: "grid", placeItems: "center", opacity: logoFly > 0 ? 0.35 : 1 }}><BizLogo k="cafe" s={58} /></div>
        </div>
        <Connecti idPrefix="s6c" pose={cPose(t, { x: 160, y: 1184, scale: 0.5, ...idle(t), eyes: t > LOGO + 0.4 ? "happy" : "normal", smile: 1, browL: 0.5, browR: 0.5, lookX: 0.6, lookY: -0.6, armR: [kf(t, [[29.9, 20], [30.2, 150], [31.6, 150], [31.9, 30]]), -30], handR: "point", armL: t > LOGO - 0.1 && t < LOGO + 0.3 ? [140, -40] : [25, 15], handL: "open", waves: 0.8, glow: 0.3, hop: t > 31.7 && t < 32.3 ? Math.max(0, Math.sin((t - 31.7) * 10)) * 26 : 0 })} />
      </AbsoluteFill>
      {/* galería de diseños: entran como carrusel por filas */}
      {t > GRID - 0.1 && (
        <AbsoluteFill>
          {DESIGNS.map((d, i) => {
            const row = Math.floor(i / 3), col = i % 3;
            const k = pop(frame, GRID + row * 0.12 + col * 0.05, { damping: 15 });
            const dir = row % 2 ? 1 : -1;
            const drift = (t - GRID) * 10 * dir;
            return (
              <div key={d.name} style={{ position: "absolute", left: 200 + col * 340 - 130 + (1 - k) * 700 * -dir + drift, top: 405 + row * 262, width: 260, textAlign: "center", opacity: Math.min(1, k * 1.5) }}>
                <div style={{ display: "flex", justifyContent: "center" }}><Qr size={200} style={{ ...d.style, logo: d.logo ? <BizLogo k={d.logo} s={d.logo === "360" ? 46 : 40} /> : undefined }} /></div>
                <div style={{ marginTop: 8, fontFamily: "Poppins", fontWeight: 800, fontSize: 24, color: "#fff" }}>{d.name}</div>
              </div>
            );
          })}
        </AbsoluteFill>
      )}
      <div style={{ position: "absolute", left: 0, right: 0, top: 190, textAlign: "center", fontFamily: "Poppins", fontWeight: 900, fontSize: 70, color: "#fff", opacity: kf(t, [[29.55, 0], [29.8, 1]]), transform: `scale(${kf(t, [[29.55, 1.2], [29.85, 1]])})` }}>TU QR, <span style={{ color: C.cyan }}>TU IDENTIDAD</span></div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 290, textAlign: "center", fontFamily: "Poppins", fontWeight: 700, fontSize: 36, color: "#fff", opacity: kf(t, [[30.43, 0], [30.7, 1]]) }}>Personalízalo con <span style={{ color: C.yellow }}>tus colores y tu logo</span>.</div>
    </AbsoluteFill>
  );
};
