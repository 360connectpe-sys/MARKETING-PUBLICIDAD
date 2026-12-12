// Línea de tiempo central: tiempos de la narración (60,03 s), transcrita palabra por palabra
// y ajustada con los silencios reales del audio.
export const FPS = 60;
export const AUDIO_SECONDS = 60.03;
export const TOTAL_SECONDS = 60.03;
export const f = (s: number) => Math.round(s * FPS);

export const S = {
  s1: 0, // el problema: otra vez imprimiendo
  s2: 5.12, // entrada de Connecty: "eso se acabó"
  s3: 8.19, // QR dinámico
  s4: 13.74, // todas las posibilidades
  s5: 21.55, // la magia: mismo QR, nuevo destino
  s6: 29.53, // personalización
  s7: 34.39, // panel y estadísticas
  s8: 40.38, // precios
  s9: 45.26, // entrega digital y todo el Perú
  s10: 48.9, // prueba gratuita y cierre
};

export type Word = { w: string; t: number };
export type Line = { words: Word[]; end: number };
const L = (end: number, ...pairs: [string, number][]): Line => ({ end, words: pairs.map(([w, t]) => ({ w, t })) });
export const CAPTIONS: Line[] = [
  L(1.48, ["¿Sigues", 0.01], ["gastando", 0.44], ["dinero", 0.96], ["en", 1.35]),
  L(3.08, ["imprimir", 1.48], ["nuevos", 1.99], ["códigos", 2.38], ["QR", 2.83]),
  L(5.12, ["cada", 3.08], ["vez", 3.27], ["que", 3.47], ["cambias", 3.62], ["un", 3.96], ["enlace?", 4.18]),
  L(8.19, ["Con", 5.24], ["360", 5.51], ["Connect,", 6.1], ["eso", 6.55], ["se", 7.15], ["acabó.", 7.4]),
  L(10.27, ["Con", 8.37], ["nuestros", 8.52], ["códigos", 8.96], ["QR", 9.34], ["dinámicos", 9.45], ["puedes", 9.94]),
  L(12.02, ["actualizar", 10.27], ["su", 10.82], ["contenido", 10.93], ["sin", 11.44], ["tener", 11.59], ["que", 11.86]),
  L(13.74, ["volver", 12.02], ["a", 12.45], ["imprimirlos.", 12.54]),
  L(15.47, ["Conecta", 13.8], ["tus", 14.44], ["clientes", 14.73], ["con", 15.15], ["tu", 15.34]),
  L(17.34, ["WhatsApp,", 15.47], ["Instagram,", 16.11], ["TikTok,", 16.82]),
  L(19.26, ["reseñas", 17.34], ["de", 17.79], ["Google,", 17.92], ["página", 18.44], ["web,", 18.95]),
  L(21.15, ["catálogo", 19.26], ["de", 19.8], ["productos", 19.97], ["o", 20.5], ["carta", 20.6], ["digital.", 20.85]),
  L(22.63, ["¿Cambiaste", 21.54], ["de", 21.95], ["número?", 22.05]),
  L(24.07, ["¿Tienes", 22.63], ["nuevas", 22.95], ["promociones?", 23.2]),
  L(25.42, ["¿Actualizaste", 24.07], ["tu", 24.6], ["catálogo?", 24.75]),
  L(27.55, ["Pide", 25.47], ["el", 25.72], ["enlace", 25.88], ["y", 26.33], ["sigue", 26.42], ["utilizando", 26.8]),
  L(29.53, ["el", 27.55], ["mismo", 27.7], ["código", 28.15], ["QR.", 28.52]),
  L(31.07, ["Además", 29.53], ["personalízalo", 29.8], ["con", 30.43], ["los", 30.58], ["colores", 30.73]),
  L(32.19, ["y", 31.07], ["el", 31.12], ["logo", 31.23], ["de", 31.43], ["tu", 31.53], ["empresa", 31.63], ["para", 31.98]),
  L(34.39, ["destacar", 32.19], ["la", 32.58], ["identidad", 32.68], ["de", 33.21], ["tu", 33.34], ["negocio.", 33.48]),
  L(35.96, ["Con", 34.39], ["nuestros", 34.5], ["planes", 34.8], ["profesionales,", 35.13]),
  L(37.87, ["también", 35.96], ["podrás", 36.35], ["acceder", 36.68], ["a", 37.06], ["tu", 37.11], ["propio", 37.22], ["panel", 37.55]),
  L(40.38, ["y", 37.82], ["consultar", 37.87], ["las", 38.46], ["estadísticas", 38.64], ["de", 39.45], ["escaneos.", 39.58]),
  L(42.01, ["Y", 40.38], ["lo", 40.45], ["mejor", 40.57], ["de", 40.93], ["todo,", 41.09], ["tenemos", 41.5]),
  L(45.26, ["planes", 42.01], ["desde", 42.45], ["solo", 42.81], ["9", 43.1], ["soles", 43.32], ["con", 43.68], ["90", 43.98], ["céntimos.", 44.35]),
  L(47.41, ["Entrega", 45.26], ["completamente", 45.77], ["digital", 46.79], ["y", 47.34]),
  L(49.06, ["atención", 47.41], ["en", 48.0], ["todo", 48.15], ["el", 48.4], ["Perú.", 48.5]),
  L(50.81, ["¿Quieres", 49.06], ["comprobar", 49.55], ["cómo", 49.98], ["funciona?", 50.19]),
  L(52.79, ["Pide", 50.81], ["tu", 51.06], ["prueba", 51.19], ["gratuita", 51.6], ["de", 52.13], ["7", 52.26], ["días", 52.46]),
  L(54.68, ["y", 52.73], ["descubre", 52.79], ["todo", 53.33], ["lo", 53.6], ["que", 53.74], ["puedes", 53.93], ["hacer", 54.42]),
  L(56.01, ["con", 54.68], ["un", 54.88], ["QR", 55.01], ["dinámico.", 55.13]),
  L(57.67, ["360", 56.02], ["Connect,", 56.85]),
  L(60.03, ["un", 57.67], ["código,", 57.82], ["infinitas", 58.33], ["posibilidades.", 58.95]),
];
