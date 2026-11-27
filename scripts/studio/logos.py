# Partner marks for the homepage trust band. Every logo becomes one flat silhouette (alpha only),
# so the page can tint them all the same quiet grey and size them by how heavy they look.
# Raw files stay outside the repo (default ~/Downloads/down/logos, or set PQ_LOGOS).
#
#   python3 -I logos.py ../.. [slug ...]
#
# Prints each mark's aspect ratio and ink density for src/app/components/site/Partners.tsx.
import os, re, subprocess, sys, tempfile
import numpy as np
from PIL import Image
from scipy import ndimage

SRC = os.environ.get('PQ_LOGOS', os.path.expanduser('~/Downloads/down/logos'))
OUT = 'public/media/site/partners'
MAX_H, MAX_W = 200, 1400  # stored size: about three times the largest the band shows

# slug: (raw file, how the mark is read)
#   ink       anything that is not paper white is the mark
#   knockout  the mark is reversed out of a solid banner: keep the reversed part, drop the banner
#   icon      a dark icon with light line work inside, shaded in tones so it keeps its depth: line work at full
#             strength, the dark face softer and falling off top to bottom; the partner's name is set beside it,
#             since the icon alone does not say who it is
#   outlined  an emblem drawn as a colour fill inside a black outline, above a black wordmark: in the emblem only the
#             fill is the mark, so its counters stay open (Purdue's P); the wordmark below is read as ink
LOGOS = {
    'uw': ('uw.png', 'ink'),
    'uc-davis': ('uc-davis.svg', 'ink'),
    'anthropic': ('anthropic.svg', 'ink'),
    'sanofi': ('sanofi.svg', 'ink'),
    'wyoming': ('wyoming.png', 'ink'),
    'concordia': ('concordia.svg', 'knockout'),
    'ritsumeikan': ('ritsumeikan.gif', 'ink'),
    'oita': ('oita.svg', 'ink'),
    'blpn': ('blpn.png', 'ink'),
    'purdue': ('purdue.png', 'outlined'),
    'brac': ('brac.png', 'ink'),
    'arcane-hive': ('arcane-hive.png', 'icon', 'ARCANE HIVE'),
}


def rasterise(path, tmp, size=2400):
    """SVGs go through Quick Look, which clips anything that is not square, so each is centred on a square canvas first."""
    if not path.endswith('.svg'):
        return Image.open(path).convert('RGBA')
    svg = open(path, encoding='utf-8').read()
    x, y, w, h = [float(v) for v in re.search(r'viewBox="([^"]+)"', svg).group(1).replace(',', ' ').split()]
    side = max(w, h)
    svg = re.sub(r'(<svg[^>]*?)\s(width|height|viewBox)="[^"]*"', r'\1', svg, count=1)
    svg = re.sub(r'(<svg[^>]*?)\s(width|height|viewBox)="[^"]*"', r'\1', svg, count=1)
    svg = re.sub(r'(<svg[^>]*?)\s(width|height|viewBox)="[^"]*"', r'\1', svg, count=1)
    box = f'{x - (side - w) / 2} {y - (side - h) / 2} {side} {side}'
    svg = svg.replace('<svg', f'<svg width="{size}" height="{size}" viewBox="{box}"', 1)
    copy = os.path.join(tmp, os.path.basename(path))
    open(copy, 'w', encoding='utf-8').write(svg)
    subprocess.run(['qlmanage', '-t', '-s', str(size), '-o', tmp, copy], check=True, capture_output=True)
    return Image.open(copy + '.png').convert('RGBA')


def ink_of(img):
    """0 where the paper is white, 1 where the mark is at its full colour."""
    paper = Image.new('RGBA', img.size, (255, 255, 255, 255))
    paper.alpha_composite(img)
    rgb = np.asarray(paper.convert('RGB')).astype(np.float32)
    ink = (255 - rgb.min(axis=2)) / 255
    solid = ink[ink > 0.35]
    # Scale to the palest solid colour, so a mark drawn in two colours becomes one even ink
    return np.clip(ink / (np.percentile(solid, 15) if solid.size else 1), 0, 1)


def named(alpha, name, font='/System/Library/Fonts/Avenir Next.ttc'):
    """The icon with the partner's name set beside it, in spaced capitals at the icon's middle."""
    from PIL import ImageDraw, ImageFont
    h, w = alpha.shape
    size = round(h * 0.2)  # the emblem leads; the name is a quiet caption beside it
    f = ImageFont.truetype(font, size, index=5)  # Avenir Next Demi Bold
    text = ' '.join(name)
    tw = round(f.getlength(text)); gap = round(h * 0.18)
    canvas = Image.new('L', (w + gap + tw, h), 0)
    canvas.paste(Image.fromarray((alpha * 255).astype(np.uint8)), (0, 0))
    ImageDraw.Draw(canvas).text((w + gap, h / 2), text, fill=255, font=f, anchor='lm')
    return np.asarray(canvas, dtype=np.float32) / 255


def mark(img, how, name=None):
    ink = ink_of(img)
    if how == 'outlined':
        paper = Image.new('RGBA', img.size, (255, 255, 255, 255)); paper.alpha_composite(img)
        lum = np.asarray(paper.convert('L'), dtype=np.float32) / 255
        rows = np.nonzero((ink > 0.35).any(axis=1))[0]
        gaps = np.nonzero(np.diff(rows) > 1)[0]
        split = rows[gaps[0]] + 1 if gaps.size else 0  # the first blank band of rows: emblem above, wordmark below
        fill = np.clip((lum - 0.3) / 0.12, 0, 1) * ink  # the coloured fill, without its black outline or counter
        # drop the hairline left where the outline's soft edge met the paper, keeping only solid parts of the fill
        solid = ndimage.binary_opening(fill > 0.5, iterations=3)
        fill = fill * ndimage.binary_dilation(solid, iterations=2)
        ink = np.concatenate([fill[:split], ink[split:]])
    if how == 'icon':
        # Shaded rather than flat, so the hexagon reads as a lit object: its line work, cubes and centre are at full
        # strength, the dark face is a softer tone that falls from top to bottom, and the outer rings sit between.
        paper = Image.new('RGBA', img.size, (255, 255, 255, 255)); paper.alpha_composite(img)
        rgb = np.asarray(paper.convert('RGB'), dtype=np.float32) / 255
        lum = rgb @ np.array([0.299, 0.587, 0.114], dtype=np.float32)
        warm = np.clip((rgb[..., 0] - rgb[..., 2] - 0.25) / 0.2, 0, 1)  # the orange line work
        dark = lum < 0.3
        face = ndimage.binary_fill_holes(ndimage.binary_closing(dark, iterations=4))
        ys, xs = np.nonzero(face)
        fall = np.clip((np.arange(lum.shape[0])[:, None] - ys.min()) / max(1, ys.max() - ys.min()), 0, 1)
        shade = (0.66 - 0.3 * fall) * face  # top of the face lighter, bottom darker
        navy = np.median(lum[face & dark])
        lines = np.clip((lum - navy - 0.06) / 0.14, 0, 1) * face  # the cubes drawn light on the dark face, soft edges kept
        rings = ~face & (lum < 0.93) & (warm < 0.5)  # the pale outer rings
        # a thin dark groove around every bright line, so the cubes read as raised edges rather than drawn ones
        groove = ndimage.binary_dilation(lines > 0.4, iterations=3) & ~(lines > 0.4)
        shade = np.where(groove, shade * 0.35, shade)
        ink = np.maximum.reduce([shade * dark, lines, np.clip(warm * 1.2, 0, 1), rings * np.clip((0.95 - lum) / 0.25, 0, 0.75)])
        ink = ndimage.gaussian_filter(ink, 0.6)
    if how == 'knockout':
        banner = ndimage.binary_fill_holes(ink > 0.5)
        banner = ndimage.binary_erosion(banner, iterations=max(2, round(min(ink.shape) / 250)))
        ink = np.where(banner, 1 - ink, 0)
    ys, xs = np.nonzero(ink > 0.04)
    ink = ink[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
    return named(ink, name) if name else ink


def main(root, only=()):
    out = os.path.join(root, OUT)
    os.makedirs(out, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        for slug, (name, how, *label) in LOGOS.items():
            if only and slug not in only: continue
            alpha = mark(rasterise(os.path.join(SRC, name), tmp), how, *label)
            h, w = alpha.shape
            scale = min(MAX_H / h, MAX_W / w)
            a = Image.fromarray((alpha * 255).astype(np.uint8)).resize((round(w * scale), round(h * scale)), Image.LANCZOS)
            Image.merge('LA', (Image.new('L', a.size, 0), a)).save(os.path.join(out, f'{slug}.png'), optimize=True)
            print(f'{slug:12} ratio {w / h:5.2f}  density {alpha.mean():.2f}  {a.size[0]}x{a.size[1]}')


if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else '../..', set(sys.argv[2:]))
