import glob, json, os, sys
from PIL import Image, ImageOps
src = [p for p in glob.glob("hammam-src/*") if p.lower().endswith((".jpg", ".jpeg", ".png", ".webp"))]
if not src:
    print("ERREUR: ضع الصور في hammam-src"); sys.exit(1)
ims = []
for p in src:
    im = ImageOps.exif_transpose(Image.open(p)).convert("RGB")
    ims.append(im)
ims.sort(key=lambda i: i.width * i.height, reverse=True)  # الأعلى دقة أولاً = صورة القوس
out = "public/images/hammam"
os.makedirs(out, exist_ok=True)
for f in glob.glob(out + "/*"):
    os.remove(f)
items = []
for i, im in enumerate(ims, 1):
    n = f"{i:02d}"
    full = im.copy(); full.thumbnail((1600, 1600), Image.LANCZOS)
    full.save(f"{out}/{n}.webp", "WEBP", quality=80, method=6)
    th = im.copy(); th.thumbnail((640, 640), Image.LANCZOS)
    th.save(f"{out}/{n}-t.webp", "WEBP", quality=72, method=6)
    items.append({"f": f"/images/hammam/{n}.webp", "t": f"/images/hammam/{n}-t.webp", "w": full.width, "h": full.height, "tw": th.width, "th": th.height})
json.dump({"items": items}, open("lib/hammam-gallery.json", "w"), indent=1)
print(len(items), "صور | %.1f MB" % (sum(os.path.getsize(f) for f in glob.glob(out + "/*")) / 1048576))
