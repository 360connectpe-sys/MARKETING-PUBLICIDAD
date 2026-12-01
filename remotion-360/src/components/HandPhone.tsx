import React from "react";

/** Mano con celular (vista de cerca) para los momentos de "toque". La punta superior
 *  del celular queda en (x, y). */
export const HandPhone: React.FC<{ x: number; y: number; rotate?: number; scale?: number; skin?: string; sleeve?: string; screen?: string }> = ({
  x,
  y,
  rotate = -20,
  scale = 1,
  skin = "#e9b48f",
  sleeve = "#1570ff",
  screen = "#22c3ff",
}) => (
  <svg
    width={360 * scale}
    height={760 * scale}
    viewBox="0 0 360 760"
    style={{ position: "absolute", left: x - 120 * scale, top: y, transform: `rotate(${rotate}deg)`, transformOrigin: `${120 * scale}px 0px`, overflow: "visible" }}
  >
    <defs>
      <linearGradient id="hp-screen" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={screen} />
        <stop offset="1" stopColor="#1570ff" />
      </linearGradient>
    </defs>
    {/* manga y antebrazo */}
    <path d="M150 470 L 330 760 L 200 760 L 70 520 Z" fill={sleeve} />
    <path d="M70 500 C 60 440 90 400 140 400 L 190 470 C 160 520 110 540 70 500 Z" fill={skin} />
    {/* celular */}
    <rect x={10} y={0} width={220} height={440} rx={34} fill="#0d1220" stroke="#38425d" strokeWidth={6} />
    <rect x={24} y={16} width={192} height={408} rx={24} fill="url(#hp-screen)" />
    <rect x={92} y={26} width={56} height={14} rx={7} fill="#05070d" />
    <path d="M90 200 a 30 30 0 0 1 0 50 M110 185 a 50 50 0 0 1 0 80 M130 170 a 70 70 0 0 1 0 110" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.9} />
    {/* dedos sobre el celular */}
    <path d="M206 250 C 250 240 262 270 236 284 L 210 292 Z" fill={skin} />
    <path d="M210 300 C 256 292 266 322 238 334 L 212 340 Z" fill={skin} />
    <path d="M212 350 C 254 344 262 372 236 382 L 212 388 Z" fill={skin} />
    <path d="M30 330 C -6 340 -4 390 30 400 L 60 420 L 150 430 C 170 400 150 360 120 350 Z" fill={skin} />
  </svg>
);
