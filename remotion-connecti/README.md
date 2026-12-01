# 360 Connect — "Mucho más que una placa" (Remotion)

Anuncio vertical 1080 × 1920, 30 fps, 48,8 s, animado en 2D con React, SVG y CSS.
La protagonista es **Connecti**, la mascota de 360 Connect, que habla con la narración original.

## Comandos

```bash
npm install
npm run studio                                    # editar y previsualizar
npm run render                                    # exporta out/connecti-mucho-mas-que-una-placa.mp4
npx remotion still src/index.ts CharacterSheet out/hoja-personaje.png   # hoja de personaje
```

`remotion.config.ts` usa el Chromium local del entorno donde se hizo. En otra computadora
borra la línea `Config.setBrowserExecutable(...)`.

## El personaje

- `src/character/Connecti.tsx`: Connecti en vector 2D, fiel a la mascota oficial (cuerpo
  azul, pantalla-cara, QR en el pecho, antena con ondas). Todo se controla con un objeto `Pose`:
  - cejas (altura e inclinación), ojos (normal, feliz, abiertos, entrecerrados, cerrados, guiño, mirada);
  - boca (apertura, ancho y sonrisa);
  - brazos con hombro y codo, y 5 manos (guante, señalar, abierta, puño, pulgar);
  - piernas, antena con rebote, ondas, pantalla encendida o apagada, brillo y deformación al saltar.
- `src/character/acting.ts`: la actuación completa, en fotogramas clave anclados a la voz:
  - expresiones, gestos, saltos con anticipación y rebote, y parpadeos naturales;
  - movimiento secundario de la antena y respiración en reposo.
- `src/lipsync.json`: apertura y forma de la boca por fotograma, calculadas de la narración
  con `scripts/lipsync.py`. Si cambias el audio, vuelve a generarlo:
  `python3 scripts/lipsync.py audio.wav src/lipsync.json`.
- `personaje/`: recursos por separado en SVG (poses, expresiones y bocas para sincronía de
  labios), la hoja de personaje en PNG y una copia del componente.

## Escenas (tiempos de la narración)

| Tiempo | Escena | Qué pasa |
| --- | --- | --- |
| 0,0–4,3 s | El despertar | La pantalla se enciende, salta, saluda; señala a cámara en "a ti" |
| 4,3–10,7 s | La presentación | La enmarcan como "placa decorativa"; rompe el cuadro y se señala a sí misma |
| 10,7–16,1 s | Sus capacidades | Patea la batería, lanza el cable y aparta de un manotazo la descarga |
| 16,1–21,4 s | Conexión digital | Activa ondas NFC con las manos; conecta clientes con redes; cronómetro y chasquido |
| 21,4–31,9 s | Sus habilidades | Instagram: selfie con flash y seguidores · WhatsApp: atrapa y envía mensajes · Google: malabares con 5 estrellas |
| 31,9–36,5 s | Demostración real | Un celular toca su pecho ("¡Conectado!") y luego la cámara escanea su QR |
| 36,5–43,7 s | Invitación | Se encoge ("pequeña"), se le prende el foco ("inteligente"), salta a una tienda y señala a cámara |
| 43,7–48,8 s | Cierre | Placas reales, Connecti, logotipo y "MUCHO MÁS QUE UNA PLACA." |

## Dónde cambiar cada cosa

| Qué | Archivo |
| --- | --- |
| Tiempos de escenas y subtítulos | `src/timing.ts` |
| Gestos y expresiones | `src/character/acting.ts` |
| Efectos de sonido | `src/components/Sfx.tsx` |
| Volumen de voz (1,26) y música (0,10) | `src/ConnectiAd.tsx` |
| Fotos de las placas | `public/img/cut-*.png` (fotos originales; solo se quitó el fondo celeste) |

## Audio y licencias

- **Narración**: archivo original, sin cambios de velocidad ni de tono. Solo se normalizó el
  volumen; tenía picos de 0 dBTP.
- **Música**: "The Corporate Upbeat" de Soundrider/Dope,
  [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/), vía Jamendo
  (https://www.jamendo.com/track/1670594). Se usa el tramo final para que el golpe de cierre
  del tema caiga en "placa".
  **Al publicar incluye el crédito**: `Música: "The Corporate Upbeat" – Soundrider/Dope (CC BY 3.0)`.
- **Efectos**: Pixabay Content License (uso comercial sin atribución), ver `public/audio/sfx/CREDITS.md`.
- **Íconos de marcas**: Simple Icons (CC0). **Tipografía**: Poppins (SIL OFL).
