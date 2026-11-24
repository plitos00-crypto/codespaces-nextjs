import glob, json, os, sys
from PIL import Image, ImageOps
src = sorted(p for p in glob.glob("exp-src/*") if p.lower().endswith((".jpg", ".jpeg", ".png", ".webp")))
if not src:
    print("ERREUR: ضع الصور في exp-src باسم المعرّف، مثل ourika.jpg"); sys.exit(1)
out = "public/images/exp"
os.makedirs(out, exist_ok=True)
for f in glob.glob(out + "/*"):
    os.remove(f)
ids = []
for p in src:
    cid = os.path.splitext(os.path.basename(p))[0].lower()
    im = ImageOps.exif_transpose(Image.open(p)).convert("RGB")
    im = ImageOps.fit(im, (1200, 800), Image.LANCZOS, centering=(0.5, 0.5))
    im.save(f"{out}/{cid}.webp", "WEBP", quality=76, method=6)
    ids.append(cid)
json.dump({"ids": ids}, open("lib/exp-images.json", "w"))
print(len(ids), "صورة | %.1f MB" % (sum(os.path.getsize(f) for f in glob.glob(out + "/*")) / 1048576))
print("المعرّفات المقبولة: ourika imlil ouzoud essaouira casablanca ait-benhaddou oualidia | marrakech fez meknes rabat | medina gardens atlas agafay hammam jemaa")
