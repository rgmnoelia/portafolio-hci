"""Optimiza las imágenes del portafolio: las convierte a WebP y ajusta tamaños.

- Las fotos de bocetos y hojas (papel, crazy8, personas, mapa) se redimensionan
  a un ancho máximo de 1200 px (calidad 80).
- Las capturas de pantallas (wireframes, alta fidelidad) se mantienen en su
  tamaño y se comprimen con calidad 90 (son texto e interfaz).
"""
import sys
from pathlib import Path

from PIL import Image, ImageOps

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

RAIZ = Path(__file__).resolve().parents[1]
IMG = RAIZ / "img"

FOTOS = ["papel", "crazy8", "definicion"]
CAPTURAS = ["wireframes", "alta_fidelidad"]

total_antes = 0
total_despues = 0

for carpeta, ancho_max, calidad in [(c, 1200, 80) for c in FOTOS] + [(c, None, 90) for c in CAPTURAS]:
    for archivo in sorted((IMG / carpeta).glob("*.png")):
        im = ImageOps.exif_transpose(Image.open(archivo)).convert("RGB")
        if ancho_max and im.width > ancho_max:
            alto = round(im.height * ancho_max / im.width)
            im = im.resize((ancho_max, alto), Image.LANCZOS)
        destino = archivo.with_suffix(".webp")
        im.save(destino, "WEBP", quality=calidad, method=6)
        antes = archivo.stat().st_size
        despues = destino.stat().st_size
        total_antes += antes
        total_despues += despues
        print(f"{carpeta}/{archivo.name:38s} {antes // 1024:5d} KB -> {despues // 1024:4d} KB ({destino.name})")
        archivo.unlink()

print(f"\nTotal: {total_antes // 1024} KB -> {total_despues // 1024} KB "
      f"(se ahorra {100 * (total_antes - total_despues) // total_antes}%)")
