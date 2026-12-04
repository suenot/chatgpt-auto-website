"""Render the link-preview image and the raster icons from their SVG/HTML sources.

Run from the website folder while it is served locally:
    python3 -m http.server 8765 --bind 127.0.0.1
    <venv with camoufox and pillow>/bin/python docs/render-icons.py
Writes assets/og.png, favicon.ico (16/32/48) and apple-touch-icon.png (180, square: iOS rounds it).
"""
import io
from pathlib import Path

from camoufox.sync_api import Camoufox
from PIL import Image

BASE = "http://127.0.0.1:8765"
ROOT = Path(__file__).resolve().parent.parent


def shot(page, url, w, h):
    page.set_viewport_size({"width": w, "height": h})
    page.goto(url)
    page.wait_for_load_state("networkidle")
    page.evaluate("document.fonts.ready.then(() => true)")
    page.wait_for_timeout(300)
    return Image.open(io.BytesIO(page.screenshot()))


def transparent_shot(page, svg, size):
    """Camoufox cannot omit the page background, so render on black and on white and
    recover alpha from the difference: alpha = 1 - (white - black)."""
    page.set_viewport_size({"width": size, "height": size})
    layers = []
    for bg in ("#000", "#fff"):
        page.set_content(f'<body style="margin:0;background:{bg}"><div style="width:{size}px;height:{size}px">{svg}</div></body>')
        page.add_style_tag(content="svg{width:100%;height:100%;display:block}")
        page.wait_for_timeout(200)
        layers.append(Image.open(io.BytesIO(page.screenshot())).convert("RGB"))
    black, white = layers
    out = Image.new("RGBA", black.size)
    px = []
    for b, w in zip(black.getdata(), white.getdata()):
        a = 255 - max(0, min(255, max(w[i] - b[i] for i in range(3))))
        px.append((0, 0, 0, 0) if a == 0 else tuple(min(255, round(b[i] * 255 / a)) for i in range(3)) + (a,))
    out.putdata(px)
    return out


with Camoufox(headless=True) as browser:
    page = browser.new_page()
    og = shot(page, BASE + "/docs/og.html", 1200, 630).convert("RGB")
    og.save(ROOT / "assets/og.png", optimize=True)
    fav = transparent_shot(page, (ROOT / "assets/favicon.svg").read_text(), 256)
    fav.save(ROOT / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
    touch = shot(page, BASE + "/docs/apple-touch-icon.svg", 180, 180).convert("RGB")
    touch.save(ROOT / "apple-touch-icon.png", optimize=True)
print("ok")
