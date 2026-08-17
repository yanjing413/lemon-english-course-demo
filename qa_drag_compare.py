from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parent
PANELS = [
    (ROOT / "reference-ui.png", "Reference story shell"),
    (ROOT / "qa-tradition-drag-empty.png", "Compact drop zones · all images visible"),
    (ROOT / "qa-tradition-drag-filled.png", "Placed image · target expanded"),
]
WIDTH, HEIGHT, LABEL = 640, 360, 38

canvas = Image.new("RGB", (WIDTH * len(PANELS), HEIGHT + LABEL), "#f7efe5")
draw = ImageDraw.Draw(canvas)
font = ImageFont.load_default(size=18)

for index, (path, label) in enumerate(PANELS):
    image = Image.open(path).convert("RGB")
    image.thumbnail((WIDTH, HEIGHT), Image.Resampling.LANCZOS)
    x = index * WIDTH + (WIDTH - image.width) // 2
    y = LABEL + (HEIGHT - image.height) // 2
    canvas.paste(image, (x, y))
    draw.text((index * WIDTH + 14, 10), label, fill="#0a2c5c", font=font)

canvas.save(ROOT / "qa-compare-tradition-drag.png", quality=95)
