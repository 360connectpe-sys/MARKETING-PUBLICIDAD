# 360 CONNECT — Publicidad animada NFC (2D, Remotion)

Video vertical 1080×1920, 30 fps, 27,3 s (narración de 26,02 s + cierre). Exporta MP4 H.264 + AAC.

## Cómo editar
```bash
npm install
npm run studio   # vista previa interactiva
npm run render   # → out/360-connect-placas-nfc.mp4
```
`remotion.config.ts` apunta al Chromium de este entorno; en tu computadora borra la línea `Config.setBrowserExecutable(...)`.

## Escenas (`src/timing.ts`)
| Tiempo | Escena | Archivo |
|---|---|---|
| 0–4,1 s | El problema: el cliente no encuentra el negocio, Jimmy se preocupa, Connecti trae la idea y presenta las placas | `scenes/S1Problem.tsx` |
| 4,1–7,3 s | Google: toque NFC → reseña de 5 estrellas | `ProductScene` + `ui/Apps.tsx · GoogleReview` |
| 7,3–10,8 s | Instagram (tienda de ropa): perfil + botón Seguir | `InstaProfile` |
| 10,8–14,4 s | TikTok (cafetería): videos, corazones, vistas | `TikTokFeed` |
| 14,4–18,2 s | WhatsApp (restaurante): chat + aviso al dueño | `WhatsChat` + `OwnerNotice` |
| 18,2–22,2 s | Sin descargar apps: Jimmy acerca el celular, Connecti señala la placa | `scenes/S6Nfc.tsx` |
| 22,2–27,3 s | Cierre: 4 placas, logo, "Acerca. Conecta. Crece.", WhatsApp y web | `scenes/S7Close.tsx` |

- Subtítulos: `CAPTIONS` en `src/timing.ts` (tiempos palabra por palabra de la narración).
- Personajes: `src/characters/Toon.tsx` (Jimmy y clientes) y `src/characters/Connecti.tsx` (mascota).
- Placas: fotos originales sin fondo en `public/img/cut-*.png` (no se modifican).
- Efectos de sonido: `src/components/Sfx.tsx`. Volumen de voz (1,26) y música (0,10) en `src/PlacasNFC.tsx`.

## Audio y créditos
- Narración original sin cambios de velocidad ni tono (solo nivel).
- Música: "Upbeat Corporate" – Soundrider/Dope, licencia CC BY 3.0. **Al publicar, poner en la descripción:**
  `Música: "Upbeat Corporate" – Soundrider/Dope (CC BY 3.0)`
- Efectos: Pixabay Content License (sin atribución obligatoria).
