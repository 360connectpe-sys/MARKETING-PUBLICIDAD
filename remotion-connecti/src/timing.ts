// Tiempos tomados de la transcripción palabra por palabra de la narración (47,31 s).
export const FPS = 30;
export const AUDIO_SECONDS = 47.31;
export const TOTAL_SECONDS = 48.8;
export const f = (s: number) => Math.round(s * FPS);

export const S = {
  s1: 0, // El despertar
  s2: 4.26, // La presentación
  s3: 10.69, // Sus capacidades
  s4: 16.08, // Conexión digital
  s5: 21.44, // Habilidades: Instagram
  s5b: 24.92, // WhatsApp
  s5c: 28.0, // Google
  s6: 31.95, // Demostración real
  s7: 36.48, // Invitación
  s7b: 38.33, // … parte de tu negocio
  s7c: 41.52, // ¿Y tú, estás listo?
  s8: 43.73, // Cierre
};

export type Word = { w: string; t: number };
export type Line = { words: Word[]; end: number };
const L = (end: number, ...pairs: [string, number][]): Line => ({ end, words: pairs.map(([w, t]) => ({ w, t })) });
export const CAPTIONS: Line[] = [
  L(2.22, ["¡Hola!", 0], ["Sí,", 0.56], ["te", 0.83], ["estoy", 1.02], ["hablando", 1.48]),
  L(4.26, ["a", 2.22], ["ti,", 2.31], ["dueño", 2.59], ["de", 3.06], ["ese", 3.24], ["negocio.", 3.52]),
  L(6.48, ["Seguramente", 4.26], ["piensas", 5.28], ["que", 5.93], ["soy", 6.2]),
  L(8.67, ["una", 6.48], ["simple", 6.74], ["placa", 7.27], ["decorativa,", 7.71]),
  L(10.69, ["pero", 8.67], ["déjame", 9.02], ["sorprenderte.", 9.55]),
  L(12.0, ["No", 10.69], ["tengo", 10.86], ["batería,", 11.3]),
  L(13.31, ["no", 12.0], ["necesito", 12.18], ["cables", 12.88]),
  L(14.51, ["y", 13.31], ["tampoco", 13.38], ["necesitas", 13.87]),
  L(16.08, ["descargar", 14.51], ["aplicaciones,", 15.15]),
  L(17.28, ["pero", 16.08], ["puedo", 16.36], ["conectar", 16.71]),
  L(18.56, ["a", 17.28], ["tus", 17.35], ["clientes", 17.57], ["con", 18.13], ["tus", 18.35]),
  L(19.66, ["redes", 18.56], ["sociales", 18.98]),
  L(21.44, ["en", 19.66], ["cuestión", 19.83], ["de", 20.51], ["segundos.", 20.68]),
  L(23.05, ["¿Quieres", 21.44], ["que", 22.04], ["te", 22.29], ["sigan", 22.46], ["en", 22.89]),
  L(24.92, ["Instagram?", 23.05], ["Yo", 23.9], ["me", 24.07], ["encargo.", 24.24]),
  L(26.38, ["¿Necesitas", 24.92], ["que", 25.42], ["te", 25.59], ["contacten", 25.7], ["por", 26.21]),
  L(28.0, ["WhatsApp?", 26.38], ["También", 26.88], ["puedo", 27.27], ["hacerlo.", 27.55]),
  L(29.4, ["¿Quieres", 28.0], ["recibir", 28.45], ["más", 28.84], ["reseñas", 29.01]),
  L(30.06, ["en", 29.4], ["Google?", 29.55]),
  L(31.95, ["Puedo", 30.06], ["facilitarte", 30.42], ["el", 31.22], ["trabajo.", 31.37]),
  L(33.56, ["Solo", 31.95], ["necesitan", 32.25], ["acercar", 32.9], ["un", 33.41]),
  L(34.8, ["celular", 33.56], ["compatible", 34.07]),
  L(36.48, ["o", 34.8], ["escanear", 34.88], ["mi", 35.56], ["código", 35.72], ["QR.", 36.23]),
  L(38.33, ["Soy", 36.48], ["pequeña,", 36.73], ["inteligente", 37.4]),
  L(40.09, ["y", 38.33], ["estoy", 38.41], ["lista", 38.83], ["para", 39.25], ["formar", 39.59]),
  L(41.52, ["parte", 40.09], ["de", 40.51], ["tu", 40.68], ["negocio.", 40.85]),
  L(43.73, ["¿Y", 41.52], ["tú,", 41.67], ["estás", 41.9], ["listo", 42.28], ["para", 42.66], ["conocerme?", 42.97]),
  L(45.56, ["Encuéntrame", 43.73], ["en", 44.57], ["360", 44.72], ["Connect,", 44.95]),
  L(48.8, ["mucho", 45.56], ["más", 45.94], ["que", 46.17], ["una", 46.4], ["placa.", 46.62]),
];
