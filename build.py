"""Build the Ferry post builder's asset library.

Copies approved Ferry brand assets into post-builder/lib (resized for the web) and writes lib/library.json.
Sources: brand-guide/assets (photography, illustrations, icons, product), linkedin-audit/gemini (kit objects),
figures/roles (role figures), linkedin-audit/unsplash (sample portraits, placeholders only), fonts.

Run: python3 post-builder/build.py
"""
import json, pathlib, shutil, re
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "post-builder"
LIB = OUT / "lib"
BG = ROOT / "brand-guide" / "assets"

NAMES = {"gpu-server": "GPU server", "gpu-server-cutaway": "GPU server cutaway", "edge-computer-rail": "Edge computer on a rail", "field-radio": "Field radio"}

def nice(stem):
    if stem in NAMES: return NAMES[stem]
    s = re.sub(r"^ferry-(photography|illustration|icon|operations)-?", "", stem)
    s = re.sub(r"^(object|fig)-", "", s).replace("-cut", "").replace("-", " ").strip()
    return (s[:1].upper() + s[1:]) if s else stem

def save(src, cat, name, maxpx, fmt, thumb=360):
    d = LIB / cat; d.mkdir(parents=True, exist_ok=True)
    im = Image.open(src)
    alpha = im.mode in ("RGBA", "LA", "P")
    im = im.convert("RGBA" if alpha else "RGB")
    big = im.copy(); big.thumbnail((maxpx, maxpx), Image.LANCZOS)
    sm = im.copy(); sm.thumbnail((thumb, thumb), Image.LANCZOS)
    ext = "webp" if fmt == "webp" else "jpg"
    f, t = d / f"{name}.{ext}", d / f"{name}-t.{ext}"
    if ext == "webp":
        big.save(f, "WEBP", quality=86, method=5); sm.save(t, "WEBP", quality=80)
    else:
        big.convert("RGB").save(f, "JPEG", quality=84, optimize=True, progressive=True)
        sm.convert("RGB").save(t, "JPEG", quality=78)
    return {"id": f"{cat}/{name}", "src": f"lib/{cat}/{name}.{ext}", "thumb": f"lib/{cat}/{name}-t.{ext}",
            "name": nice(name), "w": big.width, "h": big.height}

items = []
if LIB.exists(): shutil.rmtree(LIB)

for p in sorted((BG / "photography").glob("*.jpg")):
    it = save(p, "photos", p.stem.replace("ferry-photography-", ""), 1800, "jpg"); it["cat"] = "photos"; items.append(it)

for p in sorted((ROOT / "linkedin-audit" / "gemini").glob("*-cut.png")):
    it = save(p, "objects", re.sub(r"-cut$", "", p.stem), 1000, "webp"); it["cat"] = "objects"; items.append(it)
for p in sorted((BG / "illustrations").glob("*.webp")):
    if p.stem.endswith("-preview"): continue
    it = save(p, "objects", p.stem.replace("ferry-illustration-", ""), 1400, "webp"); it["cat"] = "objects"; items.append(it)
for p in sorted((ROOT / "figures" / "roles").glob("fig-*.svg")):
    d = LIB / "objects"; d.mkdir(parents=True, exist_ok=True)
    name = p.stem.replace("fig-", "figure-"); shutil.copy(p, d / f"{name}.svg")
    m = re.search(r'viewBox="0 0 ([\d.]+) ([\d.]+)"', p.read_text()[:400])
    w, h = (float(m.group(1)), float(m.group(2))) if m else (400, 320)
    items.append({"id": f"objects/{name}", "src": f"lib/objects/{name}.svg", "thumb": f"lib/objects/{name}.svg",
                  "name": nice(p.stem.replace("fig-", "")) + " (figure)", "w": w, "h": h, "cat": "objects"})

for p in sorted((BG / "icons").glob("*.webp")):
    if p.stem.endswith("-preview"): continue
    it = save(p, "icons", p.stem.replace("ferry-icon-", ""), 700, "webp"); it["cat"] = "icons"; items.append(it)

for p in sorted((BG / "product").glob("*.png")):
    it = save(p, "product", p.stem.replace("ferry-", ""), 2000, "jpg", 420); it["cat"] = "product"; items.append(it)

for i, p in enumerate(sorted((ROOT / "linkedin-audit" / "unsplash").glob("portrait-*.jpg")), 1):
    it = save(p, "portraits", f"sample-{i}", 1400, "jpg"); it["cat"] = "portraits"; it["sample"] = True
    it["name"] = f"Sample portrait {i}"; items.append(it)

# logos (inline-able SVG) and fonts
(LIB / "logo").mkdir(parents=True, exist_ok=True)
for n in ("ferry-logo-light.svg", "ferry-logo-dark.svg"): shutil.copy(BG / "logo" / n, LIB / "logo" / n)
F = LIB / "fonts"; F.mkdir(parents=True, exist_ok=True)
fonts = pathlib.Path.home() / "Library" / "Fonts"
for n in ("MontaguSlab144pt-Regular.otf", "MontaguSlab144pt-Light.otf", "MontaguSlab144pt-Medium.otf", "MontaguSlab16pt-Medium.otf", "MontaguSlab16pt-Regular.otf",
          "MontaguSlab16pt-Light.otf", "DMMono-Medium.ttf", "DMMono-Regular.ttf"):
    shutil.copy(fonts / n, F / n)
import zipfile
with zipfile.ZipFile(ROOT / "brand-guide" / "downloads" / "fonts" / "ferry-font-figtree.zip") as z:
    for n in ("Figtree-Regular.ttf", "Figtree-Medium.ttf"): (F / n).write_bytes(z.read("figtree/" + n))

(LIB / "library.json").write_text(json.dumps({"items": items}, ensure_ascii=False, indent=0))
cats = {}
for it in items: cats[it["cat"]] = cats.get(it["cat"], 0) + 1
size = sum(f.stat().st_size for f in LIB.rglob("*") if f.is_file())
print(cats, round(size / 1024 / 1024, 1), "MB")
