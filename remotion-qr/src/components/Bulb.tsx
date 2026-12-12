import React from "react";
/** Foco de "idea" sobre la antena de Connecti. */
export const Bulb: React.FC<{ size: number; on: number }> = ({ size, on }) => (
  <svg width={size} height={size * 1.3} viewBox="0 0 100 130" style={{ overflow: "visible" }}>
    {[...Array(8)].map((_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return <line key={i} x1={50 + Math.cos(a) * 58} y1={46 + Math.sin(a) * 58} x2={50 + Math.cos(a) * (58 + 20 * on)} y2={46 + Math.sin(a) * (58 + 20 * on)} stroke="#FFC107" strokeWidth={7} strokeLinecap="round" opacity={on} />;
    })}
    <path d="M50 6 a40 40 0 0 1 24 72 v14 h-48 v-14 a40 40 0 0 1 24 -72 z" fill={on > 0.5 ? "#ffe066" : "#f1f4fa"} stroke="#1b1b2f" strokeWidth={6} />
    <rect x={30} y={96} width={40} height={10} rx={4} fill="#9fb3d9" stroke="#1b1b2f" strokeWidth={3} />
    <rect x={34} y={108} width={32} height={10} rx={4} fill="#9fb3d9" stroke="#1b1b2f" strokeWidth={3} />
  </svg>
);
