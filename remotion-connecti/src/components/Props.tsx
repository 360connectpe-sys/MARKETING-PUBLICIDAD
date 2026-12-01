import React from "react";
import { C } from "../theme";

/** Objetos ilustrados que acompañan a Connecti. */
export const Battery: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size * 0.55} viewBox="0 0 200 110">
    <rect x={6} y={8} width={170} height={94} rx={18} fill="#1d2540" stroke="#e8eefc" strokeWidth={8} />
    <rect x={178} y={36} width={16} height={38} rx={6} fill="#e8eefc" />
    <rect x={20} y={22} width={44} height={66} rx={8} fill="#ff4d6d" />
    <path d="M110 22 L88 60 H108 L96 92 L132 48 H112 L124 22 Z" fill="#ffd23f" />
  </svg>
);

export const Plug: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <rect x={22} y={34} width={56} height={46} rx={10} fill="#e8eefc" stroke="#9fb3d9" strokeWidth={4} />
    <rect x={34} y={10} width={9} height={26} rx={3} fill="#c9d3e6" />
    <rect x={57} y={10} width={9} height={26} rx={3} fill="#c9d3e6" />
    <rect x={40} y={78} width={20} height={18} rx={4} fill="#1d2540" />
  </svg>
);

/** Ícono genérico de "descargar app": nube con flecha (no es la tienda de ninguna marca). */
export const DownloadApp: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <rect x={4} y={4} width={92} height={92} rx={24} fill="#ffffff" />
    <path d="M30 62 a14 14 0 0 1 2 -28 a18 18 0 0 1 34 4 a12 12 0 0 1 4 24 Z" fill={C.blue} />
    <path d="M50 44 v30 m-11 -11 l11 11 l11 -11" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Stopwatch: React.FC<{ size: number; angle: number; progress: number }> = ({ size, angle, progress }) => (
  <svg width={size} height={size * 1.15} viewBox="0 0 100 115">
    <rect x={42} y={2} width={16} height={12} rx={3} fill="#e8eefc" />
    <rect x={72} y={16} width={12} height={8} rx={3} fill="#e8eefc" transform="rotate(40 78 20)" />
    <circle cx={50} cy={64} r={44} fill="#0a1a3d" stroke="#e8eefc" strokeWidth={7} />
    <circle cx={50} cy={64} r={34} fill="none" stroke={C.cyan} strokeWidth={8} strokeDasharray={`${progress * 213} 213`} transform="rotate(-90 50 64)" strokeLinecap="round" />
    <line x1={50} y1={64} x2={50 + Math.sin(angle) * 28} y2={64 - Math.cos(angle) * 28} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
    <circle cx={50} cy={64} r={6} fill={C.cyan} />
  </svg>
);

export const Lightbulb: React.FC<{ size: number; on: number }> = ({ size, on }) => (
  <svg width={size} height={size * 1.3} viewBox="0 0 100 130" style={{ overflow: "visible" }}>
    {on > 0 &&
      new Array(8).fill(0).map((_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return <line key={i} x1={50 + Math.cos(a) * 58} y1={46 + Math.sin(a) * 58} x2={50 + Math.cos(a) * (58 + 18 * on)} y2={46 + Math.sin(a) * (58 + 18 * on)} stroke="#ffd23f" strokeWidth={7} strokeLinecap="round" opacity={on} />;
      })}
    <path d="M50 6 a40 40 0 0 1 24 72 v14 h-48 v-14 a40 40 0 0 1 24 -72 z" fill={on > 0.5 ? "#ffe066" : "#e8eefc"} stroke="#0a1a3d" strokeWidth={5} />
    <rect x={30} y={96} width={40} height={10} rx={4} fill="#9fb3d9" />
    <rect x={34} y={108} width={32} height={10} rx={4} fill="#9fb3d9" />
    <path d="M40 60 q10 -14 20 0" stroke="#0a1a3d" strokeWidth={4} fill="none" />
  </svg>
);

/** Estrella de reseña. */
export const Star: React.FC<{ size: number; color?: string }> = ({ size, color = "#fbbc04" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ filter: "drop-shadow(0 6px 10px rgba(0,0,0,.25))" }}>
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01z" fill={color} stroke="#e08e00" strokeWidth={0.8} />
  </svg>
);

/** Cliente estilizado (avatar circular). */
export const Avatar: React.FC<{ size: number; skin: string; hair: string; shirt: string }> = ({ size, skin, hair, shirt }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle cx={50} cy={50} r={48} fill="#e8f1ff" />
    <clipPath id={`av-${skin}-${hair}`}>
      <circle cx={50} cy={50} r={48} />
    </clipPath>
    <g clipPath={`url(#av-${skin}-${hair})`}>
      <path d="M10 100 C 12 72 30 66 50 66 C 70 66 88 72 90 100 Z" fill={shirt} />
      <circle cx={50} cy={44} r={20} fill={skin} />
      <path d="M30 42 C 30 20 70 20 70 42 C 62 32 40 32 30 42 Z" fill={hair} />
    </g>
    <circle cx={50} cy={50} r={47} fill="none" stroke={C.cyan} strokeWidth={4} />
  </svg>
);
