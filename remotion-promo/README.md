# 360 Connect PE — Promoción de diciembre (Remotion)

Comercial vertical 1080 × 1920, 30 fps, 58 s, H.264 + AAC. Todo está generado en vector, React
y CSS: la calle, la comida, los catálogos, las interfaces y los personajes. Las imágenes que envió
el cliente se usaron solo como referencia de estilo, no como recursos.

```bash
npm install
npm run studio   # editar y previsualizar
npm run render   # exporta out/360-connect-pe-promo-diciembre.mp4
```

`remotion.config.ts` usa el Chromium local del entorno donde se hizo, con el renderizador SwiftShader
(con "swangle" algunas capas grandes salían en blanco). En otra computadora borra la
línea `Config.setBrowserExecutable(...)`.

## Tiempos (sincronizados con la narración de 56,83 s)

| Tiempo | Escena | Archivo |
| --- | --- | --- |
| 0–7,5 s | Calle comercial, pregunta inicial, logo, "2 grandes oportunidades" | `scenes/S1Street.tsx` |
| 7,5–11,5 s | La vidriera se convierte en la web (laptop + celular); S/300 en "300 soles", se tacha y cae **S/250 precio de promoción** | `scenes/S2Web.tsx` |
| 11,5–13,6 s | Tarjetas "Dominio .com" y "Hosting", ambas INCLUIDO; la web queda en línea | `scenes/S3Hosting.tsx` |
| 13,6–20,7 s | Editor: el cursor cambia logo, colores, fuente y productos; botón de WhatsApp | `scenes/S4Editor.tsx` |
| 20,7–32,3 s | Catálogos PDF (restaurante, moda, belleza), visor en el celular; **desde S/35, precio base** | `scenes/S5Catalog.tsx` |
| 32,3–36,6 s | El emprendedor comparte su catálogo por WhatsApp y redes con sus clientes | `scenes/S6Share.tsx` |
| 36,6–43,9 s | Restaurante, barbería, tienda y emprendimiento, cada uno con su identidad | `scenes/S7Business.tsx` |
| 43,9–48,0 s | Calendario de diciembre 2026; el 20 se ilumina | `scenes/S8Calendar.tsx` |
| 48,0–58,0 s | Cierre: ofertas, Jimmy Castillo y WhatsApp 977 808 320 (visible 9 s) | `scenes/S9Close.tsx` |

## Piezas

- `src/characters/Toon.tsx`: personajes de cabeza grande y extremidades tipo palito (Jimmy, el
  emprendedor, clientes, chef, barbero, vendedora). Caminan, señalan, usan el celular y parpadean.
  Jimmy mueve la boca con la voz (`src/lipsync.json`, generado con `scripts/lipsync.py`).
- `src/ui/Items.tsx`: comida, moda y belleza ilustradas. `src/ui/Site.tsx`: web con 7 identidades.
- `src/ui/Catalog.tsx`: catálogos con portada que se abre. `src/ui/Street.tsx`: calle comercial.
- Subtítulos y tiempos: `src/timing.ts` · Efectos: `src/components/Sfx.tsx`.

## Condiciones mostradas (solo las confirmadas por el cliente)

- Página web: precio regular S/300, **precio de promoción S/250**; incluye dominio .com y hosting (sin indicar duración).
- Catálogo digital PDF desde S/35, precio base: "Precio final según cantidad de páginas,
  productos y diseño".
- Promoción hasta el 20 de diciembre. Contacto: Jimmy Castillo, asesor comercial, WhatsApp 977 808 320.
- Los nombres de negocios ("Tu Restaurante", "Burger House", "Barber Club", "Moda Urbana",
  "Bella Spa") y la dirección "www.tunegocio.com" son ejemplos.

## Audio y licencias

- **Narración**: archivo original, sin cambios de velocidad ni de tono (solo nivel).
- **Música**: "Inspiring Corporate" de Soundrider/Dope,
  [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/), Jamendo
  (https://www.jamendo.com/track/1670484). El golpe final del tema cae en "mundo digital".
  **Al publicar incluye el crédito**: `Música: "Inspiring Corporate" – Soundrider/Dope (CC BY 3.0)`.
- **Efectos**: Pixabay Content License; sonidos retro sintetizados para el proyecto.
- Íconos: Simple Icons (CC0). Tipografías: Poppins e Inter (SIL OFL).
