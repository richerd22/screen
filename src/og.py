"""OG image + touch icon for The Screen: an LED wall of SMPTE-style bars drawn in code. No brand marks."""
import os, sys
from PIL import Image, ImageDraw, ImageFont
H = os.path.dirname(os.path.abspath(__file__))
OUT = os.environ.get("SCREEN_OUT", "/home/claude/screen")
T = lambda n, s: ImageFont.truetype(f"{H}/ttf/{n}.ttf", s)
W, Hh = 1200, 630
BG, INK, CYAN, MUTED = (5, 6, 8), (238, 242, 245), (0, 224, 232), (152, 162, 173)
BARS = [(192,192,192),(192,192,0),(0,192,192),(0,192,0),(192,0,192),(192,0,0),(0,0,192)]


def wall(d, x, y, w, h, c):
    cols, rows = int(w // c), int(h // c)
    d.rectangle([x - 10, y - 10, x + cols * c + 10, y + rows * c + 10], fill=(21, 24, 29))
    d.rectangle([x, y, x + cols * c, y + rows * c], fill=(0, 0, 0))
    for j in range(rows):
        for i in range(cols):
            col = BARS[min(6, int(i / cols * 7))]
            if j > rows * 0.78:
                col = (0, 33, 76) if i < cols / 7 else (240, 240, 240) if i < cols * 2 / 7 else (50, 0, 106) if i < cols * 3 / 7 else (12, 12, 12)
            r = c * 0.36; cx, cy = x + i * c + c / 2, y + j * c + c / 2
            d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=col)


im = Image.new("RGB", (W, Hh), BG); d = ImageDraw.Draw(im)
wall(d, 650, 150, 490, 276, 11)
n_src = sys.argv[1] if len(sys.argv) > 1 else ""
d.text((60, 86), "COLD.FYI DEEP DIVE NO. 22", font=T("silkscreen-latin-400-normal", 20), fill=MUTED)
d.text((52, 118), "THE", font=T("big-shoulders-display-latin-800-normal", 150), fill=INK)
d.text((52, 250), "SCREEN", font=T("big-shoulders-display-latin-800-normal", 150), fill=CYAN)
d.text((60, 440), "LED walls, projection mapping, VJs, light shows,", font=T("source-serif-4-latin-400-italic", 27), fill=INK)
d.text((60, 476), "concert screens, the Jumbotron and the Sphere.", font=T("source-serif-4-latin-400-italic", 27), fill=INK)
d.text((60, 548), "SCREEN.COLD.FYI" + (f" · {n_src} SOURCES" if n_src else ""), font=T("silkscreen-latin-400-normal", 20), fill=MUTED)
for i, col in enumerate(BARS):
    d.rectangle([i * W / 7, Hh - 10, (i + 1) * W / 7, Hh], fill=col)
im.save(f"{OUT}/og.png")
ic = Image.new("RGB", (180, 180), BG); wall(ImageDraw.Draw(ic), 20, 40, 140, 100, 10)
ic.save(f"{OUT}/apple-touch-icon.png")
print("og ok")
