import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { T } from "../timing";
import { outExpo, pop, prog } from "../components/anim";
import { Background } from "../components/Background";
import { Logo } from "../components/Logo";
import { Plate, PlateName } from "../components/Plate";
import { Kinetic } from "../components/Kinetic";

const ARC: { name: PlateName; a: number }[] = [
  { name: "whatsapp", a: -2.35 },
  { name: "instagram-b", a: -1.95 },
  { name: "google-blanca", a: -1.57 },
  { name: "tiktok", a: -1.19 },
  { name: "google-negra-cuadrada", a: -0.79 },
];

/** Escena 8 — cierre con el logotipo original, las placas y el eslogan. */
export const S8Close: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const burst = prog(frame, T.s8, T.s8 + 1.4, outExpo);
  return (
    <AbsoluteFill>
      <Background seed="s8" drift={t * 8} />
      {/* ráfaga de partículas al aparecer el logotipo */}
      <svg style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}>
        {new Array(48).fill(0).map((_, i) => {
          const a = (i / 48) * Math.PI * 2;
          const d = 80 + burst * (380 + random(`c${i}`) * 300);
          return <circle key={i} cx={540 + Math.cos(a) * d} cy={470 + Math.sin(a) * d} r={3 + random(`cr${i}`) * 4} fill={i % 3 ? C.cyan : "#fff"} opacity={(1 - burst) * 0.9} />;
        })}
        {[0, 1].map((i) => (
          <circle key={i} cx={540} cy={470} r={150 + burst * (300 + i * 160)} fill="none" stroke={C.cyan} strokeWidth={6 - i * 3} opacity={(1 - burst) * 0.8} />
        ))}
      </svg>
      {/* placas en arco debajo del logotipo */}
      {ARC.map((p, i) => {
        const k = pop(frame, T.s8 + 0.25 + i * 0.08, { damping: 16, stiffness: 130 });
        const x = 540 + Math.cos(p.a) * 470;
        const y = 1190 + Math.sin(p.a) * 430;
        return <Plate key={p.name} name={p.name} width={220} x={x} y={y + (1 - k) * 400} rotate={(p.a + 1.57) * 22} float={7} phase={i} opacity={Math.min(1, k * 2)} />;
      })}
      <Logo x={540} y={470} width={600} at={T.s8} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 625, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 58, letterSpacing: 8, color: "#fff", opacity: prog(frame, 42.3, 42.7), transform: `translateY(${(1 - prog(frame, 42.3, 42.8, outExpo)) * 30}px)` }}>
        360 CONNECT PE
      </div>
      <Kinetic
        top={1110}
        size={78}
        words={[
          { text: "TECNOLOGÍA", at: T.slogan },
          { text: "", at: 0, br: true },
          { text: "QUE", at: 43.98 },
          { text: "CONECTA.", at: 44.22, color: C.cyan },
        ]}
      />
    </AbsoluteFill>
  );
};
