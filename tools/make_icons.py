#!/usr/bin/env python3
"""Génère toutes les icônes à partir de l'icône Messages officielle (png RGBA carré).
Usage : python3 tools/make_icons.py icone.png
 - favicon-*.png / favicon.ico : recadrage serré sur le carré arrondi (aucune marge), 16/32/48
 - icon-192/512.png            : « any », carré arrondi à coins transparents, remplissage 100 %
 - icon-maskable-*.png         : plein cadre, contenu dans la zone de sécurité (80 %)
 - icon-180.png                : apple-touch-icon, opaque plein cadre (iOS arrondit lui-même)
 - badge-96.png                : silhouette blanche monochrome (notifications)"""
import sys, numpy as np
from PIL import Image
src = Image.open(sys.argv[1]).convert("RGBA")
bb = src.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox()
icon = src.crop(bb)
w = max(icon.size); sq = Image.new("RGBA", (w, w), (0, 0, 0, 0)); sq.paste(icon, ((w - icon.width) // 2, (w - icon.height) // 2)); icon = sq
a = np.asarray(icon).astype(float)
def avg(y):
    row = a[y, w // 3: 2 * w // 3]; row = row[row[:, 3] > 200]; return row[:, :3].mean(axis=0)
top, bot = avg(int(w * .03)), avg(int(w * .97))
def bg(size):
    t = np.linspace(0, 1, size)[:, None, None]; g = top * (1 - t) + bot * t
    return Image.fromarray(np.repeat(g, size, axis=1).astype("uint8"), "RGB").convert("RGBA")
def fit(size, k=1.0, bgfill=False):
    out = bg(size) if bgfill else Image.new("RGBA", (size, size), (0, 0, 0, 0))
    n = round(size * k); i = icon.resize((n, n), Image.LANCZOS)
    out.alpha_composite(i, ((size - n) // 2,) * 2); return out
def save(img, n): img.save(f"icons/{n}", optimize=True); print("✓", n)
for s in (16, 32, 48): save(fit(s), f"favicon-{s}.png")
for s in (96, 192, 256, 512): save(fit(s), f"icon-{s}.png")
for s in (192, 512): save(fit(s, 1.0, True), f"icon-maskable-{s}.png")
save(fit(180, 1.0, True).convert("RGB"), "icon-180.png")
bub = Image.new("RGBA", (96, 96), (0, 0, 0, 0)); al = icon.resize((72, 72), Image.LANCZOS)
m = np.asarray(al).astype(float); from PIL import ImageFilter
mask = np.clip((m[..., :3].min(axis=2) - 120) / 40, 0, 1) * (m[..., 3] / 255)
mk = Image.fromarray((mask * 255).astype('uint8'), 'L').filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.MinFilter(5)).filter(ImageFilter.GaussianBlur(.6)); mask = np.asarray(mk) / 255
wh = Image.new("RGBA", (72, 72), (255, 255, 255, 255)); wh.putalpha(Image.fromarray((mask * 255).astype("uint8"), "L")); bub.alpha_composite(wh, (12, 12)); save(bub, "badge-96.png")
Image.open("icons/icon-256.png").save("favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)]); print("✓ favicon.ico")
