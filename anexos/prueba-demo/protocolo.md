# Prueba de usabilidad con la demo · Protocolo

Este documento describe cómo se hace la prueba con la demo de Ubika y cómo se
cargan las respuestas para que la sección 8 del portafolio se genere sola.

## En qué consiste

- **Qué evaluamos:** si una persona del perfil logra encontrar, comparar y
  elegir un comercio en la demo sin ayuda, y si la información que ve le genera
  confianza.
- **Quiénes participan:** al menos 5 personas que vivan, estudien, trabajen o
  visiten Encarnación con frecuencia. **No pueden** ser compañeros de la
  materia ni personas que ya probaron el prototipo en papel o los wireframes.
- **Cómo se hace:** cada participante abre la planilla autoadministrada
  (`prueba/`) desde su propio celular. La planilla pide el consentimiento,
  filtra el perfil, presenta las 4 tareas una por una con cronómetro y cierra
  con el cuestionario SUS. La demo se limpia sola antes de cada sesión.
- **Qué se registra:** consentimiento, perfil (sin datos personales), estado de
  cada tarea (sola / con ayuda / no completada), tiempo, SEQ (1 a 7), eventos
  de la demo (vueltas atrás, validaciones disparadas, búsquedas sin resultado)
  y el SUS final.

## Las 4 tareas (escenarios)

Las mismas para todos, redactadas como situaciones reales, sin nombrar botones
ni pantallas:

1. **Cenar algo esta noche.** Buscar una opción para cenar sabiendo cuánto se
   gastaría y hasta qué hora está abierto el lugar.
2. **Elegir un almuerzo con presupuesto.** Comparar al menos dos lugares para
   un almuerzo de dos personas con un tope de Gs. 100.000 y guardar el elegido.
3. **Contar una experiencia.** Dejar una reseña de una visita a la Panadería
   Central y comprobar que quedó publicada.
4. **Avisar de un precio desactualizado.** Reportar que el precio de la banana
   en la Frutería A no coincide con el real.

## Paso a paso para el equipo

1. Mandá el mensaje de reclutamiento (`mensaje-reclutamiento.txt`) a por lo
   menos 8 personas, para asegurar 5 respuestas.
2. Asignale a cada una un código (P1, P2, P3…) y pasale el enlace de la
   planilla con su código.
3. Dejalas hacer la prueba solas. Si alguien se traba, **no le digas dónde
   tocar**: anotá qué pasó y seguí.
4. Cada participante te manda el resultado por WhatsApp (o te pasa el archivo
   `.json`). Guardalo tal cual en `anexos/prueba-demo/respuestas/` con el
   nombre del código (por ejemplo `respuestas/P1.json`).
5. Corré `python herramientas/analizar.py`. El script:
   - calcula éxito por tarea, tiempos, SEQ y el SUS de cada participante;
   - escribe `anexos/prueba-demo/resultados.json`;
   - regenera la sección 8 del portafolio (`index.html`) con los resultados.
6. A partir de los problemas unificados, completá
   `anexos/prueba-demo/problemas.json` (allí hay un ejemplo del formato) y volvé
   a correr el script para que la tabla de problemas y cambios se actualice.
7. Los problemas de severidad 3 y 4 se corrigen en la demo; los cambios van
   con capturas de antes y después en la misma tabla.

## Notas de método (por si el profe pregunta)

- La prueba es **no moderada y remota**: no hay facilitador ni observador en
  vivo, y el pensamiento en voz alta se reemplaza por comentarios escritos al
  final de cada tarea. Es una desviación del protocolo clásico que decidimos
  declarar abiertamente en el portafolio.
- Para compensar, la demo está **instrumentada**: mientras el participante hace
  cada tarea, la planilla registra qué pantallas recorrió, cuántas veces volvió
  atrás, cuántas validaciones disparó y si hizo búsquedas sin resultado. Eso
  da evidencia observada además de la autoinformada.
- Los participantes no ingresan ningún dato personal: solo el código que les
  asigna el equipo. En el portafolio se publican perfiles, no identidades.

## Variantes

- **Con facilitador (si consiguen sesiones en vivo):** la misma planilla
  sirve. Una persona facilita con las preguntas de cada tarea en voz alta,
  anota los comentarios del participante y los carga en los campos de texto;
  el cronómetro y el registro de eventos funcionan igual.
- **Prueba local sin publicar:** se puede correr la planilla abriendo
  `prueba/index.html` desde un servidor local
  (`python -m http.server`), siempre desde el mismo directorio del repositorio
  para que la demo cargue dentro de la planilla.
