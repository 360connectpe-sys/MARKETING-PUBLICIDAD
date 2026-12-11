import LIPSYNC from "../lipsync.json";
import { FPS } from "../timing";
/** Apertura de boca según la voz (para que Jimmy "hable" cuando está en cámara). */
export const talkAt = (t: number) => {
  const d = (LIPSYNC as number[][])[Math.round(t * FPS)];
  return d ? d[0] : 0;
};
/** Parpadeo natural cada ~3 s, irregular. */
export const blinkAt = (t: number, seed = 0) => {
  const p = (t + seed * 1.7) % 3.3;
  return p > 3.12;
};
