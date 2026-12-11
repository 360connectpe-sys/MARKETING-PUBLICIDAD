import { Easing, interpolate, spring } from "remotion";
import { FPS } from "../timing";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** 0→1 entre dos tiempos (segundos), con curva suave. */
export const prog = (frame: number, from: number, to: number, ease = Easing.bezier(0.33, 0, 0.2, 1)) =>
  interpolate(frame / FPS, [from, to], [0, 1], { ...clamp, easing: ease });

/** Resorte que arranca en el segundo `at`. */
export const pop = (frame: number, at: number, cfg: { damping?: number; stiffness?: number; mass?: number } = {}) =>
  spring({ frame: frame - Math.round(at * FPS), fps: FPS, config: { damping: 14, stiffness: 170, mass: 0.8, ...cfg } });

export const outExpo = Easing.bezier(0.16, 1, 0.3, 1);
export const inOut = Easing.bezier(0.65, 0, 0.35, 1);
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const range = (frame: number, a: number, b: number) => frame / FPS >= a && frame / FPS < b;
