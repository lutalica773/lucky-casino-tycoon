# Ikona aplikacije: dve pokrski karti za igralnim zetonom z zvezdo (isti logotip kot v igri).
import math, os
from PIL import Image, ImageDraw, ImageFilter, ImageFont

K = 3            # risanje v visji locljivosti
N = 432 * K      # prilagodljiva ikona: 108dp pri xxxhdpi
C = N / 2


def background():
    g = Image.radial_gradient('L').resize((N, N))
    return Image.composite(Image.new('RGB', (N, N), '#3a0616'), Image.new('RGB', (N, N), '#b3203c'), g)


def pip(d, kind, x, y, s, col):
    if kind == 'heart':
        d.ellipse((x - s, y - s * .9, x + s * .06, y + s * .16), fill=col)
        d.ellipse((x - s * .06, y - s * .9, x + s, y + s * .16), fill=col)
        d.polygon([(x - s * .93, y - s * .12), (x + s * .93, y - s * .12), (x, y + s)], fill=col)
    else:
        d.ellipse((x - s, y - s * .22, x + s * .06, y + s * .74), fill=col)
        d.ellipse((x - s * .06, y - s * .22, x + s, y + s * .74), fill=col)
        d.polygon([(x - s * .93, y + s * .02), (x + s * .93, y + s * .02), (x, y - s)], fill=col)
        d.polygon([(x, y + s * .2), (x - s * .42, y + s * 1.12), (x + s * .42, y + s * 1.12)], fill=col)


def card(letter, kind, col, angle, dx, dy):
    w, h = 112 * K, 158 * K
    im = Image.new('RGBA', (N, N), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    x0, y0 = C - w / 2, C - h / 2
    d.rounded_rectangle((x0, y0, x0 + w, y0 + h), 14 * K, fill='#fffdf6', outline='#d9b45a', width=3 * K)
    d.text((x0 + 29 * K, y0 + 31 * K), letter, font=ImageFont.load_default(50 * K), fill=col, anchor='mm', stroke_width=2 * K, stroke_fill=col)
    pip(d, kind, x0 + 78 * K, y0 + 32 * K, 18 * K, col)
    return im.rotate(angle, Image.BICUBIC, translate=(dx * K, dy * K))


def chip(cx, cy, r):
    im = Image.new('RGBA', (N, N), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    c = lambda q: (cx - q, cy - q, cx + q, cy + q)
    d.ellipse(c(r * 1.05), fill='#ffd25e')
    d.ellipse(c(r), fill='#d8203a')
    for k in range(6):
        a = k * 60 + 30
        d.pieslice(c(r), a - 12, a + 12, fill='#ffffff')
    d.ellipse(c(r * .72), fill='#ffd25e')
    d.ellipse(c(r * .67), fill='#fff6dc')
    star = []
    for k in range(10):
        a, q = -math.pi / 2 + k * math.pi / 5, r * (.25 if k & 1 else .56)
        star.append((cx + math.cos(a) * q, cy + math.sin(a) * q))
    d.polygon(star, fill='#d8203a')
    return im


def shadowed(base, layer, off, blur):
    a = layer.getchannel('A').filter(ImageFilter.GaussianBlur(blur * K)).point(lambda v: v * 0.5)
    sh = Image.new('RGBA', (N, N), (20, 0, 8, 255))
    sh.putalpha(a)
    base.alpha_composite(sh, (0, off * K))
    base.alpha_composite(layer)


def foreground():
    im = Image.new('RGBA', (N, N), (0, 0, 0, 0))
    shadowed(im, card('A', 'spade', '#1c1c24', 15, -46, -28), 4, 5)
    shadowed(im, card('7', 'heart', '#d8203a', -15, 46, -28), 4, 5)
    shadowed(im, chip(C, C + 44 * K, 74 * K), 5, 6)
    # malo manjse, da krozna maska telefona ne odreze kart
    q = int(N * .9)
    out = Image.new('RGBA', (N, N), (0, 0, 0, 0))
    out.paste(im.resize((q, q), Image.LANCZOS), ((N - q) // 2, (N - q) // 2))
    return out


def save(im, folder, name, size):
    os.makedirs('res/' + folder, exist_ok=True)
    im.resize((size, size), Image.LANCZOS).save('res/%s/%s.png' % (folder, name))


bg, fg = background(), foreground()
save(bg, 'mipmap-xxxhdpi', 'ic_launcher_bg', 432)
save(fg, 'mipmap-xxxhdpi', 'ic_launcher_fg', 432)
# Android 7 nima prilagodljivih ikon: sredinski izrez z zaobljenimi robovi
full = bg.convert('RGBA')
full.alpha_composite(fg)
m = N // 6
full = full.crop((m, m, N - m, N - m))
mask = Image.new('L', full.size, 0)
ImageDraw.Draw(mask).rounded_rectangle((0, 0, full.width - 1, full.height - 1), full.width * .2, fill=255)
full.putalpha(mask)
save(full, 'mipmap-xxxhdpi', 'ic_launcher', 192)
