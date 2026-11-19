import glob, json, os, sys
from PIL import Image, ImageOps

src = sorted(p for p in glob.glob("fleet-src/*") if p.lower().endswith((".jpg", ".jpeg", ".png", ".webp")))
if not src:
    print("ERREUR: ضع صور السيارات في fleet-src باسم المعرّف، مثل fiat-500.jpg")
    sys.exit(1)
out = "public/images/fleet"
os.makedirs(out, exist_ok=True)
for f in glob.glob(out + "/*"):
    os.remove(f)
ids = []
for p in src:
    cid = os.path.splitext(os.path.basename(p))[0].lower()
    im = ImageOps.exif_transpose(Image.open(p)).convert("RGB")
    im = ImageOps.fit(im, (960, 720), Image.LANCZOS, centering=(0.5, 0.55))
    im.save(f"{out}/{cid}.webp", "WEBP", quality=78, method=6)
    ids.append(cid)
json.dump({"ids": ids}, open("lib/fleet-images.json", "w"))
total = sum(os.path.getsize(f) for f in glob.glob(out + "/*"))
print(len(ids), "صورة | %.1f MB" % (total / 1048576))
import re
known = re.findall(r'id: "([^"]+)"', open("lib/fleet.js", encoding="utf-8").read())
print("بلا صورة:", ", ".join(c for c in known if c not in ids) or "لا شيء")
print("أسماء لا تطابق أي سيارة:", ", ".join(c for c in ids if c not in known) or "لا شيء")
