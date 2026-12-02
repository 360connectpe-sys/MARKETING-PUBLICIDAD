// Tiempos de la transcripción palabra por palabra de la narración (56,83 s).
export const FPS = 30;
export const AUDIO_SECONDS = 56.83;
export const TOTAL_SECONDS = 58.0;
export const f = (s: number) => Math.round(s * FPS);

export const S = {
  s1: 0, // gancho: calle comercial
  s2: 7.46, // página web S/300
  s3: 11.12, // dominio + hosting
  s4: 13.2, // personalización
  s5: 20.75, // catálogo PDF desde S/35
  s6: 32.29, // conexión con clientes
  s7: 36.65, // diferentes negocios
  s8: 43.89, // urgencia: 20 de diciembre
  s9: 48.0, // cierre comercial
};

export type Word = { w: string; t: number };
export type Line = { words: Word[]; end: number };
const L = (end: number, ...pairs: [string, number][]): Line => ({ end, words: pairs.map(([w, t]) => ({ w, t })) });
export const CAPTIONS: Line[] = [
  L(1.84, ["Si", 0], ["tienes", 0.15], ["un", 0.59], ["negocio", 0.74], ["y", 1.25], ["quieres", 1.33]),
  L(3.54, ["llevarlo", 1.84], ["al", 2.43], ["mundo", 2.58], ["digital,", 2.95]),
  L(5.16, ["en", 3.54], ["360", 3.69], ["Connect", 3.91], ["tenemos", 4.43], ["dos", 4.94]),
  L(7.46, ["grandes", 5.16], ["oportunidades", 5.68], ["para", 6.84], ["ti.", 7.2]),
  L(9.43, ["Obtén", 7.46], ["tu", 7.91], ["propia", 8.09], ["página", 8.62], ["web", 9.16]),
  L(11.12, ["por", 9.43], ["tan", 9.69], ["solo", 9.96], ["300", 10.32], ["soles.", 10.59]),
  L(13.07, ["Incluye", 11.12], ["dominio,", 11.75], ["hosting", 12.46], ["y", 12.99]),
  L(15.64, ["un", 13.07], ["diseño", 13.22], ["completamente", 13.67], ["personalizado", 14.66]),
  L(17.08, ["a", 15.64], ["tu", 15.72], ["gusto,", 15.87], ["con", 16.32], ["tu", 16.55], ["logo,", 16.7]),
  L(18.77, ["tus", 17.08], ["colores,", 17.31], ["tus", 17.91], ["productos", 18.14]),
  L(20.75, ["y", 18.77], ["conexión", 18.84], ["directa", 19.41], ["con", 19.9], ["WhatsApp.", 20.11]),
  L(22.65, ["¿Prefieres", 20.75], ["algo", 21.45], ["más", 21.73], ["económico?", 21.94]),
  L(24.62, ["También", 22.65], ["diseñamos", 23.14], ["tu", 23.84], ["catálogo", 24.0]),
  L(26.17, ["digital", 24.62], ["en", 25.16], ["formato", 25.32], ["PDF,", 25.86]),
  L(27.73, ["desde", 26.17], ["tan", 26.56], ["solo", 26.8], ["35", 27.11], ["soles,", 27.26]),
  L(29.17, ["personalizado", 27.73], ["con", 28.74], ["los", 28.95]),
  L(31.02, ["colores,", 29.17], ["productos,", 29.74], ["precios", 30.45], ["y", 30.94]),
  L(32.29, ["estilo", 31.02], ["que", 31.44], ["tú", 31.65], ["elijas.", 31.8]),
  L(34.0, ["Ideal", 32.29], ["para", 32.65], ["compartir", 32.93], ["con", 33.57], ["tus", 33.79]),
  L(35.56, ["clientes", 34.0], ["por", 34.62], ["WhatsApp", 34.86], ["y", 35.48]),
  L(36.65, ["redes", 35.56], ["sociales.", 35.95]),
  L(37.89, ["Ya", 36.65], ["sea", 36.8], ["que", 37.04], ["tengas", 37.27], ["un", 37.74]),
  L(39.76, ["restaurante,", 37.89], ["una", 38.83], ["barbería,", 39.06]),
  L(41.27, ["una", 39.76], ["tienda", 39.96], ["o", 40.35], ["cualquier", 40.42], ["otro", 41.01]),
  L(42.25, ["emprendimiento,", 41.27]),
  L(43.89, ["tenemos", 42.25], ["una", 42.71], ["solución", 42.91], ["para", 43.43], ["ti.", 43.7]),
  L(45.71, ["No", 43.89], ["dejes", 44.02], ["pasar", 44.35], ["esta", 44.68], ["oportunidad,", 44.94]),
  L(47.12, ["promoción", 45.71], ["válida", 46.28], ["hasta", 46.67], ["el", 46.99]),
  L(48.02, ["20", 47.12], ["de", 47.25], ["diciembre.", 47.38]),
  L(49.72, ["Comunícate", 48.02], ["con", 48.66], ["nuestro", 48.85], ["asesor", 49.3]),
  L(51.39, ["comercial,", 49.72], ["Jimmy", 50.41], ["Castillo,", 50.76]),
  L(53.4, ["al", 51.39], ["número", 51.52], ["que", 51.94], ["aparece", 52.15], ["en", 52.64], ["pantalla.", 52.78]),
  L(54.17, ["360", 53.4], ["Connect.", 53.61]),
  L(55.41, ["Conectamos", 54.17], ["tu", 54.86], ["negocio", 54.98]),
  L(58.0, ["con", 55.41], ["el", 55.6], ["mundo", 55.72], ["digital.", 56.03]),
];
