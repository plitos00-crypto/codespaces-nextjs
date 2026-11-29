import glob, json, os, sys
from PIL import Image, ImageOps
MAP = {
    "f7x.jpg": "flight", "jet cost.jpg": "ground", "e5c3148-scaled.jpg": "cabin1",
    "falcon x int.jpeg": "cabin2", "jet in.jpg": "welcome", "jet in.png": "toast",
    "jet_in.jpg": "welcome", "jet_in_1.png": "toast", "jet_cost.jpg": "ground", "falcon_x_int.jpeg": "cabin2",
}
FOCUS = {"flight": (0.6, 0.45), "ground": (0.5, 0.5), "cabin1": (0.5, 0.5), "cabin2": (0.5, 0.5), "welcome": (0.5, 0.55), "toast": (0.5, 0.5)}
out = "public/images/aviation"
os.makedirs(out, exist_ok=True)
for f in glob.glob(out + "/*"):
    os.remove(f)
found = []
for p in glob.glob("aviation-src/*"):
    stem = os.path.basename(p).lower()
    if stem not in MAP:
        print("تجاهل:", os.path.basename(p)); continue
    cid = MAP[stem]
    im = ImageOps.exif_transpose(Image.open(p)).convert("RGB")
    ImageOps.fit(im, (1200, 800), Image.LANCZOS, centering=FOCUS[cid]).save(f"{out}/{cid}.webp", "WEBP", quality=78, method=6)
    if cid == "flight":
        ImageOps.fit(im, (1000, 1300), Image.LANCZOS, centering=FOCUS[cid]).save(f"{out}/hero.webp", "WEBP", quality=78, method=6)
        found.append("hero")
    found.append(cid)
json.dump({"ids": sorted(found)}, open("lib/aviation-images.json", "w"))
print(len(found), "صور:", ", ".join(sorted(found)), "| %.1f MB" % (sum(os.path.getsize(f) for f in glob.glob(out + "/*")) / 1048576))
