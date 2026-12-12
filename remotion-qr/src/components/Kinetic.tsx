import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { pop } from "./anim";
import { FPS } from "../timing";

export type KWord = { text: string; at: number; color?: string; size?: number; br?: boolean };

/** Tipografía cinética: cada palabra entra con máscara, resorte y desenfoque al decirse. */
export const Kinetic: React.FC<{
  words: KWord[];
  top: number;
  size?: number;
  exitAt?: number;
  align?: "center" | "left";
  left?: number;
  right?: number;
  weight?: number;
  shadow?: boolean;
}> = ({ words, top, size = 96, exitAt, align = "center", left = 80, right = 80, weight = 900, shadow = true }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const exit = exitAt !== undefined ? interpolate(t, [exitAt, exitAt + 0.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  return (
    <div
      style={{
        position: "absolute",
        top,
        left,
        right,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: align === "center" ? "center" : "flex-start",
        columnGap: 22,
        rowGap: 0,
        opacity: 1 - exit,
        transform: `translateY(${-exit * 60}px)`,
      }}
    >
      {words.map((w, i) =>
        w.br ? (
          <div key={i} style={{ flexBasis: "100%", height: 0 }} />
        ) : (
          <span key={i} style={{ display: "inline-block", overflow: "hidden", padding: "4px 6px", margin: "-4px -6px" }}>
            <span
              style={{
                display: "inline-block",
                fontFamily: FONT,
                fontWeight: weight,
                fontSize: w.size ?? size,
                lineHeight: 1.08,
                letterSpacing: -1.5,
                color: w.color ?? C.white,
                transform: `translateY(${(1 - pop(frame, w.at, { damping: 15, stiffness: 200 })) * 110}%) scale(${0.9 + 0.1 * pop(frame, w.at)})`,
                filter: `blur(${Math.max(0, (1 - pop(frame, w.at, { damping: 30 })) * 8)}px)`,
                textShadow: shadow ? "0 6px 26px rgba(0,0,0,.45), 0 0 40px rgba(34,195,255,.25)" : undefined,
              }}
            >
              {w.text}
            </span>
          </span>
        ),
      )}
    </div>
  );
};
