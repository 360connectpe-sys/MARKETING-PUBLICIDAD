import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { Background } from "../components/Background";
import { Logo } from "../components/Logo";
import { Phone } from "../components/Phone";
import { Plate, PlateName } from "../components/Plate";
import { WebDemo } from "../ui/WebDemo";
import { Kinetic } from "../components/Kinetic";
import { pop, prog, outExpo } from "../components/anim";
import { kf } from "../components/kf";
import { C, FONT } from "../theme";
import { FPS } from "../timing";

const PLATES: { name: PlateName; x: number; y: number; w: number; r: number; d: number }[] = [
  { name: "whatsapp", x: 190, y: 600, w: 290, r: -10, d: 0.1 },
  { name: "instagram-b", x: 180, y: 900, w: 320, r: -5, d: 0.2 },
  { name: "tiktok", x: 890, y: 600, w: 290, r: 10, d: 0.15 },
  { name: "google-negra-cuadrada", x: 900, y: 900, w: 320, r: 5, d: 0.25 },
];

/** Escena 9 — composición final: placas originales, celular con la web y logotipo. */
export const S9Close: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const burst = prog(frame, 61.12, 62.2, outExpo);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Background seed="s9" drift={t * 8} />
      <div style={{ position: "absolute", left: 540 - 900, top: 820 - 900, width: 1800, height: 1800, background: "repeating-conic-gradient(from 0deg, rgba(34,195,255,.09) 0 8deg, transparent 8deg 20deg)", transform: `rotate(${t * 6}deg)`, borderRadius: "50%", maskImage: "radial-gradient(circle, black 20%, transparent 65%)", WebkitMaskImage: "radial-gradient(circle, black 20%, transparent 65%)" }} />
      {PLATES.map((p, i) => {
        const k = pop(frame, 61.12 + p.d, { damping: 15, stiffness: 140 });
        return <Plate key={p.name} name={p.name} width={p.w} x={p.x + (p.x < 540 ? -1 : 1) * (1 - k) * 500} y={p.y} rotate={p.r} float={9} phase={i * 1.3} opacity={Math.min(1, k * 2)} />;
      })}
      <Phone width={330} glow={0.8} style={{ left: 540 - 165, top: 500 + (1 - pop(frame, 61.2, { damping: 14 })) * 900 }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 484, height: 1040, transform: `scale(${(330 * 0.93) / 484})`, transformOrigin: "0 0" }}>
          <WebDemo theme="norteno" s={{ scroll: kf(t, [[61.5, 0], [63.5, 420], [65.5, 1000]]), cat: 1, cart: 1, pricePulse: 0, added: 1, socialPulse: 0, promoPulse: 0, sheet: 0 }} t={t} />
        </div>
      </Phone>
      <svg style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}>
        {[...Array(44)].map((_, i) => {
          const a = (i / 44) * Math.PI * 2;
          const d = 70 + burst * (300 + random(`f${i}`) * 280);
          return <circle key={i} cx={540 + Math.cos(a) * d} cy={260 + Math.sin(a) * d * 0.55} r={3 + random(`fr${i}`) * 4} fill={i % 3 ? C.cyan : "#fff"} opacity={(1 - burst) * 0.9} />;
        })}
      </svg>
      <Logo x={540} y={262} width={470} at={61.12} />
      {/* llamada a la acción */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 385, display: "flex", justifyContent: "center", transform: `scale(${pop(frame, 61.45, { damping: 12 })})` }}>
        <div style={{ padding: "14px 34px", borderRadius: 999, background: `linear-gradient(135deg, ${C.blue}, ${C.cyan})`, color: "#fff", fontFamily: FONT, fontWeight: 900, fontSize: 36, boxShadow: "0 14px 40px rgba(34,195,255,.5)", letterSpacing: 0.5 }}>
          DIGITALIZA TU NEGOCIO CON NOSOTROS
        </div>
      </div>
      <Kinetic top={1205} size={52} words={[{ text: "CONECTAMOS NEGOCIOS,", at: 62.05 }, { text: "", at: 0, br: true }, { text: "CREAMOS EXPERIENCIAS.", at: 63.66, color: C.cyan }]} />
    </AbsoluteFill>
  );
};
