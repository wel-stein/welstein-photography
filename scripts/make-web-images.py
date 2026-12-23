"""Create web-sized copies of the gallery photos and record their sizes.

public/gallery/<folder>/<nn>.jpg -> public/web/<folder>/<nn>-{800,1200,1600}.webp
Also writes src/data/photoSizes.json ({folder: [[width, height], ...]}).

Run after adding photos:  python3 scripts/make-web-images.py   (needs Pillow)
"""
import json
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "public" / "gallery"
OUT = ROOT / "public" / "web"
WIDTHS = (1600, 1200, 800)


def convert(path):
    folder, name = path.parent.name, path.stem
    targets = [OUT / folder / f"{name}-{w}.webp" for w in WIDTHS]
    img = Image.open(path)
    icc = img.info.get("icc_profile")
    stale = any(not t.exists() or t.stat().st_mtime < path.stat().st_mtime for t in targets)
    if stale:
        img.draft("RGB", (1600, 1600))
    img = ImageOps.exif_transpose(img)
    size = img.size
    if stale:
        img = img.convert("RGB")
        targets[0].parent.mkdir(parents=True, exist_ok=True)
        for width, target in zip(WIDTHS, targets):
            copy = img
            if img.width > width:
                copy = img.resize((width, round(img.height * width / img.width)), Image.LANCZOS)
            copy.save(target, "WEBP", quality=78, method=4, icc_profile=icc)
        size = copy.size
    return folder, name, [800, round(800 * size[1] / size[0])]


if __name__ == "__main__":
    sizes = {}
    with ProcessPoolExecutor() as pool:
        for folder, _, size in pool.map(convert, sorted(SRC.glob("*/*.jpg"))):
            sizes.setdefault(folder, []).append(size)
    (ROOT / "src" / "data" / "photoSizes.json").write_text(json.dumps(sizes) + "\n")
    print(f"{sum(map(len, sizes.values()))} photos ready")
