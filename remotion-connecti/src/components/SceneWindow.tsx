import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { FPS } from "../timing";

export type Trans = "zoom" | "whip" | "radial" | "slide-up" | "none";

/** Muestra una escena entre `from` y `to` (segundos) con su transición de entrada y salida. */
export const SceneWindow: React.FC<{
  from: number;
  to: number;
  enter?: Trans;
  exit?: Trans;
  dur?: number;
  origin?: string;
  children: React.ReactNode;
}> = ({ from, to, enter = "none", exit = "none", dur = 0.35, origin = "50% 45%", children }) => {
  const t = useCurrentFrame() / FPS;
  if (t < from - (enter === "none" ? 0 : 0) || t >= to + (exit === "none" ? 0 : dur)) return null;
  const kin = enter === "none" ? 1 : interpolate(t, [from, from + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const kout = exit === "none" ? 0 : interpolate(t, [to, to + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ease = (x: number) => 1 - Math.pow(1 - x, 3);
  let transform = "";
  let opacity = 1;
  let clipPath: string | undefined;
  let filter: string | undefined;
  const ei = ease(kin);
  if (enter === "zoom") { transform += ` scale(${0.86 + 0.14 * ei})`; opacity *= kin; }
  if (enter === "whip") { transform += ` translateX(${(1 - ei) * 1080}px)`; filter = `blur(${(1 - ei) * 18}px)`; }
  if (enter === "radial") clipPath = `circle(${ei * 150}% at ${origin})`;
  if (enter === "slide-up") { transform += ` translateY(${(1 - ei) * 1920}px)`; }
  const eo = kout * kout;
  if (exit === "zoom") { transform += ` scale(${1 + 0.25 * eo})`; opacity *= 1 - kout; }
  if (exit === "whip") { transform += ` translateX(${-eo * 1080}px)`; filter = `blur(${eo * 18}px)`; }
  if (exit === "slide-up") { transform += ` translateY(${-eo * 1920}px)`; }
  return (
    <AbsoluteFill style={{ transform: transform || undefined, opacity, clipPath, WebkitClipPath: clipPath, filter, transformOrigin: origin }}>
      {children}
    </AbsoluteFill>
  );
};
