import glob, json, os, sys
from PIL import Image, ImageOps
out = "public/images/lifestyle"
os.makedirs(out, exist_ok=True)
for p in glob.glob("lifestyle-src/*"):
    if not p.lower().endswith((".jpg", ".jpeg", ".png", ".webp")):
        continue
    cid = os.path.splitext(os.path.basename(p))[0].lower()
    im = ImageOps.exif_transpose(Image.open(p)).convert("RGB")
    size = (1000, 1300) if cid == "hero" else (1200, 900)
    ImageOps.fit(im, size, Image.LANCZOS, centering=(0.5, 0.5)).save(f"{out}/{cid}.webp", "WEBP", quality=76, method=6)
ids = sorted(os.path.splitext(f)[0] for f in os.listdir(out) if f.endswith(".webp"))
json.dump({"ids": ids}, open("lib/lifestyle-images.json", "w"))
print(len(ids), "صور:", ", ".join(ids))
print("المعرّفات: hero accommodation realestate bespoke events jets assist lounge drive")
