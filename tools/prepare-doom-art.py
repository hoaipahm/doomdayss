"""Prepare supplied artwork for offline delivery without changing its composition."""
from pathlib import Path
import argparse
from PIL import Image, ImageOps

root = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--throne", type=Path, default=Path.home() / "Downloads" / "Doom-Throne-Ultra-HD.png")
parser.add_argument("--references", type=Path, default=Path.home() / "Downloads" / "DOOM" / "iamges")
args = parser.parse_args()
sources = [
    (args.throne, "doom-throne.webp"),
    (args.references / "833377503_1403464105274493_3803719609676214569_n.jpg", "doom-cathedral.webp"),
    (args.references / "938735531_1473974118223491_1400814624532584564_n.jpg", "doom-stained-glass.webp"),
    (args.references / "744955175_1339242398363331_2240440418137349176_n.jpg", "doom-legacy.webp"),
]
for source, name in sources:
    with Image.open(source) as original:
        prepared = ImageOps.exif_transpose(original).convert("RGB")
        prepared.thumbnail((1600, 2200), Image.Resampling.LANCZOS)
        destination = root / "assets" / name
        prepared.save(destination, "WEBP", quality=86, method=6)
        print(f"{name}: {original.size} -> {prepared.size}, {destination.stat().st_size} bytes")
