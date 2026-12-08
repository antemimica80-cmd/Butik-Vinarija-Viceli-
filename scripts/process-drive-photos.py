"""Turn the owner's Drive material into web images in public/media, with the site's house grade.
Usage: python3 scripts/process-drive-photos.py <drive-download-dir> public/media"""
import sys
from PIL import Image, ImageOps, ImageEnhance
S = sys.argv[1]; OUT = sys.argv[2]
LIME = (247, 244, 238); BASALT = (18, 17, 16)

def save(im, name, max_w=1600, q=82):
    im = ImageOps.exif_transpose(im).convert('RGB')
    if im.width > max_w:
        im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
    im.save(f'{OUT}/{name}', 'JPEG', quality=q, optimize=True, progressive=True)
    print(name, im.size)

def curve(v):
    # the site's house grade (scripts/grade-photos.py): gentle S-curve
    x = v / 255
    y = x * x * (3 - 2 * x) * 0.35 + x * 0.65
    return int(max(0, min(255, y * 255)))

HOUSE = ('dingac-hero-drone.jpg', 'dingac-slope-drone.jpg', 'vidikovac-slope.jpg', 'vidikovac-vineyard.jpg',
         'vidikovac-deck.jpg', 'vines-golden-hour.jpg', 'vines-limestone-cliffs.jpg', 'vine-flowering.jpg',
         'mateo-tasting.jpg', 'mateo-decanting.jpg', 'tasting-decanter-pour.jpg', 'tasting-table-sun.jpg',
         'dingac-2021-stone.jpg', 'rose-toast-swing.jpg', 'dingac-pour-vineyard.jpg',
         'cellar-dingac-formats.jpg', 'cellar-bottles-barrel.jpg',
         'vines-sea-islands.jpg', 'toast-over-sea.jpg', 'vineyard-pour.jpg',
         'aerial-coast.jpg', 'aerial-terraces.jpg', 'aerial-ridge.jpg', 'aerial-sea.jpg', 'vine-tendril.jpg', 'vines-to-sea.jpg')
HAZY = ('dingac-hero-drone.jpg', 'dingac-slope-drone.jpg', 'aerial-coast.jpg', 'aerial-terraces.jpg', 'aerial-ridge.jpg', 'aerial-sea.jpg', 'vidikovac-slope.jpg', 'vidikovac-vineyard.jpg')

def grade(im, name=''):
    im = ImageOps.exif_transpose(im).convert('RGB')
    if name not in HOUSE:
        return im  # packshots, renders, certificates: untouched
    if name in HAZY:
        im = ImageOps.autocontrast(im, cutoff=(0.6, 0.3), preserve_tone=True)  # lift aerial haze
    im = ImageEnhance.Color(im).enhance(0.88)
    im = im.point([curve(i) for i in range(256)] * 3)
    r, g, b = im.split()
    r = r.point(lambda v: min(255, int(v * 1.035 + 3)))  # warm
    g = g.point(lambda v: min(255, int(v * 1.005)))
    b = b.point(lambda v: int(v * 0.93))
    im = Image.merge('RGB', (r, g, b))
    if name in ('dingac-hero-drone.jpg', 'dingac-slope-drone.jpg'):
        im = ImageEnhance.Brightness(im).enhance(0.84)  # full-bleed heroes under white type: moodier, like the old aerial
    return im

# Photographs
for src, name, w in [
    ('DJI_0674-full.jpg', 'dingac-hero-drone.jpg', 1920),
    ('DJI_0678-full.jpg', 'dingac-slope-drone.jpg', 1920),
    ('vd-0018.jpg', 'vidikovac-slope.jpg', 1600),
    ('vd-0008.jpg', 'vidikovac-vineyard.jpg', 1600),
    ('dingac-medium.jpg', 'vidikovac-deck.jpg', 1600),
    ('STO3609.jpg', 'vines-golden-hour.jpg', 1600),
    ('sto3383-cliffs.jpg', 'vines-limestone-cliffs.jpg', 1200),
    ('sto3348-flower.jpg', 'vine-flowering.jpg', 1200),
    ('sto3547-mateo.jpg', 'mateo-tasting.jpg', 1200),
    ('sto3519-decanter.jpg', 'mateo-decanting.jpg', 1200),
    ('sto3584-pour.jpg', 'tasting-decanter-pour.jpg', 1200),
    ('sto3562-table.jpg', 'tasting-table-sun.jpg', 1200),
    ('shoot-21-dingac-stone.jpg', 'dingac-2021-stone.jpg', 1200),
    ('shoot-10-swing.jpg', 'rose-toast-swing.jpg', 1600),
    ('shoot-8-pour.jpg', 'dingac-pour-vineyard.jpg', 1200),
    ('cellar-imag1153.jpg', 'cellar-dingac-formats.jpg', 1200),
    ('cellar-imag1552.jpg', 'cellar-bottles-barrel.jpg', 1600),
    ('decanter-2020.jpg', 'decanter-2020-silver.jpg', 1000),
    ('rose-bottle.jpg', 'rose-bottle-white.jpg', 1000),
    ('STO3611.jpg', 'vines-sea-islands.jpg', 1280),
    ('shoot-15-toast.jpg', 'toast-over-sea.jpg', 1200),
    ('shoot-8-pour.jpg', 'vineyard-pour.jpg', 1200),
    ('DJI_0677.jpg', 'aerial-coast.jpg', 1600),
    ('DJI_0668s.jpg', 'aerial-terraces.jpg', 1600),
    ('DJI_0664s.jpg', 'aerial-ridge.jpg', 1600),
    ('DJI_0679.jpg', 'aerial-sea.jpg', 1600),
    ('sto3298-tendril.jpg', 'vine-tendril.jpg', 1600),
    ('sto3470-vines-sea.jpg', 'vines-to-sea.jpg', 1600),
    ('dingac-web.png', 'dingac-three-bottles.jpg', 1024),
    ('plavac-web.png', 'plavac-three-bottles.jpg', 1024),
    ('rose-web.png', 'rose-three-bottles.jpg', 1024),
]:
    save(grade(Image.open(f'{S}/{src}'), name), name, w)

# Single-bottle packshots cut from the transparent three-bottle render
sheet = Image.open(f'{S}/boce-sve.png').convert('RGBA')
alpha = sheet.split()[3]
W = sheet.width
for i, name in enumerate(['bottle-dingac-real.jpg', 'bottle-plavac-real.jpg', 'bottle-rose-real.jpg']):
    x0, x1 = int(W * i / 3), int(W * (i + 1) / 3)
    part = sheet.crop((x0, 0, x1, sheet.height))
    box = part.split()[3].point(lambda v: 255 if v > 24 else 0).getbbox()
    bottle = part.crop(box)
    canvas = Image.new('RGB', (1000, 1500), LIME)
    h = 1380; w = round(bottle.width * h / bottle.height)
    bottle = bottle.resize((w, h), Image.LANCZOS)
    canvas.paste(bottle, ((1000 - w) // 2, 1500 - h - 40), bottle)
    canvas.save(f'{OUT}/{name}', 'JPEG', quality=86, optimize=True, progressive=True); print(name, canvas.size, box)

# All three bottles on dark (home tile, gift box)
box = alpha.point(lambda v: 255 if v > 24 else 0).getbbox()
trio = sheet.crop(box)
for name, bg, size in [('three-bottles-dark.jpg', BASALT, (1200, 1500)), ('three-bottles-light.jpg', LIME, (1200, 1500))]:
    canvas = Image.new('RGB', size, bg)
    w = 1040; h = round(trio.height * w / trio.width)
    if h > 1380: h = 1380; w = round(trio.width * h / trio.height)
    t = trio.resize((w, h), Image.LANCZOS)
    canvas.paste(t, ((size[0] - w) // 2, size[1] - h - 60), t)
    canvas.save(f'{OUT}/{name}', 'JPEG', quality=86, optimize=True, progressive=True); print(name, canvas.size)
