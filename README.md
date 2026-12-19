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

## Cómo verlo en local

No hay que instalar ni compilar nada: es un sitio estático. Desde la raíz del repositorio:

```bash
python -m http.server 8000
```

Y abrir <http://localhost:8000/> (portafolio), <http://localhost:8000/demo/> (demo) o <http://localhost:8000/prueba/> (planilla). Conviene usar el servidor local para que el almacenamiento y la demo embebida funcionen igual que en GitHub Pages.

## Cómo está organizado el repositorio

| Carpeta | Qué contiene |
|---|---|
| `index.html` | El portafolio completo: las secciones 1 a 9, con la sección 8 de resultados generada automáticamente. |
| `css/estilos.css` | Estilos del portafolio. |
| `img/` | Capturas y fotos de evidencia (`papel/`, `crazy8/`, `definicion/`, `wireframes/`, `alta_fidelidad/`) y medios de la demo (`img/demo/`: capturas, videos por tarea y la imagen de portada). Todas optimizadas en WebP. |
| `demo/` | La demo funcional: HTML, CSS y JavaScript sin dependencias ni backend. Los datos son simulados y se guardan solo en el dispositivo. Créditos de fotos en `demo/img/CREDITOS.md`. |
| `prueba/` | La planilla autoadministrada de la prueba de usabilidad: consentimiento, perfil, 4 tareas con cronómetro sobre la demo embebida, SEQ y SUS. |
| `anexos/` | Evidencia de trabajo: entregas anteriores (ZIP de wireframes y alta fidelidad) y la carpeta `prueba-demo/` con el protocolo, el mensaje de reclutamiento, las respuestas de la prueba y los resultados calculados. |
| `herramientas/` | Scripts de Python: `analizar.py` recalcula la sección 8 a partir de las respuestas y `generar_sinteticos.py` crea datos de validación (ambos usan solo la librería estándar); `accesibilidad_tablas.py` agrega foco y etiqueta a las tablas desplazables; `optimizar_imagenes.py` comprime las imágenes y requiere Pillow. |

## Cómo se regeneran los resultados de la prueba (sección 8)

1. Cada participante manda su resultado desde la planilla (botón de WhatsApp,
   copiado o descarga `.json`).
2. Se guarda tal cual en `anexos/prueba-demo/respuestas/`, un archivo por
   participante (`P1.json`, `P2.json`, …). También se acepta un `.txt` con el
   JSON pegado (por ejemplo, desde WhatsApp): el analizador lo extrae. Las
   descargas duplicadas van a `respuestas/descartadas/` para no contarlas dos veces.
3. Se ejecuta:

   ```bash
   python herramientas/analizar.py
   ```

   Con eso se recalculan las métricas (SUS, SEQ, tiempos, errores observados),
   se escribe `anexos/prueba-demo/resultados.json` y la sección 8 del
   portafolio se regenera sola.

Si no hay respuestas reales cargadas, el script usa los datos sintéticos de
validación de `anexos/prueba-demo/datos-sinteticos/` y la sección lo declara
con un aviso visible. Para probar el flujo completo sin respuestas reales:
`python herramientas/generar_sinteticos.py` y después `python herramientas/analizar.py`.

La tabla de problemas se arma desde `anexos/prueba-demo/problemas.json`, curado
por el equipo a partir de `problemas.json.ejemplo` (severidad, estado y capturas
de antes y después). Si ese archivo no existe, se muestra un borrador automático
de hallazgos candidatos para clasificar.

## Alcance y límites conocidos

- Demo con datos simulados y solo para Encarnación; sin backend, cuentas ni claves de API.
- El estado del usuario (guardados, visitas, reseñas, reportes y sitios) se guarda en
  `localStorage` bajo la clave `ubika.demo.v1`; las fotos elegidas son solo vista previa
  y las notificaciones no se envían.
- Los sitios nuevos y los avisos de datos quedan «en revisión»: no se aprueban solos.
- La comparación de precios lado a lado quedó pendiente (ver `anexos/prueba-demo/problemas.json`).
- No hay tests automatizados; la validación es manual y con los scripts de `herramientas/`.

## Accesibilidad

El portafolio, la demo y la planilla incluyen enlace para saltar al contenido,
etiquetas en los campos, anuncios por `aria-live`, foco gestionado al cambiar de
pantalla, tablas desplazables enfocables por teclado, objetivos táctiles de
44 px, contraste AA y respeto por `prefers-reduced-motion`. Falta validar con
lectores de pantalla reales.

## Créditos y uso académico

Proyecto académico de la materia Interacción Hombre-Máquina (UNI). El material
es de uso académico: se comparte para estudio y evaluación de la materia; para
cualquier otro uso, consultar con el equipo. Las fotos de la demo son de Unsplash
(ver `demo/img/CREDITOS.md`) y las tipografías Inter y Playfair Display se cargan
desde Google Fonts.

## Publicación

Sitio estático publicado con GitHub Pages (rama `main`, carpeta raíz). La demo
queda en `/demo/` y la planilla en `/prueba/`, con rutas relativas, así que
todo funciona igual en local con `python -m http.server`.

La demo no usa claves de API ni backend: nada sensible en el repositorio (solo
carga las tipografías de Google Fonts).
