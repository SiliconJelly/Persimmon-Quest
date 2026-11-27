# qLoop, the screenless wristband, from the renders and photos in <PQ_PHOTOS>/qloop.
# The two renders (Stone and Sage) are cut clean of their speckled fringe and staged on the studio sweep like every
# other product; Graphite is the Stone render recoloured, its persimmon seam left as it is. The photos are graded for
# the homepage chapter, the /qloop page and the coach page.
# usage: python3 -I qloop.py <repo>
import sys, os
import numpy as np
from PIL import Image
from scipy import ndimage
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build import clean_cut, place, still, write, hero_cut, film, OUT, REPO
from duet import window
from paths import SRC

LOOP = SRC + 'qloop/'
SHOP = os.path.join(OUT, 'qloop')
SITE = os.path.join(REPO, 'public/media/site/qloop')
BAND = dict(fit=(0.7, 0.66), centre=(0.5, 0.48))
GRAPHITE = (0.235, 0.228, 0.226)


def orange(rgb):
    """The seam and the clasp mark: saturated warm light that must keep its colour in every edition."""
    mx, mn = rgb.max(-1), rgb.min(-1)
    sat = (mx - mn) / np.maximum(mx, 1e-3)
    warm = (rgb[..., 0] > rgb[..., 1] * 1.25) & (rgb[..., 1] > rgb[..., 2] * 1.1)
    return np.clip((sat - 0.45) / 0.2, 0, 1) * np.clip((mx - 0.45) / 0.2, 0, 1) * warm


def recolour(rgb, al, target):
    """Recolour the band to a new edition, keeping its shading; the seam's glow and the clasp mark keep their light."""
    L = rgb @ np.array([0.299, 0.587, 0.114], dtype=np.float32)
    keep = ndimage.gaussian_filter(orange(rgb), 1.2)
    ref = np.median(L[(al > 0.5) & (keep < 0.05)])
    t = np.clip(np.array(target, dtype=np.float32)[None, None] * (L / ref)[..., None] ** 1.05, 0, 1)
    w = (1 - np.clip(keep * 1.6, 0, 1))[..., None]
    return rgb * (1 - w) + t * w


def seam_crop(rgb, al, pad=0.22):
    """The pod around the seam, for a close up."""
    ys, xs = np.nonzero(orange(rgb) > 0.5)
    h, w = al.shape
    x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
    px, py = (x1 - x0) * pad + 60, (y1 - y0) * pad + 60
    x0, x1, y0, y1 = int(max(0, x0 - px)), int(min(w, x1 + px)), int(max(0, y0 - py)), int(min(h, y1 + py))
    return rgb[y0:y1, x0:x1], al[y0:y1, x0:x1]


def photo(name):
    return np.asarray(Image.open(LOOP + name + '.png').convert('RGB'), dtype=np.float32) / 255


def box(a, x0, y0, x1, y1):
    """A crop given as fractions of the photo."""
    h, w = a.shape[:2]
    return a[int(y0 * h):int(y1 * h), int(x0 * w):int(x1 * w)]


def clear_flag(a, x0=972, x1=1062, y0=180, y1=300):
    """Paint the flag out of the futsal skyline: each row takes the sky's colour just beside the flag, feathered in."""
    a = a.copy()
    side = np.concatenate([a[y0:y1, x0 - 40:x0 - 10], a[y0:y1, x1 + 10:x1 + 40]], axis=1)
    fill = np.repeat(np.median(side, axis=1, keepdims=True), x1 - x0, axis=1)
    fill = ndimage.gaussian_filter(fill, (3, 0, 0))
    m = np.zeros((y1 - y0, x1 - x0), np.float32); m[6:-6, 6:-6] = 1
    m = ndimage.gaussian_filter(m, 4)[..., None]
    a[y0:y1, x0:x1] = a[y0:y1, x0:x1] * (1 - m) + fill * m
    return a


def main():
    os.makedirs(SHOP, exist_ok=True)
    os.makedirs(SITE, exist_ok=True)
    stone = clean_cut(LOOP + 'band-stone.png')
    sage = clean_cut(LOOP + 'band-sage.png')
    graphite = (recolour(*stone, GRAPHITE), stone[1])
    for name, (rgb, al) in {'sage': sage, 'stone': stone, 'graphite': graphite}.items():
        canvas = place(rgb, al, **BAND)
        write(still(canvas), os.path.join(SHOP, f'{name}-still.webp'), canvas.size, grain=0.006)
        canvas.save(os.path.join(SHOP, f'{name}-cut.webp'), 'WEBP', quality=88, method=6)
        srgb, sal = seam_crop(rgb, al)
        close = place(srgb, sal, fit=(0.92, 0.86), centre=(0.5, 0.5))
        write(still(close, shadow=0.12), os.path.join(SHOP, f'{name}-seam.webp'), close.size, grain=0.006)
        hero_cut(rgb, al, os.path.join(SITE, f'band-{name}.webp'), width=1000)
        print('band', name)

    # In use, 4:5 like every product card: Stone on a morning walk, Sage stretching at home, Graphite on the pitch
    write(film(window(photo('walk'), 0.5, 0.0)), os.path.join(SHOP, 'stone-context.webp'), (960, 1200), grain=0.01)
    write(window(photo('stretch'), 0.5, 0.0), os.path.join(SHOP, 'sage-context.webp'), (960, 1200))
    # The futsal portrait, framed on the whole player from his face to his hands and band, clear of the wall signage;
    # the flag on the skyline is painted out with the sky and buildings beside it
    futsal = box(clear_flag(photo('futsal')), 310 / 1122, 80 / 1402, 1.0, 1095 / 1402)
    write(film(futsal), os.path.join(SHOP, 'graphite-context.webp'), (960, 1200), grain=0.01)
    print('contexts')

    # The homepage chapter and the coach page
    write(window(photo('stretch'), 0.5, 0.0), os.path.join(SITE, 'stretch.webp'), (800, 1000))
    write(film(window(photo('walk'), 0.5, 0.0)), os.path.join(SITE, 'walk.webp'), (800, 1000), grain=0.01)
    write(film(futsal), os.path.join(SITE, 'futsal.webp'), (800, 1000), grain=0.01)
    # Two young players resting after training, bands on their wrists; the coach's tablet and the wall stay out of frame
    write(film(box(photo('squad'), 0.0, 0.3, 0.64, 1.0)), os.path.join(SITE, 'squad.webp'), (900, 1225), grain=0.01)
    print('site photos')


if __name__ == '__main__':
    main()
