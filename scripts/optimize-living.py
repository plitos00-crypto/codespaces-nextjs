import glob, json, os, sys
from PIL import Image, ImageOps
HERO_FROM = "hammam"  # أي صورة من الأربع تُستعمل في القوس
src = {os.path.splitext(os.path.basename(p))[0].lower(): p for p in glob.glob("living-src/*") if p.lower().endswith((".jpg", ".jpeg", ".png", ".webp"))}
if not src:
    print("ERREUR: ضع الصور في living-src"); sys.exit(1)
out = "public/images/living"
os.makedirs(out, exist_ok=True)
for f in glob.glob(out + "/*"):
    os.remove(f)
ids = []
for cid, p in src.items():
    im = ImageOps.exif_transpose(Image.open(p)).convert("RGB")
    if cid in ("hammam", "cooking", "pottery", "ceramic"):
        ImageOps.fit(im, (1200, 900), Image.LANCZOS, centering=(0.5, 0.45)).save(f"{out}/{cid}.webp", "WEBP", quality=78, method=6)
        ids.append(cid)
    if cid == "hero" or (cid == HERO_FROM and "hero" not in src):
        ImageOps.fit(im, (1000, 1300), Image.LANCZOS, centering=(0.5, 0.45)).save(f"{out}/hero.webp", "WEBP", quality=78, method=6)
        ids.append("hero")
json.dump({"ids": sorted(set(ids))}, open("lib/living-images.json", "w"))
print("جاهز:", ", ".join(sorted(set(ids))))
