# Renovación integral de 360connectpe.lat — tareas y decisiones
Rama: `renovacion-web` · Respaldo: rama `respaldo-antes-renovacion` (commit a24253c = producción al iniciar) · Producción NO se toca hasta autorización de Jimmy.

## Reglas
S/ 0 · sin servicios de pago · identidad y Conecti originales · conservar productos, imágenes, precios (S/ 49 / S/ 39 / Plan S/ 350), promo 20% con 3+ placas, delivery gratis Trujillo, envíos a coordinar al resto del Perú · no tocar infraestructura QR (Worker, D1, Firebase, Access, rutas) · no tocar el QR S8993E · sin testimonios, cifras ni beneficios inventados.

## A. Auditoría (12/12/2026)
| Área | Estado actual | Decisión |
|---|---|---|
| Archivos | `index.html` (85 KB, HTML+CSS+JS en un archivo), `terminos.html`, `privacidad.html`, `img/` (12 imágenes, 870 KB), `CNAME` | Conservar estructura de un solo archivo (sin build, gratis en GitHub Pages) |
| Navegación | 5 enlaces (Productos, Packs, Plan, Envíos, Preguntas); **en celular no hay menú** | Nuevo menú de 8 apartados + menú móvil + Mi cuenta |
| Portada | Título y CTAs correctos; en celular se ocultan Conecti y los datos | Rediseño con Conecti visible también en celular |
| Productos | 9 modelos, filtros Google/Redes, modal de detalle, carrito | Conservar todo; tarjetas con «Ideal para» y diferenciación físico/digital |
| Carrito | 3 pasos, validación de ciudad, Trujillo gratis, 20% automático, mensaje WhatsApp corto | **No se toca la lógica** |
| Promociones | Barra superior 20% + Trujillo | Conservar |
| WhatsApp | 51974337299 en carrito, CTA, flotante, footer | Conservar y verificar |
| Demos | «Prueba la placa» (NFC/QR) y Café Demo del Plan Pro | Conservar ambas; agregar simulación de QR dinámico |
| SEO | title/description/OG básicos; sin datos estructurados, sitemap ni robots | Mejorar títulos y textos, JSON-LD, sitemap.xml, robots.txt |
| Accesibilidad | 1 enlace sin nombre (logo); 11 controles < 32 px en PC; emojis como iconos | Corregir |
| Rendimiento | 769–816 KB, 18 recursos, carga local < 1 s | Optimizar imágenes (logo 104 KB, demo 155 KB) |
| Seguridad | Sin scripts externos salvo Google Fonts; datos del cliente solo en memoria | Conservar |
| QR dinámicos / panel | No se mencionan en la web | Nuevas secciones |

## Tareas
- [x] A. Auditoría, respaldo y rama
- [x] B. Estructura y diseño
- [x] C. Implementación
- [x] D. Optimización móvil
- [x] E. SEO y rendimiento
- [x] F. Pruebas y correcciones
- [x] G. Documentación y entrega (vista previa privada en claude.ai, capturas, este documento)

## Nueva estructura de la página
Barra de promoción · **Menú** (Inicio, Productos, QR dinámicos, Packs, Plan NFC + Web, Ayuda + **Mi cuenta** + Carrito; menú móvil con Mi cuenta y WhatsApp) · **Portada** (etiqueta TECNOLOGÍA NFC + QR DINÁMICO, texto nuevo, «Ver productos» y «Descubre los QR dinámicos», 5 beneficios, Conecti también en celular, «Prueba la placa») · **Productos** (9 modelos, filtros, tarjetas con formato e «Ideal para», bloque físico vs. digital) · **QR dinámicos** (estático vs. dinámico, **simulación**, 10 destinos, consulta por WhatsApp) · **Panel de clientes** («Tu negocio, bajo control.», 7 funciones, vista con datos ficticios, «Acceder a mi panel») · **Cómo funciona** (4 pasos) · **Soluciones por negocio** (5 tipos + Trujillo) · **Packs** · **Plan NFC + Web** (sin cambios, demo Café intacta) · **Envíos** · **Ayuda** (17 preguntas en 3 grupos) · CTA WhatsApp · **Pie** (Explora, Contacto y redes, Legal).

## Decisiones de diseño
1. Se conserva un solo `index.html` sin herramientas de construcción: se publica igual que hoy en GitHub Pages, sin costo.
2. Misma paleta (azul oscuro #0a1a3d, azul #1570ff, celeste #22c3ff, blanco), misma tipografía Poppins, Conecti original como protagonista.
3. Iconos SVG propios de trazo uniforme para navegación y secciones nuevas (más profesionales que emojis); se conservan emojis en elementos existentes (promo, envíos, packs) por continuidad de marca.
4. Imágenes WebP (840 KB → 207 KB) con los JPG originales conservados para Open Graph y respaldo.
5. «Mi cuenta» con icono de usuario: siempre visible (también en celular, junto al carrito). No hay ningún enlace público al panel administrativo.
6. La simulación usa un QR **ilustrativo** que apunta a `360connectpe.lat/#qr-dinamicos` (no es un código `/q/`, no toca la base comercial ni crea códigos).
7. La vista del panel es una **captura del panel real** con el negocio ficticio «Café Demo», rotulada «DEMOSTRACIÓN · datos ficticios».
8. Se eliminó el bloque «¿Por qué usar una placa?» porque su contenido quedó cubierto por la portada (beneficios) y «Soluciones por negocio». No era una funcionalidad.
9. Los textos sobre QR dinámicos no prometen que todas las placas lo incluyan: se indica «consulta disponibilidad y condiciones por WhatsApp».
10. Las cifras del panel se describen siempre como «interacciones registradas, no personas únicas» y NFC como «aproximado».
11. El botón flotante de WhatsApp se oculta mientras se ve la portada y la demo del celular, para no tapar botones.
12. En celular: soluciones en carrusel horizontal, funciones del panel en 2 columnas y pasos en 2 × 2 para acortar la página.

## Problemas encontrados y corregidos
| Problema | Estado |
|---|---|
| **En producción hoy:** si el navegador bloquea el almacenamiento local (modo privado o navegadores dentro de apps), la tienda no muestra productos ni carrito | ✅ Corregido (el carrito funciona igual, solo no se recuerda al recargar) |
| Sin menú en celular | ✅ Menú móvil accesible (teclado, Escape, aria-expanded) |
| Conecti oculto en celular | ✅ Visible |
| Logo sin texto accesible como enlace | ✅ |
| 11 controles menores de 32 px | ✅ Botones y cantidades de 40–44 px |
| Contraste insuficiente en etiquetas, «Más vendido», precio tachado y enlaces | ✅ Ajustado a AA sin salir de la paleta |
| Botón flotante tapaba botones de la portada en celular | ✅ |
| Sin datos estructurados, canonical, sitemap ni robots | ✅ |
| Desplazamiento a secciones con margen doble | ✅ |

## Pruebas (resumen)
- Carrito, descuentos, Plan S/ 350, formulario y **mensaje de WhatsApp idénticos a producción** (comparados automáticamente en computadora y celular).
- 28 comprobaciones funcionales: menú, anclas, Mi cuenta → `https://360connectpe.lat/app/`, sin `/admin`, simulación, «Prueba la placa», demo Café, filtros (5/4/9), precios, detalle, imágenes, menú móvil, WhatsApp flotante, teclado («Saltar al contenido»), 0 errores de JavaScript.
- Sin desplazamiento horizontal en 13 anchos (320–1920 px).
- Enlaces externos: WhatsApp (4 variantes), Instagram, TikTok, `/app/` → 200.
- Peso: 769–816 KB → ~234–310 KB.
- Infraestructura QR intacta: repositorio sin cambios, 4 rutas iguales, Workers sin modificar, `S8993E` → WhatsApp. Producción (`main`) sin cambios.

## Requieren autorización o decisión de Jimmy
1. **Publicar** la rama `renovacion-web` en producción.
2. **Política de privacidad:** propuesta de actualización en `docs-renovacion/PRIVACIDAD-PROPUESTA.md` (panel, Google, estadísticas, proveedores). No se modificó el archivo legal.
3. **Condiciones comerciales del QR dinámico** (precio, si se incluye con las placas, vencimientos): ver `docs-renovacion/PROPUESTAS-COMERCIALES.md`. La web hoy dice «consulta por WhatsApp».
4. Imagen para compartir (Open Graph): se sigue usando `connecti.jpg`; opcional crear una de 1200 × 630 con marca.
5. Registrar el sitio en Google Search Console (gratis) y enviar el sitemap.

## Cómo publicar (cuando Jimmy autorice)
1. `git checkout main && git merge --ff-only renovacion-web && git push origin main`
2. GitHub Pages publica en 1–2 minutos. Verificar: portada, carrito (pedido de prueba sin enviar), Mi cuenta, `/q/S8993E`.
3. No toca Cloudflare, Workers, D1, Firebase ni rutas: la tienda sigue sirviéndose desde GitHub Pages.

## Cómo revertir
- Volver a la versión anterior: `git checkout main && git reset --hard a24253c && git push --force-with-lease origin main` (o `git revert` del merge). También existe la rama `respaldo-antes-renovacion` en GitHub.
- La reversión solo afecta a la web pública; el sistema de QR no depende de ella.
