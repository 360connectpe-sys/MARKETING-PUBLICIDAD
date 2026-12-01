# 360 CONNECT PE — Publicidad de placas NFC (Remotion)

Video vertical 1080 × 1920, 30 fps, 46,5 s. Animación 2D con React, SVG y CSS.

## Comandos

```bash
npm install
npm run studio   # editar y previsualizar en el navegador
npm run render   # exporta out/360-connect-pe-placas-nfc.mp4
```

`remotion.config.ts` apunta al Chromium local del entorno donde se hizo. En otra
computadora borra la línea `Config.setBrowserExecutable(...)` y Remotion usará el suyo.

## Dónde cambiar cada cosa

| Qué | Archivo |
| --- | --- |
| Tiempos sincronizados con la voz (segundo exacto de cada palabra) | `src/timing.ts` (`T`) |
| Subtítulos | `src/timing.ts` (`CAPTIONS`) |
| Colores y zonas seguras | `src/theme.ts` |
| Escenas 1 a 8 | `src/scenes/S1Hook.tsx` … `S8Close.tsx` |
| Efectos de sonido (momento y volumen) | `src/components/Sfx.tsx` |
| Volumen de la voz (1,26) y de la música (0,10) | `src/ConnectAd.tsx` |
| Fotos de las placas | `public/img/cut-*.png` (fotos originales; solo se quitó el fondo celeste) |

## Escenas

| Tiempo | Escena | Sincronía |
| --- | --- | --- |
| 0,0–5,2 s | Gancho: mostrador, cliente acerca el celular, ondas NFC y acercamiento | "toque" cae en "celular" (4,66 s) |
| 5,2–11,1 s | Logotipo y placas originales; TECNOLOGÍA NFC + QR | logo en "360 Connect", placas en "placas", NFC y QR al decirse |
| 11,1–20,3 s | Celular toca las placas; Instagram, Facebook, TikTok, WhatsApp y Google | cada red aparece en la palabra exacta |
| 20,3–24,0 s | Sin apps · sin cables · sin baterías | cada tarjeta entra con su frase |
| 24,0–31,9 s | Moderna, práctica; restaurantes, cafeterías, barberías, tiendas; todo tipo de negocios | la cámara llega a cada local al nombrarlo |
| 31,9–36,4 s | Notificaciones, reseñas y conexiones; mundo digital | |
| 36,4–41,9 s | Placas en composición premium; MODERNIZA TU NEGOCIO HOY; botón de WhatsApp | botón en "Escríbenos" |
| 41,9–46,5 s | Logotipo, placas y eslogan TECNOLOGÍA QUE CONECTA | |

## Audio

- **Narración**: archivo original del cliente, sin cambios de velocidad ni de tono.
  Solo se normalizó el volumen a −15 LUFS con techo de −1,5 dBTP; el original tenía
  picos de +1 dBTP que podían distorsionar.
- **Música**: "Upbeat Corporate" de Soundrider/Dope, licencia
  [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/), vía Jamendo
  (https://www.jamendo.com/track/1670486). Se usa el tramo final del tema (desde 52,5 s)
  para que su cierre natural coincida con el final del video.
  **Al publicar, incluye el crédito**: `Música: "Upbeat Corporate" – Soundrider/Dope (CC BY 3.0)`.
- **Efectos**: Pixabay Content License (uso comercial sin atribución); ver
  `public/audio/sfx/CREDITS.md`.

## Íconos y tipografía

- Íconos de Instagram, Facebook, TikTok, WhatsApp y Google: Simple Icons (CC0), en sus colores oficiales.
- Tipografía: Poppins (SIL Open Font License), la misma de la web de 360 Connect.
