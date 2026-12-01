import React from "react";

/** Ilustraciones vectoriales de platos y bebidas (reemplazan fotografías en la demo). */
export type DishKind =
  | "ceviche"
  | "lomo"
  | "arroz"
  | "chicha"
  | "capuchino"
  | "croissant"
  | "cheesecake"
  | "frappe"
  | "burger"
  | "doble"
  | "papas"
  | "malteada";

export const Dish: React.FC<{ kind: DishKind; size: number; bg?: string }> = ({ kind, size, bg = "#f3ece2" }) => (
  <svg width={size} height={size} viewBox="0 0 200 200">
    <rect width={200} height={200} rx={28} fill={bg} />
    <ellipse cx={100} cy={165} rx={78} ry={14} fill="rgba(0,0,0,.12)" />
    {kind === "ceviche" && (
      <g>
        <path d="M 28 100 Q 100 190 172 100 Z" fill="#f8f4ec" stroke="#d9cbb6" strokeWidth={4} />
        <ellipse cx={100} cy={100} rx={72} ry={18} fill="#f1e7d6" />
        {[[70, 96], [92, 90], [116, 98], [134, 92], [82, 104], [104, 106]].map(([x, y], i) => <rect key={i} x={x} y={y - 8} width={18} height={16} rx={4} fill="#fff" stroke="#e9dcc8" strokeWidth={2} />)}
        {[[60, 92], [126, 104], [146, 98]].map(([x, y], i) => <path key={i} d={`M ${x} ${y} q 10 -10 20 0`} stroke="#b45ab4" strokeWidth={5} fill="none" strokeLinecap="round" />)}
        <circle cx={76} cy={84} r={7} fill="#f6c343" />
        <circle cx={140} cy={84} r={9} fill="#e98a3a" />
        <path d="M 112 78 l 10 -8 l 6 10 z" fill="#3fae6e" />
      </g>
    )}
    {kind === "lomo" && (
      <g>
        <ellipse cx={100} cy={115} rx={82} ry={42} fill="#fff" stroke="#e2e8f0" strokeWidth={4} />
        <ellipse cx={70} cy={112} rx={28} ry={18} fill="#fbfaf6" stroke="#e7e1d4" strokeWidth={2} />
        {[...Array(8)].map((_, i) => <rect key={i} x={98 + (i % 4) * 14} y={92 + Math.floor(i / 4) * 16} width={22} height={9} rx={4} fill={i % 3 ? "#7a3b1d" : "#9c4f27"} transform={`rotate(${(i * 23) % 40 - 20} ${108 + (i % 4) * 14} ${96 + Math.floor(i / 4) * 16})`} />)}
        {[...Array(6)].map((_, i) => <rect key={i} x={110 + i * 9} y={124} width={7} height={26} rx={3} fill="#f6c343" transform={`rotate(${i * 12 - 30} ${114 + i * 9} 136)`} />)}
        <circle cx={122} cy={100} r={6} fill="#e63946" />
        <circle cx={140} cy={110} r={5} fill="#e63946" />
        <path d="M 96 86 q 8 -6 16 0" stroke="#3fae6e" strokeWidth={4} fill="none" />
      </g>
    )}
    {kind === "arroz" && (
      <g>
        <ellipse cx={100} cy={115} rx={82} ry={42} fill="#fff" stroke="#e2e8f0" strokeWidth={4} />
        <ellipse cx={86} cy={112} rx={50} ry={28} fill="#5c9e4a" />
        {[...Array(14)].map((_, i) => <circle key={i} cx={52 + (i * 37) % 70} cy={100 + (i * 13) % 24} r={3} fill="#f6c343" />)}
        <ellipse cx={134} cy={104} rx={30} ry={20} fill="#8a4a24" />
        <ellipse cx={128} cy={98} rx={14} ry={7} fill="#a55d2e" />
      </g>
    )}
    {kind === "chicha" && (
      <g>
        <path d="M 70 50 L 130 50 L 122 165 L 78 165 Z" fill="rgba(255,255,255,.6)" stroke="#d9cbb6" strokeWidth={4} />
        <path d="M 73 80 L 127 80 L 122 162 L 78 162 Z" fill="#5b1d6b" />
        <rect x={84} y={86} width={12} height={12} fill="#f8b4c8" opacity={0.7} />
        <rect x={104} y={100} width={12} height={12} fill="#fff" opacity={0.5} />
        <rect x={110} y={32} width={8} height={70} rx={3} fill="#22c3ff" transform="rotate(14 114 60)" />
      </g>
    )}
    {kind === "capuchino" && (
      <g>
        <ellipse cx={100} cy={150} rx={70} ry={14} fill="#fff" stroke="#e2d6c6" strokeWidth={3} />
        <path d="M 52 80 L 148 80 L 136 148 L 64 148 Z" fill="#fff" stroke="#e2d6c6" strokeWidth={4} />
        <path d="M 148 96 q 26 4 14 30 q -6 10 -18 8" stroke="#e2d6c6" strokeWidth={8} fill="none" />
        <ellipse cx={100} cy={82} rx={48} ry={12} fill="#c69c6d" />
        <path d="M 88 82 q 12 -10 24 0 q -12 8 -24 0" fill="#f6ead8" />
        {[0, 1, 2].map((i) => <path key={i} d={`M ${82 + i * 18} 60 q -6 -10 0 -20`} stroke="rgba(120,90,60,.35)" strokeWidth={4} fill="none" />)}
      </g>
    )}
    {kind === "croissant" && (
      <g>
        <path d="M 30 120 Q 100 40 170 120 Q 140 140 100 124 Q 60 140 30 120 Z" fill="#e0a052" stroke="#b97a32" strokeWidth={4} />
        {[60, 82, 104, 126, 146].map((x, i) => <path key={i} d={`M ${x} ${96 - Math.abs(2 - i) * -6} q 6 16 0 32`} stroke="#b97a32" strokeWidth={4} fill="none" />)}
      </g>
    )}
    {kind === "cheesecake" && (
      <g>
        <path d="M 40 140 L 160 140 L 150 80 L 50 110 Z" fill="#fbe7b5" stroke="#e5c27a" strokeWidth={3} />
        <path d="M 50 110 L 150 80 L 150 90 L 50 120 Z" fill="#c9302c" />
        <rect x={40} y={140} width={120} height={12} fill="#b8864b" />
        <circle cx={110} cy={74} r={10} fill="#e63946" />
      </g>
    )}
    {kind === "frappe" && (
      <g>
        <path d="M 66 70 L 134 70 L 124 168 L 76 168 Z" fill="#a47148" stroke="#e2d6c6" strokeWidth={4} />
        <path d="M 60 70 Q 100 20 140 70 Z" fill="#fffaf0" />
        <path d="M 80 52 q 20 12 40 0" stroke="#6f4e37" strokeWidth={5} fill="none" />
        <rect x={104} y={16} width={8} height={60} rx={3} fill="#22c3ff" transform="rotate(16 108 46)" />
      </g>
    )}
    {(kind === "burger" || kind === "doble") && (
      <g>
        <path d="M 40 92 Q 100 30 160 92 Z" fill="#e0a052" />
        {[...Array(7)].map((_, i) => <ellipse key={i} cx={64 + i * 12} cy={66 + (i % 2) * 8} rx={3} ry={2} fill="#fff7dc" />)}
        <path d="M 36 96 L 164 96 L 156 106 L 44 106 Z" fill="#3fae6e" />
        <rect x={42} y={104} width={116} height={16} rx={8} fill="#6b3a1e" />
        <path d="M 40 118 L 160 118 L 150 132 L 120 122 L 96 134 L 70 122 L 50 132 Z" fill="#facc15" />
        {kind === "doble" && <rect x={42} y={130} width={116} height={14} rx={7} fill="#6b3a1e" />}
        <path d={`M 44 ${kind === "doble" ? 146 : 134} L 156 ${kind === "doble" ? 146 : 134} Q 150 ${kind === "doble" ? 166 : 156} 100 ${kind === "doble" ? 166 : 156} Q 50 ${kind === "doble" ? 166 : 156} 44 ${kind === "doble" ? 146 : 134} Z`} fill="#e0a052" />
      </g>
    )}
    {kind === "papas" && (
      <g>
        {[...Array(9)].map((_, i) => <rect key={i} x={64 + i * 8} y={46 + (i % 3) * 8} width={9} height={70} rx={3} fill="#f6c343" transform={`rotate(${i * 4 - 16} ${68 + i * 8} 100)`} />)}
        <path d="M 56 90 L 144 90 L 132 166 L 68 166 Z" fill="#ef4444" />
        <path d="M 80 118 l 20 -16 l 20 16" stroke="#facc15" strokeWidth={8} fill="none" />
      </g>
    )}
    {kind === "malteada" && (
      <g>
        <path d="M 70 60 L 130 60 L 122 166 L 78 166 Z" fill="#f9a8d4" stroke="#fff" strokeWidth={4} />
        <path d="M 62 60 Q 100 16 138 60 Z" fill="#fffaf0" />
        <circle cx={100} cy={30} r={9} fill="#e63946" />
        <rect x={112} y={14} width={8} height={60} rx={3} fill="#22c3ff" transform="rotate(14 116 40)" />
      </g>
    )}
  </svg>
);
