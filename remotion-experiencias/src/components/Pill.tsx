import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { pop } from "./anim";

/** Etiqueta superior que cambia con cada función mencionada en la narración. */
export const FeaturePill: React.FC<{ items: { at: number; text: string; icon?: React.ReactNode }[]; top?: number; until?: number }> = ({ items, top = 176, until = 999 }) => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const cur = [...items].reverse().find((i) => t >= i.at);
  if (!cur || t > until) return null;
  const k = pop(frame, cur.at, { damping: 12, stiffness: 240 });
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center", pointerEvents: "none" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 30px", borderRadius: 999, background: C.cyan, color: C.navy, fontFamily: FONT, fontWeight: 900, fontSize: 40, letterSpacing: 1, boxShadow: "0 12px 34px rgba(34,195,255,.45)", transform: `scale(${k}) rotate(${(1 - k) * -6}deg)` }}>
        {cur.icon}
        {cur.text}
      </div>
    </div>
  );
};

/** Sello "demostración conceptual". */
export const DemoTag: React.FC<{ text?: string; top?: number }> = ({ text = "DEMOSTRACIÓN CONCEPTUAL", top = 176 }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center" }}>
    <div style={{ padding: "8px 22px", borderRadius: 12, border: "3px dashed #ffd23f", color: "#ffd23f", background: "rgba(10,10,30,.65)", fontFamily: FONT, fontWeight: 800, fontSize: 28, letterSpacing: 2 }}>{text}</div>
  </div>
);
