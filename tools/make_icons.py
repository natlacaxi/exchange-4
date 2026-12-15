#!/usr/bin/env python3
"""Génère TOUTES les icônes Talco Exchange à partir de l'icône Messages d'origine.

Usage : python3 tools/make_icons.py chemin/vers/icone.png
- icon-*.png            : carré arrondi, coins transparents (onglet, installation « any »)
- icon-maskable-*.png   : plein cadre + zone de sécurité 80 % (Android ne coupe plus la bulle)
- icon-180.png          : apple-touch-icon opaque plein cadre (iOS arrondit lui-même)
- badge-96.png          : silhouette blanche monochrome pour les notifications
- favicon.ico           : 16/32/48
"""
import sys, numpy as np
from PIL import Image, ImageFilter

src = Image.open(sys.argv[1]).convert("RGB")
a = np.asarray(src).astype(float)
ys, xs = np.where(a.max(axis=2) > 40)
x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()           # boîte du carré vert
cx = (x0 + x1) // 2

# --- fond : dégradé vertical échantillonné sur l'original -------------------
top = a[y0 + 14, cx - 150:cx + 150].mean(axis=0)
bot = a[y1 - 14, cx - 150:cx + 150].mean(axis=0)

def background(size):
    t = np.linspace(0, 1, size)[:, None, None]
    g = top * (1 - t) + bot * t
    return Image.fromarray(np.repeat(g, size, axis=1).astype("uint8"), "RGB")

# --- bulle : alpha tiré du canal min (blanc = haut, vert = bas) --------------
bx0, by0, bx1, by1 = 262, 296, 996, 916
crop = a[by0:by1, bx0:bx1]
alpha = np.clip((crop.min(axis=2) - 150) / 80, 0, 1)
bubble = Image.fromarray(crop.astype("uint8"), "RGB").convert("RGBA")
bubble.putalpha(Image.fromarray((alpha * 255).astype("uint8"), "L"))

def squircle(size, n=5.0, ss=4):
    s = size * ss
    y, x = np.mgrid[0:s, 0:s]
    u, v = (x + .5) / s * 2 - 1, (y + .5) / s * 2 - 1
    m = (np.abs(u) ** n + np.abs(v) ** n) <= 1
    return Image.fromarray((m * 255).astype("uint8"), "L").resize((size, size), Image.LANCZOS)

def compose(size, bubble_w, rounded, margin=0.0):
    base = background(size).convert("RGBA")
    k = bubble_w * size / bubble.width
    b = bubble.resize((round(bubble.width * k), round(bubble.height * k)), Image.LANCZOS)
    layer = Image.new("RGBA", base.size, (0, 0, 0, 0))
    ox, oy = (size - b.width) // 2, (size - b.height) // 2 - round(size * .01)
    sh = Image.new("RGBA", base.size, (0, 0, 0, 0))
    sh.paste((0, 60, 0, 255), (ox, oy + round(size * .012)), b.split()[3])
    sh = sh.filter(ImageFilter.GaussianBlur(size * .012))
    sh.putalpha(sh.split()[3].point(lambda p: int(p * .22)))
    base = Image.alpha_composite(base, sh)
    layer.paste(b, (ox, oy), b)
    base = Image.alpha_composite(base, layer)
    if rounded:
        inner = round(size * (1 - 2 * margin))
        mask = Image.new("L", base.size, 0)
        mask.paste(squircle(inner), ((size - inner) // 2,) * 2)
        base = base.resize(base.size)
        out = Image.new("RGBA", base.size, (0, 0, 0, 0))
        out.paste(base.resize((inner, inner), Image.LANCZOS), ((size - inner) // 2,) * 2, mask.crop(((size - inner) // 2,) * 2 + ((size + inner) // 2,) * 2))
        return out
    return base.convert("RGB")

def save(img, name): img.save(f"icons/{name}", optimize=True); print("✓", name)

for s in (32, 48, 96, 192, 256, 512):
    save(compose(s * 2, .745, True, margin=.04).resize((s, s), Image.LANCZOS), f"icon-{s}.png")
save(compose(32, .70, True, margin=.02), "icon-16.png") if False else None
for s in (192, 512):                                    # maskable : bulle <= 56 % => dans le cercle de sécurité
    save(compose(s * 2, .56, False).resize((s, s), Image.LANCZOS), f"icon-maskable-{s}.png")
save(compose(360, .70, False).resize((180, 180), Image.LANCZOS), "icon-180.png")

# badge monochrome (notifications Android)
bad = Image.new("RGBA", (96, 96), (0, 0, 0, 0))
sil = bubble.resize((72, round(72 * bubble.height / bubble.width)), Image.LANCZOS)
w = Image.new("RGBA", sil.size, (255, 255, 255, 255)); w.putalpha(sil.split()[3])
bad.paste(w, (12, (96 - sil.height) // 2), w); save(bad, "badge-96.png")

ico = Image.open("icons/icon-256.png")
ico.save("favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)]); print("✓ favicon.ico")
