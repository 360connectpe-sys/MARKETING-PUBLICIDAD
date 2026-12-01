// Tiempos de la transcripción palabra por palabra de la narración (65,65 s).
export const FPS = 30;
export const AUDIO_SECONDS = 65.65;
export const TOTAL_SECONDS = 67.3;
export const f = (s: number) => Math.round(s * FPS);

export const S = {
  s1: 0, // llegada al restaurante
  s2: 9.73, // experiencia digital
  s3: 19.8, // personalización
  s4: 27.8, // el giro
  s5: 29.8, // juegos y recompensas
  s6: 39.23, // la espera
  s7: 46.52, // ecosistema
  s8: 54.13, // volver
  s9: 61.12, // cierre
};

export type Word = { w: string; t: number };
export type Line = { words: Word[]; end: number };
const L = (end: number, ...pairs: [string, number][]): Line => ({ end, words: pairs.map(([w, t]) => ({ w, t })) });
export const CAPTIONS: Line[] = [
  L(2.75, ["Imagina", 0], ["que", 0.49], ["un", 0.71], ["cliente", 0.85], ["llega", 1.34], ["a", 1.69], ["tu", 1.76], ["restaurante,", 1.9]),
  L(4.52, ["se", 2.75], ["sienta", 2.89], ["y", 3.32], ["con", 3.39], ["solo", 3.6], ["acercar", 3.88], ["su", 4.37]),
  L(6.3, ["celular", 4.52], ["a", 5.01], ["una", 5.08], ["pequeña", 5.31], ["placa,", 5.84]),
  L(8.28, ["descubre", 6.3], ["todo", 6.91], ["lo", 7.22], ["que", 7.37], ["tu", 7.6], ["negocio", 7.75]),
  L(9.73, ["tiene", 8.28], ["para", 8.67], ["ofrecerle.", 8.97]),
  L(11.95, ["Puede", 9.73], ["consultar", 10.11], ["tu", 10.8], ["carta", 10.95], ["digital,", 11.34]),
  L(13.48, ["conocer", 11.95], ["tus", 12.48], ["productos,", 12.71]),
  L(14.86, ["revisar", 13.48], ["los", 14.01], ["precios,", 14.24]),
  L(16.08, ["realizar", 14.86], ["pedidos,", 15.47]),
  L(17.91, ["acceder", 16.08], ["a", 16.61], ["tus", 16.69], ["redes", 16.92], ["sociales", 17.3]),
  L(19.81, ["y", 17.91], ["descubrir", 17.98], ["tus", 18.67], ["promociones.", 18.9]),
  L(21.4, ["Todo", 19.81], ["desde", 20.11], ["una", 20.49], ["página", 20.72], ["web", 21.18]),
  L(24.24, ["diseñada", 21.4], ["especialmente", 22.01], ["para", 23.0], ["tu", 23.36], ["negocio,", 23.53]),
  L(26.11, ["con", 24.24], ["tu", 24.51], ["marca,", 24.69], ["tus", 25.22], ["colores", 25.49]),
  L(27.8, ["y", 26.11], ["tu", 26.2], ["propia", 26.38], ["identidad.", 26.91]),
  L(29.81, ["Pero,", 27.8], ["¿por", 28.19], ["qué", 28.5], ["detenernos", 28.73], ["ahí?", 29.5]),
  L(31.43, ["Imagina", 29.81], ["que", 30.35], ["mientras", 30.58], ["tus", 31.2]),
  L(33.28, ["clientes", 31.43], ["esperan", 32.05], ["su", 32.59], ["pedido,", 32.74]),
  L(35.3, ["también", 33.28], ["puedan", 33.7], ["entretenerse", 34.05], ["con", 34.77], ["juegos", 34.95]),
  L(37.21, ["interactivos,", 35.3], ["competir", 36.08], ["en", 36.55], ["rankings", 36.67]),
  L(39.23, ["y", 37.15], ["participar", 37.21], ["por", 37.81], ["premios", 37.98], ["y", 38.4], ["descuentos.", 38.47]),
  L(41.03, ["Una", 39.23], ["nueva", 39.44], ["forma", 39.78], ["de", 40.13], ["convertir", 40.27], ["el", 40.89]),
  L(42.34, ["tiempo", 41.03], ["de", 41.44], ["espera", 41.58], ["en", 41.99], ["una", 42.13]),
  L(43.81, ["experiencia", 42.34], ["divertida", 43.1], ["y", 43.72]),
  L(46.52, ["darles", 43.81], ["un", 44.35], ["motivo", 44.53], ["más", 45.08], ["para", 45.35], ["regresar.", 45.71]),
  L(48.12, ["En", 46.52], ["360", 46.67], ["Connect,", 46.9], ["unimos", 47.51], ["el", 47.97]),
  L(50.1, ["diseño", 48.12], ["web,", 48.58], ["la", 48.88], ["tecnología", 49.04], ["NFC", 49.8], ["y", 50.03]),
  L(52.16, ["la", 50.1], ["innovación", 50.26], ["para", 51.02], ["transformar", 51.32]),
  L(54.13, ["la", 52.16], ["experiencia", 52.31], ["de", 53.11], ["tus", 53.26], ["clientes.", 53.48]),
  L(55.59, ["No", 54.13], ["se", 54.28], ["trata", 54.43], ["solamente", 54.79], ["de", 55.45]),
  L(57.13, ["digitalizar", 55.59], ["tu", 56.4], ["negocio,", 56.54]),
  L(58.34, ["se", 57.13], ["trata", 57.28], ["de", 57.64], ["crear", 57.78], ["una", 58.13]),
  L(60.08, ["experiencia", 58.34], ["que", 59.1], ["tus", 59.31], ["clientes", 59.52]),
  L(61.12, ["quieran", 60.08], ["repetir.", 60.56]),
  L(62.05, ["360", 61.12], ["Connect.", 61.37]),
  L(67.3, ["Conectamos", 62.05], ["negocios,", 62.9], ["creamos", 63.66], ["experiencias.", 64.26]),
];
