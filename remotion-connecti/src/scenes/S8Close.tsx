import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { outExpo, pop, prog } from "../components/anim";
import { Background } from "../components/Background";
import { Logo } from "../components/Logo";
import { Plate, PlateName } from "../components/Plate";
import { Actor, usePose } from "../components/Actor";
import { Kinetic } from "../components/Kinetic";

const PLATES: { name: PlateName; x: number; y: number; w: number; r: number; d: number }[] = [
  { name: "whatsapp", x: 175, y: 700, w: 300, r: -10, d: 0 },
  { name: "instagram-b", x: 175, y: 960, w: 330, r: -6, d: 0.1 },
  { name: "tiktok", x: 905, y: 700, w: 300, r: 10, d: 0.05 },
  { name: "google-negra-cuadrada", x: 905, y: 960, w: 330, r: 6, d: 0.15 },
];

/** Escena 8 — cierre: las placas reales, Connecti y el logotipo oficial. */
export const S8Close: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const pose = usePose(540, 1200, 0.98);
  const burst = prog(frame, 44.72, 45.8, outExpo);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Background seed="s8" drift={t * 6} />
      {/* rayos de luz detrás */}
      <div style={{ position: "absolute", left: 540 - 900, top: 950 - 900, width: 1800, height: 1800, background: "repeating-conic-gradient(from 0deg, rgba(34,195,255,.10) 0 8deg, transparent 8deg 20deg)", transform: `rotate(${t * 8}deg)`, borderRadius: "50%", maskImage: "radial-gradient(circle, black 20%, transparent 65%)", WebkitMaskImage: "radial-gradient(circle, black 20%, transparent 65%)" }} />
      <div style={{ position: "absolute", left: 240, width: 600, top: 1150, height: 110, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(34,195,255,.5), transparent 70%)" }} />
      {PLATES.map((p, i) => {
        const k = pop(frame, 43.9 + p.d, { damping: 15, stiffness: 140 });
        return <Plate key={p.name} name={p.name} width={p.w} x={p.x + (p.x < 540 ? -1 : 1) * (1 - k) * 500} y={p.y} rotate={p.r} float={9} phase={i * 1.4} opacity={Math.min(1, k * 2)} />;
      })}
      <Actor pose={pose} id="s8" />
      <svg style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}>
        {new Array(40).fill(0).map((_, i) => {
          const a = (i / 40) * Math.PI * 2;
          const d = 60 + burst * (300 + random(`e${i}`) * 260);
          return <circle key={i} cx={540 + Math.cos(a) * d} cy={330 + Math.sin(a) * d * 0.6} r={3 + random(`er${i}`) * 4} fill={i % 3 ? C.cyan : "#fff"} opacity={(1 - burst) * 0.9} />;
        })}
      </svg>
      <Kinetic top={300} size={70} exitAt={44.55} words={[{ text: "ENCUÉNTRAME EN", at: 43.73, color: C.sky }]} />
      <Logo x={540} y={330} width={520} at={44.72} />
      <Kinetic top={480} size={84} words={[{ text: "MUCHO MÁS", at: 45.56 }, { text: "", at: 0, br: true }, { text: "QUE UNA PLACA.", at: 46.17, color: C.cyan }]} />
    </AbsoluteFill>
  );
};
