/** Interpolación por fotogramas clave en segundos absolutos, con curva suave entre claves. */
export const kf = (t: number, keys: [number, number][]) => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [t0, v0] = keys[i];
    const [t1, v1] = keys[i + 1];
    if (t < t1) {
      const x = (t - t0) / (t1 - t0);
      const e = x * x * (3 - 2 * x);
      return v0 + (v1 - v0) * e;
    }
  }
  return keys[keys.length - 1][1];
};
/** Escalón: devuelve el último valor cuyo tiempo ya pasó. */
export const step = <T,>(t: number, keys: [number, T][]): T => {
  let v = keys[0][1];
  for (const [a, x] of keys) if (t >= a) v = x;
  return v;
};
