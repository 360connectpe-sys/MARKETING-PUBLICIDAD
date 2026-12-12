import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { FPS } from "../timing";

export type PlateName =
  | "whatsapp"
  | "tiktok"
  | "google-blanca"
  | "google-negra"
  | "instagram-a"
  | "instagram-b"
  | "google-negra-cuadrada"
  | "google-feedback"
  | "google-tarjetas";

/** Foto original de la placa (solo se quitó el fondo celeste). Flota suavemente. */
export const Plate: React.FC<{
  name: PlateName;
  width: number;
  x: number;
  y: number;
  rotate?: number;
  float?: number;
  phase?: number;
  opacity?: number;
  scale?: number;
  shadow?: boolean;
  style?: React.CSSProperties;
}> = ({ name, width, x, y, rotate = 0, float = 10, phase = 0, opacity = 1, scale = 1, shadow = true, style }) => {
  const t = useCurrentFrame() / FPS;
  const dy = Math.sin(t * 1.4 + phase) * float;
  const dr = Math.sin(t * 0.9 + phase * 1.7) * (float * 0.12);
  return (
    <div
      style={{
        position: "absolute",
        left: x - width / 2,
        top: y,
        width,
        transform: `translateY(${dy}px) rotate(${rotate + dr}deg) scale(${scale})`,
        opacity,
        filter: shadow ? "drop-shadow(0 34px 40px rgba(0,0,0,.45)) drop-shadow(0 0 30px rgba(34,195,255,.18))" : undefined,
        ...style,
      }}
    >
      <Img src={staticFile(`img/cut-${name}.png`)} style={{ width: "100%", display: "block" }} />
    </div>
  );
};
