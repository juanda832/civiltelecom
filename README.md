# CIVILTELECOM S.R.L. — Sitio corporativo

Sitio web multipágina de ingeniería civil y telecomunicaciones, desarrollado con HTML5, CSS3 y JavaScript.

**Desarrollo:** [juanda832](https://github.com/juanda832)
**Sitio:** [CIVILTELECOM](https://juanda832.github.io/civiltelecom/)

## Edición corporativa

- Cinco páginas: Inicio, Nosotros, Servicios, Proyectos y Contacto.
- Sistema de diseño adaptable con imágenes WebP y navegación accesible.
- Filtros de servicios y selección de servicio desde enlaces de consulta.
- Formulario con validación, borrador local, vista previa, copia y apertura de WhatsApp.
- Metadatos sociales, sitemap y URLs canónicas.
- Imágenes de referencia ilustrativas, no documentación de obras reales.

El envío final se realiza manualmente en WhatsApp. El sitio no envía mensajes automáticamente y no almacena consultas en un servidor. No se publican certificados ni documentos privados.

## Desarrollo y pruebas

```bash
python3 -m http.server 8000
node --check assets/js/main.js
node --test tests/interactions.test.cjs
python3 tests/check_site.py
```

El historial de Git conserva las versiones anteriores y las funciones de demostración retiradas durante el rediseño.

## Cobertura nacional y fotografía editorial

Seis nuevas imágenes ilustrativas integradas y optimizadas en tres tamaños cada una. La portada y la sección de cobertura comunican ejecución de proyectos en toda Bolivia; el listado de departamentos representa el alcance comercial, no un inventario de obras ejecutadas por departamento.

## Consultas y accesibilidad

El formulario explica el almacenamiento de borradores por sesión y el traslado de datos a WhatsApp. Los filtros de servicios se activan solo con JavaScript y anuncian el número de resultados. La página de contacto incluye preguntas frecuentes y privacidad; la portada declara datos estructurados de organización. Las pruebas verifican dimensiones y variantes responsive de imágenes.

Prueba opcional de navegador: instala Playwright en un entorno de desarrollo, ejecuta el servidor local y luego `node tests/browser-qa.cjs`. Variables opcionales: `PLAYWRIGHT_MODULE`, `CHROME_EXECUTABLE`, `TEST_BASE_URL`. La prueba utiliza datos ficticios y no envía mensajes.

## Ampliación visual

Seis nuevas escenas generadas con IA, identificadas como ilustrativas, con 15 archivos WebP optimizados. La cifra de más de 2.000 obras ejecutadas fue proporcionada por el responsable del sitio; no sustituye documentación de respaldo.
