import glob, json, os, sys
from PIL import Image, ImageOps
src = sorted(p for p in glob.glob("partners-src/*") if p.lower().endswith((".jpg", ".jpeg", ".png", ".webp")))
if not src:
    print("ERREUR: ضع الشعارات في partners-src باسم المعرّف، مثل sofitel.png"); sys.exit(1)
out = "public/images/partners"
os.makedirs(out, exist_ok=True)
for f in glob.glob(out + "/*"):
    os.remove(f)
ids = []
for p in src:
    cid = os.path.splitext(os.path.basename(p))[0].lower()
    im = ImageOps.exif_transpose(Image.open(p)).convert("RGBA")
    im = ImageOps.fit(im, (400, 400), Image.LANCZOS, centering=(0.5, 0.5))
    im.save(f"{out}/{cid}.webp", "WEBP", quality=88, method=6)
    ids.append(cid)
json.dump({"ids": ids}, open("lib/partners-images.json", "w"))
print(len(ids), "شعار |", ", ".join(ids))
print("المعرّفات: sofitel savoy naoura namaskar casablanca-hotel pestana tour-blanche fairmont")
