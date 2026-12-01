import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { T } from "../timing";
import { outExpo, pop, prog } from "../components/anim";
import { Background } from "../components/Background";
import { Plate, PlateName } from "../components/Plate";
import { Glyph } from "../components/BrandIcon";
import { Kinetic } from "../components/Kinetic";

const SET: { name: PlateName; x: number; y: number; w: number; r: number; d: number }[] = [
  { name: "whatsapp", x: 250, y: 520, w: 330, r: -8, d: 0 },
  { name: "tiktok", x: 830, y: 520, w: 330, r: 8, d: 0.1 },
  { name: "instagram-a", x: 260, y: 760, w: 360, r: -4, d: 0.2 },
  { name: "google-negra-cuadrada", x: 820, y: 760, w: 360, r: 4, d: 0.3 },
  { name: "google-blanca", x: 540, y: 560, w: 340, r: 0, d: 0.4 },
];

/** Escena 7 — composición premium de las placas y botón de WhatsApp. */
export const S7Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const sweep = interpolate(t, [T.placaInteligente, T.placaInteligente + 0.9], [-30, 130], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const btn = pop(frame, T.escribenos, { damping: 11, stiffness: 180 });
  const press = Math.max(0, 1 - Math.abs(t - 39.25) / 0.12);
  return (
    <AbsoluteFill>
      <Background seed="s7" grid={false} drift={t * 10} />
      {/* focos de escenario */}
      {[-1, 1].map((d) => (
        <div
          key={d}
          style={{
            position: "absolute",
            left: 540 + d * 380 - 260,
            top: -100,
            width: 520,
            height: 1300,
            background: "linear-gradient(180deg, rgba(143,220,255,.35), transparent 85%)",
            clipPath: "polygon(45% 0, 55% 0, 100% 100%, 0 100%)",
            transform: `rotate(${d * -16 + Math.sin(t * 1.3 + d) * 3}deg)`,
            transformOrigin: "50% 0",
            opacity: 0.6,
          }}
        />
      ))}
      {/* podio de luz */}
      <div style={{ position: "absolute", left: 90, width: 900, top: 900, height: 170, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(34,195,255,.55), rgba(21,112,255,.15) 55%, transparent 72%)" }} />
      <div style={{ position: "absolute", left: 190, width: 700, top: 950, height: 70, borderRadius: "50%", border: `4px solid ${C.cyan}`, opacity: 0.7, transform: `scale(${1 + Math.sin(t * 3) * 0.03})` }} />
      {SET.map((p, i) => {
        const k = pop(frame, T.s7 + p.d, { damping: 15, stiffness: 140 });
        return <Plate key={p.name} name={p.name} width={p.w} x={p.x} y={p.y + (1 - k) * 500} rotate={p.r} float={10} phase={i} opacity={Math.min(1, k * 2)} />;
      })}
      {/* barrido de brillo sobre las placas (placa inteligente) */}
      <AbsoluteFill style={{ background: `linear-gradient(105deg, transparent ${sweep - 12}%, rgba(255,255,255,.55) ${sweep}%, transparent ${sweep + 12}%)`, mixBlendMode: "overlay", opacity: t > T.placaInteligente ? 1 : 0 }} />
      <Kinetic top={235} size={60} weight={800} exitAt={37.25} words={[{ text: "¿QUÉ ESPERAS?", at: T.s7, color: C.sky }]} />
      <Kinetic
        top={225}
        size={84}
        words={[
          { text: "MODERNIZA", at: T.modernizar },
          { text: "", at: 0, br: true },
          { text: "TU NEGOCIO", at: 38.03 },
          { text: "HOY.", at: 38.4, color: C.cyan },
        ]}
      />
      {/* botón de WhatsApp con el número real de la tienda */}
      <div style={{ position: "absolute", left: 140, width: 800, top: 1045, transform: `scale(${btn * (1 - press * 0.05)})`, opacity: Math.min(1, btn * 2) }}>
        {[0, 1].map((r) => {
          const ph = ((t - T.escribenos) * 0.8 + r * 0.5) % 1;
          return <div key={r} style={{ position: "absolute", inset: 0, borderRadius: 999, border: "4px solid #25D366", transform: `scale(${1 + ph * 0.25}, ${1 + ph * 0.9})`, opacity: (1 - ph) * 0.8 }} />;
        })}
        <div style={{ position: "relative", height: 120, borderRadius: 999, background: "linear-gradient(180deg,#2ee57a,#15a34a)", boxShadow: "0 18px 50px rgba(37,211,102,.45)", display: "flex", alignItems: "center", justifyContent: "center", gap: 22, fontFamily: FONT, color: "#fff" }}>
          <Glyph brand="whatsapp" size={64} />
          <div style={{ lineHeight: 1.05 }}>
            <div style={{ fontWeight: 600, fontSize: 28 }}>Escríbenos por WhatsApp</div>
            <div style={{ fontWeight: 900, fontSize: 48 }}>974 337 299</div>
          </div>
        </div>
        {/* cursor de toque */}
        <div style={{ position: "absolute", left: 600, top: 70 + (1 - prog(frame, 38.95, 39.22, outExpo)) * 160, width: 64, height: 64, borderRadius: "50%", background: "rgba(255,255,255,.9)", boxShadow: "0 0 0 10px rgba(255,255,255,.3)", transform: `scale(${1 - press * 0.25})`, opacity: t > 38.95 && t < 40.2 ? 1 : 0 }} />
      </div>
    </AbsoluteFill>
  );
};
