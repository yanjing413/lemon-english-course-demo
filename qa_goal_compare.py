from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps


ROOT = Path(__file__).resolve().parent
PANELS = [
    (
        Path("/var/folders/gf/znz17zsd117fgkqyh8cbvpxr0000gn/T/codex-clipboard-57408063-f63f-478a-bac2-b4808f1ad18c.png"),
        "User reference crop",
    ),
    (ROOT / "qa-module-stars-no-wheels-final.png", "Final module route"),
    (ROOT / "qa-goal-story-concise.png", "Interactive Story: concise intro"),
    (ROOT / "qa-goal-vocabulary.png", "Vocabulary: focused learning points"),
]

canvas = Image.new("RGB", (1920, 1200), "#172a4e")
draw = ImageDraw.Draw(canvas)
font = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial Bold.ttf", 28)

for index, (path, label) in enumerate(PANELS):
    column = index % 2
    row = index // 2
    x = 30 + column * 945
    y = 30 + row * 585
    box = (x, y + 50, x + 915, y + 550)
    image = Image.open(path).convert("RGB")
    fitted = ImageOps.contain(image, (box[2] - box[0], box[3] - box[1]))
    px = box[0] + (box[2] - box[0] - fitted.width) // 2
    py = box[1] + (box[3] - box[1] - fitted.height) // 2
    draw.rounded_rectangle(box, radius=18, fill="#fffaf1")
    canvas.paste(fitted, (px, py))
    draw.text((x, y), label, fill="white", font=font)

canvas.save(ROOT / "qa-compare-goal-refinement.png")
