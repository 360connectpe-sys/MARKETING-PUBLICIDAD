import React from "react";

/** Ilustraciones vectoriales de productos (comida, moda y belleza) con luces y sombras. */
export type ItemKind =
  | "steak" | "burger" | "pasta" | "pizza" | "fries" | "juice" | "smoothie" | "coffee" | "cake" | "chicken"
  | "tshirt" | "hoodie" | "jeans" | "sneaker" | "watch" | "bag" | "hat"
  | "serum" | "cream" | "pump" | "tube" | "flower";

const Shadow = () => <ellipse cx={100} cy={176} rx={74} ry={10} fill="rgba(0,0,0,.22)" />;
const Plate = ({ r = 86 }: { r?: number }) => (
  <>
    <ellipse cx={100} cy={128} rx={r} ry={r * 0.42} fill="#2a2f3a" />
    <ellipse cx={100} cy={122} rx={r} ry={r * 0.42} fill="url(#it-plate)" />
    <ellipse cx={100} cy={122} rx={r * 0.78} ry={r * 0.3} fill="none" stroke="rgba(255,255,255,.25)" strokeWidth={2} />
  </>
);

export const Item: React.FC<{ kind: ItemKind; size: number; style?: React.CSSProperties }> = ({ kind, size, style }) => (
  <svg width={size} height={size} viewBox="0 0 200 200" style={{ overflow: "visible", ...style }}>
    <defs>
      <radialGradient id="it-plate" cx="40%" cy="30%"><stop offset="0" stopColor="#5b6272" /><stop offset="1" stopColor="#2b303b" /></radialGradient>
      <radialGradient id="it-steak" cx="40%" cy="35%"><stop offset="0" stopColor="#a5532b" /><stop offset=".7" stopColor="#6e2f16" /><stop offset="1" stopColor="#4a1d0c" /></radialGradient>
      <linearGradient id="it-bun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2b154" /><stop offset="1" stopColor="#c47a26" /></linearGradient>
      <linearGradient id="it-glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="rgba(255,255,255,.55)" /><stop offset=".3" stopColor="rgba(255,255,255,.12)" /><stop offset="1" stopColor="rgba(255,255,255,.35)" /></linearGradient>
      <linearGradient id="it-pink" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd6e7" /><stop offset="1" stopColor="#f39bc0" /></linearGradient>
      <linearGradient id="it-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe08a" /><stop offset="1" stopColor="#c48a12" /></linearGradient>
    </defs>
    {kind === "steak" && (
      <g>
        <Shadow />
        <Plate />
        {[...Array(9)].map((_, i) => <rect key={i} x={30 + i * 7} y={86 + (i % 3) * 4} width={9} height={42} rx={4} fill={i % 2 ? "#f6c343" : "#e8a92b"} transform={`rotate(${-30 + i * 6} ${34 + i * 7} 110)`} />)}
        <ellipse cx={112} cy={118} rx={56} ry={30} fill="url(#it-steak)" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${76 + i * 18} 100 l 26 30`} stroke="#2b0f05" strokeWidth={5} strokeLinecap="round" opacity={0.75} />)}
        {[0, 1, 2].map((i) => <path key={i} d={`M ${80} ${104 + i * 10} l 70 -8`} stroke="#2b0f05" strokeWidth={4} strokeLinecap="round" opacity={0.5} />)}
        <ellipse cx={98} cy={104} rx={18} ry={6} fill="#fff" opacity={0.18} />
        {[[150, 92, "#3fae6e"], [162, 104, "#2f8f5b"], [140, 86, "#5bc57f"], [168, 92, "#8b2252"]].map(([x, y, c], i) => <ellipse key={i} cx={x as number} cy={y as number} rx={16} ry={10} fill={c as string} transform={`rotate(${i * 40} ${x} ${y})`} />)}
        <circle cx={158} cy={110} r={8} fill="#e63946" />
        <circle cx={146} cy={116} r={6} fill="#e63946" />
      </g>
    )}
    {kind === "burger" && (
      <g>
        <Shadow />
        <path d="M 40 96 Q 100 24 160 96 Z" fill="url(#it-bun)" />
        {[...Array(9)].map((_, i) => <ellipse key={i} cx={62 + i * 10} cy={62 + (i % 3) * 7} rx={3} ry={1.8} fill="#fff6dc" />)}
        <path d="M 34 98 Q 50 92 64 102 Q 80 92 96 102 Q 112 92 128 102 Q 144 92 166 98 L 160 110 L 40 110 Z" fill="#4fbf5f" />
        <rect x={40} y={106} width={120} height={10} rx={5} fill="#e63946" />
        <rect x={38} y={114} width={124} height={22} rx={11} fill="#5a2a12" />
        <path d="M 36 132 L 164 132 L 154 146 L 128 136 L 104 150 L 80 136 L 52 148 Z" fill="#ffc107" />
        <path d="M 42 146 L 158 146 Q 152 170 100 170 Q 48 170 42 146 Z" fill="url(#it-bun)" />
        <path d="M 60 70 Q 80 50 110 54" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.35} fill="none" />
      </g>
    )}
    {kind === "pasta" && (
      <g>
        <Shadow />
        <Plate />
        {[...Array(16)].map((_, i) => <path key={i} d={`M ${50 + (i * 37) % 100} ${94 + (i * 13) % 34} q 14 -12 26 0 q 12 12 24 0`} stroke={i % 2 ? "#f6c343" : "#e9b23a"} strokeWidth={6} fill="none" strokeLinecap="round" />)}
        {[[80, 96], [118, 104], [100, 118], [132, 92]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill="#d62828" />)}
        {[[92, 88], [124, 116]].map(([x, y], i) => <path key={i} d={`M ${x} ${y} l 8 -6 l 4 8 z`} fill="#3fae6e" />)}
      </g>
    )}
    {kind === "pizza" && (
      <g>
        <Shadow />
        <ellipse cx={100} cy={118} rx={84} ry={42} fill="#c47a26" />
        <ellipse cx={100} cy={114} rx={74} ry={36} fill="#e9a23b" />
        <ellipse cx={100} cy={114} rx={66} ry={31} fill="#f4c04f" />
        {[[70, 106], [100, 96], [130, 108], [86, 126], [118, 128], [146, 120], [56, 120]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={10} ry={6} fill="#c0392b" />)}
        {[[80, 116], [112, 110], [136, 98], [96, 132]].map(([x, y], i) => <path key={i} d={`M ${x} ${y} l 7 -5 l 3 7 z`} fill="#2f8f5b" />)}
        {[0, 1, 2].map((i) => <line key={i} x1={100} y1={114} x2={100 + Math.cos(i * 2.1) * 74} y2={114 + Math.sin(i * 2.1) * 36} stroke="#b8701f" strokeWidth={2} />)}
      </g>
    )}
    {kind === "fries" && (
      <g>
        <Shadow />
        {[...Array(9)].map((_, i) => <rect key={i} x={66 + i * 8} y={36 + (i % 3) * 8} width={9} height={74} rx={3} fill={i % 2 ? "#f6c343" : "#ffd45e"} transform={`rotate(${i * 4 - 16} ${70 + i * 8} 100)`} />)}
        <path d="M 56 86 L 144 86 L 132 170 L 68 170 Z" fill="#e63946" />
        <path d="M 56 86 L 144 86 L 140 100 L 60 100 Z" fill="#c1121f" />
        <path d="M 84 128 l 16 -14 l 16 14" stroke="#ffc107" strokeWidth={7} fill="none" strokeLinecap="round" />
      </g>
    )}
    {(kind === "juice" || kind === "smoothie") && (
      <g>
        <Shadow />
        <path d="M 66 44 L 134 44 L 124 172 L 76 172 Z" fill={kind === "juice" ? "#ff9f1c" : "url(#it-pink)"} />
        <path d="M 66 44 L 134 44 L 124 172 L 76 172 Z" fill="url(#it-glass)" />
        <path d="M 64 40 L 136 40" stroke="rgba(255,255,255,.8)" strokeWidth={4} />
        <rect x={112} y={10} width={8} height={70} rx={3} fill="#e63946" transform="rotate(16 116 44)" />
        {kind === "smoothie" ? <circle cx={84} cy={38} r={12} fill="#e63946" /> : <path d="M 120 46 a 16 16 0 1 1 22 -10 z" fill="#ffd166" />}
      </g>
    )}
    {kind === "coffee" && (
      <g>
        <Shadow />
        <ellipse cx={100} cy={160} rx={70} ry={14} fill="#f4f4f4" stroke="#d8d8d8" strokeWidth={2} />
        <path d="M 52 84 L 148 84 L 136 152 L 64 152 Z" fill="#ffffff" />
        <path d="M 148 98 q 26 4 14 30 q -6 10 -18 8" stroke="#ececec" strokeWidth={8} fill="none" />
        <ellipse cx={100} cy={86} rx={48} ry={12} fill="#a0663a" />
        <path d="M 86 86 q 14 -10 28 0 q -14 9 -28 0" fill="#f4e2c8" />
        {[0, 1, 2].map((i) => <path key={i} d={`M ${82 + i * 18} 64 q -6 -10 0 -22`} stroke="rgba(255,255,255,.5)" strokeWidth={4} fill="none" />)}
      </g>
    )}
    {kind === "cake" && (
      <g>
        <Shadow />
        <ellipse cx={100} cy={150} rx={70} ry={18} fill="#3b1d10" />
        <rect x={30} y={88} width={140} height={62} fill="#5a2d17" />
        <ellipse cx={100} cy={88} rx={70} ry={18} fill="#7b3f1f" />
        {[40, 62, 84, 106, 128, 150].map((x, i) => <path key={i} d={`M ${x} 96 q 6 18 12 0`} fill="#7b3f1f" />)}
        <ellipse cx={100} cy={74} rx={22} ry={12} fill="#fff" />
        <path d="M 96 50 q 14 4 12 22 q -16 4 -20 -10 z" fill="#e63946" />
      </g>
    )}
    {kind === "chicken" && (
      <g>
        <Shadow />
        <Plate />
        <path d="M 60 116 Q 66 80 110 84 Q 150 88 146 116 Q 140 140 100 138 Q 62 136 60 116 Z" fill="#c76b2a" />
        <path d="M 70 112 Q 80 92 110 94" stroke="#e69a4a" strokeWidth={8} fill="none" strokeLinecap="round" />
        {[...Array(6)].map((_, i) => <rect key={i} x={130 + i * 6} y={96} width={7} height={36} rx={3} fill="#f6c343" transform={`rotate(${i * 8} ${134 + i * 6} 114)`} />)}
      </g>
    )}
    {kind === "tshirt" && <path d="M 60 40 L 86 30 Q 100 46 114 30 L 140 40 L 168 72 L 146 88 L 140 80 L 140 170 L 60 170 L 60 80 L 54 88 L 32 72 Z" fill="#f2f4f7" stroke="#cfd5df" strokeWidth={4} />}
    {kind === "hoodie" && (
      <g>
        <path d="M 58 52 Q 100 20 142 52 L 172 120 L 150 128 L 142 108 L 142 176 L 58 176 L 58 108 L 50 128 L 28 120 Z" fill="#1f2f5c" />
        <path d="M 78 52 Q 100 78 122 52" stroke="#152245" strokeWidth={8} fill="none" />
        <rect x={74} y={128} width={52} height={30} rx={8} fill="#18264d" />
        <path d="M 94 64 v 30 M 106 64 v 30" stroke="#cfd5df" strokeWidth={3} />
      </g>
    )}
    {kind === "jeans" && (
      <g>
        {[0, 1, 2].map((i) => <rect key={i} x={36} y={64 + i * 32} width={128} height={30} rx={8} fill={["#3d5a8a", "#4a6ea8", "#33507d"][i]} stroke="#26405f" strokeWidth={3} />)}
        {[0, 1, 2].map((i) => <path key={i} d={`M 44 ${78 + i * 32} h 112`} stroke="rgba(255,255,255,.25)" strokeWidth={2} strokeDasharray="4 4" />)}
      </g>
    )}
    {kind === "sneaker" && (
      <g>
        <Shadow />
        <path d="M 24 140 Q 30 100 70 96 L 98 92 Q 124 110 168 120 Q 182 126 178 146 L 26 150 Z" fill="#fafafa" stroke="#d6dbe3" strokeWidth={3} />
        <rect x={22} y={146} width={160} height={14} rx={7} fill="#e5e7eb" />
        {[0, 1, 2].map((i) => <line key={i} x1={78 + i * 10} y1={102 + i * 4} x2={98 + i * 10} y2={112 + i * 4} stroke="#c9ced8" strokeWidth={3} />)}
      </g>
    )}
    {kind === "watch" && (
      <g>
        <rect x={84} y={18} width={32} height={164} rx={10} fill="#1f2a44" />
        <circle cx={100} cy={100} r={44} fill="url(#it-gold)" />
        <circle cx={100} cy={100} r={36} fill="#1d2b55" />
        <line x1={100} y1={100} x2={100} y2={76} stroke="#ffe08a" strokeWidth={4} strokeLinecap="round" />
        <line x1={100} y1={100} x2={118} y2={108} stroke="#ffe08a" strokeWidth={3} strokeLinecap="round" />
      </g>
    )}
    {kind === "bag" && (
      <g>
        <path d="M 70 70 Q 70 36 100 36 Q 130 36 130 70" stroke="#8a5a2b" strokeWidth={7} fill="none" />
        <path d="M 46 68 L 154 68 L 162 176 L 38 176 Z" fill="#c8915a" />
        <path d="M 46 68 L 154 68 L 152 84 L 48 84 Z" fill="#a8743f" />
      </g>
    )}
    {kind === "hat" && (
      <g>
        <ellipse cx={100} cy={128} rx={88} ry={26} fill="#e9d8b4" />
        <path d="M 56 126 Q 58 66 100 64 Q 142 66 144 126 Z" fill="#f2e3c2" />
        <rect x={56} y={110} width={88} height={12} fill="#6b4226" />
      </g>
    )}
    {kind === "serum" && (
      <g>
        <Shadow />
        <rect x={84} y={20} width={32} height={30} rx={6} fill="#1b1b2f" />
        <rect x={92} y={8} width={16} height={18} rx={6} fill="#333" />
        <path d="M 66 58 Q 66 48 78 48 L 122 48 Q 134 48 134 58 L 134 168 Q 134 176 126 176 L 74 176 Q 66 176 66 168 Z" fill="#f0a830" />
        <rect x={66} y={48} width={68} height={128} rx={10} fill="url(#it-glass)" />
        <rect x={76} y={100} width={48} height={34} rx={4} fill="#fff7e6" />
        <rect x={72} y={36} width={56} height={14} rx={5} fill="url(#it-gold)" />
      </g>
    )}
    {kind === "cream" && (
      <g>
        <Shadow />
        <rect x={42} y={110} width={116} height={62} rx={14} fill="url(#it-pink)" />
        <rect x={38} y={84} width={124} height={34} rx={12} fill="#f5f5f5" stroke="#e0e0e0" strokeWidth={2} />
        <rect x={64} y={132} width={72} height={20} rx={5} fill="rgba(255,255,255,.7)" />
      </g>
    )}
    {kind === "pump" && (
      <g>
        <Shadow />
        <rect x={92} y={14} width={16} height={30} rx={4} fill="#1b1b2f" />
        <rect x={104} y={14} width={34} height={10} rx={4} fill="#1b1b2f" />
        <rect x={84} y={40} width={32} height={18} rx={5} fill="#2a2a3a" />
        <rect x={62} y={56} width={76} height={120} rx={20} fill="url(#it-pink)" />
        <rect x={74} y={104} width={52} height={30} rx={5} fill="rgba(255,255,255,.75)" />
      </g>
    )}
    {kind === "tube" && (
      <g>
        <Shadow />
        <path d="M 74 30 L 126 30 L 120 150 L 80 150 Z" fill="url(#it-pink)" />
        <rect x={80} y={146} width={40} height={28} rx={6} fill="#f7f7f7" />
        <rect x={72} y={26} width={56} height={8} rx={3} fill="#e8a9c2" />
      </g>
    )}
    {kind === "flower" && (
      <g>
        {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={100 + Math.cos(i * 1.256) * 30} cy={90 + Math.sin(i * 1.256) * 30} rx={26} ry={18} fill="#f7b6d2" transform={`rotate(${i * 72} ${100 + Math.cos(i * 1.256) * 30} ${90 + Math.sin(i * 1.256) * 30})`} />)}
        <circle cx={100} cy={90} r={14} fill="#ffd166" />
        <path d="M 100 120 Q 96 160 104 190" stroke="#3fae6e" strokeWidth={6} fill="none" />
        <ellipse cx={120} cy={160} rx={18} ry={8} fill="#5bc57f" transform="rotate(-30 120 160)" />
      </g>
    )}
  </svg>
);

/** Tarjeta "foto de producto": fondo con iluminación de estudio y la ilustración encima. */
export const PhotoCard: React.FC<{ kind: ItemKind; w: number; h: number; bg?: string; radius?: number; style?: React.CSSProperties }> = ({ kind, w, h, bg = "linear-gradient(160deg,#3a2a22,#1a1412)", radius = 16, style }) => (
  <div style={{ position: "relative", width: w, height: h, borderRadius: radius, overflow: "hidden", background: bg, ...style }}>
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 30%, rgba(255,230,190,.35), transparent 65%)" }} />
    <div style={{ position: "absolute", left: "50%", top: "52%", transform: "translate(-50%,-50%)" }}>
      <Item kind={kind} size={Math.min(w * 0.9, h * 1.05)} />
    </div>
  </div>
);
