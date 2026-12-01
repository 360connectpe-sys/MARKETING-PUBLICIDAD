import React from "react";

/** Íconos vectoriales de cada tipo de negocio. */
export const BizGlyph: React.FC<{ kind: "restaurante" | "cafeteria" | "barberia" | "tienda"; size: number; color?: string }> = ({ kind, size, color = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke={color} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
    {kind === "restaurante" && (
      <>
        <path d="M20 8 v18 a6 6 0 0 1 -12 0 V8 M14 8 v48" />
        <path d="M46 56 V8 c-8 4 -10 14 -10 24 h10" />
      </>
    )}
    {kind === "cafeteria" && (
      <>
        <path d="M10 26 h36 v14 a14 14 0 0 1 -14 14 h-8 a14 14 0 0 1 -14 -14 z" />
        <path d="M46 30 h4 a6 6 0 0 1 0 12 h-4" />
        <path d="M20 8 c-3 4 3 7 0 12 M30 6 c-3 5 3 8 0 14 M40 8 c-3 4 3 7 0 12" />
      </>
    )}
    {kind === "barberia" && (
      <>
        <circle cx={16} cy={46} r={8} />
        <circle cx={48} cy={46} r={8} />
        <path d="M21 40 L50 8 M43 40 L14 8" />
      </>
    )}
    {kind === "tienda" && (
      <>
        <path d="M12 20 h40 l-4 36 H16 z" />
        <path d="M24 26 v-8 a8 8 0 0 1 16 0 v8" />
      </>
    )}
  </svg>
);
