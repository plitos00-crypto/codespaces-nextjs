import glob, json, os, sys
from PIL import Image, ImageOps
src = sorted(p for p in glob.glob("partners-src/*") if p.lower().endswith((".jpg", ".jpeg", ".png", ".webp")))
if not src:
    print("ERREUR: ضع الشعارات في partners-src باسم المعرّف، مثل sofitel.png"); sys.exit(1)
out = "public/images/partners"
os.makedirs(out, exist_ok=True)
for f in glob.glob(out + "/*"):
    os.remove(f)
S, PAD = 400, 48
ids = []
for p in src:
    cid = os.path.splitext(os.path.basename(p))[0].lower()
    im = ImageOps.exif_transpose(Image.open(p)).convert("RGBA")
    inner = ImageOps.contain(im, (S - 2 * PAD, S - 2 * PAD), Image.LANCZOS)
    corner = im.getpixel((0, 0))
    bg = corner if corner[3] > 250 else (0, 0, 0, 0)
    canvas = Image.new("RGBA", (S, S), bg)
    canvas.alpha_composite(inner, ((S - inner.width) // 2, (S - inner.height) // 2))
    canvas.save(f"{out}/{cid}.webp", "WEBP", quality=90, method=6)
    ids.append(cid)
json.dump({"ids": ids}, open("lib/partners-images.json", "w"))
print(len(ids), "شعار |", ", ".join(ids))
print("المعرّفات: sofitel savoy naoura namaskar casablanca-hotel pestana tour-blanche fairmont | caftan cop22 fifm du-rire")
