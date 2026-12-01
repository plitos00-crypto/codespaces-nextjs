import glob, json, os, sys, unicodedata
from PIL import Image, ImageOps

def norm(s):
    s = unicodedata.normalize("NFD", s.lower())
    return "".join(c for c in s if unicodedata.category(c) != "Mn")

# ترتيب المطابقة مهم: الأخص أولاً
KEYS = [
    ("ourika", "ourika"), ("imlil", "imlil"), ("ouzoud", "ouzoud"), ("essaouira", "essaouira"),
    ("casablanca", "casablanca"), ("benhaddou", "ait-benhaddou"), ("oualidia", "oualidia"),
    ("marrakech", "marrakech"), ("fez", "fez"), ("fes", "fez"), ("meknes", "meknes"), ("rabat", "rabat"),
    ("medina", "medina"), ("culture", "medina"), ("jardin", "gardens"), ("garden", "gardens"),
    ("agafay", "agafay"), ("hammam", "hammam"), ("jemaa", "jemaa"), ("atlas", "atlas"),
]
src = [p for p in glob.glob("exp-src/*") if p.lower().endswith((".jpg", ".jpeg", ".png", ".webp"))]
if not src:
    print("ERREUR: ضع الصور في exp-src"); sys.exit(1)
out = "public/images/exp"
os.makedirs(out, exist_ok=True)
for f in glob.glob(out + "/*"):
    os.remove(f)
ids = []
for p in sorted(src):
    stem = norm(os.path.splitext(os.path.basename(p))[0])
    cid = next((v for k, v in KEYS if k in stem), None)
    if not cid:
        print("تجاهل (لا كلمة مفتاحية):", os.path.basename(p)); continue
    if cid in ids:
        print("مكرر، تجاهل:", os.path.basename(p), "->", cid); continue
    im = ImageOps.exif_transpose(Image.open(p)).convert("RGB")
    ImageOps.fit(im, (1200, 800), Image.LANCZOS, centering=(0.5, 0.45)).save(f"{out}/{cid}.webp", "WEBP", quality=78, method=6)
    ids.append(cid)
json.dump({"ids": ids}, open("lib/exp-images.json", "w"))
ALL = "ourika imlil ouzoud essaouira casablanca ait-benhaddou oualidia marrakech fez meknes rabat medina gardens atlas agafay hammam jemaa".split()
print(len(ids), "/ 17 صورة | %.1f MB" % (sum(os.path.getsize(f) for f in glob.glob(out + "/*")) / 1048576))
print("ناقص:", ", ".join(c for c in ALL if c not in ids) or "لا شيء")
