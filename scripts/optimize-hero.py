import glob, json, os, sys
from PIL import Image, ImageOps
FOCUS = {"events": (0.45, 0.40), "jet": (0.5, 0.5), "dining": (0.5, 0.5), "camels": (0.42, 0.62), "buggy": (0.55, 0.62)}
src = {os.path.splitext(os.path.basename(p))[0].lower(): p for p in glob.glob("hero-src/*") if p.lower().endswith((".jpg", ".jpeg", ".png", ".webp"))}
if not src:
    print("ERREUR: ضع الصور في hero-src"); sys.exit(1)
out = "public/images/hero"
os.makedirs(out, exist_ok=True)
for f in glob.glob(out + "/*"):
    os.remove(f)
ids = []
for cid, p in src.items():
    if cid not in FOCUS:
        print("تجاهل (اسم غير معروف):", cid); continue
    im = ImageOps.exif_transpose(Image.open(p)).convert("RGB")
    w = min(1920, im.width, int(im.height * 16 / 9)); h = round(w * 9 / 16)
    ImageOps.fit(im, (w, h), Image.LANCZOS, centering=FOCUS[cid]).save(f"{out}/{cid}.webp", "WEBP", quality=78, method=6)
    mw = min(900, int(im.height * 9 / 14), im.width); mh = round(mw * 14 / 9)
    ImageOps.fit(im, (mw, mh), Image.LANCZOS, centering=FOCUS[cid]).save(f"{out}/{cid}-m.webp", "WEBP", quality=74, method=6)
    ids.append(cid)
json.dump({"ids": ids}, open("lib/hero-images.json", "w"))
print(len(ids), "صور |", ", ".join(ids), "| %.1f MB" % (sum(os.path.getsize(f) for f in glob.glob(out + "/*")) / 1048576))
