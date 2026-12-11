import React from "react";
import { useCurrentFrame } from "remotion";
import { C } from "../theme";
import { FPS } from "../timing";

/** Ondas de conexión NFC: anillos concéntricos que nacen en (x,y) desde el segundo `at`. */
export const NfcWaves: React.FC<{ x: number; y: number; at: number; until?: number; size?: number; color?: string; count?: number }> = ({
  x,
  y,
  at,
  until = 999,
  size = 420,
  color = C.cyan,
  count = 4,
}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  if (t < at || t > until + 1.2) return null;
  const fadeOut = t > until ? Math.max(0, 1 - (t - until) / 1.2) : 1;
  return (
    <svg style={{ position: "absolute", left: x - size, top: y - size, width: size * 2, height: size * 2, overflow: "visible" }}>
      <defs>
        <radialGradient id={`nfc-glow-${x}-${y}`}>
          <stop offset="0%" stopColor={color} stopOpacity={0.55} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={size} cy={size} r={size * 0.32 * Math.min(1, (t - at) * 4)} fill={`url(#nfc-glow-${x}-${y})`} opacity={fadeOut} />
      {new Array(count).fill(0).map((_, i) => {
        const ph = ((t - at) * 0.9 + i / count) % 1;
        const r = 30 + ph * size;
        return (
          <circle
            key={i}
            cx={size}
            cy={size}
            r={r}
            fill="none"
            stroke={color}
            strokeWidth={10 * (1 - ph) + 2}
            opacity={(1 - ph) * 0.9 * fadeOut * Math.min(1, (t - at) * 3)}
          />
        );
      })}
    </svg>
  );
};

/** Símbolo NFC (tres arcos) para usar como ícono. */
export const NfcGlyph: React.FC<{ size?: number; color?: string; progress?: number }> = ({ size = 80, color = C.cyan, progress = 1 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    {[0, 1, 2].map((i) => (
      <path
        key={i}
        d={`M ${30 + i * 16} ${28 - i * 10} a ${26 + i * 16} ${26 + i * 16} 0 0 1 0 ${44 + i * 20}`}
        fill="none"
        stroke={color}
        strokeWidth={9}
        strokeLinecap="round"
        opacity={progress > i / 3 ? 1 : 0.15}
      />
    ))}
  </svg>
);
