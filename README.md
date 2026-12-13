# Ubika

Portafolio del proyecto de **Interacción Hombre-Máquina** — entrega final.

**Ubika** reúne información clara de comercios y servicios de Encarnación:
precios, horarios y contacto en un solo lugar, para que decidir dónde ir no
dependa del primero que aparece.

## Integrantes

- Heber Aranda
- Matías Mareco
- Noelia Rotela

## Enlaces

- **Portafolio publicado:** <https://rgmnoelia.github.io/portafolio-hci/>
- **Demo funcional:** <https://rgmnoelia.github.io/portafolio-hci/demo/>
- **Planilla de la prueba de usabilidad:** <https://rgmnoelia.github.io/portafolio-hci/prueba/>
- Wireframes y prototipo de alta fidelidad en Figma: <https://www.figma.com/design/0PUd0LPRQL0wdZPy3THFDq/hci-wireframes?node-id=63-2>

## Cómo está organizado el repositorio

| Carpeta | Qué contiene |
|---|---|
| `index.html` | El portafolio completo: las secciones 1 a 9, con la sección 8 de resultados generada automáticamente. |
| `css/estilos.css` | Estilos del portafolio. |
| `img/` | Capturas y fotos de evidencia (`papel/`, `crazy8/`, `definicion/`, `wireframes/`, `alta_fidelidad/`) y medios de la demo (`img/demo/`: capturas, videos por tarea y la imagen de portada). Todas optimizadas en WebP. |
| `demo/` | La demo funcional: HTML, CSS y JavaScript sin dependencias ni backend. Los datos son simulados y se guardan solo en el dispositivo. Créditos de fotos en `demo/img/CREDITOS.md`. |
| `prueba/` | La planilla autoadministrada de la prueba de usabilidad: consentimiento, perfil, 4 tareas con cronómetro sobre la demo embebida, SEQ y SUS. |
| `anexos/` | Evidencia de trabajo: entregas anteriores (ZIP de wireframes y alta fidelidad) y la carpeta `prueba-demo/` con el protocolo, el mensaje de reclutamiento, las respuestas de la prueba y los resultados calculados. |
| `herramientas/` | Scripts de Python (sin dependencias): `analizar.py` recalcula la sección 8 a partir de las respuestas, `generar_sinteticos.py` crea datos de validación y `optimizar_imagenes.py` comprime las imágenes. |

## Cómo se regeneran los resultados de la prueba (sección 8)

1. Cada participante manda su resultado desde la planilla (botón de WhatsApp,
   copiado o descarga `.json`).
2. Se guarda tal cual en `anexos/prueba-demo/respuestas/`, un archivo por
   participante (`P1.json`, `P2.json`, …).
3. Se ejecuta:

   ```bash
   python herramientas/analizar.py
   ```

   Con eso se recalculan las métricas (SUS, SEQ, tiempos, errores observados),
   se escribe `anexos/prueba-demo/resultados.json` y la sección 8 del
   portafolio se regenera sola.

Si no hay respuestas reales cargadas, el script usa los datos sintéticos de
validación de `anexos/prueba-demo/datos-sinteticos/` y la sección lo declara
con un aviso visible.

## Publicación

Sitio estático publicado con GitHub Pages (rama `main`, carpeta raíz). La demo
queda en `/demo/` y la planilla en `/prueba/`, con rutas relativas, así que
todo funciona igual en local con `python -m http.server`.

La demo no usa claves de API ni servicios externos: nada sensible en el
repositorio.
