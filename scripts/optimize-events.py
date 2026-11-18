import glob, json, os, sys
from PIL import Image, ImageOps

src = sorted(p for p in glob.glob("events-src/*") if p.lower().endswith((".jpg", ".jpeg", ".png", ".webp")))
if not src:
    print("ERREUR: ضع الصور في مجلد events-src أولاً")
    sys.exit(1)

out = "public/images/events"
os.makedirs(out, exist_ok=True)
for f in glob.glob(out + "/*"):
    os.remove(f)

items = []
for i, p in enumerate(src, 1):
    im = ImageOps.exif_transpose(Image.open(p)).convert("RGB")
    n = f"{i:02d}"
    full = im.copy()
    full.thumbnail((1600, 1600), Image.LANCZOS)
    full.save(f"{out}/{n}.webp", "WEBP", quality=78, method=6)
    th = im.copy()
    th.thumbnail((640, 640), Image.LANCZOS)
    th.save(f"{out}/{n}-t.webp", "WEBP", quality=70, method=6)
    items.append({
        "f": f"/images/events/{n}.webp", "t": f"/images/events/{n}-t.webp",
        "w": full.width, "h": full.height, "tw": th.width, "th": th.height,
    })

json.dump({"items": items}, open("lib/events-gallery.json", "w"), indent=1)
total = sum(os.path.getsize(f) for f in glob.glob(out + "/*"))
print(len(items), "صورة | الحجم الكلي: %.1f MB" % (total / 1048576))
