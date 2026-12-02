import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { pop } from "./anim";

/** Logotipo original con un barrido de luz. */
export const Logo: React.FC<{ x: number; y: number; width: number; at: number; plate?: boolean; scale?: number; opacity?: number }> = ({
  x,
  y,
  width,
  at,
  plate = true,
  scale = 1,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const s = pop(frame, at, { damping: 13, stiffness: 120 });
  const sweep = interpolate(t, [at + 0.35, at + 1.15], [-40, 140], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const h = width * (151 / 530);
  return (
    <div
      style={{
        position: "absolute",
        left: x - width / 2 - (plate ? 36 : 0),
        top: y - h / 2 - (plate ? 26 : 0),
        padding: plate ? "26px 36px" : 0,
        borderRadius: 36,
        background: plate ? "rgba(255,255,255,.97)" : "transparent",
        boxShadow: plate ? "0 24px 60px rgba(0,0,0,.4), 0 0 60px rgba(34,195,255,.35)" : undefined,
        transform: `scale(${s * scale})`,
        opacity: Math.min(1, s * 1.5) * opacity,
        overflow: "hidden",
      }}
    >
      <Img src={staticFile("img/logo.png")} style={{ width, display: "block" }} />
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: `${sweep}%`,
          width: "22%",
          background: "linear-gradient(100deg, transparent, rgba(255,255,255,.85), transparent)",
          transform: "skewX(-18deg)",
          mixBlendMode: "screen",
        }}
      />
    </div>
  );
};
