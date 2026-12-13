"""Genera respuestas sintéticas para validar la planilla y el análisis.

Estos archivos NO son respuestas de personas: se usan para probar el flujo
completo (planilla -> JSON -> analizar.py -> sección 8 del portafolio).
Cada archivo queda marcado con "fuente" para que el análisis lo declare.
"""
import json
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

RAIZ = Path(__file__).resolve().parents[1]
DESTINO = RAIZ / "anexos" / "prueba-demo" / "datos-sinteticos"
DESTINO.mkdir(parents=True, exist_ok=True)

TAREAS = ["t1", "t2", "t3", "t4"]

PERFILES = [
    {"edad": "21 a 24", "vinculo": "estudio_o_trabajo", "frecuencia": "a_veces", "apps": ["Google Maps", "Instagram"], "dispositivo": "celular", "excluido": "no"},
    {"edad": "25 a 34", "vinculo": "recien_llegado", "frecuencia": "casi_siempre", "apps": ["Google Maps", "TripAdvisor u otras guías"], "dispositivo": "celular", "excluido": "no"},
    {"edad": "35 a 44", "vinculo": "vivo", "frecuencia": "casi_siempre", "apps": ["Facebook", "Instagram"], "dispositivo": "celular", "excluido": "no"},
    {"edad": "17 a 20", "vinculo": "estudio_o_trabajo", "frecuencia": "a_veces", "apps": ["Instagram"], "dispositivo": "celular", "excluido": "no"},
    {"edad": "25 a 34", "vinculo": "visita_seguido", "frecuencia": "casi_nunca", "apps": ["Facebook"], "dispositivo": "celular", "excluido": "no"},
]

# eventos: {vistas, volver, validaciones, sin_resultados, acciones, pantallas}
RESPUESTAS = {
    "P1": {
        "tareas": [
            ("autonoma", 74, 6, "Lomitería El Costanero, Gs. 55.000, abierto hasta las 23:00.", "", {"vistas": 5, "volver": 0, "validaciones": 0, "sin_resultados": 0, "acciones": 2, "pantallas": ["inicio", "buscar", "resultados", "lugar/lomiteria-costanero"]}),
            ("autonoma", 96, 6, "Lomitería: dos clásicos salen Gs. 90.000 y entra en el presupuesto.", "", {"vistas": 7, "volver": 1, "validaciones": 0, "sin_resultados": 0, "acciones": 3, "pantallas": ["inicio", "buscar", "resultados", "lugar/lomiteria-costanero", "lugar/pizzeria-don-silvio", "guardados"]}),
            ("autonoma", 88, 6, "Le di 5 estrellas y quedó en la ficha del lugar, en Reseñas.", "", {"vistas": 6, "volver": 0, "validaciones": 0, "sin_resultados": 0, "acciones": 2, "pantallas": ["visitas", "resena/panaderia-central", "resena-lista", "lugar/panaderia-central"]}),
            ("autonoma", 61, 7, "Avisé del precio y dice que queda en revisión.", "", {"vistas": 5, "volver": 0, "validaciones": 0, "sin_resultados": 0, "acciones": 1, "pantallas": ["lugar/fruteria-a", "reportar/fruteria-a", "reporte-listo"]}),
        ],
        "sus": [4, 1, 5, 2, 4, 1, 4, 1, 4, 2],
    },
    "P2": {
        "tareas": [
            ("autonoma", 132, 5, "Heladería Costera, un cucurucho de Gs. 9.000, abierta hasta las 22:00.", "Tuve que entrar a dos fichas para ver los horarios.", {"vistas": 6, "volver": 1, "validaciones": 0, "sin_resultados": 0, "acciones": 1, "pantallas": ["inicio", "buscar", "resultados", "lugar/heladeria-costera", "lugar/lomiteria-costanero"]}),
            ("asistida", 180, 4, "Elegí el lomito clásico: dos salen Gs. 90.000.", "Comparar dos lugares me llevó mucho: entraba y salía de las fichas para ver los precios.", {"vistas": 9, "volver": 2, "validaciones": 0, "sin_resultados": 0, "acciones": 2, "pantallas": ["inicio", "buscar", "resultados", "lugar/lomiteria-costanero", "lugar/pizzeria-don-silvio", "guardados"]}),
            ("autonoma", 105, 5, "5 estrellas y la vi publicada en la ficha.", "", {"vistas": 6, "volver": 0, "validaciones": 0, "sin_resultados": 0, "acciones": 2, "pantallas": ["visitas", "resena/panaderia-central", "resena-lista", "lugar/panaderia-central"]}),
            ("autonoma", 77, 6, "Avisé del precio desde la ficha de la frutería.", "", {"vistas": 5, "volver": 0, "validaciones": 0, "sin_resultados": 0, "acciones": 1, "pantallas": ["lugar/fruteria-a", "reportar/fruteria-a", "reporte-listo"]}),
        ],
        "sus": [4, 2, 4, 2, 4, 2, 4, 2, 4, 2],
    },
    "P3": {
        "tareas": [
            ("autonoma", 158, 5, "Cafetería Puerto Sur, Gs. 30.000 para dos, cierra a las 21:00.", "No estaba segura de que «Gs.» fuera el precio final.", {"vistas": 6, "volver": 1, "validaciones": 0, "sin_resultados": 0, "acciones": 1, "pantallas": ["inicio", "buscar", "resultados", "lugar/cafeteria-puerto-sur"]}),
            ("autonoma", 171, 4, "Dos tostados en la cafetería: Gs. 36.000, quedó guardado.", "Muchos pasos para comparar; tuve que volver atrás varias veces.", {"vistas": 10, "volver": 3, "validaciones": 0, "sin_resultados": 0, "acciones": 3, "pantallas": ["inicio", "buscar", "resultados", "lugar/cafeteria-puerto-sur", "lugar/lomiteria-costanero", "guardados"]}),
            ("asistida", 142, 4, "Le di 4 estrellas y quedó publicada en la ficha.", "Cuando toqué la estrella no pasó nada visible; no sabía si se había marcado.", {"vistas": 7, "volver": 1, "validaciones": 1, "sin_resultados": 0, "acciones": 2, "pantallas": ["visitas", "resena/panaderia-central", "resena-lista", "lugar/panaderia-central"]}),
            ("autonoma", 95, 5, "Avisé que el precio no coincidía.", "", {"vistas": 5, "volver": 0, "validaciones": 0, "sin_resultados": 0, "acciones": 1, "pantallas": ["lugar/fruteria-a", "reportar/fruteria-a", "reporte-listo"]}),
        ],
        "sus": [4, 2, 4, 3, 4, 2, 4, 2, 4, 3],
    },
    "P4": {
        "tareas": [
            ("autonoma", 52, 7, "Lomitería, Gs. 55.000, hasta las 23:00.", "", {"vistas": 5, "volver": 0, "validaciones": 0, "sin_resultados": 1, "acciones": 2, "pantallas": ["inicio", "buscar", "resultados", "lugar/lomiteria-costanero"]}),
            ("autonoma", 88, 6, "Lomito clásico x2: Gs. 90.000, guardado.", "La búsqueda «almuerzo» no me dio nada; probé con «lomito» y ahí sí.", {"vistas": 7, "volver": 1, "validaciones": 0, "sin_resultados": 1, "acciones": 3, "pantallas": ["inicio", "buscar", "resultados", "lugar/lomiteria-costanero", "guardados"]}),
            ("autonoma", 74, 7, "5 estrellas, publicada en la ficha.", "", {"vistas": 6, "volver": 0, "validaciones": 0, "sin_resultados": 0, "acciones": 2, "pantallas": ["visitas", "resena/panaderia-central", "resena-lista", "lugar/panaderia-central"]}),
            ("autonoma", 44, 7, "Avisé del precio en un minuto.", "", {"vistas": 4, "volver": 0, "validaciones": 0, "sin_resultados": 0, "acciones": 1, "pantallas": ["lugar/fruteria-a", "reportar/fruteria-a", "reporte-listo"]}),
        ],
        "sus": [4, 1, 4, 1, 4, 1, 5, 1, 4, 2],
    },
    "P5": {
        "tareas": [
            ("autonoma", 149, 4, "Pizzería, porción de Gs. 9.000, hasta las 23:00.", "Busqué «pizza» y apareció; no entendí los filtros de arriba.", {"vistas": 7, "volver": 2, "validaciones": 0, "sin_resultados": 1, "acciones": 1, "pantallas": ["inicio", "buscar", "resultados", "lugar/pizzeria-don-silvio"]}),
            ("autonoma", 165, 4, "Dos porciones de pizza: Gs. 18.000, guardado.", "Encontré los precios pero tuve que entrar a cada lugar para verlos.", {"vistas": 11, "volver": 4, "validaciones": 0, "sin_resultados": 1, "acciones": 3, "pantallas": ["inicio", "buscar", "resultados", "lugar/pizzeria-don-silvio", "lugar/lomiteria-costanero", "guardados"]}),
            ("asistida", 155, 3, "Dejé la reseña con 3 estrellas.", "No encontraba desde dónde escribir la reseña; entré por Mis visitas y ahí apareció.", {"vistas": 9, "volver": 3, "validaciones": 1, "sin_resultados": 0, "acciones": 2, "pantallas": ["inicio", "perfil", "mis-resenas", "visitas", "resena/panaderia-central", "resena-lista"]}),
            ("no_completada", 240, 2, "", "No encontré dónde avisar del precio. Toqué en varios lugares de la ficha y me rendí.", {"vistas": 13, "volver": 5, "validaciones": 0, "sin_resultados": 2, "acciones": 0, "pantallas": ["lugar/fruteria-a", "lugar/fruteria-a", "resultados", "lugar/fruteria-a", "reportar/fruteria-a"]}),
        ],
        "sus": [3, 3, 4, 3, 3, 3, 4, 3, 3, 3],
    },
}

COMENTARIOS = {
    "P1": {"facil": "Buscar por producto y ver el precio ahí mismo.", "dificil": "Nada importante; todo fue directo.", "recomendar": "Sí, para alguien nuevo en la ciudad ahorra tiempo."},
    "P2": {"facil": "La ficha del lugar tiene todo junto: precio, horario y contacto.", "dificil": "Comparar dos lugares es lento porque hay que entrar y salir de las fichas.", "recomendar": "Sí, me habría servido cuando me mudé."},
    "P3": {"facil": "Se entiende qué lugar es cuál por la foto y el rubro.", "dificil": "Las estrellas para calificar: no notaba que se habían marcado.", "recomendar": "Sí, sobre todo para precios antes de salir de casa."},
    "P4": {"facil": "Rápido de usar, no tuve que pensar mucho.", "dificil": "Algunas búsquedas no dan resultado y hay que adivinar qué palabra usar.", "recomendar": "Sí, lo usaría seguido."},
    "P5": {"facil": "Guardar un lugar para después.", "dificil": "No encontré cómo avisar que un precio estaba mal. Eso me frustró.", "recomendar": "Tal vez; si no encuentro cómo avisar, no sé cuánto confiar."},
}

INICIOS = {
    "P1": "2026-12-12T19:04:00-03:00",
    "P2": "2026-12-12T19:41:00-03:00",
    "P3": "2026-12-12T20:18:00-03:00",
    "P4": "2026-12-12T20:55:00-03:00",
    "P5": "2026-12-12T21:33:00-03:00",
}


def sus_puntaje(respuestas):
    total = 0
    for i, valor in enumerate(respuestas):
        total += valor - 1 if i % 2 == 0 else 5 - valor
    return total * 2.5


for codigo, perfil in zip(RESPUESTAS, PERFILES):
    bloque = RESPUESTAS[codigo]
    tareas = []
    for tarea_id, (estado, tiempo, seq, respuesta, comentarios, eventos) in zip(TAREAS, bloque["tareas"]):
        tareas.append({
            "id": tarea_id,
            "estado": estado,
            "tiempo_s": tiempo,
            "seq": seq,
            "respuesta": respuesta,
            "comentarios": comentarios,
            "eventos": eventos,
        })
    datos = {
        "formato": "ubika-prueba/v1",
        "participante": codigo,
        "inicio": INICIOS[codigo],
        "duracion_s": sum(t["tiempo_s"] for t in tareas) + 180,
        "perfil": perfil,
        "tareas": tareas,
        "sus": {"respuestas": bloque["sus"], "puntaje": sus_puntaje(bloque["sus"])},
        "comentarios": COMENTARIOS[codigo],
        "fuente": "datos sintéticos de validación",
        "_nota": "Respuesta generada para probar la planilla y el análisis. No proviene de una persona.",
    }
    (DESTINO / (codigo + ".json")).write_text(json.dumps(datos, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print("generado:", DESTINO / (codigo + ".json"))

print("Listo. Recodá: estos datos son de validación, no son respuestas de participantes.")
