# 360 CONNECT — «Un mismo QR. Infinitas posibilidades.» (QR dinámico · 2D · Remotion)

Video vertical 1080 × 1920, **60 fps**, 60,03 s (duración exacta del audio). MP4 H.264 + AAC.

```bash
npm install
npm run studio                                   # vista previa
npm run render                                   # → out/360-connect-qr-dinamico.mp4
npx remotion still src/index.ts Portada out/portada.png   # portada vertical
npx remotion still src/index.ts QrTest out/qrtest.png     # hoja de control de los 9 QR
```
En tu computadora borra `Config.setBrowserExecutable(...)` de `remotion.config.ts`.

## Línea de tiempo (centralizada en `src/timing.ts`)
| Tiempo | Voz | Escena | Archivo |
|---|---|---|---|
| 0,00–5,12 | «¿Sigues gastando dinero en imprimir nuevos códigos QR…?» | Plano detalle de la impresora → plano general → primer plano del comerciante preocupado; hojas, papelera llena, monedas, aviso «¡Cambió tu enlace!»; fotograma congelado | `scenes/S1Problem.tsx` |
| 5,12–8,19 | «Con 360 Connect, eso se acabó.» | Connecty entra corriendo (travelling), anticipa, salta, aterriza, detiene la impresora; onda azul que cambia la iluminación; las hojas se vuelven partículas; logo | `scenes/S1Problem.tsx` |
| 8,19–13,74 | «…QR dinámicos… sin tener que volver a imprimirlos.» | Connecty camina a la plataforma; QR grande; celular escanea (línea de escaneo, destello, conexión); «SIN VOLVER A IMPRIMIR»; zoom a través del QR | `scenes/S3Dynamic.tsx` |
| 13,74–21,55 | «Conecta tus clientes con tu WhatsApp, Instagram, TikTok, reseñas de Google, página web, catálogo… carta digital.» | Cada destino aparece al nombrarse (máscara lateral en la pantalla) y termina en un QR central conectado a los 7 destinos | `scenes/S4Destinations.tsx` |
| 21,55–29,53 | «¿Cambiaste de número? … Pide el enlace y sigue utilizando el mismo código QR.» | Tarjeta impresa + preguntas → paneo al panel: Destino actual WhatsApp → Editar → Catálogo digital → Guardar ✓ → paneo de vuelta: mismo QR, el cliente ve el catálogo; «MISMO QR · NUEVO DESTINO», «¡SIN VOLVER A IMPRIMIR!» | `scenes/S5Magic.tsx` |
| 29,53–34,39 | «Además personalízalo con los colores y el logo…» | Estudio de diseño: color → módulos redondeados → logo al centro (acercamiento) → galería de 9 diseños | `scenes/S6Custom.tsx` |
| 34,39–40,38 | «…planes profesionales… panel… estadísticas de escaneos.» | Panel recreado a partir de la captura real del sistema (demo con datos ficticios), gráfico que se dibuja, zoom al gráfico | `scenes/S7Stats.tsx` |
| 40,38–45,26 | «…planes desde solo 9 soles con 90 céntimos.» | Botón «VER PLANES» → «DESDE S/ 9.90 · PLAN BÁSICO ANUAL» → 6 tarjetas de planes | `scenes/S8Prices.tsx` |
| 45,26–48,90 | «Entrega completamente digital y atención en todo el Perú.» | Mapa del Perú desde Trujillo a 10 ciudades; archivo QR enviado al celular | `scenes/S9Peru.tsx` |
| 48,90–60,03 | «¿Quieres comprobar…? Pide tu prueba gratuita de 7 días… 360 Connect, un código, infinitas posibilidades.» | Salto de Connecty, «¡PIDE TU PRUEBA GRATUITA!», «7 DÍAS GRATIS», composición final estable desde 53,9 s con contacto y eslogan; Connecty se despide | `scenes/S10Close.tsx` |

## Planes mostrados (exactos)
QR Express 1 QR · 3 meses · S/ 4.90 — QR Básico 1 QR · 1 año · S/ 9.90 — QR Profesional 1 QR · 1 año · S/ 14.90 · panel y estadísticas — QR Negocios 3 QR · 1 año · S/ 34.90 — QR Empresarial 5 QR · 1 año · S/ 49.90 — QR Agencias 10 QR · 1 año · S/ 79.90.

## Recursos
- Connecty: `src/characters/Connecti.tsx` (diseño original; se añadió paso de piernas para caminar/correr) y `src/components/Extras.tsx` (`gait`, `idle`).
- QR real: `src/qr.json` (https://360connectpe.lat, corrección H) dibujado por `src/ui/Qr.tsx`. El patrón nunca cambia; solo colores, forma y logo.
- Panel: `src/ui/Panel.tsx` y `S7Stats.tsx`, recreados a partir de `img/panel-demo.webp` de la web.
- Música: "Upbeat Corporate" – Soundrider/Dope, CC BY 3.0 (requiere crédito). Ducking automático con `src/duck.json` (envolvente de la voz).
- Efectos: Pixabay Content License + sonidos sintetizados (`public/audio/sfx`).
