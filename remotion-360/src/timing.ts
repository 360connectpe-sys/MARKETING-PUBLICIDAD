// Todos los tiempos salen de la transcripción palabra por palabra de la narración original
// (45,14 s). Se expresan en segundos y se convierten a fotogramas con f().
export const FPS = 30;
export const AUDIO_SECONDS = 45.14;
export const TOTAL_SECONDS = 46.5; // la narración termina en 44,88 s; 1,6 s de cierre
export const f = (s: number) => Math.round(s * FPS);

export const T = {
  // Escena 1 — gancho
  conectar: 1.16,
  acercar: 4.0,
  celular: 4.66,
  // Escena 2 — presentación
  s2: 5.24,
  marca: 5.38,
  placas: 7.88,
  tecnologia: 9.38,
  nfc: 10.09,
  qr: 10.83,
  // Escena 3 — demostración
  s3: 11.06,
  instagram: 13.09,
  facebook: 13.85,
  tiktok: 14.52,
  whatsapp: 16.1,
  resena: 17.38,
  google: 17.98,
  rapida: 19.1,
  // Escena 4 — beneficios
  s4: 20.3,
  sinApps: 20.3,
  sinCables: 22.23,
  sinBaterias: 23.01,
  // Escena 5 — negocios
  s5: 23.96,
  moderna: 24.83,
  practica: 25.46,
  ideal: 26.17,
  restaurantes: 26.88,
  cafeterias: 27.96,
  barberias: 28.87,
  tiendas: 29.7,
  todoTipo: 30.36,
  // Escena 6 — conexión digital
  s6: 31.93,
  conexion: 32.76,
  clientes: 33.82,
  mundoDigital: 35.49,
  // Escena 7 — llamada a la acción
  s7: 36.36,
  modernizar: 37.36,
  escribenos: 38.82,
  placaInteligente: 40.54,
  // Escena 8 — cierre
  s8: 41.93,
  slogan: 43.16,
  fin: 44.88,
};

// Subtítulos: frases cortas con el tiempo de inicio de cada palabra.
export type Word = { w: string; t: number };
export type Line = { words: Word[]; end: number };
const L = (end: number, ...pairs: [string, number][]): Line => ({
  end,
  words: pairs.map(([w, t]) => ({ w, t })),
});
export const CAPTIONS: Line[] = [
  L(2.62, ["¿Sabías", 0], ["que", 0.51], ["puedes", 0.73], ["conectar", 1.16], ["a", 1.75], ["tus", 1.82], ["clientes", 2.04]),
  L(5.24, ["con", 2.62], ["tu", 2.84], ["negocio", 2.98], ["con", 3.49], ["solo", 3.71], ["acercar", 4.0], ["un", 4.51], ["celular?", 4.66]),
  L(7.31, ["En", 5.24], ["360", 5.38], ["Connect", 5.7], ["Perú", 6.1], ["te", 6.38], ["presentamos", 6.53]),
  L(9.38, ["nuestras", 7.31], ["placas", 7.88], ["inteligentes", 8.31], ["con", 9.17]),
  L(11.06, ["tecnología", 9.38], ["NFC", 10.09], ["y", 10.31], ["código", 10.38], ["QR.", 10.83]),
  L(13.09, ["Tus", 11.06], ["clientes", 11.28], ["podrán", 11.89], ["seguirte", 12.34], ["en", 12.94]),
  L(15.05, ["Instagram,", 13.09], ["Facebook", 13.85], ["y", 14.45], ["TikTok,", 14.52]),
  L(16.7, ["contactarte", 15.05], ["por", 15.88], ["WhatsApp", 16.1]),
  L(18.5, ["o", 16.7], ["dejar", 16.78], ["una", 17.15], ["reseña", 17.38], ["en", 17.83], ["Google,", 17.98]),
  L(20.3, ["de", 18.5], ["manera", 18.65], ["rápida", 19.1], ["y", 19.55], ["sencilla,", 19.63]),
  L(22.23, ["sin", 20.3], ["descargar", 20.53], ["aplicaciones,", 21.2]),
  L(23.96, ["sin", 22.23], ["cables", 22.46], ["y", 22.94], ["sin", 23.01], ["baterías.", 23.25]),
  L(26.17, ["Una", 23.96], ["solución", 24.2], ["moderna,", 24.83], ["práctica", 25.46]),
  L(27.96, ["e", 26.09], ["ideal", 26.17], ["para", 26.56], ["restaurantes,", 26.88]),
  L(30.36, ["cafeterías,", 27.96], ["barberías,", 28.87], ["tiendas", 29.7]),
  L(31.93, ["y", 30.27], ["todo", 30.36], ["tipo", 30.69], ["de", 31.02], ["negocios.", 31.19]),
  L(33.82, ["Facilita", 31.93], ["la", 32.59], ["conexión", 32.76], ["con", 33.42], ["tus", 33.62]),
  L(36.36, ["clientes", 33.82], ["y", 34.36], ["lleva", 34.42], ["tu", 34.76], ["negocio", 34.89], ["al", 35.36], ["mundo", 35.49], ["digital.", 35.82]),
  L(38.82, ["¿Qué", 36.36], ["esperas", 36.63], ["para", 37.09], ["modernizar", 37.36], ["tu", 38.03], ["negocio?", 38.16]),
  L(41.93, ["Escríbenos", 38.82], ["y", 39.64], ["consigue", 39.72], ["tu", 40.37], ["placa", 40.54], ["inteligente.", 40.95]),
  L(45.2, ["360", 41.93], ["Connect", 42.3], ["Perú,", 42.75], ["tecnología", 43.16], ["que", 43.98], ["conecta.", 44.22]),
];
