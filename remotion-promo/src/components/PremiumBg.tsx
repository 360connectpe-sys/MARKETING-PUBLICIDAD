import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { C } from "../theme";

/** Fondo premium inspirado en las referencias: azul profundo, arcos de luz, tramas de puntos,
 *  curva amarilla y plataforma de luz. Todas las capas se mueven con parallax. */
export const PremiumBg: React.FC<{ seed?: string; drift?: number; platform?: number; yellow?: boolean; tint?: string }> = ({
  seed = "bg",
  drift = 0,
  platform = 0,
  yellow = true,
  tint,
}) => {
  const t = useCurrentFrame() / 30;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 120% 70% at 50% 38%, ${tint ?? "#123a7a"} 0%, ${C.navy} 55%, ${C.navyDeep} 100%)` }} />
      {/* arcos de luz */}
      <svg style={{ position: "absolute", inset: 0, width: 1080, height: 1920, transform: `translateX(${-drift * 0.15}px)` }}>
        <defs>
          <linearGradient id={`${seed}-arc`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={C.cyan} stopOpacity={0} />
            <stop offset="0.5" stopColor={C.cyan} stopOpacity={0.95} />
            <stop offset="1" stopColor={C.blue} stopOpacity={0} />
          </linearGradient>
          <filter id={`${seed}-glow`}><feGaussianBlur stdDeviation="6" /></filter>
        </defs>
        {[0, 1].map((i) => {
          const rot = Math.sin(t * 0.25 + i * 2) * 4 + (i ? 18 : -12);
          return (
            <g key={i} transform={`rotate(${rot} 540 960)`}>
              <ellipse cx={540 + (i ? 260 : -200)} cy={i ? 300 : 1500} rx={900} ry={520} fill="none" stroke={`url(#${seed}-arc)`} strokeWidth={10} filter={`url(#${seed}-glow)`} opacity={0.8} />
              <ellipse cx={540 + (i ? 260 : -200)} cy={i ? 300 : 1500} rx={900} ry={520} fill="none" stroke={`url(#${seed}-arc)`} strokeWidth={3} />
            </g>
          );
        })}
      </svg>
      {/* tramas de puntos */}
      {[
        [40, 120],
        [760, 1380],
      ].map(([x, y], k) => (
        <div key={k} style={{ position: "absolute", left: x - drift * 0.3, top: y, width: 300, height: 260, backgroundImage: `radial-gradient(${C.cyan} 2.2px, transparent 2.6px)`, backgroundSize: "22px 22px", opacity: 0.35, maskImage: "radial-gradient(circle, black 30%, transparent 70%)", WebkitMaskImage: "radial-gradient(circle, black 30%, transparent 70%)" }} />
      ))}
      {/* curva amarilla de marca */}
      {yellow && (
        <svg style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}>
          <path d={`M -60 ${1700 + Math.sin(t * 0.6) * 20} Q 300 ${1560 + Math.sin(t * 0.6) * 20} 640 1980 L -60 1980 Z`} fill={C.yellow} opacity={0.95} />
          <path d={`M 1140 ${150 + Math.sin(t * 0.5) * 14} Q 900 ${120} 760 -40 L 1140 -40 Z`} fill={C.yellow} opacity={0.9} />
        </svg>
      )}
      {/* partículas */}
      {[...Array(26)].map((_, i) => {
        const s = `${seed}${i}`;
        const y = ((random(s + "y") * 2000 - t * (14 + random(s + "v") * 20)) % 2000 + 2000) % 2000 - 40;
        return <div key={i} style={{ position: "absolute", left: random(s + "x") * 1080 - drift * (0.2 + random(s) * 0.4), top: y, width: 3 + random(s + "r") * 4, height: 3 + random(s + "r") * 4, borderRadius: 4, background: i % 4 ? C.cyan : C.yellow, opacity: 0.25 + 0.35 * Math.abs(Math.sin(t * 1.5 + i)), boxShadow: `0 0 10px ${C.cyan}` }} />;
      })}
      {/* plataforma de luz */}
      {platform > 0 && (
        <div style={{ position: "absolute", left: 540 - 470, top: platform - 70, width: 940, height: 140, opacity: 0.95 }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: `5px solid ${C.cyan}`, boxShadow: `0 0 40px ${C.cyan}, inset 0 0 40px rgba(0,212,255,.45)` }} />
          <div style={{ position: "absolute", left: 80, right: 80, top: 30, bottom: 30, borderRadius: "50%", border: `2px solid rgba(0,212,255,.6)` }} />
          <div style={{ position: "absolute", left: -60, right: -60, top: 40, height: 200, background: "radial-gradient(ellipse at 50% 0%, rgba(13,140,255,.45), transparent 70%)" }} />
        </div>
      )}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 60%, rgba(2,6,18,.55) 100%)" }} />
    </AbsoluteFill>
  );
};
