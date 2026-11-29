import glob, json, os, sys
from PIL import Image, ImageOps
EXCLUDE = {"img_5565", "img_5568"}  # صور جماعية فيها وجوه
src = sorted(p for p in glob.glob("resto-src/*") if p.lower().endswith((".jpg", ".jpeg", ".png", ".webp")) and os.path.splitext(os.path.basename(p))[0].lower() not in EXCLUDE)
if not src:
    print("ERREUR: ضع الصور في resto-src"); sys.exit(1)
out = "public/images/resto"
os.makedirs(out, exist_ok=True)
for f in glob.glob(out + "/*"):
    os.remove(f)
items = []
for i, p in enumerate(src, 1):
    im = ImageOps.exif_transpose(Image.open(p)).convert("RGB")
    n = f"{i:02d}"
    full = im.copy(); full.thumbnail((1600, 1600), Image.LANCZOS)
    full.save(f"{out}/{n}.webp", "WEBP", quality=78, method=6)
    th = im.copy(); th.thumbnail((640, 640), Image.LANCZOS)
    th.save(f"{out}/{n}-t.webp", "WEBP", quality=70, method=6)
    items.append({"f": f"/images/resto/{n}.webp", "t": f"/images/resto/{n}-t.webp", "w": full.width, "h": full.height, "tw": th.width, "th": th.height})
json.dump({"items": items}, open("lib/resto-gallery.json", "w"), indent=1)
print(len(items), "صورة | %.1f MB" % (sum(os.path.getsize(f) for f in glob.glob(out + "/*")) / 1048576))
