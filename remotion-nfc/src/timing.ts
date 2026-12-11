// Tiempos de la transcripción palabra por palabra de la narración (26,02 s).
export const FPS = 30;
export const AUDIO_SECONDS = 26.02;
export const TOTAL_SECONDS = 27.3;
export const f = (s: number) => Math.round(s * FPS);

export const S = {
  s1: 0, // el problema
  s2: 4.12, // Google
  s3: 7.32, // Instagram
  s4: 10.84, // TikTok
  s5: 14.36, // WhatsApp
  s6: 18.24, // tecnología NFC
  s7: 22.2, // cierre
};

export type Word = { w: string; t: number };
export type Line = { words: Word[]; end: number };
const L = (end: number, ...pairs: [string, number][]): Line => ({ end, words: pairs.map(([w, t]) => ({ w, t })) });
export const CAPTIONS: Line[] = [
  L(1.83, ["¿Todavía", 0], ["les", 0.52], ["pides", 0.72], ["a", 1.05], ["tus", 1.11], ["clientes", 1.31]),
  L(4.12, ["que", 1.83], ["busquen", 2.03], ["tu", 2.49], ["negocio", 2.62], ["en", 3.07], ["redes", 3.2], ["sociales?", 3.53]),
  L(6.15, ["Consigue", 4.12], ["más", 4.74], ["reseñas", 4.98], ["en", 5.53], ["Google", 5.68]),
  L(7.32, ["con", 6.15], ["un", 6.38], ["solo", 6.54], ["toque.", 6.85]),
  L(8.9, ["Aumenta", 7.32], ["tus", 7.82], ["seguidores", 8.04], ["en", 8.76]),
  L(10.84, ["Instagram", 8.9], ["sin", 9.55], ["complicaciones.", 9.76]),
  L(12.32, ["Conecta", 10.84], ["con", 11.33], ["más", 11.54], ["personas", 11.76]),
  L(14.36, ["y", 12.32], ["comparte", 12.39], ["tu", 12.95], ["contenido", 13.09], ["en", 13.73], ["TikTok.", 13.87]),
  L(16.52, ["Recibe", 14.36], ["consultas", 14.81], ["y", 15.48], ["nuevos", 15.55], ["pedidos", 16.0]),
  L(18.24, ["directamente", 16.52], ["en", 17.42], ["WhatsApp.", 17.57]),
  L(20.11, ["Sin", 18.24], ["descargar", 18.46], ["aplicaciones,", 19.14]),
  L(22.2, ["solo", 20.11], ["acerca", 20.41], ["tu", 20.86], ["celular", 21.0], ["y", 21.53], ["conecta.", 21.6]),
  L(23.69, ["Moderniza", 22.2], ["tu", 22.94], ["negocio", 23.11]),
  L(27.3, ["con", 23.69], ["las", 23.94], ["placas", 24.18], ["NFC", 24.68], ["de", 24.93], ["360", 25.09], ["Connect.", 25.34]),
];
