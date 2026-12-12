/** Sin sincronización labial: la voz es narración en off, los personajes no hablan. */
export const talkAt = (_t: number) => 0;
/** Parpadeo natural cada ~3 s, irregular. */
export const blinkAt = (t: number, seed = 0) => {
  const p = (t + seed * 1.7) % 3.3;
  return p > 3.12;
};
