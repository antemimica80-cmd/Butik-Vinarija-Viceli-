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
    """Clean, vivid Mediterranean look (Dec 2026). The earlier warm grade cut the blue channel
    and turned the sea grey."""
    im = ImageOps.exif_transpose(im).convert('RGB')
    im = ImageOps.autocontrast(im, cutoff=(0.3, 0.2), preserve_tone=True)
    im = ImageEnhance.Contrast(im).enhance(1.06)
    return ImageEnhance.Color(im).enhance(1.15)

# Optional crop (left, top, right, bottom) after the grade, e.g. to make a portrait
CROPS = {
    'mateo-portrait.jpg': (930, 0, 1920, 1238),  # 4:5, Mateo against the stone wall, poster left out
}

for src, out in PHOTOS.items():
    im = grade(Image.open(f'media-inbox/{src}'))
    if out in CROPS:
        im = im.crop(CROPS[out])
    im.save(f'public/media/{out}', 'JPEG', quality=84, optimize=True, progressive=True)
    print('✓', out)
