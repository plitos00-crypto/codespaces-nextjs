import glob, json, os, sys
from PIL import Image, ImageOps
src = sorted(p for p in glob.glob("hotels-src/*") if p.lower().endswith((".jpg", ".jpeg", ".png", ".webp")))
if not src:
    print("ERREUR: ضع الصور في hotels-src"); sys.exit(1)
out = "public/images/hotels"
os.makedirs(out, exist_ok=True)
for f in glob.glob(out + "/*"):
    os.remove(f)
items = []
for i, p in enumerate(src, 1):
    im = ImageOps.exif_transpose(Image.open(p)).convert("RGB")
    if os.path.basename(p).lower().startswith("capture"):
        im = im.crop((0, 0, im.width, int(im.height * 0.87)))  # قص شريط الأسهم السفلي
    n = f"{i:02d}"
    full = im.copy(); full.thumbnail((1600, 1600), Image.LANCZOS)
    full.save(f"{out}/{n}.webp", "WEBP", quality=80, method=6)
    th = im.copy(); th.thumbnail((640, 640), Image.LANCZOS)
    th.save(f"{out}/{n}-t.webp", "WEBP", quality=72, method=6)
    items.append({"f": f"/images/hotels/{n}.webp", "t": f"/images/hotels/{n}-t.webp", "w": full.width, "h": full.height, "tw": th.width, "th": th.height})
json.dump({"items": items}, open("lib/hotels-gallery.json", "w"), indent=1)
print(len(items), "صور | %.1f MB" % (sum(os.path.getsize(f) for f in glob.glob(out + "/*")) / 1048576))
