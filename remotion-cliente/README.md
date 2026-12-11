# 360 CONNECT — Video 02: «¡Acabas de perder un cliente!» (2D, Remotion)

Vertical 1080×1920, 30 fps, 34 s (narración de 32,87 s + cierre). MP4 H.264 + AAC.

```bash
npm install
npm run studio   # vista previa
npm run render   # → out/360-connect-cliente-perdido.mp4
```
En tu computadora borra `Config.setBrowserExecutable(...)` de `remotion.config.ts`.

## Escenas (`src/timing.ts`)
| Tiempo | Escena | Archivo |
|---|---|---|
| 0–4 s | Hamburguesería: el cliente sale feliz, Connecti activa la alarma — «¡CLIENTE PERDIDO!» | `scenes/S1Hook.tsx` |
| 4–8,6 s | El dueño celebra la venta; Connecti le muestra que el cliente no lo siguió; alegría → preocupación | `scenes/S2Owner.tsx` |
| 8,6–14,3 s | Al día siguiente: el dueño publica una promo que no le llega; el cliente ve promos de otros negocios | `scenes/S3Promo.tsx` |
| 14,3–22,1 s | Connecti presenta los 9 modelos; Instagram, TikTok, WhatsApp y Google con sus beneficios | `scenes/S4Showcase.tsx` |
| 22,1–26,9 s | Pantalla dividida: NFC (acerca tu celular) y QR (escanea) → el mismo perfil | `scenes/S5Split.tsx` |
| 26,9–29,7 s | El cliente ve la nueva promo y vuelve con sus amigos | `scenes/S6Return.tsx` |
| 29,7–34 s | Cierre: los 9 modelos, logo, «¡Pide tu placa NFC + QR!», WhatsApp y web | `scenes/S7Close.tsx` |

## Modelos de placas (fotos originales, `public/img/cut-*.png`, lista en `src/ui/Catalog.tsx`)
Google blanca · Google negra · Google tarjetas · Google feedback · Google negra cuadrada · Instagram A · Instagram B · TikTok · WhatsApp.
Aparecen todos en la escena 4 (cuadrícula + grupo de su plataforma) y en el cierre.

## Audio
- Narración original sin cambios de velocidad ni tono (solo nivel).
- Música: "Upbeat Corporate" – Soundrider/Dope (CC BY 3.0). Poner en la descripción:
  `Música: "Upbeat Corporate" – Soundrider/Dope (CC BY 3.0)`
- Efectos: Pixabay Content License; alarma, caja registradora, escaneo y campana sintetizados para este proyecto (`src/components/Sfx.tsx`).
