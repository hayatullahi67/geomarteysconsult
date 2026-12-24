from PIL import Image, ImageChops

SRC = r'C:/Users/USER/Desktop/geomateys-react/public/img/geomateys-logo-original.jpg'
OUT = r'C:/Users/USER/Desktop/geomateys-react/public/img/'
PREV = r'C:/Users/USER/Desktop/geomateys-react/.preview/'
PUB = r'C:/Users/USER/Desktop/geomateys-react/public/'

im = Image.open(SRC).convert('RGB')
w, h = im.size
g = im.convert('L').point(lambda v: 255 if v < 235 else 0)
bbox = g.getbbox()
data = g.tobytes()
rows = [any(data[y * w:(y + 1) * w]) for y in range(h)]
runs = []
inrun = False
for y, v in enumerate(rows):
    if v and not inrun:
        s = y
        inrun = True
    if not v and inrun:
        runs.append((s, y))
        inrun = False
if inrun:
    runs.append((s, h))
runs = [r for r in runs if r[1] - r[0] > 3]


def make_transparent(img):
    r, gg, b = img.split()
    mn = ImageChops.darker(ImageChops.darker(r, gg), b)

    def alpha(v):
        if v >= 242:
            return 0
        if v <= 215:
            return 255
        return int((242 - v) * 255 / (242 - 215))

    out = img.convert('RGBA')
    out.putalpha(mn.point(alpha))
    return out


pad = 12
full = make_transparent(im)
full_box = (max(bbox[0] - pad, 0), max(bbox[1] - pad, 0), min(bbox[2] + pad, w), min(bbox[3] + pad, h))
full_crop = full.crop(full_box)
full_crop.save(OUT + 'logo.png')


def to_light(img):
    src = img.load()
    out = Image.new('RGBA', img.size)
    dst = out.load()
    W, H = img.size
    for y in range(H):
        for x in range(W):
            R, G, B, A = src[x, y]
            if A > 0 and B >= R and R < 90 and G < 110 and B < 130:
                dst[x, y] = (255, 255, 255, A)
            else:
                dst[x, y] = (R, G, B, A)
    return out


light_full = to_light(full_crop)
light_full.save(OUT + 'logo-light.png')

# emblem only (first row run), tight crop
eb = g.crop((0, runs[0][0], w, runs[0][1])).getbbox()
mark_box = (max(eb[0] - pad, 0), max(runs[0][0] - pad, 0), min(eb[2] + pad, w), min(runs[0][1] + pad, h))
mark = make_transparent(im).crop(mark_box)
mark.save(OUT + 'logo-mark.png')

# square favicon: emblem scaled to fit
mw, mh = mark.size
side = max(mw, mh)
fav = Image.new('RGBA', (side, side), (0, 0, 0, 0))
fav.paste(mark, ((side - mw) // 2, (side - mh) // 2))
fav.resize((256, 256), Image.LANCZOS).save(PUB + 'favicon.png')
fav.resize((180, 180), Image.LANCZOS).save(PUB + 'apple-touch-icon.png')
mark.resize((512, int(512 * mh / mw)), Image.LANCZOS).save(OUT + 'logo-mark.png')


def preview(logo, bg, name, height=360):
    p = logo.copy()
    p = p.resize((int(p.width * height / p.height), height), Image.LANCZOS)
    canvas = Image.new('RGB', (p.width + 60, height + 60), bg)
    canvas.paste(p, (30, 30), p)
    canvas.save(PREV + name)


preview(full_crop, (255, 255, 255), 'prev_logo_white.png')
preview(light_full, (7, 31, 68), 'prev_logo_dark.png')
print('full', full_crop.size, 'mark', mark.size, 'runs', runs)
