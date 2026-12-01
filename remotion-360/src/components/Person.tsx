import React from "react";

/** Personaje vectorial 2D (busto) que sostiene un celular.
 *  arm: 0 = brazo abajo, 1 = celular extendido hacia adelante. */
export const Person: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  arm?: number;
  skin?: string;
  shirt?: string;
  hair?: string;
  hairStyle?: "short" | "long" | "bun" | "cap";
  bob?: number;
  blink?: boolean;
  smile?: number;
}> = ({
  x,
  y,
  scale = 1,
  flip = false,
  arm = 0,
  skin = "#f1c19c",
  shirt = "#1570ff",
  hair = "#2b1b12",
  hairStyle = "short",
  bob = 0,
  blink = false,
  smile = 1,
}) => {
  const shoulder = { x: 150, y: 250 };
  const upper = -70 + arm * 55; // grados
  const fore = -40 + arm * 40;
  return (
    <svg
      width={300 * scale}
      height={420 * scale}
      viewBox="0 0 300 420"
      style={{ position: "absolute", left: x - 150 * scale, top: y - 420 * scale + bob, overflow: "visible", transform: flip ? "scaleX(-1)" : undefined }}
    >
      {/* torso */}
      <path d="M40 420 C 40 300 80 245 150 240 C 220 245 260 300 260 420 Z" fill={shirt} />
      <path d="M120 245 L150 290 L180 245" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth={6} />
      {/* cuello y cabeza */}
      <rect x={133} y={200} width={34} height={50} rx={14} fill={skin} />
      {hairStyle === "long" && <path d="M88 120 C 80 220 100 260 110 250 L 190 250 C 200 260 220 220 212 120 Z" fill={hair} />}
      <ellipse cx={150} cy={150} rx={62} ry={70} fill={skin} />
      {hairStyle === "short" && <path d="M86 140 C 82 80 120 70 150 72 C 190 70 222 90 214 142 C 200 112 170 104 150 106 C 120 106 98 116 86 140 Z" fill={hair} />}
      {hairStyle === "long" && <path d="M86 150 C 80 80 130 66 150 70 C 190 68 224 96 214 150 C 196 108 140 92 120 104 C 104 112 92 128 86 150 Z" fill={hair} />}
      {hairStyle === "bun" && (
        <>
          <circle cx={150} cy={64} r={26} fill={hair} />
          <path d="M86 146 C 82 86 120 76 150 78 C 190 76 222 96 214 146 C 200 116 170 108 150 110 C 120 110 98 120 86 146 Z" fill={hair} />
        </>
      )}
      {hairStyle === "cap" && (
        <>
          <path d="M84 128 C 86 72 214 72 216 128 Z" fill={hair} />
          <path d="M150 126 L 240 128 C 236 140 200 140 150 136 Z" fill={hair} />
        </>
      )}
      {/* ojos */}
      <ellipse cx={128} cy={152} rx={7} ry={blink ? 1.5 : 9} fill="#1b1d2a" />
      <ellipse cx={174} cy={152} rx={7} ry={blink ? 1.5 : 9} fill="#1b1d2a" />
      <circle cx={130} cy={148} r={2.5} fill="#fff" opacity={blink ? 0 : 1} />
      <circle cx={176} cy={148} r={2.5} fill="#fff" opacity={blink ? 0 : 1} />
      <ellipse cx={116} cy={176} rx={10} ry={6} fill="#ff9c9c" opacity={0.5} />
      <ellipse cx={186} cy={176} rx={10} ry={6} fill="#ff9c9c" opacity={0.5} />
      <path d={`M136 184 Q151 ${184 + 12 * smile} 166 184`} fill="none" stroke="#8a3b2b" strokeWidth={5} strokeLinecap="round" />
      {/* brazo con celular */}
      <g transform={`translate(${shoulder.x + 70} ${shoulder.y + 20}) rotate(${upper})`}>
        <rect x={-16} y={-10} width={32} height={95} rx={16} fill={shirt} />
        <g transform={`translate(0 80) rotate(${fore})`}>
          <rect x={-14} y={-6} width={28} height={80} rx={14} fill={skin} />
          <g transform="translate(0 78) rotate(-90)">
            <rect x={-22} y={-38} width={44} height={80} rx={9} fill="#0e1322" stroke="#3b455f" strokeWidth={3} />
            <rect x={-17} y={-31} width={34} height={64} rx={5} fill="#22c3ff" opacity={0.85} />
            <circle cx={0} cy={0} r={15} fill={skin} />
          </g>
        </g>
      </g>
    </svg>
  );
};
