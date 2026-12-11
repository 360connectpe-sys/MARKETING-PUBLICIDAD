// Tiempos de la transcripción palabra por palabra de la narración (32,87 s).
export const FPS = 30;
export const AUDIO_SECONDS = 32.87;
export const TOTAL_SECONDS = 34.0;
export const f = (s: number) => Math.round(s * FPS);

export const S = {
  s1: 0, // gancho: cliente perdido
  s2: 3.95, // el comerciante
  s3: 8.6, // la promoción perdida (al día siguiente)
  s4: 14.3, // la solución: todas las placas
  s5: 22.1, // NFC y QR en pantalla dividida
  s6: 26.85, // el cliente regresa
  s7: 29.65, // cierre
};

export type Word = { w: string; t: number };
export type Line = { words: Word[]; end: number };
const L = (end: number, ...pairs: [string, number][]): Line => ({ end, words: pairs.map(([w, t]) => ({ w, t })) });
export const CAPTIONS: Line[] = [
  L(1.79, ["¡Acabas", 0.02], ["de", 0.52], ["perder", 0.62], ["un", 1.09], ["cliente", 1.25]),
  L(4.0, ["y", 1.79], ["ni", 1.87], ["siquiera", 2.03], ["te", 2.66], ["diste", 2.84], ["cuenta!", 3.22]),
  L(6.11, ["Compró", 4.0], ["en", 4.32], ["tu", 4.43], ["negocio,", 4.54], ["quedó", 5.02], ["satisfecho,", 5.34]),
  L(8.6, ["pero", 6.11], ["se", 6.39], ["fue", 6.5], ["sin", 6.73], ["seguirte", 6.92], ["en", 7.42], ["redes", 7.62], ["sociales.", 7.89]),
  L(10.49, ["¿Y", 8.6], ["cómo", 8.84], ["se", 9.2], ["enterará", 9.32], ["de", 9.96], ["tus", 10.12]),
  L(12.24, ["próximas", 10.49], ["promociones,", 11.06]),
  L(14.36, ["novedades", 12.24], ["o", 13.07], ["productos?", 13.34]),
  L(16.15, ["Con", 14.36], ["las", 14.51], ["placas", 14.67], ["de", 15.07], ["360", 15.13], ["Connect,", 15.6]),
  L(18.68, ["tus", 16.15], ["clientes", 16.31], ["pueden", 16.77], ["seguirte", 17.18], ["en", 17.5], ["Instagram", 17.66], ["y", 18.1], ["TikTok,", 18.23]),
  L(20.2, ["contactarte", 18.68], ["por", 19.44], ["WhatsApp", 19.63]),
  L(22.16, ["o", 20.2], ["dejarte", 20.27], ["una", 20.76], ["reseña", 21.02], ["en", 21.38], ["Google.", 21.7]),
  L(24.82, ["Solo", 22.16], ["deben", 22.45], ["acercar", 22.94], ["su", 23.3], ["celular", 23.43], ["mediante", 23.93], ["NFC", 24.59]),
  L(26.9, ["o", 24.82], ["escanear", 24.93], ["el", 25.63], ["código", 25.86], ["QR.", 26.4]),
  L(28.79, ["No", 26.9], ["dejes", 27.01], ["que", 27.4], ["una", 27.52], ["venta", 27.71], ["termine", 28.03]),
  L(29.71, ["en", 28.48], ["una", 28.61], ["despedida.", 28.79]),
  L(31.19, ["Conecta", 29.71], ["con", 30.13], ["tus", 30.32], ["clientes", 30.76]),
  L(34.0, ["y", 31.15], ["dale", 31.19], ["motivos", 31.48], ["para", 32.03], ["regresar.", 32.26]),
];
