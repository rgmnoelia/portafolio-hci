"""Hace que cada .tabla-scroll sea una región enfocable con teclado.

axe marca como violación las zonas desplazables que no reciben foco: en el
celular las tablas se desplazan de costado y quien usa teclado no puede
moverlas. Este script agrega tabindex, role y una etiqueta tomada de la
propia leyenda (caption) de cada tabla.
"""
import re
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

INDEX = Path(r"C:\Users\LABTECH\Documents\Heber\HCI\portafolio-hci\index.html")
texto = INDEX.read_text(encoding="utf-8")

PATRON = re.compile(
    r'<div class="tabla-scroll">\s*<table>\s*<caption>(.*?)</caption>',
    re.DOTALL,
)

def reemplazo(coincidencia):
    leyenda = re.sub(r"<[^>]+>", "", coincidencia.group(1)).strip()
    etiqueta = "Tabla: " + leyenda.rstrip(".")
    return coincidencia.group(0).replace(
        '<div class="tabla-scroll">',
        f'<div class="tabla-scroll" tabindex="0" role="region" aria-label="{etiqueta}">',
        1,
    )

nuevo, cantidad = PATRON.subn(reemplazo, texto)
if nuevo == texto:
    print("Sin cambios: las tablas ya tienen rol y etiqueta.")
else:
    INDEX.write_text(nuevo, encoding="utf-8")
    print(f"Se etiquetaron {cantidad} tablas.")
