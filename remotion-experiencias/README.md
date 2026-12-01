# 360 Connect — "Conectamos negocios, creamos experiencias" (Remotion)

Anuncio vertical 1080 × 1920, 30 fps, 67,3 s, H.264 + AAC. Animación 2D con React, SVG y CSS,
sincronizada con la narración original (65,65 s).

## Comandos

```bash
npm install
npm run studio   # editar y previsualizar
npm run render   # exporta out/360-connect-experiencias.mp4
```

`remotion.config.ts` usa el Chromium local del entorno donde se hizo. En otra computadora borra la
línea `Config.setBrowserExecutable(...)`.

## Escenas (tiempos de la narración)

| Tiempo | Escena | Archivo |
| --- | --- | --- |
| 0–6,3 s | Llegada: Diego entra, se sienta, descubre la placa y la toca; la cámara entra al celular | `scenes/S1Arrival.tsx` |
| 6,3–19,8 s | Web del restaurante: carta, productos, precios (demo), pedido, redes, promociones | `scenes/S2Web.tsx` |
| 19,8–27,8 s | Personalización: restaurante, cafetería y hamburguesería; "TU NEGOCIO. TU MARCA. TU PROPIA WEB." | `scenes/S3Brands.tsx` |
| 27,8–29,8 s | El giro: la web se pixela y se vuelve consola | `scenes/S4Twist.tsx` |
| 29,8–39,2 s | Juegos (demostración conceptual): individual, multijugador, ranking semanal, premios | `scenes/S5Games.tsx` |
| 39,2–46,5 s | La espera: clientes jugando; la propietaria sirve la comida | `scenes/S6Wait.tsx` |
| 46,5–54,1 s | Ecosistema: diseño web + NFC/QR + fidelización | `scenes/S7Ecosystem.tsx` |
| 54,1–61,1 s | Días después: Diego regresa, Lucía lo recibe, vuelve a tocar la placa | `scenes/S8Return.tsx` |
| 61,1–67,3 s | Cierre: placas originales, celular con la web, logo y llamada a la acción | `scenes/S9Close.tsx` |

## Piezas reutilizables

- `src/characters/Person.tsx`: personajes vectoriales con apariencia fija en `CAST`
  (Diego, cliente · Lucía, propietaria · Ana y Mateo, clientes · chef). Caminan, se sientan,
  gesticulan, sostienen celular o bandeja, sonríen y ríen.
- `src/world/Restaurant.tsx`: el restaurante "Sabor Norteño", con cámara virtual 2D, mesas, cocina,
  lámparas y partículas.
- `src/ui/WebDemo.tsx`: web de demostración con 3 identidades (Sabor Norteño, Café Aroma,
  Burger Lab — marcas ficticias). Precios marcados "PRECIO DEMO" y promoción "de ejemplo".
- `src/ui/Dish.tsx`: platos y bebidas ilustrados. `src/ui/PixelGames.tsx`: juegos en pixel art.
- Subtítulos y tiempos: `src/timing.ts` · Efectos: `src/components/Sfx.tsx`.

## Avisos incluidos en el video

- La web y sus precios se muestran como **demostración** ("SITIO DE DEMOSTRACIÓN", "PRECIO DEMO",
  "PROMOCIÓN DE EJEMPLO").
- Los juegos, rankings y premios llevan el sello **"DEMOSTRACIÓN CONCEPTUAL"**; el cupón dice
  "Premio de ejemplo · Cada negocio define sus premios".
- No hay números de contacto, precios comerciales ni promociones reales.

## Audio y licencias

- **Narración**: archivo original, sin cambios de velocidad ni de tono. Solo se normalizó el
  volumen; tenía picos de +0,3 dBTP.
- **Música**: "Uplifting Corporate" de Soundrider/Dope,
  [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/), vía Jamendo
  (https://www.jamendo.com/track/1670597). Baja en "¿por qué detenernos ahí?" y sube al final.
  **Al publicar incluye el crédito**: `Música: "Uplifting Corporate" – Soundrider/Dope (CC BY 3.0)`.
- **Efectos**: Pixabay Content License (`public/audio/sfx/CREDITS.md`). Los sonidos retro
  (`retro-*.wav`) se sintetizaron para este proyecto.
- Íconos de redes: Simple Icons (CC0). Tipografía: Poppins (SIL OFL).
