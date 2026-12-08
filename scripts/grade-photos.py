"""Apply one consistent colour grade to the real photographs (clean, vivid,
the sea kept blue). Reads the originals in media-inbox/, writes
public/media/. Usage: python3 scripts/grade-photos.py"""
from PIL import Image, ImageEnhance, ImageOps

# IMG_7075–7078 removed (Dec 2026): not the estate's photos.
PHOTOS = {
    'IMG_2304_Original.jpeg': 'dingac-aerial.jpg',
    'IMG_2305_Original.jpeg': 'terrace-sea-view.jpg',
    'IMG_2306_Original.jpeg': 'dingac-slope-sea.jpg',
    'IMG_2307_Original.jpeg': 'serving-cheese-prosciutto.jpg',
    'IMG_2308_Original.jpeg': 'guests-toast-couple.jpg',
    'IMG_2309_Original.jpeg': 'guests-toast-table.jpg',
    'IMG_2310_Original.jpeg': 'pouring-wine.jpg',
    'IMG_0271_Original.jpeg': 'mateo-portrait.jpg',
}

def grade(im):
    """No colour editing (owner, Dec 2026: the photos must stay original). Orientation only."""
    return ImageOps.exif_transpose(im).convert('RGB')

# dingac-aerial.jpg (home hero) is kept exactly as in the first version (requested).
SKIP = {'dingac-aerial.jpg'}

# Optional crop (left, top, right, bottom) after the grade, e.g. to make a portrait
CROPS = {
    'mateo-portrait.jpg': (930, 0, 1920, 1238),  # 4:5, Mateo against the stone wall, poster left out
}

for src, out in PHOTOS.items():
    if out in SKIP:
        continue
    im = grade(Image.open(f'media-inbox/{src}'))
    if out in CROPS:
        im = im.crop(CROPS[out])
    im.save(f'public/media/{out}', 'JPEG', quality=84, optimize=True, progressive=True)
    print('✓', out)
