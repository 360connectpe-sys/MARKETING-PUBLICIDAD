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
- [ ] B. Estructura y diseño
- [ ] C. Implementación
- [ ] D. Optimización móvil
- [ ] E. SEO y rendimiento
- [ ] F. Pruebas y correcciones
- [ ] G. Documentación y entrega

## Decisiones de diseño
(se completa durante el trabajo)

## Bloqueos / requieren autorización de Jimmy
(se completa durante el trabajo)
