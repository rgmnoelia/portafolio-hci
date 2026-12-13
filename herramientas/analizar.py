"""Analiza las respuestas de la prueba de usabilidad y regenera la sección 8.

Uso:
    python herramientas/analizar.py

Qué hace:
  1. Lee las respuestas reales de ``anexos/prueba-demo/respuestas/``. Si no hay
     ninguna, usa los datos sintéticos de ``datos-sinteticos/`` y lo declara.
  2. Calcula: SUS por participante (y promedio con desvío), éxito y tiempo por
     tarea, SEQ medio, errores observados en la demo y hallazgos candidatos.
  3. Escribe ``anexos/prueba-demo/resultados.json`` con todas las métricas.
  4. Reemplaza el bloque de resultados dentro de ``index.html`` entre los
     marcadores ``<!-- RESULTADOS:INICIO -->`` y ``<!-- RESULTADOS:FIN -->``.

Si existe ``anexos/prueba-demo/problemas.json`` (curado por el equipo), la
tabla de problemas y cambios se genera desde ahí. Si no, se muestra el
borrador automático de hallazgos candidatos para clasificar.
"""
import json
import math
import re
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

RAIZ = Path(__file__).resolve().parents[1]
CARPETA = RAIZ / "anexos" / "prueba-demo"
RESPUESTAS = CARPETA / "respuestas"
SINTETICOS = CARPETA / "datos-sinteticos"
PROBLEMAS = CARPETA / "problemas.json"
RESULTADOS = CARPETA / "resultados.json"
INDEX = RAIZ / "index.html"

INICIO_MARCA = "<!-- RESULTADOS:INICIO (generado por herramientas/analizar.py; no editar a mano) -->"
FIN_MARCA = "<!-- RESULTADOS:FIN -->"

NOMBRES_TAREAS = {
    "t1": "1 · Cenar algo esta noche",
    "t2": "2 · Elegir un almuerzo con presupuesto",
    "t3": "3 · Contar una experiencia",
    "t4": "4 · Avisar de un precio desactualizado",
}

ETIQUETAS_VINCULO = {
    "vivo": "vive en Encarnación",
    "estudio_o_trabajo": "estudia o trabaja en Encarnación",
    "visita_seguido": "visita seguido",
    "recien_llegado": "se mudó hace poco",
    "casi_siempre": "casi siempre",
    "a_veces": "a veces",
    "casi_nunca": "casi nunca",
}


def escapar(texto):
    return str(texto or "").replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def cargar_json_texto(texto, archivo):
    """Extrae el primer objeto JSON del texto (acepta pegados desde WhatsApp)."""
    inicio = texto.find("{")
    fin = texto.rfind("}")
    if inicio == -1 or fin <= inicio:
        return None
    try:
        datos = json.loads(texto[inicio:fin + 1])
    except json.JSONDecodeError:
        return None
    if not isinstance(datos, dict) or datos.get("formato") != "ubika-prueba/v1":
        return None
    if not isinstance(datos.get("tareas"), list) or len(datos["tareas"]) != 4:
        print(f"  aviso: {archivo.name} no trae las 4 tareas; se ignora.")
        return None
    sus = (datos.get("sus") or {}).get("respuestas") or []
    if len(sus) != 10:
        print(f"  aviso: {archivo.name} no trae el SUS completo; se ignora.")
        return None
    datos["sus"]["puntaje"] = sus_puntaje(sus)
    return datos


def sus_puntaje(respuestas):
    total = 0
    for i, valor in enumerate(respuestas):
        total += valor - 1 if i % 2 == 0 else 5 - valor
    return total * 2.5


def cargar_carpeta(carpeta):
    datos = []
    if not carpeta.is_dir():
        return datos
    for archivo in sorted(carpeta.iterdir()):
        if archivo.suffix.lower() not in (".json", ".txt"):
            continue
        try:
            texto = archivo.read_text(encoding="utf-8")
        except (OSError, UnicodeDecodeError) as e:
            print(f"  aviso: no se pudo leer {archivo.name}: {e}")
            continue
        dato = cargar_json_texto(texto, archivo)
        if dato:
            dato["_archivo"] = archivo.name
            datos.append(dato)
    return datos


def mediana(valores):
    orden = sorted(valores)
    n = len(orden)
    if n == 0:
        return 0
    mitad = n // 2
    return orden[mitad] if n % 2 else (orden[mitad - 1] + orden[mitad]) / 2


def desvio(valores):
    n = len(valores)
    if n < 2:
        return 0.0
    media = sum(valores) / n
    return math.sqrt(sum((v - media) ** 2 for v in valores) / (n - 1))


def grado_sus(valor):
    if valor >= 80.3:
        return "Excelente (A)"
    if valor >= 68:
        return "Buena (B)"
    if valor >= 51:
        return "Aceptable (C)"
    return "Pobre (D/F)"


def fmt_tiempo(segundos):
    if segundos >= 60:
        return f"{int(segundos // 60)}:{int(round(segundos % 60)):02d} min"
    return f"{segundos:.0f} s"


def analizar(datos, origen):
    participantes = []
    for dato in datos:
        perfil = dato.get("perfil") or {}
        participantes.append({
            "codigo": dato.get("participante", "?"),
            "edad": perfil.get("edad", "?"),
            "vinculo": perfil.get("vinculo", "?"),
            "frecuencia": perfil.get("frecuencia", "?"),
            "apps": perfil.get("apps", []),
            "dispositivo": perfil.get("dispositivo", "?"),
            "duracion_s": dato.get("duracion_s", 0),
            "sus": dato["sus"]["puntaje"],
        })

    tareas = []
    for i in range(4):
        registro = {"id": f"t{i + 1}", "n": 0, "autonoma": 0, "asistida": 0, "no_completada": 0, "tiempos": [], "seq": [], "errores": [], "volver": []}
        for dato in datos:
            tarea = dato["tareas"][i]
            registro["n"] += 1
            estado = tarea.get("estado", "no_completada")
            registro[estado if estado in ("autonoma", "asistida", "no_completada") else "no_completada"] += 1
            if estado != "no_completada":
                registro["tiempos"].append(tarea.get("tiempo_s", 0))
            if tarea.get("seq"):
                registro["seq"].append(tarea["seq"])
            eventos = tarea.get("eventos") or {}
            registro["errores"].append((eventos.get("validaciones", 0) or 0) + (eventos.get("sin_resultados", 0) or 0))
            registro["volver"].append(eventos.get("volver", 0) or 0)
        registro["pct_autonoma"] = round(100 * registro["autonoma"] / registro["n"], 1)
        registro["pct_final"] = round(100 * (registro["autonoma"] + registro["asistida"]) / registro["n"], 1)
        registro["tiempo_mediana"] = mediana(registro["tiempos"])
        registro["tiempo_media"] = round(sum(registro["tiempos"]) / len(registro["tiempos"]), 1) if registro["tiempos"] else 0
        registro["seq_medio"] = round(sum(registro["seq"]) / len(registro["seq"]), 2) if registro["seq"] else 0
        registro["errores_medio"] = round(sum(registro["errores"]) / len(registro["errores"]), 2)
        registro["volver_medio"] = round(sum(registro["volver"]) / len(registro["volver"]), 2)
        tareas.append(registro)

    valores_sus = [p["sus"] for p in participantes]
    sus = {
        "n": len(valores_sus),
        "media": round(sum(valores_sus) / len(valores_sus), 1) if valores_sus else 0,
        "desvio": round(desvio(valores_sus), 1),
        "minimo": min(valores_sus) if valores_sus else 0,
        "maximo": max(valores_sus) if valores_sus else 0,
    }

    return {"origen": origen, "participantes": participantes, "tareas": tareas, "sus": sus}


def hallazgos_candidatos(tareas, datos):
    """Borrador de problemas: lo que los números señalan, para curar a mano."""
    candidatos = []
    for i, tarea in enumerate(tareas):
        motivo = []
        if tarea["asistida"] or tarea["no_completada"]:
            motivo.append(f"{tarea['asistida'] + tarea['no_completada']} de {tarea['n']} participantes necesitaron ayuda o no completaron")
        if tarea["seq"] and tarea["seq_medio"] < 5:
            motivo.append(f"SEQ medio {tarea['seq_medio']}")
        if tarea["errores_medio"] >= 1:
            motivo.append(f"{tarea['errores_medio']} errores observados por participante (validaciones o búsquedas sin resultado)")
        if tarea["volver_medio"] >= 2:
            motivo.append(f"{tarea['volver_medio']} vueltas atrás por participante")
        if not motivo:
            continue
        comentarios = []
        for dato in datos:
            texto = (dato["tareas"][i].get("comentarios") or "").strip()
            if texto:
                comentarios.append(f"{dato.get('participante', '?')}: «{texto}»")
        candidatos.append({
            "tarea": tarea["id"],
            "motivo": "; ".join(motivo) + ".",
            "comentarios": comentarios,
        })
    return candidatos


def html_tabla_participantes(participantes):
    filas = []
    for p in participantes:
        apps = ", ".join(p["apps"]) if p["apps"] else "ninguna"
        filas.append(
            f"<tr><td>{escapar(p['codigo'])}</td><td>{escapar(p['edad'])} años</td>"
            f"<td>{escapar(ETIQUETAS_VINCULO.get(p['vinculo'], p['vinculo']))}; busca info {escapar(ETIQUETAS_VINCULO.get(p['frecuencia'], p['frecuencia']))}</td>"
            f"<td>{escapar(p['dispositivo'])}</td><td>Apps previas: {escapar(apps)}</td>"
            f"<td><strong>{p['sus']}</strong></td></tr>"
        )
    return (
        '<div class="tabla-scroll" tabindex="0" role="region" aria-label="Tabla: Sin nombres ni datos personales, solo el perfil y el código de cada participante">'
        '<table><caption>Sin nombres ni datos personales: solo el perfil y el código de cada participante.</caption>'
        "<thead><tr><th scope=\"col\">Código</th><th scope=\"col\">Edad</th><th scope=\"col\">Perfil</th><th scope=\"col\">Dispositivo</th><th scope=\"col\">Experiencia previa</th><th scope=\"col\">SUS</th></tr></thead>"
        f"<tbody>{''.join(filas)}</tbody></table></div>"
    )


def html_tabla_tareas(tareas):
    filas = []
    for t in tareas:
        nombre = NOMBRES_TAREAS.get(t["id"], t["id"])
        filas.append(
            f"<tr><td>{escapar(nombre)}</td>"
            f"<td><strong>{t['pct_autonoma']}%</strong> ({t['autonoma']}/{t['n']})</td>"
            f"<td>{t['asistida']}</td><td>{t['no_completada']}</td>"
            f"<td>{fmt_tiempo(t['tiempo_mediana'])}</td>"
            f"<td>{t['seq_medio']}</td>"
            f"<td>{t['errores_medio']}</td></tr>"
        )
    return (
        '<div class="tabla-scroll" tabindex="0" role="region" aria-label="Tabla: Las mismas 4 tareas para todos, el tiempo es la mediana de las tareas completadas">'
        '<table><caption>Las mismas 4 tareas para todos. El tiempo es la mediana de las tareas completadas.</caption>'
        "<thead><tr><th scope=\"col\">Tarea</th><th scope=\"col\">Éxito autónomo</th><th scope=\"col\">Con ayuda</th><th scope=\"col\">No completada</th><th scope=\"col\">Tiempo (mediana)</th><th scope=\"col\">SEQ medio</th><th scope=\"col\">Errores observados</th></tr></thead>"
        f"<tbody>{''.join(filas)}</tbody></table></div>"
    )


def html_barras(tareas):
    filas = []
    for t in tareas:
        nombre = NOMBRES_TAREAS.get(t["id"], t["id"]).split("·")[1].strip()
        filas.append(
            f'<li><span class="barra-rotulo">{escapar(nombre)}</span>'
            f'<span class="barra-pista" role="img" aria-label="Éxito autónomo {t["pct_autonoma"]} por ciento">'
            f'<span class="barra-valor" style="width:{max(2, t["pct_autonoma"])}%"></span></span>'
            f'<span class="barra-numero">{t["pct_autonoma"]}%</span>'
            f'<span class="barra-pista barra-pista--seq" role="img" aria-label="SEQ medio {t["seq_medio"]} de 7">'
            f'<span class="barra-valor barra-valor--seq" style="width:{round(100 * t["seq_medio"] / 7)}%"></span></span>'
            f'<span class="barra-numero">{t["seq_medio"]}/7</span></li>'
        )
    return f'<ul class="barras">{"".join(filas)}</ul>'


def html_sus(sus):
    return (
        '<div class="datos">'
        f'<div class="dato"><strong>{sus["media"]}</strong><span>SUS promedio de {sus["n"]} participantes · {escapar(grado_sus(sus["media"]))}</span></div>'
        f'<div class="dato"><strong>± {sus["desvio"]}</strong><span>Desvío estándar entre participantes</span></div>'
        f'<div class="dato"><strong>{sus["minimo"]} – {sus["maximo"]}</strong><span>Rango de SUS individual (escala de 0 a 100)</span></div>'
        "</div>"
    )


def html_problemas(origen, candidatos, problemas_curados):
    if problemas_curados is not None:
        filas = []
        for p in problemas_curados.get("problemas", []):
            sev = p.get("severidad", 1)
            imagenes = ""
            if p.get("antes") and p.get("despues"):
                imagenes = (
                    f'<figure class="pareja"><div class="pareja-item">'
                    f'<a href="{escapar(p["antes"])}" target="_blank" rel="noopener">'
                    f'<img src="{escapar(p["antes"])}" alt="Antes del cambio: {escapar(p.get("problema", ""))}"></a>'
                    f'<figcaption>Antes</figcaption></div>'
                    f'<div class="pareja-item">'
                    f'<a href="{escapar(p["despues"])}" target="_blank" rel="noopener">'
                    f'<img src="{escapar(p["despues"])}" alt="Después del cambio: {escapar(p.get("cambio", ""))}"></a>'
                    f'<figcaption>Después</figcaption></div></figure>'
                )
            cambio = p.get("cambio", "")
            estado = p.get("estado", "")
            celda_cambio = cambio + (f' <em>({escapar(estado)})</em>' if estado else "")
            filas.append(
                f"<tr><td>{escapar(p.get('problema', ''))}</td>"
                f"<td>{escapar(p.get('evidencia', ''))}</td>"
                f"<td><span class=\"severidad s{sev}\">{sev} · {escapar(SEVERIDADES.get(sev, ''))}</span></td>"
                f"<td>{celda_cambio}{imagenes}</td></tr>"
            )
        return (
            '<div class="tabla-scroll" tabindex="0" role="region" aria-label="Tabla: Problemas unificados, con la evidencia, la severidad y el cambio en la demo">'
            '<table><caption>Problemas unificados a partir de las respuestas, con la severidad y el cambio decidido por el equipo.</caption>'
            "<thead><tr><th scope=\"col\">Problema</th><th scope=\"col\">Evidencia</th><th scope=\"col\">Severidad</th><th scope=\"col\">Cambio en la demo</th></tr></thead>"
            f"<tbody>{''.join(filas)}</tbody></table></div>"
        )

    if not candidatos:
        return '<p class="nota-corta">Con estas respuestas no surgen problemas de severidad 3 o 4: las 4 tareas se completaron de forma autónoma y el SEQ medio quedó por encima de 5. Los detalles menores quedan anotados para la próxima iteración.</p>'

    aviso = (
        '<p class="nota-corta">Borrador automático generado a partir de los números. El equipo lo convierte en la tabla final de problemas clasificando la severidad y decidiendo los cambios.</p>'
        if origen == "real"
        else '<p class="nota-corta">Borrador automático sobre los datos de validación: muestra el tipo de hallazgos que el análisis produce. Se clasifica cuando lleguen las respuestas de la prueba.</p>'
    )
    filas = []
    for c in candidatos:
        comentarios = "<br>".join("«" + escapar(x) + "»" for x in c["comentarios"][:4])
        filas.append(
            f"<tr><td>{escapar(NOMBRES_TAREAS.get(c['tarea'], c['tarea']))}</td>"
            f"<td>{escapar(c['motivo'])}</td>"
            f"<td>{comentarios}</td>"
            '<td><span class="severidad s0">Por clasificar</span></td></tr>'
        )
    return (
        aviso +
        '<div class="tabla-scroll" tabindex="0" role="region" aria-label="Tabla: Hallazgos candidatos señalados por las métricas">'
        '<table><caption>Hallazgos candidatos señalados por las métricas (completitud, SEQ y errores observados).</caption>'
        "<thead><tr><th scope=\"col\">Tarea</th><th scope=\"col\">Qué señalan los números</th><th scope=\"col\">Comentarios de los participantes</th><th scope=\"col\">Severidad</th></tr></thead>"
        f"<tbody>{''.join(filas)}</tbody></table></div>"
    )


SEVERIDADES = {1: "Cosmético", 2: "Menor", 3: "Mayor", 4: "Bloqueante"}


def generar_html(metricas, candidatos, problemas_curados):
    origen = metricas["origen"]
    if origen == "real":
        encabezado = (
            f'<p class="nota-corta">Resultados de <strong>{len(metricas["participantes"])} participantes</strong> '
            "registrados con la planilla autoadministrada (<a href=\"prueba/index.html\">prueba/</a>). Cada uno hizo las 4 tareas "
            "desde su propio dispositivo, con la demo embebida en la planilla y su cronómetro.</p>"
        )
    else:
        encabezado = (
            '<div class="aviso-datos"><p><strong>Validación con datos sintéticos.</strong> Los números de este bloque '
            "provienen de un conjunto de datos generado para probar la planilla y el análisis de punta a punta; "
            "<strong>no son respuestas de personas</strong>. Cuando las respuestas reales se guardan en "
            "<code>anexos/prueba-demo/respuestas/</code> y se ejecuta <code>python herramientas/analizar.py</code>, "
            "este bloque se regenera solo con los resultados de la prueba.</p></div>"
        )

    seccion = [encabezado]
    seccion.append("<h3>Quiénes participaron</h3>")
    seccion.append(html_tabla_participantes(metricas["participantes"]))
    seccion.append("<h3>Resultados por tarea</h3>")
    seccion.append(html_tabla_tareas(metricas["tareas"]))
    seccion.append(html_barras(metricas["tareas"]))
    seccion.append("<h3>Escala de usabilidad del sistema (SUS)</h3>")
    seccion.append(html_sus(metricas["sus"]))
    seccion.append('<p class="nota-corta">El SUS se interpreta con la curva de Sauro y Lewis: 68 es el promedio de estudios; por encima de 80,3 se considera excelente.</p>')
    seccion.append("<h3>Problemas unificados y cambios</h3>")
    seccion.append(html_problemas(origen, candidatos, problemas_curados))
    return "\n".join(seccion)


def inyectar(html):
    texto = INDEX.read_text(encoding="utf-8")
    if INICIO_MARCA not in texto or FIN_MARCA not in texto:
        print("ERROR: index.html no tiene los marcadores de resultados.")
        print("Agregá estos comentarios dentro de la sección 8:")
        print("  " + INICIO_MARCA)
        print("  (contenido generado)")
        print("  " + FIN_MARCA)
        sys.exit(1)
    patron = re.compile(re.escape(INICIO_MARCA) + r".*?" + re.escape(FIN_MARCA), re.DOTALL)
    reemplazo = INICIO_MARCA + "\n" + html + "\n" + FIN_MARCA
    nuevo = patron.sub(lambda _: reemplazo, texto, count=1)
    if nuevo == texto:
        print("Sin cambios en index.html.")
    else:
        INDEX.write_text(nuevo, encoding="utf-8")
        print("index.html actualizado.")


def main():
    reales = cargar_carpeta(RESPUESTAS)
    if reales:
        datos, origen = reales, "real"
        print(f"Respuestas reales: {len(reales)} archivo(s).")
    else:
        datos = cargar_carpeta(SINTETICOS)
        origen = "sintetico"
        print("No hay respuestas reales todavía: se usan los datos sintéticos de validación.")

    if not datos:
        print("ERROR: no hay respuestas para analizar. Corré primero herramientas/generar_sinteticos.py.")
        sys.exit(1)

    metricas = analizar(datos, origen)
    candidatos = hallazgos_candidatos(metricas["tareas"], datos)
    problemas_curados = None
    if PROBLEMAS.is_file() and origen == "real":
        try:
            problemas_curados = json.loads(PROBLEMAS.read_text(encoding="utf-8"))
            print("Se usó la tabla curada de problemas (anexos/prueba-demo/problemas.json).")
        except json.JSONDecodeError as e:
            print(f"  aviso: problemas.json con formato inválido ({e}); se usa el borrador automático.")

    RESULTADOS.write_text(json.dumps({
        "origen": origen,
        "archivos": [d.get("_archivo") for d in datos],
        "metricas": metricas,
        "hallazgos_candidatos": candidatos,
    }, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Métricas guardadas en {RESULTADOS.relative_to(RAIZ)}")

    inyectar(generar_html(metricas, candidatos, problemas_curados))

    print("\nResumen:")
    sus = metricas["sus"]
    print(f"  SUS promedio: {sus['media']} ± {sus['desvio']} ({grado_sus(sus['media'])}), rango {sus['minimo']}–{sus['maximo']}")
    for t in metricas["tareas"]:
        print(f"  {NOMBRES_TAREAS[t['id']]}: éxito autónomo {t['pct_autonoma']}%, mediana {fmt_tiempo(t['tiempo_mediana'])}, SEQ {t['seq_medio']}, errores {t['errores_medio']}")
    if candidatos:
        print(f"  Hallazgos candidatos: {len(candidatos)} (a clasificar)")
    else:
        print("  Sin hallazgos candidatos.")


if __name__ == "__main__":
    main()
